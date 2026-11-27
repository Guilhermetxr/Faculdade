// Conteúdos das UCs. Cada UC tem uma pasta com:
//   index.js        → export default { aulas: [{ id, m, titulo, min }], questoes: [...], trabalhos: {...} }
//   aulas/<id>.md   → texto da aula (carregado só quando é aberto)
//
// Questão: { m, p, o: [opções], c: índice da correta, e: explicação }

const indices = import.meta.glob('./*/index.js')
const aulas = import.meta.glob('./*/aulas/*.md', { query: '?raw', import: 'default' })

const cache = new Map()

export const temConteudo = (ucId) => `./${ucId}/index.js` in indices

export async function carregarUC(ucId) {
  if (!temConteudo(ucId)) return { aulas: [], questoes: [], trabalhos: {} }
  if (!cache.has(ucId)) cache.set(ucId, indices[`./${ucId}/index.js`]().then((m) => m.default))
  return cache.get(ucId)
}

export async function carregarAula(ucId, aulaId) {
  const chave = `./${ucId}/aulas/${aulaId}.md`
  if (!(chave in aulas)) throw new Error('Aula não encontrada')
  return aulas[chave]()
}

// Baralha uma cópia (Fisher–Yates).
export function baralhar(lista) {
  const a = [...lista]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Baralha também a ordem das opções, mantendo a resposta correta.
export function prepararQuestoes(questoes, n) {
  return baralhar(questoes)
    .slice(0, n ?? questoes.length)
    .map((q) => {
      const ordem = baralhar(q.o.map((_, i) => i))
      return { ...q, o: ordem.map((i) => q.o[i]), c: ordem.indexOf(q.c) }
    })
}
