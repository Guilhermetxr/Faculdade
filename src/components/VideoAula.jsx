import { useEffect, useRef, useState } from 'react'
import { marked } from 'marked'

// Videoaula: diapositivos sincronizados com uma narração em áudio.
// Ficheiros em public/videos/<uc>/<aula>/:
//   roteiro.json → { duracao, cenas: [{ inicio, fim, titulo, corpo (markdown), fala, legenda? }] }
//   narracao.mp3 → áudio completo (gerado por scripts/gerar-narracao.py)
// "legenda" é opcional: tradução mostrada por baixo (usada nas aulas de inglês).

const VELOCIDADES = [0.75, 1, 1.25, 1.5, 1.75]
// Usa os tempos de cada frase (cena.frases) ou, em roteiros antigos, divide a fala e estima quando cada uma é dita (proporcional ao número de caracteres).
function fraseAtual(cena, t) {
  if (cena.frases) {
    // tempos exatos de cada frase, gravados pelo gerador
    const k = cena.frases.findIndex(([, fim]) => t < fim)
    return k === -1 ? cena.frases.length - 1 : k
  }
  const frases = cena.fala.split(/(?<=[.!?:;])\s+/)
  const total = cena.fala.length
  const fimFala = cena.fim - 0.7 // o roteiro inclui a pausa entre cenas
  let acum = 0
  for (let k = 0; k < frases.length; k++) {
    acum += frases[k].length + 1
    if (t < cena.inicio + ((fimFala - cena.inicio) * acum) / total) return k
  }
  return frases.length - 1
}

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`

export default function VideoAula({ base }) {
  const [roteiro, setRoteiro] = useState(null)
  const [erro, setErro] = useState(false)
  const [t, setT] = useState(0)
  const [aTocar, setATocar] = useState(false)
  const [vel, setVel] = useState(1)
  const [legendas, setLegendas] = useState(true)
  const audio = useRef(null)
  const caixa = useRef(null)

  useEffect(() => {
    let vivo = true
    setRoteiro(null)
    setErro(false)
    fetch(`${base}/roteiro.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => vivo && setRoteiro(j))
      .catch(() => vivo && setErro(true))
    return () => { vivo = false }
  }, [base])

  useEffect(() => { if (audio.current) audio.current.playbackRate = vel }, [vel, roteiro])

  // Atalhos: espaço = tocar/pausar, ← → = cena anterior/seguinte.
  useEffect(() => {
    const h = (e) => {
      if (!caixa.current?.contains(document.activeElement) && document.activeElement !== document.body) return
      if (e.key === ' ') { e.preventDefault(); alternar() }
      if (e.key === 'ArrowRight') saltar(1)
      if (e.key === 'ArrowLeft') saltar(-1)
    }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  })

  if (erro) return null
  if (!roteiro) return <div className="video-aula"><div className="esqueleto" style={{ aspectRatio: '16 / 9', height: 'auto', borderRadius: 0 }} /></div>

  const cenas = roteiro.cenas
  let i = cenas.findIndex((c) => t >= c.inicio && t < c.fim)
  if (i < 0) i = t >= roteiro.duracao - 0.05 ? cenas.length - 1 : 0
  const cena = cenas[i]

  function alternar() {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play()
    else a.pause()
  }
  function irPara(seg) {
    audio.current.currentTime = seg
    setT(seg)
  }
  function saltar(d) {
    const j = Math.min(cenas.length - 1, Math.max(0, i + d))
    irPara(cenas[j].inicio + 0.01)
  }
  function ecraInteiro() {
    if (document.fullscreenElement) document.exitFullscreen()
    else caixa.current?.requestFullscreen?.()
  }

  return (
    <div className="video-aula" ref={caixa}>
      <div className="palco" onClick={alternar} role="presentation">
        <div key={i} className="diapositivo">
          <span className="diap-n">{i + 1} / {cenas.length}</span>
          {cena.titulo && <h2>{cena.titulo}</h2>}
          {cena.corpo && <div className="diap-corpo" dangerouslySetInnerHTML={{ __html: marked.parse(cena.corpo) }} />}
        </div>
        {!aTocar && t === 0 && (
          <div className="sobreposicao">
            <span className="botao-play" aria-hidden>▶</span>
            <span>Ver videoaula · {mmss(roteiro.duracao)}</span>
          </div>
        )}
        {!aTocar && t > 0 && <span className="pausado">Em pausa · clica para continuar</span>}
        {legendas && aTocar && (
          <div className="legendas">
            {(() => {
              const k = fraseAtual(cena, t)
              const frase = cena.fala.split(/(?<=[.!?:;])\s+/)[k]
              const trad = cena.legenda?.split(/(?<=[.!?:;])\s+/)
              return (
                <>
                  <p>{frase}</p>
                  {trad && <p className="traducao">{trad[Math.min(k, trad.length - 1)]}</p>}
                </>
              )
            })()}
          </div>
        )}
      </div>

      <div className="controlos">
        <button className="btn pequeno" onClick={alternar} aria-label={aTocar ? 'Pausar' : 'Tocar'} style={{ minWidth: 76 }}>
          {aTocar ? 'Pausa' : 'Tocar'}
        </button>
        <button className="btn pequeno fantasma" onClick={() => saltar(-1)} aria-label="Diapositivo anterior">‹</button>
        <button className="btn pequeno fantasma" onClick={() => saltar(1)} aria-label="Diapositivo seguinte">›</button>
        <span className="tempo num">{mmss(t)} / {mmss(roteiro.duracao)}</span>
        <input
          className="progresso" type="range" min={0} max={roteiro.duracao} step={0.1} value={t}
          onChange={(e) => irPara(Number(e.target.value))} aria-label="Posição"
          style={{ '--p': `${(t / roteiro.duracao) * 100}%` }}
        />
        <button className="btn pequeno fantasma" onClick={() => setVel(VELOCIDADES[(VELOCIDADES.indexOf(vel) + 1) % VELOCIDADES.length])} aria-label="Velocidade">
          {String(vel).replace('.', ',')}×
        </button>
        <button className="btn pequeno fantasma" aria-pressed={legendas} onClick={() => setLegendas(!legendas)}>Legendas</button>
        <button className="btn pequeno fantasma" onClick={ecraInteiro}>Ecrã inteiro</button>
      </div>

      <audio
        ref={audio} src={`${base}/narracao.mp3`} preload="metadata"
        onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
        onPlay={() => setATocar(true)} onPause={() => setATocar(false)} onEnded={() => setATocar(false)}
      />
    </div>
  )
}
