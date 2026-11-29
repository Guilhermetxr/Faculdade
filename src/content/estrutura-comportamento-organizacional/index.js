// Estrutura e Comportamento Organizacional: aulas, banco de questões e trabalho prático.
// Gerado a partir da ficha ECTS (conteúdo detalhado); rever com o material das aulas.

const aulas = [
  { id: 'o01-organizacao-ambiente', m: 1, titulo: 'A organização e o meio envolvente', min: 12, video: true },
  { id: 'o02-funcoes-gestor', m: 1, titulo: 'As funções do gestor', min: 11, video: true },
  { id: 'o03-planeamento', m: 2, titulo: 'Missão, visão, objetivos e planos', min: 11, video: true },
  { id: 'o04-estrategia-decisao', m: 2, titulo: 'Estratégia e tomada de decisão', min: 12, video: true },
  { id: 'o05-estruturas', m: 3, titulo: 'Estrutura, coordenação, poder e autoridade', min: 13, video: true },
  { id: 'o06-lideranca', m: 4, titulo: 'Liderança e coaching', min: 12, video: true },
  { id: 'o07-motivacao', m: 4, titulo: 'Teorias da motivação', min: 13, video: true },
  { id: 'o08-controlo', m: 5, titulo: 'Controlo de gestão', min: 12, video: true },
  { id: 'o09-cultura-mudanca', m: 6, titulo: 'Cultura organizacional e gestão da mudança', min: 13, video: true },
  { id: 'o10-etica-rse', m: 7, titulo: 'Ética e responsabilidade social', min: 12, video: true },
]

const questoes = [
  // ── Módulo 1: introdução à organização ──
  { m: 1, p: 'Diz-se que uma organização é um **sistema aberto** porque:', o: ['Troca recursos e informação com o meio envolvente', 'Qualquer pessoa pode trabalhar nela', 'Não tem estrutura formal', 'Publica as contas na internet'], c: 0, e: 'Recebe entradas do exterior, transforma-as e devolve saídas, sendo afetada pelo ambiente.' },
  { m: 1, p: 'No modelo PESTAL, a entrada em vigor do RGPD é um fator:', o: ['Legal', 'Tecnológico', 'Sociocultural', 'Económico'], c: 0, e: 'É uma alteração da legislação.' },
  { m: 1, p: 'Qual destes agentes pertence ao **ambiente transacional** de uma empresa?', o: ['Os fornecedores', 'A taxa de inflação', 'O envelhecimento da população', 'As alterações climáticas'], c: 0, e: 'O ambiente transacional inclui os agentes com quem a empresa se relaciona diretamente; os outros são fatores contextuais.' },
  { m: 1, p: 'Uma equipa cumpriu o objetivo, mas gastou o dobro do orçamento. Foi:', o: ['Eficaz, mas não eficiente', 'Eficiente, mas não eficaz', 'Eficaz e eficiente', 'Nem eficaz nem eficiente'], c: 0, e: 'Eficácia é atingir o objetivo; eficiência é usar bem os recursos.' },
  { m: 1, p: 'As quatro funções clássicas da gestão são:', o: ['Planear, organizar, dirigir e controlar', 'Produzir, vender, contratar e pagar', 'Liderar, motivar, comunicar e negociar', 'Analisar, decidir, executar e auditar'], c: 0, e: 'É o ciclo POCD, com origem em Fayol.' },
  { m: 1, p: 'Segundo Katz, que competências são **mais** importantes na gestão de topo?', o: ['Conceptuais', 'Técnicas', 'Informáticas', 'Operacionais'], c: 0, e: 'No topo é preciso ver a organização como um todo; as técnicas pesam mais na gestão operacional.' },
  { m: 1, p: 'A diretora negoceia com um fornecedor o preço das licenças de software. Segundo Mintzberg, que tipo de papel exerce?', o: ['Decisório', 'Interpessoal', 'Informacional', 'Técnico'], c: 0, e: 'Negociador é um dos papéis decisórios.' },
  { m: 1, p: 'Pontos fortes e pontos fracos resultam da análise do:', o: ['Ambiente interno', 'Ambiente contextual', 'Ambiente transacional', 'Mercado'], c: 0, e: 'Oportunidades e ameaças vêm do ambiente externo.' },

  // ── Módulo 2: planeamento ──
  { m: 2, p: 'A **missão** de uma organização descreve:', o: ['A sua razão de ser: o que faz, para quem e porquê', 'O que quer ser daqui a 10 anos', 'Os objetivos de vendas do ano', 'O organograma'], c: 0, e: 'A visão é o futuro desejado; a missão é a razão de ser atual.' },
  { m: 2, p: 'Qual destes objetivos é **SMART**?', o: ['Reduzir as avarias dos servidores em 20% até dezembro', 'Melhorar a qualidade do serviço', 'Ser a melhor empresa do país', 'Vender muito mais este ano'], c: 0, e: 'É específico, mensurável, realista e tem prazo.' },
  { m: 2, p: 'No acrónimo SMART, o **T** significa que o objetivo:', o: ['Tem um prazo definido', 'É técnico', 'É transversal a toda a empresa', 'É temporário'], c: 0, e: 'Time-bound: com data para ser atingido.' },
  { m: 2, p: 'Um plano para entrar num novo país nos próximos 5 anos é um plano:', o: ['Estratégico', 'Operacional', 'Tático', 'De contingência'], c: 0, e: 'Planos de longo prazo definidos pelo topo são estratégicos.' },
  { m: 2, p: 'Um procedimento para pedir férias, usado sempre que alguém as pede, é um plano:', o: ['Permanente', 'De uso único', 'Estratégico', 'De contingência'], c: 0, e: 'Políticas, procedimentos e regras são planos permanentes.' },
  { m: 2, p: 'Na análise SWOT, "aparecimento de um concorrente internacional" é:', o: ['Uma ameaça', 'Uma fraqueza', 'Uma oportunidade', 'Uma força'], c: 0, e: 'É um fator externo desfavorável.' },
  { m: 2, p: 'Uma empresa que vende software só para clínicas dentárias segue a estratégia de Porter de:', o: ['Foco', 'Liderança pelo custo', 'Diferenciação ampla', 'Integração vertical'], c: 0, e: 'Concentra-se num segmento estreito do mercado.' },
  { m: 2, p: 'Qual é a **primeira** etapa do modelo racional de decisão?', o: ['Identificar o problema', 'Gerar alternativas', 'Escolher a alternativa', 'Definir o orçamento'], c: 0, e: 'Só depois se definem critérios, se geram e avaliam alternativas.' },
  { m: 2, p: 'O conceito de **racionalidade limitada** (Simon) significa que os gestores:', o: ['Escolhem soluções satisfatórias por terem tempo e informação limitados', 'Decidem sempre de forma irracional', 'Só podem tomar decisões pequenas', 'Seguem sempre as regras escritas'], c: 0, e: 'Sem informação completa, aceitam a primeira alternativa que é boa o suficiente.' },

  // ── Módulo 3: organização ──
  { m: 3, p: 'A **estrutura informal** de uma organização é:', o: ['A rede de relações pessoais que surge espontaneamente', 'O organograma oficial', 'O conjunto de regras escritas', 'A estrutura das empresas sem gravata'], c: 0, e: 'A formal é desenhada pela gestão; a informal nasce das relações entre as pessoas.' },
  { m: 3, p: 'Numa estrutura **funcional**, as atividades agrupam-se por:', o: ['Funções (comercial, financeiro, informática…)', 'Produtos', 'Regiões', 'Projetos temporários'], c: 0, e: 'Por produto ou região seria divisional.' },
  { m: 3, p: 'A principal desvantagem da estrutura **matricial** é:', o: ['A dupla subordinação, que quebra a unidade de comando', 'A falta de flexibilidade', 'Não permitir projetos', 'Ter um só nível hierárquico'], c: 0, e: 'Cada pessoa responde ao chefe funcional e ao chefe de projeto.' },
  { m: 3, p: 'Uma amplitude de controlo **grande** (muitos subordinados por chefe) tende a dar uma estrutura:', o: ['Achatada', 'Alta', 'Matricial', 'Divisional'], c: 0, e: 'Com mais pessoas por chefe são precisos menos níveis.' },
  { m: 3, p: 'A **autoridade** distingue-se do poder porque:', o: ['Resulta do cargo, é um direito formal', 'Depende só do carisma', 'Não pode ser delegada', 'Só existe na estrutura informal'], c: 0, e: 'O poder é a capacidade real de influenciar e pode existir sem autoridade formal.' },
  { m: 3, p: 'O técnico que é o único a saber configurar o sistema tem poder:', o: ['De perito', 'Legítimo', 'Coercivo', 'De recompensa'], c: 0, e: 'Vem do conhecimento especializado.' },
  { m: 3, p: 'Numa equipa de 4 pessoas que se organizam conversando entre si, o mecanismo de coordenação é:', o: ['Ajustamento mútuo', 'Supervisão direta', 'Normalização dos resultados', 'Normalização das qualificações'], c: 0, e: 'É o mecanismo mais simples, típico de equipas pequenas.' },
  { m: 3, p: 'Quando um gestor delega uma tarefa:', o: ['Transfere autoridade, mas mantém a responsabilidade final', 'Deixa de ser responsável pelo resultado', 'Perde o cargo', 'Não pode acompanhar o trabalho'], c: 0, e: 'A responsabilidade final continua com quem delegou.' },

  // ── Módulo 4: direção ──
  { m: 4, p: 'Segundo Lewin, um líder que decide sozinho e dá ordens tem um estilo:', o: ['Autocrático', 'Democrático', 'Liberal', 'Transformacional'], c: 0, e: 'O democrático envolve a equipa; o liberal deixa-a decidir.' },
  { m: 4, p: 'As teorias **situacionais** da liderança defendem que:', o: ['O melhor estilo depende da situação e dos colaboradores', 'Os líderes nascem com traços especiais', 'O estilo democrático é sempre o melhor', 'A liderança não pode ser aprendida'], c: 0, e: 'Por exemplo, Hersey e Blanchard ajustam o estilo à maturidade do colaborador.' },
  { m: 4, p: 'Para Hersey e Blanchard, com um colaborador novo, pouco competente mas entusiasmado, o estilo indicado é:', o: ['Dirigir', 'Delegar', 'Apoiar', 'Liberal'], c: 0, e: 'Maturidade baixa pede instruções claras e acompanhamento.' },
  { m: 4, p: 'A liderança **transformacional** caracteriza-se por:', o: ['Inspirar com uma visão e desenvolver as pessoas', 'Trocar recompensas por resultados', 'Não intervir no trabalho da equipa', 'Controlar todas as tarefas'], c: 0, e: 'A troca de recompensas por resultados é a liderança transacional.' },
  { m: 4, p: 'No modelo de coaching GROW, o **R** corresponde a:', o: ['Realidade: a situação atual', 'Recompensa', 'Resultado final', 'Regras'], c: 0, e: 'Goal, Reality, Options, Will.' },
  { m: 4, p: 'Na pirâmide de Maslow, que necessidade está logo acima das de segurança?', o: ['Sociais (pertença)', 'Estima', 'Autorrealização', 'Fisiológicas'], c: 0, e: 'Ordem: fisiológicas, segurança, sociais, estima, autorrealização.' },
  { m: 4, p: 'Para Herzberg, o salário é um fator:', o: ['Higiénico: a sua falta causa insatisfação', 'Motivador: aumenta sempre a motivação', 'Neutro', 'De autorrealização'], c: 0, e: 'Os motivadores são o reconhecimento, a responsabilidade, o trabalho em si.' },
  { m: 4, p: 'Segundo a teoria da **expectativa** de Vroom, se a recompensa não interessar nada ao trabalhador:', o: ['A motivação é nula, porque a valência é zero', 'A motivação mantém-se alta', 'Só a instrumentalidade importa', 'O trabalhador esforça-se mais'], c: 0, e: 'Motivação = expectativa × instrumentalidade × valência.' },
  { m: 4, p: 'Um trabalhador desmotiva ao saber que um colega com as mesmas funções ganha mais. Isto explica-se pela teoria:', o: ['Da equidade (Adams)', 'Dos dois fatores (Herzberg)', 'Das necessidades (McClelland)', 'Dos traços'], c: 0, e: 'As pessoas comparam o que dão e recebem com os outros.' },
  { m: 4, p: 'Segundo Locke, motivam mais os objetivos:', o: ['Específicos e desafiantes, com feedback', 'Vagos, para não pressionar', 'Muito fáceis', 'Definidos só no fim do ano'], c: 0, e: 'É a teoria da definição de objetivos.' },

  // ── Módulo 5: controlo ──
  { m: 5, p: 'Qual é a ordem correta do processo de controlo?', o: ['Definir padrões, medir, comparar, agir', 'Medir, agir, planear, comparar', 'Agir, medir, definir padrões, comparar', 'Comparar, medir, agir, definir padrões'], c: 0, e: 'Sem padrões não há com que comparar a medição.' },
  { m: 5, p: 'Testar o software antes de o publicar é um controlo:', o: ['Preventivo', 'Por retroação', 'Concorrente', 'Financeiro'], c: 0, e: 'Acontece antes de a atividade chegar ao cliente.' },
  { m: 5, p: 'Um inquérito de satisfação depois do serviço prestado é um controlo:', o: ['Por retroação (feedback)', 'Preventivo', 'Concorrente', 'Estratégico'], c: 0, e: 'Mede o resultado depois da atividade.' },
  { m: 5, p: 'O **Balanced Scorecard** acrescenta aos indicadores financeiros as perspetivas:', o: ['Clientes, processos internos e aprendizagem e crescimento', 'Marketing, vendas e produção', 'Fornecedores, Estado e bancos', 'Curto, médio e longo prazo'], c: 0, e: 'São as quatro perspetivas de Kaplan e Norton.' },
  { m: 5, p: 'Um **KPI** é:', o: ['Um indicador numérico ligado a um objetivo', 'Um tipo de orçamento', 'Um plano estratégico', 'Um estilo de liderança'], c: 0, e: 'Key Performance Indicator: indicador-chave de desempenho.' },
  { m: 5, p: 'Qual é um risco do controlo excessivo?', o: ['As pessoas trabalham para o indicador e não para o objetivo', 'Os desvios são detetados cedo', 'A delegação torna-se mais fácil', 'O planeamento melhora'], c: 0, e: 'Indicadores mal escolhidos levam a comportamentos que os "cumprem" sem resolver o problema.' },

  // ── Módulo 6: cultura organizacional ──
  { m: 6, p: 'No modelo de Schein, o nível mais profundo e menos visível da cultura é:', o: ['Os pressupostos básicos', 'Os artefactos', 'Os valores declarados', 'O organograma'], c: 0, e: 'São crenças tão enraizadas que ninguém as questiona.' },
  { m: 6, p: 'O vestuário, o espaço do escritório e o logótipo são, segundo Schein:', o: ['Artefactos', 'Pressupostos básicos', 'Valores declarados', 'Fatores higiénicos'], c: 0, e: 'São a parte visível da cultura.' },
  { m: 6, p: 'Na fase de **descongelamento** do modelo de Lewin:', o: ['Cria-se a necessidade de mudar', 'Consolida-se o novo comportamento', 'Introduzem-se os novos processos', 'Avaliam-se os resultados finais'], c: 0, e: 'Descongelar, mudar, recongelar.' },
  { m: 6, p: 'O **primeiro** dos oito passos de Kotter é:', o: ['Criar um sentido de urgência', 'Comunicar a visão', 'Conseguir vitórias rápidas', 'Ancorar a mudança na cultura'], c: 0, e: 'Sem urgência, a organização não sai da inércia.' },
  { m: 6, p: 'Qual destes é um fator **externo** de mudança?', o: ['Uma nova lei', 'Uma nova administração', 'Problemas de desempenho', 'O crescimento da empresa'], c: 0, e: 'Os outros têm origem dentro da organização.' },
  { m: 6, p: 'A forma mais recomendada de reduzir a resistência a um novo sistema informático é:', o: ['Comunicar, formar e envolver os utilizadores', 'Impor o sistema e castigar quem não o usar', 'Não dizer nada até ao dia do arranque', 'Manter o sistema antigo em paralelo para sempre'], c: 0, e: 'A coerção funciona a curto prazo, mas destrói confiança.' },

  // ── Módulo 7: ética e responsabilidade social ──
  { m: 7, p: 'Na pirâmide de Carroll, qual é a responsabilidade da **base**?', o: ['Económica', 'Legal', 'Ética', 'Filantrópica'], c: 0, e: 'Sem ser rentável a empresa não sobrevive para cumprir as outras.' },
  { m: 7, p: 'Patrocinar a equipa de futebol juvenil da terra é uma responsabilidade:', o: ['Filantrópica', 'Legal', 'Económica', 'Ética obrigatória'], c: 0, e: 'É uma contribuição voluntária para a comunidade.' },
  { m: 7, p: 'A RSE é definida como:', o: ['Integração voluntária de preocupações sociais e ambientais, para além da lei', 'O cumprimento das obrigações fiscais', 'O departamento de recursos humanos', 'Uma forma de publicidade'], c: 0, e: 'Vai além do que a lei obriga.' },
  { m: 7, p: 'A perspetiva **utilitarista** da ética pergunta:', o: ['Que decisão traz o maior bem para o maior número?', 'A decisão respeita os direitos de todos?', 'Os custos estão bem distribuídos?', 'A decisão é legal?'], c: 0, e: 'As outras duas perguntas são das perspetivas dos direitos e da justiça.' },
  { m: 7, p: 'Nos critérios ESG, o **G** refere-se a:', o: ['Governo da sociedade (governance)', 'Gestão financeira', 'Globalização', 'Grupos de interesse'], c: 0, e: 'Environmental, Social, Governance.' },
  { m: 7, p: 'Para Milton Friedman, a responsabilidade social da empresa é:', o: ['Aumentar os lucros, cumprindo as regras', 'Apoiar sempre a comunidade', 'Substituir o Estado', 'Proteger o ambiente acima de tudo'], c: 0, e: 'É o principal argumento contra uma RSE alargada.' },
]

const trabalhos = {
  tp: {
    titulo: 'Trabalho Prático: análise de uma organização real',
    enunciado: `A ficha prevê **trabalhos práticos** com 40% da nota (mínimo 7 valores). Este trabalho percorre os sete módulos aplicados a uma organização à tua escolha: uma empresa de informática, uma PME da tua zona ou a própria escola.

## O que fazer

1. **Apresentação e ambiente** (módulo 1): história, setor, dimensão, análise PESTAL e principais stakeholders.
2. **Planeamento** (módulo 2): missão, visão e valores (os publicados ou propostos por ti), três objetivos SMART e uma análise SWOT com as estratégias cruzadas. Identifica a estratégia genérica de Porter.
3. **Estrutura** (módulo 3): organograma e tipo de estrutura, amplitude de controlo, grau de centralização. Uma vantagem e um problema da estrutura atual.
4. **Direção** (módulo 4): estilo de liderança dominante e medidas de motivação, justificados com pelo menos duas teorias.
5. **Controlo** (módulo 5): proposta de cinco KPI organizados pelas quatro perspetivas do Balanced Scorecard.
6. **Cultura e mudança** (módulo 6): os três níveis de Schein e um plano para uma mudança concreta (por exemplo, um novo sistema informático) com as fases de Lewin ou de Kotter.
7. **Ética e RSE** (módulo 7): práticas de responsabilidade social, um dilema ético possível e como o resolverias.

## Entrega

Relatório de 10 a 15 páginas com fontes citadas e uma apresentação de 10 minutos. Se a organização for real, usa só informação pública ou autorizada.`,
    criterios: [
      { t: 'Ambiente e stakeholders (PESTAL bem aplicado)', peso: 10 },
      { t: 'Planeamento: missão, visão, objetivos SMART e SWOT cruzada', peso: 20 },
      { t: 'Estrutura: organograma e análise crítica', peso: 15 },
      { t: 'Liderança e motivação justificadas com teorias', peso: 15 },
      { t: 'Controlo: KPI e Balanced Scorecard', peso: 10 },
      { t: 'Cultura, plano de mudança e RSE', peso: 15 },
      { t: 'Escrita, fontes e apresentação oral', peso: 15 },
    ],
  },
}

export default { aulas, questoes, trabalhos }
