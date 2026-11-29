# Plataforma de estudo · CTeSP em Informática (EsACT Mirandela)

Plataforma pessoal com o plano de estudos do CTeSP em Informática (2026/2027): aulas por módulo, quizzes, provas cronometradas, trabalhos com grelha de avaliação e pauta com notas de 0 a 20. O progresso fica guardado no Firebase (Auth + Firestore).

## Correr no computador

```bash
npm install
npm run dev            # abre em http://localhost:5173
```

Modo de demonstração sem Firebase (dados em memória, só em desenvolvimento):

```bash
VITE_DEMO=1 npm run dev
```

## Publicar no Firebase

Uma única vez:

```bash
npx firebase-tools login
```

Publicar as regras do Firestore (obrigatório antes do primeiro uso) e o site:

```bash
npx firebase-tools deploy --only firestore:rules
npm run build && npx firebase-tools deploy --only hosting
```

O site fica em https://faculdade-c1515.web.app

Depois de criares a tua conta na plataforma, desativa a criação de novas contas em
Firebase Console → Authentication → Settings → User actions → desmarcar "Enable create (sign-up)".

## Estrutura

| Caminho | Conteúdo |
|---|---|
| `src/data/curso.js` | Plano de estudos: UCs, módulos, avaliação (a partir das fichas ECTS) |
| `src/content/<uc>/index.js` | Lista de aulas, banco de questões e enunciados de trabalhos de cada UC |
| `src/content/<uc>/aulas/*.md` | Texto das aulas (Markdown) |
| `src/content/<uc>/roteiros/*.json` | Roteiros das videoaulas (diapositivos + fala) |
| `public/videos/<uc>/<aula>/` | Narração gerada (`narracao.mp3`) e roteiro com tempos |
| `public/fichas/` | Fichas ECTS oficiais em PDF |
| `firestore.rules` | Cada utilizador só acede ao seu próprio progresso |
| `docs/design.md` | Decisões visuais |

### Acrescentar conteúdos a uma UC

1. Criar `src/content/<id-da-uc>/index.js` (ver o de `algoritmia-programacao` como modelo).
2. Escrever cada aula em `src/content/<id-da-uc>/aulas/<id-da-aula>.md`.
3. Cada questão: `{ m: módulo, p: 'pergunta', o: ['certa', 'errada', …], c: 0, e: 'explicação' }`. A ordem das opções é baralhada em cada tentativa.

## Videoaulas

Cada videoaula é um roteiro (`src/content/<uc>/roteiros/<aula>.json`: diapositivos + texto narrado). A narração é gerada localmente com o Piper (voz portuguesa):

```bash
python -m venv .venv && .venv/bin/pip install piper-tts
mkdir -p vozes && cd vozes
U=https://huggingface.co/rhasspy/piper-voices/resolve/main
curl -L "$U/pt/pt_PT/tug%C3%A3o/medium/pt_PT-tug%C3%A3o-medium.onnx" -o pt_PT-tugao-medium.onnx
curl -L "$U/pt/pt_PT/tug%C3%A3o/medium/pt_PT-tug%C3%A3o-medium.onnx.json" -o pt_PT-tugao-medium.onnx.json
curl -L "$U/en/en_US/lessac/medium/en_US-lessac-medium.onnx" -O          # voz inglesa (Inglês Técnico)
curl -L "$U/en/en_US/lessac/medium/en_US-lessac-medium.onnx.json" -O
cd .. && .venv/bin/python scripts/gerar-narracao.py --vozes vozes
```

Só os roteiros alterados são regerados. Na lista de aulas do `index.js`, a aula leva `video: true`.

Cada frase é sintetizada à parte e o `roteiro.json` gerado guarda o início e o fim de cada uma (`frases`), por isso as legendas ficam certas.

Campos opcionais no roteiro: `voz` e `ritmo` (no topo ou por cena; `ritmo` > 1 fala mais devagar) e `legenda` por cena (tradução, uma frase por cada frase da fala). As aulas de Inglês Técnico usam a voz inglesa a ritmo 1,15 com a legenda em português, e cenas de apoio com a voz portuguesa.

## Avaliação

- Provas: questões sorteadas do banco dos módulos indicados; 1,5 min por questão; fica registada a melhor nota.
- Trabalhos: autoavaliação por critérios (0–5), convertida em valores.
- Aprovação: nota final ≥ 9,5 e todas as componentes ≥ 7, como nas fichas.
