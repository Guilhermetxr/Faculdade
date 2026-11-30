import { useState } from 'react'
import { Link } from 'react-router-dom'
import { UCS, corUC, nomeSemestre } from '../data/curso'
import { NOITE, PLANOS, planoGenerico, DIAS, SABADO, DOMINGO, PRINCIPIOS, RITMO } from '../data/rotina'
import { useProgresso } from '../lib/progresso'
import { semestreAtual } from '../lib/notas'
import { proximoPasso } from '../lib/passos'
import { useConteudos } from '../lib/useUC'

const ucPorId = (id) => UCS.find((u) => u.id === id)
const minutos = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m }
// Entre a meia-noite e as 5h ainda conta como a noite anterior.
const hojeId = (d) => DIAS[((d.getHours() < 5 ? d.getDay() - 1 : d.getDay()) + 6) % 7].id

export default function Rotina() {
  const { dados } = useProgresso()
  const atual = semestreAtual(dados)
  const conteudos = useConteudos(atual.ucs.map((u) => u.id))
  const plano = PLANOS[`${atual.ano}-${atual.semestre}`] || planoGenerico(atual.ucs.map((u) => u.id))

  const agora = new Date()
  const hojeReal = hojeId(agora)
  const [hoje, setDia] = useState(hojeReal)
  const ehHoje = hoje === hojeReal
  const noite = plano[hoje]
  const nomeDia = DIAS.find((d) => d.id === hoje).nome
  const t = agora.getHours() * 60 + agora.getMinutes()

  const quem = (bloco) => (bloco === 'b1' || bloco === 'b2' || bloco === 'b3' ? noite?.[bloco] : null)

  return (
    <div className="pilha-l">
      <header className="cabecalho">
        <p className="ter">{nomeSemestre(atual.ano, atual.semestre)}</p>
        <h1>Rotina de estudo</h1>
        <p className="sec">Noites a partir das 19:30, de segunda a sexta, com o sábado de manhã para rever. {RITMO}</p>
      </header>

      <section aria-labelledby="t-hoje">
        <h2 id="t-hoje" className="titulo-secao">{ehHoje ? (noite ? `Esta noite · ${nomeDia}` : nomeDia) : `${nomeDia} à noite`}</h2>
        {noite ? (
          <ol className="noite">
            {NOITE.map((b) => {
              const ucId = quem(b.tipo)
              const uc = ucId && ucId !== 'revisao' ? ucPorId(ucId) : null
              const passo = uc ? proximoPasso(uc, conteudos[uc.id], dados) : null
              const ativo = ehHoje && t >= minutos(b.ini) && t < minutos(b.fim)
              return (
                <li key={b.ini} className={`bloco ${b.tipo}${ativo ? ' agora' : ''}`} style={uc ? corUC(uc) : undefined}>
                  <span className="hora mono">{b.ini}</span>
                  <div>
                    <p className="nome">
                      {b.nome}{ativo && <span className="etiqueta-agora">agora</span>}
                    </p>
                    {uc && <p className="uc-nome"><span className="ponto" aria-hidden />{uc.nome}</p>}
                    {ucId === 'revisao' && <p className="uc-nome">Revisão leve da semana: relê os teus resumos do fecho</p>}
                    <p className="como">{b.como}</p>
                    {passo && b.tipo === 'b1' && ehHoje && (
                      <Link className="btn primario" to={passo.to}>{passo.acao}: {passo.titulo}</Link>
                    )}
                  </div>
                </li>
              )
            })}
          </ol>
        ) : hoje === 'sab' ? (
          <div className="caixa-dia">
            <p className="nome">{SABADO.titulo} · <span className="mono">{SABADO.horario}</span></p>
            <ol>{SABADO.passos.map((p) => <li key={p}>{p}</li>)}</ol>
          </div>
        ) : (
          <div className="caixa-dia">
            <p className="nome">{DOMINGO.titulo}</p>
            <p className="sec">{DOMINGO.texto}</p>
          </div>
        )}
      </section>

      <section aria-labelledby="t-semana">
        <h2 id="t-semana" className="titulo-secao">A semana</h2>
        <p className="sec" style={{ marginTop: -8, marginBottom: 16 }}>Toca num dia para ver essa noite em cima.{!ehHoje && <> <button type="button" className="dia ligacao" onClick={() => setDia(hojeReal)}>Voltar a hoje</button></>}</p>
        <div className="tabela-envolve">
          <table className="pauta semana">
            <thead>
              <tr>
                <th>Dia</th>
                <th>19:45 · Aprender</th>
                <th>20:50 · Praticar</th>
                <th>21:50 · Leve</th>
              </tr>
            </thead>
            <tbody>
              {DIAS.slice(0, 5).map((d) => (
                <tr key={d.id} className={d.id === hoje ? 'hoje' : undefined}>
                  <td><button type="button" className="dia" aria-pressed={d.id === hoje} onClick={() => setDia(d.id)}>{d.nome}</button></td>
                  {['b1', 'b2', 'b3'].map((k) => {
                    const id = plano[d.id][k]
                    const uc = ucPorId(id)
                    return (
                      <td key={k} className="uc-nome">
                        {uc ? <Link to={`/uc/${uc.id}`} style={corUC(uc)}><span className="ponto" aria-hidden />{uc.sigla || uc.nome}</Link> : <span className="ter">Revisão</span>}
                      </td>
                    )
                  })}
                </tr>
              ))}
              <tr className={hoje === 'sab' ? 'hoje' : undefined}>
                <td><button type="button" className="dia" aria-pressed={hoje === 'sab'} onClick={() => setDia('sab')}>Sábado</button></td>
                <td colSpan={3} className="sec">{SABADO.horario} · quizzes da semana e trabalho prático</td>
              </tr>
              <tr className={hoje === 'dom' ? 'hoje' : undefined}>
                <td><button type="button" className="dia" aria-pressed={hoje === 'dom'} onClick={() => setDia('dom')}>Domingo</button></td>
                <td colSpan={3} className="ter">Descanso</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="t-principios">
        <h2 id="t-principios" className="titulo-secao">Porque é que a rotina é assim</h2>
        <dl className="principios">
          {PRINCIPIOS.map((p) => (
            <div key={p.t}><dt>{p.t}</dt><dd>{p.d}</dd></div>
          ))}
        </dl>
      </section>
    </div>
  )
}
