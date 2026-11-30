import { useEffect, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { signOut } from 'firebase/auth'
import { auth } from './firebase'
import { useProgresso } from './lib/progresso'
import { CURSO, SEMESTRES, corUC, nomeSemestre, ucPorId } from './data/curso'
import { semestreAtual } from './lib/notas'
import Entrar from './pages/Entrar'
import Painel from './pages/Painel'
import Plano from './pages/Plano'
import Rotina from './pages/Rotina'
import UC from './pages/UC'
import Aula from './pages/Aula'
import Prova from './pages/Prova'
import Trabalho from './pages/Trabalho'
import Pauta from './pages/Pauta'
import NaoEncontrado from './pages/NaoEncontrado'

export default function App() {
  const { user, erro, dados } = useProgresso()
  const [menu, setMenu] = useState(false)
  const local = useLocation()
  // Nas páginas de uma UC, toda a área principal assume a cor dessa UC.
  const ucDaRota = ucPorId(local.pathname.match(/^\/uc\/([^/]+)/)?.[1])

  useEffect(() => {
    setMenu(false)
    window.scrollTo(0, 0)
  }, [local.pathname])

  if (user === undefined) return <div className="entrar"><div className="esqueleto" style={{ width: 160 }} /></div>
  if (!user) return <Entrar />

  return (
    <div className={`app${menu ? ' menu-aberto' : ''}`}>
      <aside className="lateral" aria-label="Navegação">
        <div className="marca">
          <strong>{CURSO.nome}</strong>
          <span>EsACT Mirandela · {CURSO.anoLetivo}</span>
        </div>
        <nav className="nav">
          <NavLink to="/" end>Painel</NavLink>
          <NavLink to="/rotina">Rotina de estudo</NavLink>
          <NavLink to="/plano">Plano de estudos</NavLink>
          <NavLink to="/pauta">Pauta</NavLink>
          {(() => {
            const atual = semestreAtual(dados)
            const link = (uc) => (
              <NavLink key={uc.id} to={`/uc/${uc.id}`} style={corUC(uc)}>
                <span className="ponto" aria-hidden />
                <span>{uc.nome}</span>
              </NavLink>
            )
            return (
              <>
                <span className="grupo">Este semestre</span>
                {atual.ucs.map(link)}
                {SEMESTRES.filter((s) => s !== atual).map((s) => (
                  <details key={`${s.ano}-${s.semestre}`}>
                    <summary>{nomeSemestre(s.ano, s.semestre)}</summary>
                    {s.ucs.map(link)}
                  </details>
                ))}
              </>
            )
          })()}
        </nav>
        <div className="lateral-rodape">
          <div>{user.email}</div>
          <button className="btn pequeno fantasma" onClick={() => signOut(auth)}>Terminar sessão</button>
        </div>
      </aside>

      <div>
        <header className="topo-movel">
          <button className="btn pequeno" onClick={() => setMenu(true)} aria-expanded={menu}>Menu</button>
          <strong>{CURSO.nome}</strong>
        </header>
        {menu && <button className="visualmente-oculto" onClick={() => setMenu(false)}>Fechar menu</button>}
        <main className="principal" style={ucDaRota ? corUC(ucDaRota) : undefined} onClick={() => menu && setMenu(false)}>
          {erro && (
            <p className="aviso mau" style={{ marginBottom: 24 }}>
              Não foi possível ler o teu progresso no Firebase ({erro.code}). Confirma que as regras do Firestore estão publicadas
              e volta a carregar a página.
            </p>
          )}
          <Routes>
            <Route path="/" element={<Painel />} />
            <Route path="/plano" element={<Plano />} />
            <Route path="/rotina" element={<Rotina />} />
            <Route path="/pauta" element={<Pauta />} />
            <Route path="/uc/:ucId" element={<UC />} />
            <Route path="/uc/:ucId/aula/:aulaId" element={<Aula />} />
            <Route path="/uc/:ucId/quiz/:modulo" element={<Prova modo="quiz" />} />
            <Route path="/uc/:ucId/prova/:compId" element={<Prova modo="prova" />} />
            <Route path="/uc/:ucId/trabalho/:compId" element={<Trabalho />} />
            <Route path="*" element={<NaoEncontrado />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
