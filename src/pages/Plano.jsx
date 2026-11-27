import { Link } from 'react-router-dom'
import { CURSO, SEMESTRES, corUC, nomeSemestre } from '../data/curso'
import { temConteudo } from '../content'

export default function Plano() {
  return (
    <div>
      <header className="cabecalho">
        <p className="ter">{CURSO.instituicao} · {CURSO.escola}</p>
        <h1>Plano de estudos</h1>
        <p className="sec">
          {CURSO.nome}, {CURSO.ects} ECTS em 4 semestres. Aprovação com {fmtV(CURSO.aprovacao)} valores e mínimo de {CURSO.minimoComponente} valores em cada componente.
        </p>
      </header>

      <div className="pilha-l">
        {SEMESTRES.map((s) => {
          const ects = s.ucs.reduce((t, u) => t + u.ects, 0)
          return (
            <section key={`${s.ano}-${s.semestre}`}>
              <h2 style={{ fontSize: 'var(--t-lg)', marginBottom: 12 }}>{nomeSemestre(s.ano, s.semestre)}</h2>
              <div className="tabela-envolve">
                <table className="pauta">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Unidade curricular</th>
                      <th>Área científica</th>
                      <th className="n">Horas</th>
                      <th className="n">ECTS</th>
                      <th>Conteúdos</th>
                    </tr>
                  </thead>
                  <tbody>
                    {s.ucs.map((uc) => (
                      <tr key={uc.id}>
                        <td className="mono ter">{uc.codigo}</td>
                        <td className="uc-nome"><Link to={`/uc/${uc.id}`} style={corUC(uc)}><span className="ponto" aria-hidden />{uc.nome}</Link></td>
                        <td className="sec">{uc.area}</td>
                        <td className="n">{uc.horas}</td>
                        <td className="n">{uc.ects}</td>
                        <td className="ter">{uc.estagio ? 'Em contexto de trabalho' : temConteudo(uc.id) ? 'Disponíveis' : 'Em preparação'}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colSpan={4}>Total do semestre</td>
                      <td className="n">{ects}</td>
                      <td />
                    </tr>
                  </tfoot>
                </table>
              </div>
            </section>
          )
        })}
      </div>
    </div>
  )
}

const fmtV = (n) => n.toLocaleString('pt-PT')
