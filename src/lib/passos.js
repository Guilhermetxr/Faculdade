// "Próximo passo" de uma UC: a ação mais útil a seguir, pela ordem do programa.
//   1. a primeira aula por concluir
//   2. o quiz de um módulo com as aulas todas feitas e o quiz por fazer
//   3. uma prova cujos módulos já estão todos estudados e ainda sem nota
//   4. um trabalho sem nota
export function proximoPasso(uc, conteudo, dados) {
  if (!conteudo) return null
  const feita = (a) => !!dados.aulas[`${uc.id}/${a.id}`]
  const moduloEstudado = (n) => conteudo.aulas.filter((a) => a.m === n).every(feita)

  for (const m of uc.modulos) {
    const aulas = conteudo.aulas.filter((a) => a.m === m.n)
    const porFazer = aulas.find((a) => !feita(a))
    if (porFazer) {
      const i = conteudo.aulas.indexOf(porFazer)
      return {
        tipo: 'aula', rotulo: `Aula ${i + 1} de ${conteudo.aulas.length}`, titulo: porFazer.titulo,
        acao: 'Continuar aula', to: `/uc/${uc.id}/aula/${porFazer.id}`,
      }
    }
    const temQuiz = conteudo.questoes.some((q) => q.m === m.n)
    if (aulas.length && temQuiz && !dados.quizzes[`${uc.id}/m${m.n}`]) {
      return {
        tipo: 'quiz', rotulo: `Quiz do módulo ${m.n}`, titulo: m.titulo,
        acao: 'Fazer quiz', to: `/uc/${uc.id}/quiz/${m.n}`,
      }
    }
    // Prova que fecha neste módulo: propor logo a seguir ao quiz.
    for (const c of uc.avaliacao) {
      if (c.tipo !== 'prova' || dados.componentes[`${uc.id}/${c.id}`]) continue
      const pronta = c.modulos.every(moduloEstudado) && conteudo.questoes.some((q) => c.modulos.includes(q.m))
      if (pronta && Math.max(...c.modulos) <= m.n) {
        return { tipo: 'prova', rotulo: 'Avaliação disponível', titulo: c.nome, acao: 'Realizar prova', to: `/uc/${uc.id}/prova/${c.id}` }
      }
    }
  }
  if (conteudo.aulas.length) {
    const t = uc.avaliacao.find((c) => c.tipo === 'trabalho' && !dados.componentes[`${uc.id}/${c.id}`])
    if (t) return { tipo: 'trabalho', rotulo: 'Avaliação por entregar', titulo: t.nome, acao: 'Abrir trabalho', to: `/uc/${uc.id}/trabalho/${t.id}` }
  }
  return null
}

export function progressoUC(uc, conteudo, dados) {
  const total = conteudo?.aulas.length || 0
  const feitas = total ? conteudo.aulas.filter((a) => dados.aulas[`${uc.id}/${a.id}`]).length : 0
  return { feitas, total, pct: total ? Math.round((feitas / total) * 100) : 0 }
}
