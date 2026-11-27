import { useEffect, useState } from 'react'
import { carregarUC } from '../content'

// Carrega o índice de conteúdos (aulas, questões, trabalhos) de uma UC.
export function useConteudo(ucId) {
  const [conteudo, setConteudo] = useState(null)
  useEffect(() => {
    let vivo = true
    setConteudo(null)
    carregarUC(ucId).then((c) => vivo && setConteudo(c))
    return () => { vivo = false }
  }, [ucId])
  return conteudo
}

// Carrega o índice de várias UCs de uma vez (para o painel e a pauta).
export function useConteudos(ids) {
  const [mapa, setMapa] = useState({})
  const chave = ids.join(',')
  useEffect(() => {
    let vivo = true
    Promise.all(ids.map((id) => carregarUC(id).then((c) => [id, c]))).then((pares) => vivo && setMapa(Object.fromEntries(pares)))
    return () => { vivo = false }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave])
  return mapa
}

export const aulasFeitas = (ucId, aulas, dados) => aulas.filter((a) => dados.aulas[`${ucId}/${a.id}`]).length
