import { Link, useLocation } from 'react-router-dom'
import { CURSO, SEMESTRES, corUC, nomeSemestre } from '../data/curso'
import { useProgresso } from '../lib/progresso'
import { resultadoUC, resumoCurso, fmt } from '../lib/notas'
import { Estado, Nota } from '../components/comum'

export default function Pauta() {
  const { dados } = useProgresso()
  const realce = new URLSearchParams(useLocation().search).get('uc')
  const { ects, media } = resumoCurso(dados)

  return (
    <div>
      <header className="cabecalho">
        <h1>Pauta</h1>
        <p className="sec">
          Classificação final de cada UC, arredondada às unidades. Média ponderada pelos ECTS das UCs aprovadas.
        </p>
      </header>

      <dl className="totais" style={{ marginBottom: 32 }}>
        <div><dt>Créditos obtidos</dt><dd>{ects}<small> / {CURSO.ects} ECTS</small></dd></div>
        <div><dt>Média</dt><dd>{media == null ? '—' : fmt(media, 2)}<small> valores</small></dd></div>
      </dl>

      <div className="pilha-l">
        {SEMESTRES.map((s) => (
          <section key={`${s.ano}-${s.semestre}`}>
            <h2 style={{ fontSize: 'var(--t-lg)', marginBottom: 12 }}>{nomeSemestre(s.ano, s.semestre)}</h2>
            <div className="tabela-envolve">
              <table className="pauta">
                <thead>
                  <tr>
                    <th>Unidade curricular</th>
                    <th>Componentes (peso)</th>
                    <th className="n">Final</th>
                    <th className="n">ECTS</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {s.ucs.map((uc) => {
                    const r = resultadoUC(uc, dados)
                    return (
                      <tr key={uc.id} className={realce === uc.id ? 'realce' : undefined}>
                        <td className="uc-nome"><Link to={`/uc/${uc.id}`} style={corUC(uc)}><span className="ponto" aria-hidden />{uc.nome}</Link></td>
                        <td className="ter">
                          {r.comps.map((c, i) => (
                            <span key={c.id}>
                              {i > 0 && ' · '}
                              {c.nome} ({c.peso}%) <Nota valor={c.nota} />
                            </span>
                          ))}
                        </td>
                        <td className="n">
                          <Nota valor={r.finalInteira} casas={0} />
                          {r.final != null && <span className="ter"> ({fmt(r.final, 2)})</span>}
                        </td>
                        <td className="n">{uc.ects}</td>
                        <td><Estado estado={r.estado} /></td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
