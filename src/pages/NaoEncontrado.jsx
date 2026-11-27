import { Link } from 'react-router-dom'

export default function NaoEncontrado() {
  return (
    <div className="pilha">
      <h1>Página não encontrada</h1>
      <p className="sec">Esta ligação não corresponde a nenhuma UC, aula ou prova.</p>
      <Link className="btn" to="/">Voltar ao painel</Link>
    </div>
  )
}
