import { Link } from 'react-router-dom'
import { CURSO, SEMESTRES, UCS, nomeSemestre } from '../data/curso'
import { useProgresso } from '../lib/progresso'
import { resultadoUC, resumoCurso, fmt } from '../lib/notas'
import { aulasFeitas, useConteudos } from '../lib/useUC'
import { Estado, Fracao, Nota } from '../components/comum'

export default function Painel() {
  const { dados } = useProgresso()
  const conteudos = useConteudos(UCS.map((u) => u.id))
  const { ects, media } = resumoCurso(dados)

  // Semestre corrente: o primeiro com alguma UC ainda não aprovada.
  const atual = SEMESTRES.find((s) => s.ucs.some((uc) => resultadoUC(uc, dados).estado !== 'aprovado')) || SEMESTRES[0]

  // Próxima aula: a primeira não concluída, seguindo a ordem do plano.
  let proxima = null
  for (const uc of UCS) {
    const c = conteudos[uc.id]
    const a = c?.aulas.find((x) => !dados.aulas[`${uc.id}/${x.id}`])
    if (a) { proxima = { uc, aula: a, pos: c.aulas.indexOf(a) + 1, total: c.aulas.length }; break }
  }

  const totalAulas = Object.values(conteudos).reduce((s, c) => s + c.aulas.length, 0)
  const feitasTotal = UCS.reduce((s, uc) => s + aulasFeitas(uc.id, conteudos[uc.id]?.aulas || [], dados), 0)

  return (
    <div className="pilha-l">
      <header className="cabecalho" style={{ marginBottom: 0 }}>
        <p className="ter">{CURSO.escola}</p>
        <h1>Painel</h1>
      </header>

      <dl className="totais">
        <div><dt>Créditos obtidos</dt><dd>{ects}<small> / {CURSO.ects} ECTS</small></dd></div>
        <div><dt>Média do curso</dt><dd>{media == null ? '—' : fmt(media, 2)}<small> valores</small></dd></div>
        <div><dt>Aulas concluídas</dt><dd>{feitasTotal}<small> / {totalAulas}</small></dd></div>
      </dl>

      {proxima ? (
        <section className="continuar" aria-label="Continuar a estudar">
          <div>
            <p className="rot">
              {proxima.uc.nome} · aula {proxima.pos} de {proxima.total}
            </p>
            <h2>{proxima.aula.titulo}</h2>
          </div>
          <Link className="btn primario" to={`/uc/${proxima.uc.id}/aula/${proxima.aula.id}`}>Continuar aula</Link>
        </section>
      ) : (
        totalAulas > 0 && <p className="aviso info">Concluíste todas as aulas disponíveis. Os conteúdos das restantes UCs vão sendo acrescentados.</p>
      )}

      <section>
        <div className="linha" style={{ marginBottom: 12 }}>
          <h2 style={{ fontSize: 'var(--t-lg)' }}>{nomeSemestre(atual.ano, atual.semestre)}</h2>
          <span className="espaco" />
          <Link to="/pauta" className="btn pequeno fantasma">Ver pauta completa</Link>
        </div>
        <div className="tabela-envolve">
          <table className="pauta">
            <thead>
              <tr>
                <th>Unidade curricular</th>
                <th className="n">ECTS</th>
                <th>Aulas</th>
                <th>Avaliação</th>
                <th className="n">Nota</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {atual.ucs.map((uc) => {
                const r = resultadoUC(uc, dados)
                const aulas = conteudos[uc.id]?.aulas || []
                return (
                  <tr key={uc.id}>
                    <td className="uc-nome"><Link to={`/uc/${uc.id}`}>{uc.nome}</Link></td>
                    <td className="n">{uc.ects}</td>
                    <td><Fracao feitas={aulasFeitas(uc.id, aulas, dados)} total={aulas.length} /></td>
                    <td className="ter num">
                      {r.comps.filter((c) => c.nota != null).length} de {r.comps.length} lançadas
                    </td>
                    <td className="n"><Nota valor={r.finalInteira} casas={0} /></td>
                    <td><Estado estado={r.estado} /></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
