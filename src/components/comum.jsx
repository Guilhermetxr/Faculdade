import { Link } from 'react-router-dom'
import { estadoNota, fmt, ROTULO_ESTADO } from '../lib/notas'

export function Migalhas({ itens }) {
  return (
    <nav className="migalhas" aria-label="Localização">
      {itens.map((it, i) => (
        <span key={i} className="linha" style={{ gap: 8 }}>
          {i > 0 && <span aria-hidden>/</span>}
          {it.to ? <Link to={it.to}>{it.t}</Link> : <span>{it.t}</span>}
        </span>
      ))}
    </nav>
  )
}

export function Nota({ valor, casas = 1 }) {
  return <span className={`valor ${estadoNota(valor)}`}>{fmt(valor, casas)}</span>
}

export function Estado({ estado }) {
  return <span className={`estado ${estado}`}>{ROTULO_ESTADO[estado]}</span>
}

export function Fracao({ feitas, total }) {
  if (!total) return <span className="ter">—</span>
  return (
    <span className="fracao">
      <span className="trilho" aria-hidden><i style={{ width: `${(feitas / total) * 100}%` }} /></span>
      <span>{feitas}/{total}</span>
    </span>
  )
}

export function Carregando({ linhas = 3 }) {
  return (
    <div className="pilha" aria-busy="true" aria-label="A carregar">
      {Array.from({ length: linhas }, (_, i) => (
        <div key={i} className="esqueleto" style={{ width: `${90 - i * 15}%`, height: i === 0 ? 28 : 16 }} />
      ))}
    </div>
  )
}
