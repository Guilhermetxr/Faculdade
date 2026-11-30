// Rotina de estudo: noites livres a partir das 19:30.
// Para mudar horários ou a distribuição das cadeiras, basta editar este ficheiro.

// Horário de uma noite de semana (cerca de 2 h 30 de estudo efetivo).
export const NOITE = [
  { ini: '19:30', fim: '19:45', tipo: 'revisao', nome: 'Arranque: revisão espaçada',
    como: 'Refaz 5 a 10 questões de aulas antigas sem olhar para as notas (as de ontem, de há 3 dias e de há uma semana). Primeiro tentas lembrar-te, só depois confirmas.' },
  { ini: '19:45', fim: '20:35', tipo: 'b1', nome: 'Bloco 1: aprender',
    como: 'Uma aula nova. Vê a videoaula de seguida, depois lê o texto com papel ao lado: no fim de cada secção fecha o texto e escreve, por palavras tuas, o que acabaste de ler.' },
  { ini: '20:35', fim: '20:50', tipo: 'pausa', nome: 'Pausa grande',
    como: 'Levanta-te, come qualquer coisa, bebe água. Nada de redes sociais: o cérebro precisa de descansar mesmo.' },
  { ini: '20:50', fim: '21:40', tipo: 'b2', nome: 'Bloco 2: praticar',
    como: 'Exercícios. Refaz os exemplos resolvidos sem olhar e só depois os propostos. Se ficares preso mais de 10 minutos, vê a resolução, fecha-a e refaz do zero.' },
  { ini: '21:40', fim: '21:50', tipo: 'pausa', nome: 'Pausa',
    como: 'Dez minutos longe do ecrã.' },
  { ini: '21:50', fim: '22:20', tipo: 'b3', nome: 'Bloco 3: leve',
    como: 'Matéria mais leve ou outra língua. Pouco mas todos os dias rende mais do que muito de uma só vez.' },
  { ini: '22:20', fim: '22:30', tipo: 'fecho', nome: 'Fecho',
    como: 'Escreve três frases a explicar o que aprendeste hoje como se fosse para um amigo. Se não conseguires, é isso que revês amanhã no arranque. Depois desliga os ecrãs.' },
]

// Distribuição semanal do 1.º ano, 1.º semestre.
// Programação leva mais blocos porque só se aprende a programar a programar.
// Inglês aparece quase todos os dias porque uma língua precisa de contacto frequente.
const S11 = {
  seg: { b1: 'algoritmia-programacao', b2: 'algoritmia-programacao', b3: 'ingles-tecnico' },
  ter: { b1: 'estrutura-comportamento-organizacional', b2: 'estrutura-comportamento-organizacional', b3: 'ingles-tecnico' },
  qua: { b1: 'algoritmia-programacao', b2: 'algoritmia-programacao', b3: 'ingles-tecnico' },
  qui: { b1: 'tecnicas-expressao-comunicacao', b2: 'tecnicas-expressao-comunicacao', b3: 'ingles-tecnico' },
  sex: { b1: 'ferramentas-informaticas', b2: 'ferramentas-informaticas', b3: 'revisao' },
}

export const PLANOS = { '1-1': S11 }

// Para semestres sem plano próprio: roda as cadeiras pelos dias.
export function planoGenerico(ids) {
  const d = ['seg', 'ter', 'qua', 'qui', 'sex']
  const p = {}
  d.forEach((dia, i) => {
    const uc = ids[i % ids.length]
    p[dia] = { b1: uc, b2: uc, b3: i === 4 ? 'revisao' : ids[(i + 1) % ids.length] }
  })
  return p
}

export const DIAS = [
  { id: 'seg', nome: 'Segunda' },
  { id: 'ter', nome: 'Terça' },
  { id: 'qua', nome: 'Quarta' },
  { id: 'qui', nome: 'Quinta' },
  { id: 'sex', nome: 'Sexta' },
  { id: 'sab', nome: 'Sábado' },
  { id: 'dom', nome: 'Domingo' },
]

export const SABADO = {
  titulo: 'Revisão da semana (opcional, de manhã)',
  horario: '10:00 – 12:30',
  passos: [
    'Faz o quiz de cada módulo que terminaste esta semana. Abaixo de 70 %, revê essa aula na segunda-feira.',
    'Avança no trabalho prático em curso (há pelo menos um por semestre e conta para a nota).',
    'Abre as notas do fecho de cada noite e marca o que ainda não está claro.',
  ],
}

export const DOMINGO = {
  titulo: 'Descanso',
  texto: 'É no descanso que o cérebro consolida o que aprendeste. Se quiseres, gasta 10 minutos à noite a ver o que vem na semana seguinte, e mais nada.',
}

export const PRINCIPIOS = [
  { t: 'Lembrar antes de reler',
    d: 'Tentar recordar sem olhar (recuperação ativa) fixa muito mais do que reler. Por isso cada noite começa com questões e acaba com o resumo de memória.' },
  { t: 'Rever em intervalos crescentes',
    d: 'Revê uma aula 1 dia, 3 dias, 1 semana e 2 semanas depois de a estudares. Cada revisão é curta, mas impede que a matéria se apague.' },
  { t: 'Blocos de 50 minutos com pausas a sério',
    d: 'A concentração cai ao fim de cerca de 50 minutos. A pausa só funciona se saíres do ecrã.' },
  { t: 'Fazer, não só ver',
    d: 'Ver um exercício resolvido dá a ilusão de que se sabe. Só sabes quando o fazes sozinho. Em Programação, escreve e compila sempre o código.' },
  { t: 'Explicar por palavras tuas',
    d: 'Se não consegues explicar uma ideia de forma simples, ainda não a percebeste. Descobrir isso é bom: mostra exatamente o que tens de rever.' },
  { t: 'Dormir é estudar',
    d: 'A memória consolida-se durante o sono. Mais vale parar às 22:30 e dormir bem do que esticar até à uma da manhã.' },
]

export const RITMO = 'Uma aula nova por noite: o bloco 1 para a aprender e o bloco 2 para a praticar. No Inglês, cada aula ocupa dois ou três blocos 3 seguidos. A este ritmo, as aulas do semestre ficam estudadas em cerca de 10 semanas; o resto do semestre serve para rever, fazer as provas e os trabalhos.'
