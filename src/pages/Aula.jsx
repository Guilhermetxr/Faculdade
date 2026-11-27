import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { marked } from 'marked'
import { ucPorId } from '../data/curso'
import { carregarAula } from '../content'
import { useProgresso } from '../lib/progresso'
import { useConteudo } from '../lib/useUC'
import { Carregando, Migalhas } from '../components/comum'
import VideoAula from '../components/VideoAula'
import NaoEncontrado from './NaoEncontrado'

marked.setOptions({ gfm: true })

export default function Aula() {
  const { ucId, aulaId } = useParams()
  const uc = ucPorId(ucId)
  const conteudo = useConteudo(ucId)
  const { dados, marcarAula } = useProgresso()
  const navegar = useNavigate()
  const [html, setHtml] = useState(null)
  const [erro, setErro] = useState(false)
  const [aGuardar, setAGuardar] = useState(false)
  const [falhaGuardar, setFalhaGuardar] = useState(false)

  useEffect(() => {
    let vivo = true
    setHtml(null)
    setErro(false)
    carregarAula(ucId, aulaId)
      .then((md) => vivo && setHtml(marked.parse(md)))
      .catch(() => vivo && setErro(true))
    return () => { vivo = false }
  }, [ucId, aulaId])

  if (!uc || erro) return <NaoEncontrado />
  if (!conteudo || html == null) return <Carregando linhas={6} />

  const i = conteudo.aulas.findIndex((a) => a.id === aulaId)
  const aula = conteudo.aulas[i]
  const anterior = conteudo.aulas[i - 1]
  const seguinte = conteudo.aulas[i + 1]
  const modulo = uc.modulos.find((m) => m.n === aula?.m)
  const feita = !!dados.aulas[`${uc.id}/${aulaId}`]

  async function alternar(irParaSeguinte) {
    setAGuardar(true)
    setFalhaGuardar(false)
    try {
      await marcarAula(uc.id, aulaId, irParaSeguinte ? true : !feita)
      if (irParaSeguinte) navegar(seguinte ? `/uc/${uc.id}/aula/${seguinte.id}` : `/uc/${uc.id}`)
    } catch {
      setFalhaGuardar(true)
    } finally {
      setAGuardar(false)
    }
  }

  return (
    <article>
      <header className="cabecalho" style={{ marginBottom: 24 }}>
        <Migalhas itens={[{ t: uc.nome, to: `/uc/${uc.id}` }, { t: `Módulo ${modulo?.n}: ${modulo?.titulo}` }]} />
        <p className="ter">Aula {i + 1} de {conteudo.aulas.length} · {aula?.video ? 'videoaula + ' : ''}{aula?.min} min de leitura</p>
      </header>

      {aula?.video && <VideoAula base={`/videos/${uc.id}/${aulaId}`} />}

      <div className="sebenta" dangerouslySetInnerHTML={{ __html: html }} />

      <footer className="aula-rodape">
        {anterior && <Link className="btn fantasma" to={`/uc/${uc.id}/aula/${anterior.id}`}>Aula anterior</Link>}
        <span className="espaco" />
        {feita ? (
          <>
            <button className="btn fantasma" onClick={() => alternar(false)} disabled={aGuardar}>Marcar como por fazer</button>
            {seguinte ? (
              <Link className="btn primario" to={`/uc/${uc.id}/aula/${seguinte.id}`}>Aula seguinte</Link>
            ) : (
              <Link className="btn primario" to={`/uc/${uc.id}`}>Voltar à UC</Link>
            )}
          </>
        ) : (
          <button className="btn primario" onClick={() => alternar(true)} disabled={aGuardar}>
            {aGuardar ? 'A guardar…' : seguinte ? 'Concluir e seguir' : 'Concluir aula'}
          </button>
        )}
        {falhaGuardar && (
          <p className="aviso mau" role="alert" style={{ width: '100%' }}>
            Não foi possível guardar o progresso. Verifica a ligação e tenta de novo.
          </p>
        )}
      </footer>
    </article>
  )
}
