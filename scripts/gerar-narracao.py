#!/usr/bin/env python3
"""Gera a narração das videoaulas a partir dos roteiros.

Entrada:  src/content/<uc>/roteiros/<aula>.json
          { "voz": "pt_PT-tugao-medium" (opcional), "ritmo": 1.0 (opcional, >1 fala mais devagar),
            "cenas": [{ "titulo", "corpo" (markdown), "fala", "legenda"?, "voz"?, "ritmo"? }] }
Saída:    public/videos/<uc>/<aula>/narracao.mp3
          public/videos/<uc>/<aula>/roteiro.json  (cenas com "inicio"/"fim" e "frases": [[inicio, fim], ...])

Uso:
    python scripts/gerar-narracao.py --vozes <pasta com .onnx> [uc/aula ...]
Sem argumentos de aula, gera só os roteiros que mudaram desde a última vez.

Requisitos: pip install piper-tts ; ffmpeg no PATH ; vozes Piper (.onnx + .onnx.json).
"""
import argparse
import hashlib
import io
import re
import json
import subprocess
import sys
import wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
CONTEUDO = RAIZ / 'src' / 'content'
SAIDA = RAIZ / 'public' / 'videos'
PAUSA_ENTRE_CENAS = 0.7  # segundos de silêncio entre diapositivos
PAUSA_ENTRE_FRASES = 0.25
FRASE = re.compile(r'(?<=[.!?:;])\s+')  # igual ao do VideoAula.jsx
VOZ_PADRAO = 'pt_PT-tugao-medium'

_vozes = {}


def carregar_voz(nome, pasta):
    from piper import PiperVoice
    if nome not in _vozes:
        _vozes[nome] = PiperVoice.load(str(Path(pasta) / f'{nome}.onnx'))
    return _vozes[nome]


def sintetizar(texto, voz, ritmo=1.0):
    """Devolve (frames PCM 16-bit, taxa de amostragem)."""
    from piper import SynthesisConfig
    buf = io.BytesIO()
    with wave.open(buf, 'wb') as w:
        voz.synthesize_wav(texto, w, syn_config=SynthesisConfig(length_scale=ritmo))
    buf.seek(0)
    with wave.open(buf, 'rb') as r:
        return r.readframes(r.getnframes()), r.getframerate()


def gerar(fonte, pasta_vozes):
    uc, aula = fonte.parent.parent.name, fonte.stem
    roteiro = json.loads(fonte.read_text(encoding='utf-8'))
    destino = SAIDA / uc / aula
    destino.mkdir(parents=True, exist_ok=True)

    pcm = bytearray()
    taxa = None
    t = 0.0
    cenas = []
    for i, cena in enumerate(roteiro['cenas']):
        voz = carregar_voz(cena.get('voz') or roteiro.get('voz') or VOZ_PADRAO, pasta_vozes)
        ritmo = cena.get('ritmo') or roteiro.get('ritmo') or 1.0
        inicio = t
        frases = []
        for k, frase in enumerate(FRASE.split(cena['fala'].strip())):
            frames, taxa_frase = sintetizar(frase, voz, ritmo)
            if taxa is None:
                taxa = taxa_frase
            elif taxa != taxa_frase:
                sys.exit(f'{fonte}: vozes com taxas de amostragem diferentes ({taxa} e {taxa_frase})')
            if k:
                pcm += bytes(int(PAUSA_ENTRE_FRASES * taxa) * 2)
                t += PAUSA_ENTRE_FRASES
            pcm += frames
            frases.append([round(t, 2), round(t + len(frames) / 2 / taxa, 2)])
            t += len(frames) / 2 / taxa
        if i < len(roteiro['cenas']) - 1:
            pcm += bytes(int(PAUSA_ENTRE_CENAS * taxa) * 2)
            t += PAUSA_ENTRE_CENAS
        cenas.append({**{k: v for k, v in cena.items() if k not in ('voz', 'ritmo')},
                      'inicio': round(inicio, 2), 'fim': round(t, 2), 'frases': frases})

    # WAV em memória → MP3 mono 40 kbps (voz: bom equilíbrio entre qualidade e tamanho)
    wav = io.BytesIO()
    with wave.open(wav, 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(taxa)
        w.writeframes(bytes(pcm))
    subprocess.run(
        ['ffmpeg', '-y', '-loglevel', 'error', '-i', 'pipe:0', '-ac', '1', '-b:a', '40k', str(destino / 'narracao.mp3')],
        input=wav.getvalue(), check=True,
    )
    saida = {'duracao': round(t, 2), 'cenas': cenas, 'origem': hashlib.sha1(fonte.read_bytes()).hexdigest()}
    (destino / 'roteiro.json').write_text(json.dumps(saida, ensure_ascii=False, indent=1), encoding='utf-8')
    print(f'{uc}/{aula}: {len(cenas)} cenas, {int(t // 60)}:{int(t % 60):02d}')


def desatualizado(fonte):
    gerado = SAIDA / fonte.parent.parent.name / fonte.stem / 'roteiro.json'
    if not gerado.exists():
        return True
    origem = json.loads(gerado.read_text(encoding='utf-8')).get('origem')
    return origem != hashlib.sha1(fonte.read_bytes()).hexdigest()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--vozes', required=True, help='pasta com os modelos Piper (.onnx)')
    ap.add_argument('--todas', action='store_true', help='regerar mesmo sem alterações')
    ap.add_argument('aulas', nargs='*', help='uc/aula, por exemplo algoritmia-programacao/a01-algoritmo')
    a = ap.parse_args()

    fontes = sorted(CONTEUDO.glob('*/roteiros/*.json'))
    if a.aulas:
        fontes = [f for f in fontes if f'{f.parent.parent.name}/{f.stem}' in a.aulas]
    elif not a.todas:
        fontes = [f for f in fontes if desatualizado(f)]
    if not fontes:
        print('Nada para gerar.')
    for f in fontes:
        gerar(f, a.vozes)


if __name__ == '__main__':
    main()
