import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { marked } from 'marked'
import { CURSO, ucPorId } from '../data/curso'
import { prepararQuestoes } from '../content'
import { useProgresso } from '../lib/progresso'
import { estadoNota, fmt } from '../lib/notas'
import { useConteudo } from '../lib/useUC'
import { Carregando, Migalhas } from '../components/comum'
import { configProva } from './UC'
import NaoEncontrado from './NaoEncontrado'

const LETRAS = 'ABCDEFG'
const md = (t) => ({ __html: marked.parse(t) })
const mdLinha = (t) => ({ __html: marked.parseInline(t) })

// modo "quiz": formativo, correção imediata a cada questão, não conta para a nota.
// modo "prova": cronometrada, correção só no fim, a nota vai para a pauta.
export default function Prova({ modo }) {
  const { ucId, compId, modulo } = useParams()
  const uc = ucPorId(ucId)
  const conteudo = useConteudo(ucId)
  if (!uc) return <NaoEncontrado />
  if (!conteudo) return <Carregando />

  let titulo, banco, n, minutos
  if (modo === 'quiz') {
    const m = uc.modulos.find((x) => x.n === Number(modulo))
    if (!m) return <NaoEncontrado />
    titulo = `Quiz · Módulo ${m.n}: ${m.titulo}`
    banco = conteudo.questoes.filter((q) => q.m === m.n)
    n = banco.length
  } else {
    const comp = uc.avaliacao.find((c) => c.id === compId && c.tipo === 'prova')
    if (!comp) return <NaoEncontrado />
    titulo = comp.nome
    ;({ banco, n, minutos } = configProva(comp, conteudo.questoes))
  }
  if (!n) return <NaoEncontrado />

  return <Sessao key={`${modo}-${compId || modulo}`} {...{ uc, modo, titulo, banco, n, minutos, compId, modulo: Number(modulo) }} />
}

function Sessao({ uc, modo, titulo, banco, n, minutos, compId, modulo }) {
  const { registarQuiz, registarComponente } = useProgresso()
  const [ronda, setRonda] = useState(0)
  // Sorteio só muda quando se recomeça (ronda), nunca a meio de uma tentativa.
  const questoes = useMemo(() => prepararQuestoes(banco, n), [ronda]) // eslint-disable-line react-hooks/exhaustive-deps
  const [respostas, setRespostas] = useState({})
  const [iniciada, setIniciada] = useState(modo === 'quiz')
  const [resultado, setResultado] = useState(null)
  const [aGuardar, setAGuardar] = useState(false)
  const [erroGuardar, setErroGuardar] = useState(false)
  const [restante, setRestante] = useState(minutos * 60)
  const fim = useRef(null)

  // Relógio da prova.
  useEffect(() => {
    if (modo !== 'prova' || !iniciada || resultado) return
    fim.current = Date.now() + restante * 1000
    const t = setInterval(() => setRestante(Math.max(0, Math.round((fim.current - Date.now()) / 1000))), 500)
    return () => clearInterval(t)
  }, [iniciada, resultado]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (modo === 'prova' && iniciada && !resultado && restante === 0) entregar()
  }, [restante]) // eslint-disable-line react-hooks/exhaustive-deps

  // Aviso ao sair a meio de uma prova.
  useEffect(() => {
    if (modo !== 'prova' || !iniciada || resultado) return
    const h = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', h)
    return () => window.removeEventListener('beforeunload', h)
  }, [modo, iniciada, resultado])

  const respondidas = Object.keys(respostas).length
  const certas = questoes.filter((q, i) => respostas[i] === q.c).length

  async function entregar() {
    const nota = Math.round((certas / questoes.length) * 200) / 10
    const pct = Math.round((certas / questoes.length) * 100)
    const registo = questoes.map((q, i) => ({ p: q.p.slice(0, 120), certa: respostas[i] === q.c }))
    setResultado({ nota, pct })
    window.scrollTo({ top: 0 })
    setAGuardar(true)
    setErroGuardar(false)
    try {
      if (modo === 'quiz') await registarQuiz(uc.id, modulo, pct, registo)
      else {
        const r = await registarComponente(uc.id, compId, nota, { certas, total: questoes.length })
        setResultado({ nota, pct, ...r })
      }
    } catch {
      setErroGuardar(true)
    } finally {
      setAGuardar(false)
    }
  }

  function recomecar() {
    setRonda((r) => r + 1)
    setRespostas({})
    setResultado(null)
    setRestante(minutos * 60)
    setIniciada(modo === 'quiz')
    window.scrollTo(0, 0)
  }

  const migalhas = <Migalhas itens={[{ t: uc.nome, to: `/uc/${uc.id}` }, { t: modo === 'quiz' ? 'Aulas' : 'Avaliação', to: `/uc/${uc.id}?s=${modo === 'quiz' ? 'aulas' : 'avaliacao'}` }]} />

  if (!iniciada) {
    return (
      <div>
        <header className="cabecalho">{migalhas}<h1>{titulo}</h1></header>
        <div className="pilha" style={{ maxWidth: '64ch' }}>
          <dl className="ficha">
            <div><dt>Questões</dt><dd className="num">{n}</dd></div>
            <div><dt>Duração</dt><dd className="num">{minutos} min</dd></div>
            <div><dt>Cotação</dt><dd>0 a 20 valores</dd></div>
            <div><dt>Mínimo</dt><dd className="num">{CURSO.minimoComponente} valores</dd></div>
          </dl>
          <p className="sec">
            As questões são sorteadas do banco da UC, por isso cada tentativa é diferente. Só vês a correção no fim. Quando o
            tempo acabar, a prova é entregue automaticamente com as respostas que tiveres dado.
          </p>
          <div className="linha">
            <button className="btn primario" onClick={() => setIniciada(true)}>Começar prova</button>
            <Link className="btn fantasma" to={`/uc/${uc.id}?s=avaliacao`}>Voltar</Link>
          </div>
        </div>
      </div>
    )
  }

  const corrigir = modo === 'quiz' || !!resultado

  return (
    <div>
      <header className="cabecalho" style={{ marginBottom: 16 }}>{migalhas}<h1>{titulo}</h1></header>

      {resultado && (
        <section className="lancamento" aria-live="polite">
          <p className={`nota-grande ${estadoNota(resultado.nota)}`}>
            {modo === 'quiz' ? `${resultado.pct}%` : fmt(resultado.nota)}
            {modo === 'prova' && <small>valores</small>}
          </p>
          <div className="pilha">
            <p>
              <strong>{certas} de {questoes.length}</strong> respostas certas.{' '}
              {modo === 'prova' && (resultado.nota >= CURSO.aprovacao
                ? 'Positiva.'
                : resultado.nota >= CURSO.minimoComponente
                  ? `Acima do mínimo de ${CURSO.minimoComponente}, mas abaixo de 9,5.`
                  : `Abaixo do mínimo de ${CURSO.minimoComponente} valores: convém rever os módulos e repetir.`)}
            </p>
            {aGuardar && <p className="ter">A lançar na pauta…</p>}
            {erroGuardar && <p className="aviso mau" role="alert">Não foi possível guardar o resultado. Verifica a ligação; a correção continua visível abaixo.</p>}
            {modo === 'prova' && !aGuardar && !erroGuardar && (
              <p className="ter">
                {resultado.melhorou
                  ? resultado.anterior == null ? 'Nota lançada na pauta.' : `Nota lançada na pauta (antes: ${fmt(resultado.anterior)}).`
                  : `A pauta mantém a tua melhor nota (${fmt(resultado.anterior)}).`}
              </p>
            )}
            <div className="linha">
              <button className="btn" onClick={recomecar}>{modo === 'quiz' ? 'Repetir quiz' : 'Nova tentativa'}</button>
              {modo === 'prova'
                ? <Link className="btn primario" to={`/pauta?uc=${uc.id}`}>Ver na pauta</Link>
                : <Link className="btn primario" to={`/uc/${uc.id}`}>Voltar à UC</Link>}
            </div>
          </div>
        </section>
      )}

      {!resultado && (
        <div className="prova-barra">
          <span className="sec num">{respondidas} de {questoes.length} respondidas</span>
          <span className="espaco" />
          {modo === 'prova' && (
            <span className={`relogio${restante < 60 ? ' pouco' : ''}`} aria-label="Tempo restante">
              {String(Math.floor(restante / 60)).padStart(2, '0')}:{String(restante % 60).padStart(2, '0')}
            </span>
          )}
          <button
            className="btn primario pequeno"
            onClick={() => {
              if (respondidas < questoes.length && !confirm(`Tens ${questoes.length - respondidas} questões por responder. Entregar mesmo assim?`)) return
              entregar()
            }}
          >
            {modo === 'quiz' ? 'Terminar quiz' : 'Entregar prova'}
          </button>
        </div>
      )}

      <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {questoes.map((q, i) => {
          const escolhida = respostas[i]
          const mostrar = corrigir && (modo === 'prova' || escolhida != null)
          return (
            <li key={i} className="questao">
              <div className="enunciado">
                <span className="ter num">Questão {i + 1}</span>
                <div dangerouslySetInnerHTML={md(q.p)} />
              </div>
              <div className="opcoes" role="group" aria-label={`Opções da questão ${i + 1}`}>
                {q.o.map((op, j) => {
                  let cls = 'opcao'
                  if (mostrar && j === q.c) cls += ' certa'
                  else if (mostrar && j === escolhida) cls += ' errada'
                  return (
                    <button
                      key={j} className={cls} aria-pressed={escolhida === j}
                      disabled={!!resultado || (modo === 'quiz' && escolhida != null)}
                      onClick={() => setRespostas((r) => ({ ...r, [i]: j }))}
                    >
                      <span className="letra">{LETRAS[j]}</span>
                      <span dangerouslySetInnerHTML={mdLinha(op)} />
                    </button>
                  )
                })}
              </div>
              {mostrar && q.e && (
                <p className="explicacao">
                  <strong>{escolhida === q.c ? 'Certo. ' : escolhida == null ? 'Sem resposta. ' : 'Errado. '}</strong>
                  <span dangerouslySetInnerHTML={mdLinha(q.e)} />
                </p>
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
