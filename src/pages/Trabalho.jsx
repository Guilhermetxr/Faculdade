import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { marked } from 'marked'
import { CURSO, ucPorId } from '../data/curso'
import { useProgresso } from '../lib/progresso'
import { estadoNota, fmt } from '../lib/notas'
import { useConteudo } from '../lib/useUC'
import { Carregando, Migalhas } from '../components/comum'
import NaoEncontrado from './NaoEncontrado'

// Grelha usada quando a UC ainda não tem enunciado próprio para o trabalho.
const GENERICO = {
  enunciado:
    'Realiza o trabalho prático pedido nas aulas desta UC. Quando terminares, avalia-te com honestidade em cada critério ' +
    'e deixa nas notas a ligação para o repositório ou ficheiro entregue.',
  criterios: [
    { t: 'Cumprimento dos requisitos do enunciado', peso: 40 },
    { t: 'Qualidade técnica e correção', peso: 30 },
    { t: 'Organização, clareza e documentação', peso: 15 },
    { t: 'Apresentação e defesa', peso: 15 },
  ],
}

const NIVEIS = [
  [0, 'Não feito'],
  [1, 'Muito insuficiente'],
  [2, 'Insuficiente'],
  [3, 'Suficiente'],
  [4, 'Bom'],
  [5, 'Muito bom'],
]

export default function Trabalho() {
  const { ucId, compId } = useParams()
  const uc = ucPorId(ucId)
  const conteudo = useConteudo(ucId)
  const { dados, definirComponente } = useProgresso()
  const comp = uc?.avaliacao.find((c) => c.id === compId && c.tipo === 'trabalho')
  const registado = dados.componentes[`${ucId}/${compId}`]

  const [niveis, setNiveis] = useState({})
  const [notas, setNotas] = useState('')
  const [estado, setEstado] = useState('editar') // editar | a-guardar | guardado | erro

  useEffect(() => {
    if (registado?.detalhe) {
      setNiveis(registado.detalhe.niveis || {})
      setNotas(registado.detalhe.notas || '')
    }
  }, [registado?.detalhe?.niveis]) // eslint-disable-line react-hooks/exhaustive-deps

  if (!uc || !comp) return <NaoEncontrado />
  if (!conteudo) return <Carregando />

  const t = conteudo.trabalhos?.[compId] || GENERICO
  const pesoTotal = t.criterios.reduce((s, c) => s + c.peso, 0)
  const completos = t.criterios.every((_, i) => niveis[i] != null)
  const nota = completos
    ? Math.round((t.criterios.reduce((s, c, i) => s + (niveis[i] / 5) * 20 * c.peso, 0) / pesoTotal) * 10) / 10
    : null

  async function guardar() {
    setEstado('a-guardar')
    try {
      await definirComponente(uc.id, comp.id, nota, { niveis, notas })
      setEstado('guardado')
    } catch {
      setEstado('erro')
    }
  }

  return (
    <div>
      <header className="cabecalho">
        <Migalhas itens={[{ t: uc.nome, to: `/uc/${uc.id}` }, { t: 'Avaliação', to: `/uc/${uc.id}?s=avaliacao` }]} />
        <h1>{t.titulo || comp.nome}</h1>
        <p className="ter">{comp.nome} · {comp.peso}% da nota final · mínimo {CURSO.minimoComponente} valores</p>
      </header>

      <div className="pilha-l">
        <section className="sebenta" dangerouslySetInnerHTML={{ __html: marked.parse(t.enunciado) }} />

        <section className="pilha" style={{ maxWidth: '80ch' }}>
          <h2 style={{ fontSize: 'var(--t-lg)' }}>Autoavaliação</h2>
          <p className="sec">
            Avalia cada critério de 0 a 5 quando o trabalho estiver concluído. A nota em valores é calculada pela grelha.
          </p>
          <div className="painel">
            {t.criterios.map((c, i) => (
              <div key={i} className="criterio">
                <div>
                  <div>{c.t}</div>
                  <div className="peso">
                    {c.peso}% {niveis[i] != null && `· ${NIVEIS[niveis[i]][1]}`}
                  </div>
                </div>
                <div className="niveis" role="group" aria-label={c.t}>
                  {NIVEIS.map(([v, rot]) => (
                    <button
                      key={v} title={rot} aria-pressed={niveis[i] === v}
                      onClick={() => { setNiveis((n) => ({ ...n, [i]: v })); setEstado('editar') }}
                    >{v}</button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="campo">
            <label htmlFor="notas">Notas e ligação para o que entregaste</label>
            <textarea
              id="notas" rows={3} value={notas}
              onChange={(e) => { setNotas(e.target.value); setEstado('editar') }}
              style={{ font: 'inherit', padding: 12, border: '1px solid var(--borda-forte)', borderRadius: 'var(--r1)', background: 'var(--superficie)', color: 'var(--texto)' }}
            />
          </div>

          <div className="linha">
            <span>
              Nota: <span className={`valor ${estadoNota(nota)}`} style={{ fontSize: 'var(--t-xl)' }}>{fmt(nota)}</span>
              <span className="ter"> valores</span>
            </span>
            <span className="espaco" />
            {!completos && <span className="ter">Falta avaliar {t.criterios.filter((_, i) => niveis[i] == null).length} critério(s)</span>}
            <button className="btn primario" disabled={!completos || estado === 'a-guardar'} onClick={guardar}>
              {estado === 'a-guardar' ? 'A lançar…' : 'Lançar nota na pauta'}
            </button>
          </div>
          {estado === 'guardado' && (
            <p className="aviso info" role="status">
              Nota lançada. <Link to={`/pauta?uc=${uc.id}`}>Ver na pauta</Link>
            </p>
          )}
          {estado === 'erro' && <p className="aviso mau" role="alert">Não foi possível guardar. Verifica a ligação e tenta de novo.</p>}
        </section>
      </div>
    </div>
  )
}
