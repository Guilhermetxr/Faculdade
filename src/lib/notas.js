import { CURSO, SEMESTRES, UCS } from '../data/curso'

// Formatação portuguesa: vírgula decimal.
export const fmt = (n, casas = 1) =>
  n == null || Number.isNaN(n) ? '—' : n.toLocaleString('pt-PT', { minimumFractionDigits: casas, maximumFractionDigits: casas })

export const estadoNota = (nota) => {
  if (nota == null) return 'pendente'
  if (nota < CURSO.minimoComponente) return 'abaixo'
  if (nota < CURSO.aprovacao) return 'insuficiente'
  return 'aprovado'
}

// Classificação de uma UC a partir das componentes registadas.
export function resultadoUC(uc, dados) {
  const comps = uc.avaliacao.map((c) => ({ ...c, nota: dados.componentes[`${uc.id}/${c.id}`]?.nota ?? null }))
  const feitas = comps.filter((c) => c.nota != null)
  const completa = feitas.length === comps.length
  const parcial = feitas.reduce((s, c) => s + (c.nota * c.peso) / 100, 0)
  const final = completa ? parcial : null
  const falhaMinimo = feitas.some((c) => c.nota < CURSO.minimoComponente)
  let estado = 'em-curso'
  if (feitas.length === 0) estado = 'por-iniciar'
  if (completa) estado = !falhaMinimo && final >= CURSO.aprovacao ? 'aprovado' : 'reprovado'
  return {
    comps,
    final,
    finalInteira: final == null ? null : Math.round(final),
    estado,
    falhaMinimo,
  }
}

export function resumoCurso(dados) {
  let ects = 0
  let soma = 0
  for (const uc of UCS) {
    const r = resultadoUC(uc, dados)
    if (r.estado === 'aprovado') {
      ects += uc.ects
      soma += r.finalInteira * uc.ects
    }
  }
  return { ects, media: ects ? soma / ects : null }
}

export const ROTULO_ESTADO = {
  aprovado: 'Aprovado',
  reprovado: 'Não aprovado',
  'em-curso': 'Em curso',
  'por-iniciar': 'Por iniciar',
}

// Semestre corrente: o primeiro com alguma UC ainda não aprovada.
export const semestreAtual = (dados) =>
  SEMESTRES.find((s) => s.ucs.some((uc) => resultadoUC(uc, dados).estado !== 'aprovado')) || SEMESTRES[0]
