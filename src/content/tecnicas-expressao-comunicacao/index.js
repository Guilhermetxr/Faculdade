// Técnicas de Expressão e Comunicação: aulas, banco de questões e trabalhos práticos.
// Norma do português europeu com o Acordo Ortográfico de 1990; inclui as diferenças em relação ao português do Brasil.
// Gerado a partir da ficha ECTS (conteúdo detalhado); rever com o material das aulas.

const aulas = [
  { id: 't01-comunicacao', m: 1, titulo: 'Linguagem e comunicação', min: 50, video: true },
  { id: 't02-figuras-retorica', m: 1, titulo: 'Figuras de retórica', min: 45, video: true },
  { id: 't03-oficina-leitura-escrita', m: 2, titulo: 'Oficina de leitura e de escrita', min: 50, video: true },
  { id: 't04-expressao-nao-verbal', m: 3, titulo: 'Expressão não verbal e apresentações orais', min: 50, video: true },
  { id: 't05-acordo-acentuacao', m: 4, titulo: 'Acordo Ortográfico, acentuação e português de Portugal', min: 50, video: true },
  { id: 't06-pontuacao-problemas', m: 4, titulo: 'Pontuação e problemas críticos da língua', min: 45, video: true },
  { id: 't07-ata-carta-circular-comunicado', m: 5, titulo: 'Ata, carta, circular e comunicado', min: 50, video: true },
  { id: 't08-cv-relatorio-regulamento', m: 5, titulo: 'Currículo, relatório e regulamento', min: 45, video: true },
  { id: 't09-protocolo', m: 6, titulo: 'Protocolo empresarial', min: 45, video: true },
]

const questoes = [
  // ── Módulo 1: linguagem e comunicação ──
  { m: 1, p: 'No processo de comunicação, o **canal** é:', o: ['O meio físico por onde passa a mensagem', 'A língua usada', 'Quem recebe a mensagem', 'A resposta do recetor'], c: 0, e: 'A língua é o código; a resposta é o feedback.' },
  { m: 1, p: 'Um e-mail com o assunto "Olá" e cheio de erros tem:', o: ['Ruído', 'Feedback', 'Função poética', 'Um bom canal'], c: 0, e: 'Ruído é tudo o que dificulta a compreensão da mensagem.' },
  { m: 1, p: '"Desligue o telemóvel durante o exame." A função dominante é:', o: ['Apelativa', 'Referencial', 'Fática', 'Expressiva'], c: 0, e: 'Dirige-se ao recetor para o levar a agir.' },
  { m: 1, p: '"O servidor tem 32 GB de memória." A função dominante é:', o: ['Referencial', 'Poética', 'Apelativa', 'Metalinguística'], c: 0, e: 'Informa sobre um assunto de forma objetiva.' },
  { m: 1, p: '"Estás a ouvir-me bem?" numa videochamada. A função dominante é:', o: ['Fática', 'Expressiva', 'Referencial', 'Metalinguística'], c: 0, e: 'Verifica se o canal está a funcionar.' },
  { m: 1, p: '"Ecrã é o mesmo que tela." A função dominante é:', o: ['Metalinguística', 'Poética', 'Fática', 'Apelativa'], c: 0, e: 'A linguagem fala sobre a própria língua (o código).' },
  { m: 1, p: 'Qual é uma característica da língua **escrita**?', o: ['É planeada e revista, sem o apoio dos gestos', 'Tem muitas hesitações e repetições', 'Permite correção imediata pelo recetor', 'Apoia-se na entoação'], c: 0, e: 'Na escrita, só as palavras e a pontuação transmitem a mensagem.' },
  { m: 1, p: '"Esta aplicação é leve como uma pena." A figura de retórica é:', o: ['Comparação', 'Metáfora', 'Hipérbole', 'Ironia'], c: 0, e: 'Tem o conector "como".' },
  { m: 1, p: '"A firewall é o porteiro da rede." A figura de retórica é:', o: ['Metáfora', 'Comparação', 'Eufemismo', 'Anáfora'], c: 0, e: 'É uma comparação sem conector.' },
  { m: 1, p: '"Já te disse isto um milhão de vezes." A figura de retórica é:', o: ['Hipérbole', 'Antítese', 'Personificação', 'Metonímia'], c: 0, e: 'É um exagero intencional.' },
  { m: 1, p: '"O nosso colaborador vai abraçar novos desafios" (foi despedido). A figura é:', o: ['Eufemismo', 'Hipérbole', 'Anáfora', 'Aliteração'], c: 0, e: 'Suaviza uma ideia desagradável.' },
  { m: 1, p: '"Mais velocidade. Mais memória. Mais autonomia." A figura é:', o: ['Anáfora', 'Antítese', 'Comparação', 'Eufemismo'], c: 0, e: 'Repetição de uma palavra no início de frases seguidas.' },
  { m: 1, p: '"O computador recusou-se a arrancar." A figura é:', o: ['Personificação', 'Comparação', 'Ironia', 'Gradação'], c: 0, e: 'Atribui uma ação humana (recusar-se) a uma coisa.' },

  // ── Módulo 2: expressão verbal ──
  { m: 2, p: 'Um **resumo** deve:', o: ['Manter as ideias e a ordem do autor, sem opiniões', 'Incluir a opinião de quem resume', 'Juntar ideias de vários textos numa nova ordem', 'Copiar as frases mais importantes'], c: 0, e: 'Juntar vários textos numa nova organização é a síntese.' },
  { m: 2, p: 'Um texto cujo objetivo é convencer o leitor é:', o: ['Argumentativo', 'Descritivo', 'Narrativo', 'Instrutivo'], c: 0, e: 'Tem tese, argumentos e conclusão.' },
  { m: 2, p: 'Qual é a ordem das etapas da escrita?', o: ['Planificar, textualizar, rever', 'Rever, planificar, textualizar', 'Textualizar, rever, planificar', 'Planificar, rever, textualizar'], c: 0, e: 'Primeiro o plano, depois o texto, no fim a revisão.' },
  { m: 2, p: 'Qual conector exprime **consequência**?', o: ['Por isso', 'No entanto', 'Além disso', 'Por exemplo'], c: 0, e: 'No entanto = contraste; além disso = acrescentar.' },
  { m: 2, p: 'Qual conector exprime **contraste**?', o: ['Contudo', 'Portanto', 'Visto que', 'Em suma'], c: 0, e: 'Também: mas, no entanto, todavia.' },
  { m: 2, p: 'A **conclusão** de um texto deve:', o: ['Retomar as ideias principais sem trazer informação nova', 'Apresentar o argumento mais forte pela primeira vez', 'Repetir a introdução palavra por palavra', 'Ter vários exemplos novos'], c: 0, e: 'Informação nova pertence ao desenvolvimento.' },
  { m: 2, p: 'Qual é a forma mais clara?', o: ['O técnico instalou o software.', 'Procedeu-se à realização da instalação do software pelo técnico.', 'A instalação do software foi objeto de realização técnica.', 'Foi efetuada, pelo técnico, a instalação, do software.'], c: 0, e: 'Ordem direta e palavras simples.' },
  { m: 2, p: 'No desenvolvimento de um texto, cada parágrafo deve ter:', o: ['Uma ideia principal', 'Pelo menos três ideias', 'Só exemplos', 'Uma única frase'], c: 0, e: 'Um parágrafo por ideia facilita a leitura.' },

  // ── Módulo 3: expressão não verbal ──
  { m: 3, p: 'Volume, ritmo, entoação e pausas da voz fazem parte da:', o: ['Paralinguagem', 'Proxémia', 'Postura', 'Função fática'], c: 0, e: 'É a forma como se diz, para além das palavras.' },
  { m: 3, p: 'A **proxémia** estuda:', o: ['A distância entre as pessoas', 'Os gestos das mãos', 'A expressão facial', 'O vestuário'], c: 0, e: 'Hall definiu as distâncias íntima, pessoal, social e pública.' },
  { m: 3, p: 'Qual destes comportamentos transmite **insegurança** numa apresentação?', o: ['Ler os diapositivos de costas para o público', 'Fazer pausas antes das ideias importantes', 'Olhar para várias pessoas da sala', 'Gestos abertos à altura da cintura'], c: 0, e: 'O público quer ver e ouvir o orador, não um leitor de diapositivos.' },
  { m: 3, p: 'Se as palavras e o corpo transmitem mensagens diferentes, o público tende a acreditar:', o: ['No corpo', 'Nas palavras', 'Nos diapositivos', 'Em nenhum dos dois'], c: 0, e: 'Por isso a comunicação não verbal tem de ser coerente com a verbal.' },
  { m: 3, p: 'Uma boa forma de abrir uma apresentação é:', o: ['Uma pergunta ao público ou um número surpreendente', 'Pedir desculpa por estar nervoso', 'Ler o índice completo', 'Começar pelos agradecimentos longos'], c: 0, e: 'A abertura serve para prender a atenção.' },
  { m: 3, p: 'Numa pergunta a que não sabes responder, deves:', o: ['Admitir e comprometer-te a confirmar depois', 'Inventar uma resposta', 'Ignorar a pergunta', 'Mudar de assunto'], c: 0, e: '"Não tenho essa informação neste momento, posso confirmar e enviar-lhe depois."' },

  // ── Módulo 4: ortografia ──
  { m: 4, p: 'Segundo o AO90 (norma europeia), escreve-se:', o: ['ação, ótimo, diretor', 'acção, óptimo, director', 'ação, óptimo, director', 'acção, ótimo, diretor'], c: 0, e: 'As consoantes não pronunciadas caem.' },
  { m: 4, p: 'Em português europeu escreve-se:', o: ['facto e contacto', 'fato e contato', 'facto e contato', 'fato e contacto'], c: 0, e: 'O c pronuncia-se em Portugal, por isso mantém-se. Fato e contato são a norma brasileira.' },
  { m: 4, p: 'Segundo o AO90, em Portugal escreve-se:', o: ['receção', 'recepção', 'recessão', 'receçção'], c: 0, e: 'O p não se pronuncia em Portugal. No Brasil mantém-se recepção.' },
  { m: 4, p: 'Com o AO90, os meses escrevem-se:', o: ['Com minúscula: janeiro', 'Com maiúscula: Janeiro', 'Com maiúscula só em cartas', 'Como se quiser'], c: 0, e: 'Também as estações do ano: primavera, verão.' },
  { m: 4, p: 'Qual está correta segundo o AO90?', o: ['hei de', 'hei-de', 'heide', 'hei dé'], c: 0, e: 'As formas de haver + de perderam o hífen.' },
  { m: 4, p: 'Qual está correta segundo o AO90?', o: ['fim de semana', 'fim-de-semana', 'fimdesemana', 'fim-de semana'], c: 0, e: 'As locuções perderam o hífen (com exceções como cor-de-rosa).' },
  { m: 4, p: 'Qual está correta segundo o AO90?', o: ['micro-ondas', 'microondas', 'micro ondas', 'microndas'], c: 0, e: 'Hífen quando o prefixo termina na mesma vogal com que começa a palavra seguinte.' },
  { m: 4, p: 'Porque é que **página** tem acento?', o: ['É esdrúxula, e todas as esdrúxulas levam acento', 'É aguda terminada em a', 'É grave terminada em a', 'Por causa do hiato'], c: 0, e: 'A sílaba tónica é a antepenúltima: pá-gi-na.' },
  { m: 4, p: 'Qual palavra está **mal** acentuada?', o: ['imágem', 'também', 'fácil', 'vírus'], c: 0, e: 'Imagem é grave terminada em -em: não leva acento.' },
  { m: 4, p: 'Na norma europeia escreve-se:', o: ['económico, António, ténis', 'econômico, Antônio, tênis', 'económico, Antônio, ténis', 'econômico, António, tênis'], c: 0, e: 'Em Portugal estas vogais são abertas: acento agudo.' },
  { m: 4, p: '"Ontem nós ____ com o professor."', o: ['falámos', 'falamos', 'falamo', 'falam-os'], c: 0, e: 'Na norma europeia, -ámos distingue o pretérito perfeito do presente.' },
  { m: 4, p: 'Em português europeu, **ficheiro**, **utilizador** e **ecrã** correspondem no Brasil a:', o: ['arquivo, usuário e tela', 'pasta, cliente e monitor', 'documento, operador e visor', 'arquivo, administrador e janela'], c: 0, e: 'Na escrita formal em Portugal, usa os termos europeus.' },
  { m: 4, p: 'Na norma europeia, a frase correta é:', o: ['Envia-me o ficheiro.', 'Me envia o arquivo.', 'Me envia o ficheiro.', 'Envia-me o arquivo, estou esperando.'], c: 0, e: 'Ênclise (pronome depois do verbo) e vocabulário europeu.' },
  { m: 4, p: 'Em Portugal, "estou estudando" diz-se normalmente:', o: ['Estou a estudar', 'Estou de estudar', 'Estou estudar', 'Estudo-me'], c: 0, e: 'Estar a + infinitivo.' },
  { m: 4, p: 'Onde é que a vírgula está **errada**?', o: ['O diretor do departamento, aprovou o projeto.', 'Ana, envia-me o ficheiro.', 'Tentei reiniciar, mas não funcionou.', 'Instalei o Word, o Excel e o PowerPoint.'], c: 0, e: 'Nunca se separa o sujeito do verbo com vírgula.' },
  { m: 4, p: 'Completa: "Cheguei ____ duas horas."', o: ['há', 'à', 'a', 'ah'], c: 0, e: 'Tempo passado: verbo haver.' },
  { m: 4, p: 'Completa: "Vou ____ reunião."', o: ['à', 'há', 'a', 'á'], c: 0, e: 'Preposição a + artigo a.' },
  { m: 4, p: 'Qual está correta?', o: ['Houve muitos problemas.', 'Houveram muitos problemas.', 'Houveram-se muitos problemas.', 'Ouve muitos problemas.'], c: 0, e: 'Haver, no sentido de existir, não vai para o plural.' },
  { m: 4, p: 'Na norma europeia, como se escreve a pergunta?', o: ['Porque é que não vieste?', 'Por que é que não vieste?', 'Porquê é que não vieste?', 'Por quê é que não vieste?'], c: 0, e: 'Em Portugal, porque usa-se na pergunta e na resposta.' },
  { m: 4, p: 'Qual está correta?', o: ['Tu fizeste o trabalho.', 'Tu fizestes o trabalho.', 'Tu fizes-te o trabalho.', 'Tu fizés o trabalho.'], c: 0, e: 'Fizestes é a forma de vós.' },
  { m: 4, p: '"Os alunos ____ o trabalho amanhã."', o: ['entregarão', 'entregaram', 'entregarem', 'entregarão-se'], c: 0, e: '-rão = futuro; -ram = passado.' },
  { m: 4, p: 'Qual está correta?', o: ['Guarda o ficheiro, senão perdes tudo.', 'Guarda o ficheiro, se não perdes tudo.', 'Guarda o ficheiro, sen não perdes tudo.', 'Guarda o ficheiro, se-não perdes tudo.'], c: 0, e: 'Senão = caso contrário.' },

  // ── Módulo 5: textos administrativos ──
  { m: 5, p: 'O documento que regista oficialmente o que se decidiu numa reunião é:', o: ['A ata', 'A circular', 'O comunicado', 'O regulamento'], c: 0, e: 'Depois de aprovada e assinada, tem valor legal.' },
  { m: 5, p: 'Numa ata, os números e as datas escrevem-se:', o: ['Por extenso', 'Em algarismos romanos', 'Em algarismos árabes', 'Abreviados'], c: 0, e: 'Para evitar falsificações e ambiguidades.' },
  { m: 5, p: 'Porque é que a ata não tem parágrafos nem espaços em branco?', o: ['Para impedir que se acrescente texto depois', 'Para poupar papel', 'Por tradição sem motivo', 'Para ser mais fácil de ler'], c: 0, e: 'O texto é seguido do início ao fim.' },
  { m: 5, p: 'Numa carta formal, "Exmo. Senhor Diretor," é:', o: ['O vocativo', 'O assunto', 'A despedida', 'O remetente'], c: 0, e: 'É a saudação inicial dirigida ao destinatário.' },
  { m: 5, p: 'Qual é uma despedida adequada numa carta formal?', o: ['Com os melhores cumprimentos,', 'Beijinhos,', 'Até já!', 'Abraço,'], c: 0, e: 'Também: Atenciosamente,' },
  { m: 5, p: 'Um texto com o mesmo conteúdo enviado a vários destinatários para os informar ou instruir é:', o: ['Uma circular', 'Uma ata', 'Um currículo', 'Um relatório'], c: 0, e: 'Tem número, data, assunto e assinatura.' },
  { m: 5, p: 'Um **comunicado** dirige-se sobretudo:', o: ['Ao público ou à comunicação social', 'Aos membros de um órgão', 'A um único destinatário', 'Ao próprio autor'], c: 0, e: 'Torna pública uma informação da organização.' },
  { m: 5, p: 'No CV, a experiência profissional apresenta-se:', o: ['Da mais recente para a mais antiga', 'Da mais antiga para a mais recente', 'Por ordem alfabética', 'Por ordem de salário'], c: 0, e: 'É a cronologia inversa, como no Europass.' },
  { m: 5, p: 'Qual é uma boa prática no CV?', o: ['Máximo de 2 páginas, enviado em PDF', 'Incluir todos os empregos desde a infância', 'Usar um e-mail divertido', 'Enviar em formato editável com fundo colorido'], c: 0, e: 'E adaptá-lo a cada candidatura.' },
  { m: 5, p: 'Num relatório, a secção que apresenta o objetivo e a organização do documento é:', o: ['A introdução', 'A conclusão', 'O anexo', 'O índice'], c: 0, e: 'A conclusão sintetiza resultados.' },
  { m: 5, p: 'Um regulamento organiza-se em:', o: ['Capítulos, artigos, números e alíneas', 'Estrofes e versos', 'Parágrafos livres', 'Perguntas e respostas'], c: 0, e: 'Exemplo: Artigo 4.º, n.º 2, alínea a).' },

  // ── Módulo 6: protocolo empresarial ──
  { m: 6, p: 'Em Portugal, um licenciado é tratado formalmente por:', o: ['Senhor Doutor / Senhora Doutora', 'Senhor Licenciado', 'Vossa Excelência', 'Mestre'], c: 0, e: 'É um costume português, mais frequente do que no Brasil.' },
  { m: 6, p: 'Num e-mail a um ministro ou presidente de câmara usa-se:', o: ['Exmo. Senhor e Vossa Excelência', 'Olá, tudo bem?', 'Caro amigo', 'Prezado colega'], c: 0, e: 'São as formas de tratamento das altas entidades.' },
  { m: 6, p: 'Ao apresentar duas pessoas, apresenta-se:', o: ['A de menor hierarquia à de maior', 'A de maior hierarquia à de menor', 'Sempre a mais alta primeiro', 'Por ordem alfabética'], c: 0, e: 'Também o mais novo ao mais velho.' },
  { m: 6, p: 'Em contexto profissional, o cumprimento adequado num primeiro encontro é:', o: ['Um aperto de mão firme e breve', 'Dois beijinhos', 'Um abraço', 'Um aceno de longe'], c: 0, e: 'Os beijinhos são para contextos sociais e de confiança.' },
  { m: 6, p: 'Numa refeição de negócios, o convidado de honra senta-se:', o: ['À direita do anfitrião', 'À esquerda do anfitrião', 'Na ponta oposta da mesa', 'Onde quiser'], c: 0, e: 'O segundo convidado mais importante fica à esquerda.' },
  { m: 6, p: 'Ao atender o telefone num contexto profissional, deves:', o: ['Identificar-te logo com o nome e a empresa', 'Dizer só "Sim?"', 'Esperar que o outro se identifique', 'Começar pelo assunto sem cumprimentar'], c: 0, e: '"Bom dia, fala João Pereira, da empresa X."' },
]

const trabalhos = {
  tp: {
    titulo: 'Trabalhos Práticos: portefólio de escrita e apresentação oral',
    enunciado: `A ficha prevê **trabalhos práticos** com 50% da nota (mínimo 7 valores). Este enunciado junta-os num **portefólio** com cinco peças, escritas na norma europeia com o Acordo Ortográfico.

## As peças

1. **Resumo** (módulo 2): escolhe um artigo de opinião ou de divulgação científica (1 a 2 páginas) e faz um resumo com cerca de um quarto do tamanho.
2. **Carta formal** (módulo 5): pedido de estágio curricular a uma empresa de informática real ou imaginada, com todos os elementos da carta formal.
3. **Ata** (módulo 5): ata de uma reunião (real, como uma reunião de grupo de trabalho, ou simulada) com pelo menos dois pontos na ordem de trabalhos.
4. **Currículo** (módulo 5): o teu CV em formato Europass ou próprio, com no máximo 2 páginas, mais uma carta de apresentação.
5. **Apresentação oral** (módulos 1 e 3): 5 minutos sobre um tema à escolha, com uma abertura que prenda a atenção e pelo menos duas figuras de retórica. Grava-te em vídeo.

## Revisão final

Antes de entregar, revê cada peça com a lista do módulo 4: consoantes mudas, acentuação, pontuação (sobretudo a vírgula entre sujeito e verbo), *há/à/a*, *haver* no singular, vocabulário e colocação dos pronomes da norma europeia.`,
    criterios: [
      { t: 'Resumo: fidelidade às ideias, concisão e palavras próprias', peso: 15 },
      { t: 'Carta formal: estrutura completa e registo adequado', peso: 20 },
      { t: 'Ata: estrutura, texto seguido e deliberações claras', peso: 15 },
      { t: 'Currículo e carta de apresentação', peso: 15 },
      { t: 'Apresentação oral: estrutura, voz, postura e olhar', peso: 20 },
      { t: 'Correção linguística na norma europeia (AO90)', peso: 15 },
    ],
  },
}

export default { aulas, questoes, trabalhos }
