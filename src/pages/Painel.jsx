import { Link } from 'react-router-dom'
import { CURSO, UCS, corUC, nomeSemestre } from '../data/curso'
import { useProgresso } from '../lib/progresso'
import { resumoCurso, fmt, semestreAtual } from '../lib/notas'
import { progressoUC, proximoPasso } from '../lib/passos'
import { useConteudos } from '../lib/useUC'

const saudacao = () => {
  const h = new Date().getHours()
  return h < 6 ? 'Boa noite' : h < 13 ? 'Bom dia' : h < 20 ? 'Boa tarde' : 'Boa noite'
}

export default function Painel() {
  const { dados } = useProgresso()
  const conteudos = useConteudos(UCS.map((u) => u.id))
  const { ects, media } = resumoCurso(dados)
  const atual = semestreAtual(dados)

  // O próximo passo principal: a primeira UC do semestre (pela ordem do plano) que tem algo para fazer.
  let destaque = null
  for (const uc of atual.ucs) {
    const p = proximoPasso(uc, conteudos[uc.id], dados)
    if (p) { destaque = { uc, p }; break }
  }

  const totalAulas = Object.values(conteudos).reduce((s, c) => s + c.aulas.length, 0)
  const feitasTotal = UCS.reduce((s, uc) => s + progressoUC(uc, conteudos[uc.id], dados).feitas, 0)

  return (
    <div className="pilha-l">
      <header>
        <p className="ter">{nomeSemestre(atual.ano, atual.semestre)} · {CURSO.anoLetivo}</p>
        <h1 style={{ marginTop: 4 }}>{saudacao()}</h1>
        <p className="sec" style={{ marginTop: 8 }}><Link to="/rotina">Ver a rotina desta noite</Link></p>
      </header>

      {destaque ? (
        <section className="proximo" style={corUC(destaque.uc)} aria-label="Próximo passo">
          <div>
            <p className="rot">{destaque.p.rotulo}</p>
            <h2>{destaque.p.titulo}</h2>
            <p className="uc-nome">{destaque.uc.nome}</p>
          </div>
          <Link className="btn primario" to={destaque.p.to}>{destaque.p.acao}</Link>
        </section>
      ) : (
        Object.keys(conteudos).length > 0 && (
          <p className="aviso info">Fizeste tudo o que está disponível neste semestre. Os conteúdos das restantes UCs vão sendo acrescentados.</p>
        )
      )}

      <section>
        <h2 className="titulo-secao">As tuas cadeiras</h2>
        <div className="grelha-ucs">
          {atual.ucs.map((uc) => {
            const c = conteudos[uc.id]
            const pr = progressoUC(uc, c, dados)
            const p = proximoPasso(uc, c, dados)
            return (
              <Link key={uc.id} to={`/uc/${uc.id}`} className="cartao-uc" style={corUC(uc)}>
                <span className="sigla">{uc.sigla} · {uc.ects} ECTS</span>
                <h3>{uc.nome}</h3>
                {pr.total > 0 ? (
                  <div>
                    <div className="barra-rot"><span>{pr.feitas} de {pr.total} aulas</span><span>{pr.pct}%</span></div>
                    <div className="barra"><i style={{ width: `${pr.pct}%` }} /></div>
                  </div>
                ) : (
                  <p className="ter">Aulas em preparação</p>
                )}
                <p className="passo">
                  {p ? <>A seguir: <b>{p.titulo}</b></> : pr.total ? 'Tudo em dia' : 'Programa disponível na ficha'}
                </p>
              </Link>
            )
          })}
        </div>
      </section>

      <section>
        <h2 className="titulo-secao">O teu percurso</h2>
        <dl className="totais">
          <div><dt>Créditos obtidos</dt><dd>{ects}<small> / {CURSO.ects}</small></dd></div>
          <div><dt>Média do curso</dt><dd>{media == null ? '—' : fmt(media, 1)}<small> val.</small></dd></div>
          <div><dt>Aulas concluídas</dt><dd>{feitasTotal}<small> / {totalAulas}</small></dd></div>
        </dl>
        <p style={{ marginTop: 16 }}><Link to="/pauta">Ver a pauta com todas as notas</Link></p>
      </section>
    </div>
  )
}
