import { Link, useParams, useSearchParams } from 'react-router-dom'
import { CURSO, nomeSemestre, ucPorId } from '../data/curso'
import { useProgresso } from '../lib/progresso'
import { resultadoUC, fmt } from '../lib/notas'
import { useConteudo } from '../lib/useUC'
import { progressoUC, proximoPasso } from '../lib/passos'
import { Carregando, Estado, Migalhas, Nota } from '../components/comum'
import NaoEncontrado from './NaoEncontrado'

export const configProva = (comp, questoes) => {
  const banco = questoes.filter((q) => comp.modulos.includes(q.m))
  const n = Math.min(comp.modulos.length >= 5 ? 20 : 12, banco.length)
  return { banco, n, minutos: Math.ceil(n * 1.5) }
}

const SEPARADORES = [
  ['aulas', 'Aulas'],
  ['avaliacao', 'Avaliação'],
  ['ficha', 'Ficha da UC'],
]

export default function UC() {
  const { ucId } = useParams()
  const uc = ucPorId(ucId)
  const [params, setParams] = useSearchParams()
  const conteudo = useConteudo(ucId)
  const { dados } = useProgresso()
  if (!uc) return <NaoEncontrado />

  const sep = params.get('s') || (uc.estagio ? 'avaliacao' : 'aulas')
  const r = resultadoUC(uc, dados)

  const pr = progressoUC(uc, conteudo, dados)
  const passo = proximoPasso(uc, conteudo, dados)

  return (
    <div>
      <div style={{ marginBottom: 16 }}>
        <Migalhas itens={[{ t: 'Plano de estudos', to: '/plano' }, { t: nomeSemestre(uc.ano, uc.semestre) }]} />
      </div>
      <header className="faixa-uc">
        <span className="sigla">{uc.sigla}</span>
        <h1>{uc.nome}</h1>
        <div className="meta">
          <Estado estado={r.estado} />
          <span>{uc.ects} ECTS</span>
          <span>{uc.horas} h de trabalho</span>
          {pr.total > 0 && <span className="num">{pr.feitas} de {pr.total} aulas · {pr.pct}%</span>}
        </div>
        {pr.total > 0 && <div className="barra" style={{ marginTop: 16, maxWidth: 420 }}><i style={{ width: `${pr.pct}%` }} /></div>}
      </header>

      {passo && (
        <section className="proximo" style={{ marginBottom: 32 }} aria-label="Próximo passo">
          <div>
            <p className="rot">{passo.rotulo}</p>
            <h2>{passo.titulo}</h2>
          </div>
          <Link className="btn primario" to={passo.to}>{passo.acao}</Link>
        </section>
      )}

      <div className="separadores" role="tablist">
        {SEPARADORES.filter(([id]) => !(uc.estagio && id === 'aulas')).map(([id, t]) => (
          <button key={id} role="tab" aria-selected={sep === id} onClick={() => setParams({ s: id }, { replace: true })}>{t}</button>
        ))}
      </div>

      {!conteudo ? <Carregando /> : sep === 'aulas' ? (
        <Aulas uc={uc} conteudo={conteudo} dados={dados} />
      ) : sep === 'avaliacao' ? (
        <Avaliacao uc={uc} conteudo={conteudo} r={r} />
      ) : (
        <Ficha uc={uc} />
      )}
    </div>
  )
}

function Aulas({ uc, conteudo, dados }) {
  if (conteudo.aulas.length === 0) {
    return (
      <div className="pilha">
        <p className="aviso info">
          As aulas desta UC ainda estão em preparação. Entretanto, o programa completo está no separador “Ficha da UC”.
        </p>
        {uc.modulos.map((m) => (
          <div key={m.n} className="modulo">
            <div className="modulo-cab" style={{ borderBottom: 0 }}>
              <span className="n">{m.n}</span>
              <div><h3>{m.titulo}</h3><p className="topicos">{m.topicos.join(' · ')}</p></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div>
      {uc.modulos.map((m) => {
        const aulas = conteudo.aulas.filter((a) => a.m === m.n)
        const nq = conteudo.questoes.filter((q) => q.m === m.n).length
        const quiz = dados.quizzes[`${uc.id}/m${m.n}`]
        const feitas = aulas.filter((a) => dados.aulas[`${uc.id}/${a.id}`]).length
        const completo = aulas.length > 0 && feitas === aulas.length
        const primeiraPorFazer = aulas.find((a) => !dados.aulas[`${uc.id}/${a.id}`])
        return (
          <section key={m.n} className={`modulo${completo ? ' completo' : ''}`}>
            <div className="modulo-cab">
              <span className="n">{m.n}</span>
              <div><h3>{m.titulo}</h3><p className="topicos">{m.topicos.join(' · ')}</p></div>
              {aulas.length > 0 && <span className="contagem">{feitas}/{aulas.length}</span>}
            </div>
            <ul className="lista-aulas">
              {aulas.map((a) => {
                const feita = !!dados.aulas[`${uc.id}/${a.id}`]
                const atual = a === primeiraPorFazer
                return (
                  <li key={a.id} className={feita ? 'feita' : atual ? 'atual' : undefined}>
                    <Link to={`/uc/${uc.id}/aula/${a.id}`}>
                      <span className={`visto${feita ? ' feito' : ''}`} aria-label={feita ? 'Concluída' : 'Por fazer'} role="img" />
                      <span className="t">{a.titulo}</span>
                      {atual && <span className="etiqueta uc">A seguir</span>}
                      {a.video && <span className="etiqueta">Vídeo</span>}
                      <span className="ter num">{a.min} min</span>
                    </Link>
                  </li>
                )
              })}
              {aulas.length === 0 && <li className="ter" style={{ padding: 12 }}>Aulas deste módulo em preparação.</li>}
            </ul>
            {nq > 0 && (
              <div className="modulo-rodape">
                <span className="sec">Quiz do módulo · {nq} questões</span>
                {quiz && <span className={`etiqueta`}>Melhor: {quiz.melhor}%</span>}
                <span className="espaco" />
                <Link className={`btn pequeno${completo && !quiz ? ' primario' : ''}`} to={`/uc/${uc.id}/quiz/${m.n}`}>{quiz ? 'Repetir quiz' : 'Fazer quiz'}</Link>
              </div>
            )}
          </section>
        )
      })}
    </div>
  )
}

function Avaliacao({ uc, conteudo, r }) {
  return (
    <div className="pilha-l">
      <p className="sec" style={{ maxWidth: '72ch' }}>
        Avaliação contínua, como na ficha da UC. Cada componente precisa de pelo menos {CURSO.minimoComponente} valores e a
        nota final, ponderada, de {CURSO.aprovacao.toLocaleString('pt-PT')}. Podes repetir as provas: fica registada a melhor nota.
      </p>
      <div className="tabela-envolve">
        <table className="pauta">
          <thead>
            <tr><th>Componente</th><th className="n">Peso</th><th>Formato</th><th className="n">Nota</th><th /></tr>
          </thead>
          <tbody>
            {r.comps.map((c) => {
              let formato, acao
              if (c.tipo === 'prova') {
                const cfg = configProva(c, conteudo.questoes)
                formato = cfg.n ? `${cfg.n} questões · ${cfg.minutos} min · módulos ${c.modulos.join(', ')}` : 'Banco de questões em preparação'
                acao = cfg.n > 0 && (
                  <Link className={`btn pequeno${c.nota == null ? ' primario' : ''}`} to={`/uc/${uc.id}/prova/${c.id}`}>
                    {c.nota == null ? 'Realizar prova' : 'Repetir'}
                  </Link>
                )
              } else {
                formato = conteudo.trabalhos?.[c.id] ? 'Enunciado e grelha de avaliação' : 'Autoavaliação por critérios'
                acao = (
                  <Link className={`btn pequeno${c.nota == null ? ' primario' : ''}`} to={`/uc/${uc.id}/trabalho/${c.id}`}>
                    {c.nota == null ? 'Abrir trabalho' : 'Rever'}
                  </Link>
                )
              }
              return (
                <tr key={c.id}>
                  <td style={{ fontWeight: 550 }}>{c.nome}</td>
                  <td className="n">{c.peso}%</td>
                  <td className="ter">{formato}</td>
                  <td className="n"><Nota valor={c.nota} /></td>
                  <td style={{ textAlign: 'right' }}>{acao}</td>
                </tr>
              )
            })}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Classificação final</td>
              <td className="n">
                <Nota valor={r.finalInteira} casas={0} />
                {r.final != null && <span className="ter"> ({fmt(r.final, 2)})</span>}
              </td>
              <td style={{ textAlign: 'right' }}><Estado estado={r.estado} /></td>
            </tr>
          </tfoot>
        </table>
      </div>
      {r.falhaMinimo && (
        <p className="aviso mau">Há uma componente abaixo de {CURSO.minimoComponente} valores. Repete-a para poderes ter aprovação.</p>
      )}
    </div>
  )
}

function Ficha({ uc }) {
  return (
    <div className="pilha-l" style={{ maxWidth: '80ch' }}>
      <dl className="ficha">
        <div><dt>Código</dt><dd className="mono">{uc.codigo}</dd></div>
        <div><dt>Ano / semestre</dt><dd>{uc.ano}.º / {uc.semestre}.º</dd></div>
        <div><dt>Créditos ECTS</dt><dd className="num">{uc.ects}</dd></div>
        <div><dt>Horas totais</dt><dd className="num">{uc.horas}</dd></div>
        <div><dt>Horas de contacto</dt><dd className="num">{uc.contacto}</dd></div>
        <div><dt>Área científica</dt><dd>{uc.area}</dd></div>
      </dl>

      <section className="pilha">
        <h2 style={{ fontSize: 'var(--t-lg)' }}>Resultados de aprendizagem</h2>
        <ol className="sec" style={{ paddingLeft: '1.4em', margin: 0 }}>
          {uc.objetivos.map((o) => <li key={o}>{o}</li>)}
        </ol>
      </section>

      {uc.prerequisitos.length > 0 && (
        <section className="pilha">
          <h2 style={{ fontSize: 'var(--t-lg)' }}>Pré-requisitos</h2>
          <ul className="sec" style={{ paddingLeft: '1.4em', margin: 0 }}>
            {uc.prerequisitos.map((o) => <li key={o}>{o}</li>)}
          </ul>
        </section>
      )}

      {uc.modulos.length > 0 && (
        <section className="pilha">
          <h2 style={{ fontSize: 'var(--t-lg)' }}>Programa</h2>
          <ol style={{ paddingLeft: '1.4em', margin: 0 }}>
            {uc.modulos.map((m) => (
              <li key={m.n} style={{ marginBottom: 8 }}>
                <strong style={{ fontWeight: 600 }}>{m.titulo}</strong>
                <div className="ter">{m.topicos.join(' · ')}</div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {uc.bibliografia.length > 0 && (
        <section className="pilha">
          <h2 style={{ fontSize: 'var(--t-lg)' }}>Bibliografia recomendada</h2>
          <ul className="sec" style={{ paddingLeft: '1.4em', margin: 0 }}>
            {uc.bibliografia.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </section>
      )}

      <p><a className="btn" href={`/fichas/${uc.ficha}`} target="_blank" rel="noreferrer">Abrir ficha oficial (PDF)</a></p>
    </div>
  )
}
