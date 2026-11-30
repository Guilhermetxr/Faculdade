// Ferramentas Informáticas: aulas e banco de questões (programa alinhado com a ECDL/ICDL).
// Gerado a partir da ficha ECTS (conteúdo detalhado); rever com o material das aulas.
// O exame da UC é prático; aqui treina-se a parte teórica. Os exercícios de cada aula são para fazer no computador.

const aulas = [
  { id: 'f01-sistemas-informaticos', m: 1, titulo: 'Hardware, software e unidades de informação', min: 50, video: true },
  { id: 'f02-windows', m: 2, titulo: 'O sistema operativo Windows', min: 50, video: true },
  { id: 'f03-internet-email', m: 3, titulo: 'Internet, pesquisa e correio eletrónico', min: 50, video: true },
  { id: 'f04-apresentacoes', m: 4, titulo: 'Apresentações', min: 50, video: true },
  { id: 'f05-texto-estilos-indices', m: 5, titulo: 'Processamento de texto: estilos, campos e índices', min: 50, video: true },
  { id: 'f06-impressao-serie-revisao', m: 5, titulo: 'Impressão em série e revisão de documentos', min: 50, video: true },
  { id: 'f07-folha-formulas', m: 6, titulo: 'Folha de cálculo: fórmulas, funções e referências', min: 55, video: true },
  { id: 'f08-folha-graficos-filtros', m: 6, titulo: 'Folha de cálculo: gráficos, séries e filtros', min: 55, video: true },
  { id: 'f09-colaborativas', m: 7, titulo: 'Ferramentas colaborativas, importação e exportação', min: 50, video: true },
]

const questoes = [
  // ── Módulo 1: sistemas informáticos ──
  { m: 1, p: 'Que componente executa as instruções dos programas?', o: ['O processador (CPU)', 'A memória RAM', 'O disco SSD', 'A placa de rede'], c: 0, e: 'A RAM guarda os dados em uso; o SSD guarda-os de forma permanente.' },
  { m: 1, p: 'O que acontece ao conteúdo da **RAM** quando o computador se desliga?', o: ['Perde-se', 'Fica guardado', 'Passa para a ROM', 'É enviado para a nuvem'], c: 0, e: 'A RAM é memória volátil.' },
  { m: 1, p: 'Um ecrã tátil é um periférico de:', o: ['Entrada e saída', 'Só entrada', 'Só saída', 'Armazenamento'], c: 0, e: 'Mostra imagem (saída) e recebe toques (entrada).' },
  { m: 1, p: 'Quantos bits tem um byte?', o: ['8', '2', '10', '1024'], c: 0, e: 'Um byte = 8 bits.' },
  { m: 1, p: 'Usando a convenção de 1024, quantos MB tem 1 GB?', o: ['1024', '1000', '100', '8'], c: 0, e: '1 GB = 1024 MB.' },
  { m: 1, p: 'Uma ligação de 80 Mbps transfere no máximo, aproximadamente:', o: ['10 MB por segundo', '80 MB por segundo', '640 MB por segundo', '1 MB por segundo'], c: 0, e: 'Mbps são megabits: 80 ÷ 8 = 10 megabytes por segundo.' },
  { m: 1, p: 'Qual destes é **software de sistema**?', o: ['Linux', 'LibreOffice Calc', 'Firefox', 'Photoshop'], c: 0, e: 'O sistema operativo é software de sistema; os outros são aplicações.' },
  { m: 1, p: 'Software cujo código-fonte pode ser estudado, alterado e redistribuído chama-se:', o: ['Software livre (código aberto)', 'Freeware', 'Shareware', 'Proprietário'], c: 0, e: 'Freeware é gratuito mas fechado; shareware é para experimentar e pagar depois.' },

  // ── Módulo 2: Windows ──
  { m: 2, p: 'Que tecla muda o nome de um ficheiro selecionado no Explorador?', o: ['F2', 'F5', 'F1', 'F12'], c: 0, e: 'F5 atualiza a janela; F1 abre a ajuda.' },
  { m: 2, p: 'Para selecionar vários ficheiros **não seguidos**, clicas em cada um com a tecla:', o: ['Ctrl', 'Shift', 'Alt', 'Tab'], c: 0, e: 'Shift seleciona um intervalo seguido.' },
  { m: 2, p: 'Arrastar um ficheiro do Ambiente de Trabalho para uma pen USB:', o: ['Copia o ficheiro', 'Move o ficheiro', 'Cria um atalho', 'Comprime o ficheiro'], c: 0, e: 'Entre unidades diferentes, arrastar copia; na mesma unidade, move.' },
  { m: 2, p: '`Shift+Delete` sobre um ficheiro:', o: ['Elimina-o sem passar pela Reciclagem', 'Envia-o para a Reciclagem', 'Muda-lhe o nome', 'Cria uma cópia'], c: 0, e: 'É uma eliminação definitiva; o Delete simples envia para a Reciclagem.' },
  { m: 2, p: 'Qual destes caracteres **não** pode ser usado no nome de um ficheiro no Windows?', o: ['`?`', '`-`', '`_`', '`(`'], c: 0, e: 'Proibidos: \\ / : * ? " < > |' },
  { m: 2, p: 'A extensão `.xlsx` indica um ficheiro de:', o: ['Folha de cálculo', 'Texto', 'Apresentação', 'Imagem'], c: 0, e: '.docx é texto, .pptx é apresentação.' },
  { m: 2, p: 'Porque é que compactar uma pasta de vídeos MP4 quase não reduz o tamanho?', o: ['Os MP4 já estão comprimidos', 'O ZIP não aceita vídeos', 'Os vídeos são protegidos', 'O Windows não compacta pastas'], c: 0, e: 'Formatos como JPG, MP3 e MP4 já são comprimidos.' },
  { m: 2, p: 'Que atalho abre o Gestor de Tarefas diretamente?', o: ['Ctrl+Shift+Esc', 'Ctrl+Alt+T', 'Windows+E', 'Alt+F4'], c: 0, e: 'Windows+E abre o Explorador; Alt+F4 fecha a janela ativa.' },
  { m: 2, p: 'Onde se escolhe que programa abre os ficheiros PDF por predefinição?', o: ['Definições → Aplicações → Aplicações predefinidas', 'Definições → Personalização', 'Gestor de Tarefas', 'Painel de Reciclagem'], c: 0, e: 'As aplicações predefinidas associam tipos de ficheiro a programas.' },

  // ── Módulo 3: informação e comunicação ──
  { m: 3, p: 'No URL `https://www.ipb.pt/esact`, qual é o domínio?', o: ['www.ipb.pt', 'https', '/esact', 'pt'], c: 0, e: 'https é o protocolo e /esact é o caminho.' },
  { m: 3, p: 'O que garante o **HTTPS**?', o: ['Que a comunicação com o site é cifrada', 'Que o site é verdadeiro e honesto', 'Que não há publicidade', 'Que a página carrega mais depressa'], c: 0, e: 'Cifra os dados, mas um site de phishing também pode ter HTTPS.' },
  { m: 3, p: 'Que pesquisa encontra só PDFs no site do IPB?', o: ['`regulamento filetype:pdf site:ipb.pt`', '`regulamento pdf ipb`', '`"regulamento" -pdf site:ipb.pt`', '`regulamento OR pdf OR ipb`'], c: 0, e: 'filetype: limita o tipo de ficheiro e site: limita o site.' },
  { m: 3, p: 'Num motor de pesquisa, as aspas `"..."` servem para:', o: ['Procurar a frase exata', 'Excluir palavras', 'Procurar sinónimos', 'Limitar a um site'], c: 0, e: 'O sinal - exclui palavras.' },
  { m: 3, p: 'Para enviar um e-mail a 50 pessoas sem que vejam os endereços umas das outras, usas:', o: ['Bcc (Cco)', 'Cc', 'Para', 'Reencaminhar'], c: 0, e: 'Os destinatários em Bcc ficam ocultos.' },
  { m: 3, p: 'A navegação privada (anónima) do browser:', o: ['Não guarda o histórico no computador, mas não te torna anónimo na rede', 'Esconde a tua identidade de todos os sites', 'Impede vírus', 'Torna a ligação mais rápida'], c: 0, e: 'O fornecedor de internet e os sites continuam a ver a ligação.' },
  { m: 3, p: 'Qual protocolo mantém o e-mail sincronizado no servidor entre vários dispositivos?', o: ['IMAP', 'POP3', 'SMTP', 'FTP'], c: 0, e: 'O SMTP envia; o POP3 descarrega e normalmente apaga do servidor.' },
  { m: 3, p: 'Qual destes é um sinal típico de **phishing**?', o: ['Pede urgência e tem um link que não corresponde ao site real', 'Vem do e-mail institucional com assunto claro', 'Não tem anexos', 'Está escrito em português correto'], c: 0, e: 'Passa o rato sobre o link para ver o endereço real antes de clicar.' },

  // ── Módulo 4: apresentações ──
  { m: 4, p: 'O que é um **storyboard** de uma apresentação?', o: ['O esboço da sequência de diapositivos, feito antes de os criar', 'Um tipo de transição', 'O modelo global de diapositivos', 'A vista do orador'], c: 0, e: 'Planeia-se a mensagem e a sequência antes de abrir o programa.' },
  { m: 4, p: 'Onde se coloca o logótipo para aparecer em **todos** os diapositivos?', o: ['No modelo global de diapositivos', 'Em cada diapositivo à mão', 'Nas notas do orador', 'Numa transição'], c: 0, e: 'O modelo global (Slide Master) define a aparência comum.' },
  { m: 4, p: 'Uma **transição** é:', o: ['O efeito na passagem de um diapositivo para outro', 'O efeito de entrada de um objeto', 'Uma ligação para um site', 'Um esquema de diapositivo'], c: 0, e: 'O efeito num objeto chama-se animação.' },
  { m: 4, p: 'Que tecla inicia a apresentação a partir do primeiro diapositivo?', o: ['F5', 'F2', 'F7', 'F9'], c: 0, e: 'Shift+F5 começa no diapositivo atual.' },
  { m: 4, p: 'Para criar um menu que salta para diapositivos diferentes da apresentação, usas:', o: ['Hiperligações para diapositivos desta apresentação', 'Animações de saída', 'Transições aleatórias', 'Notas do orador'], c: 0, e: 'As hiperligações (Ctrl+K) podem apontar para outro diapositivo.' },
  { m: 4, p: 'Qual é uma boa prática no texto dos diapositivos?', o: ['Poucas linhas curtas e letra de pelo menos 24 pt', 'Parágrafos completos para o público ler', 'Uma animação diferente em cada linha', 'Letra de 12 pt para caber mais'], c: 0, e: 'O diapositivo apoia o orador; não é um documento para ler.' },
  { m: 4, p: 'A **vista do orador** mostra no ecrã do apresentador:', o: ['As notas e o diapositivo seguinte', 'A apresentação em modo de edição', 'Só o diapositivo atual', 'O modelo global'], c: 0, e: 'O público vê só o diapositivo.' },

  // ── Módulo 5: processamento de texto ──
  { m: 5, p: 'Qual a principal vantagem de usar **estilos** nos títulos?', o: ['Permitem gerar o índice automático e mudar todos os títulos de uma vez', 'Tornam o ficheiro mais pequeno', 'Impedem erros ortográficos', 'Protegem o documento'], c: 0, e: 'O índice é gerado a partir dos estilos de título.' },
  { m: 5, p: 'Para começar um capítulo numa nova página, deves usar:', o: ['Uma quebra de página (Ctrl+Enter)', 'Vários Enter seguidos', 'Um espaço grande', 'Uma tabela vazia'], c: 0, e: 'Com Enters, qualquer alteração antes desarruma o documento.' },
  { m: 5, p: 'Para ter só um anexo em orientação paisagem, é preciso:', o: ['Uma quebra de secção', 'Uma quebra de página', 'Um novo estilo', 'Uma nota de rodapé'], c: 0, e: 'Cada secção pode ter orientação e margens próprias.' },
  { m: 5, p: 'Um **campo** num documento é:', o: ['Texto calculado e atualizado automaticamente, como o número de página', 'Uma caixa de texto', 'Um comentário', 'Uma célula de tabela'], c: 0, e: 'Datas, números de página, legendas e referências cruzadas são campos.' },
  { m: 5, p: 'O índice de figuras é gerado a partir de:', o: ['As legendas das figuras', 'Os estilos Título 1', 'As notas de rodapé', 'Os comentários'], c: 0, e: 'Por isso convém inserir legendas com a ferramenta própria.' },
  { m: 5, p: 'Numa impressão em série, a tabela com os nomes e moradas chama-se:', o: ['Origem de dados', 'Documento principal', 'Campo de união', 'Modelo global'], c: 0, e: 'O documento principal tem o texto comum; os campos de união ligam aos dados.' },
  { m: 5, p: 'Para que serve o **registo de alterações**?', o: ['Marcar cada alteração com autor, para depois ser aceite ou rejeitada', 'Guardar versões automáticas', 'Corrigir a ortografia', 'Bloquear o documento'], c: 0, e: 'Quem revê aceita ou rejeita cada alteração.' },
  { m: 5, p: 'Para imprimir as páginas 1, 2, 3 e 6, escreves:', o: ['`1-3, 6`', '`1;3;6`', '`1 a 6`', '`1:3+6`'], c: 0, e: 'O hífen indica um intervalo e a vírgula separa.' },
  { m: 5, p: 'O verificador marca "facto" e "receção" como erros. O mais provável é que:', o: ['O idioma esteja definido como Português (Brasil)', 'As palavras estejam mesmo erradas', 'O documento esteja protegido', 'Faltem estilos'], c: 0, e: 'Define o idioma como Português (Portugal).' },

  // ── Módulo 6: folha de cálculo ──
  { m: 6, p: 'Qual o resultado de `=2+3*4`?', o: ['14', '20', '24', '9'], c: 0, e: 'A multiplicação tem prioridade: 3×4 = 12, mais 2.' },
  { m: 6, p: 'A fórmula `=B2*C2` em D2 é copiada para D3. Fica:', o: ['`=B3*C3`', '`=B2*C2`', '`=C3*D3`', '`=B3*C2`'], c: 0, e: 'As referências relativas ajustam-se à nova linha.' },
  { m: 6, p: 'A taxa de IVA está em F1. Qual fórmula em C2 pode ser copiada para baixo sem erros?', o: ['`=B2*$F$1`', '`=B2*F1`', '`=$B$2*F1`', '`=B2*F$2`'], c: 0, e: 'F1 tem de ser absoluta; B2 deve continuar relativa.' },
  { m: 6, p: 'Na referência `$A1`, ao copiar a fórmula:', o: ['A coluna fica fixa e a linha muda', 'A linha fica fixa e a coluna muda', 'Nada muda', 'Tudo muda'], c: 0, e: 'O cifrão fixa o que vem logo a seguir.' },
  { m: 6, p: 'Que função conta quantos alunos têm nota maior ou igual a 9,5?', o: ['`=CONTAR.SE(E2:E30;">=9,5")`', '`=CONTAR(E2:E30)`', '`=SOMA.SE(E2:E30;9,5)`', '`=SE(E2:E30>=9,5)`'], c: 0, e: 'CONTAR.SE conta as células que cumprem a condição.' },
  { m: 6, p: 'O erro `#DIV/0!` significa:', o: ['Divisão por zero', 'Nome de função errado', 'Coluna estreita demais', 'Valor não encontrado'], c: 0, e: '#NOME? é nome errado; #### é coluna estreita; #N/D é valor não encontrado.' },
  { m: 6, p: 'Escreves `jan` numa célula e arrastas a alça de preenchimento. Aparece:', o: ['fev, mar, abr…', 'jan, jan, jan…', 'jan1, jan2…', 'Um erro'], c: 0, e: 'O programa reconhece séries de meses e dias.' },
  { m: 6, p: 'Que gráfico é o mais adequado para mostrar a evolução das vendas ao longo de 12 meses?', o: ['Linhas', 'Circular', 'Dispersão', 'Radar'], c: 0, e: 'Linhas mostram tendências no tempo; o circular mostra partes de um todo.' },
  { m: 6, p: 'O filtro automático, ao mostrar só os alunos da turma B:', o: ['Esconde as outras linhas, sem as apagar', 'Apaga as outras linhas', 'Ordena a tabela', 'Cria uma folha nova'], c: 0, e: 'Ao limpar o filtro, todas as linhas voltam a aparecer.' },
  { m: 6, p: 'Na versão portuguesa, o separador de argumentos numa função é:', o: ['Ponto e vírgula', 'Vírgula', 'Ponto', 'Dois pontos'], c: 0, e: 'A vírgula é o separador decimal. Os dois pontos indicam intervalos (A1:A10).' },

  // ── Módulo 7: colaborativas ──
  { m: 7, p: 'Queres que um colega deixe notas no documento sem alterar o texto. Que permissão dás?', o: ['Comentar', 'Ver', 'Editar', 'Proprietário'], c: 0, e: 'Partilha sempre com o mínimo necessário.' },
  { m: 7, p: 'O **histórico de versões** de um documento na nuvem permite:', o: ['Ver e restaurar versões anteriores', 'Apagar o documento de vez', 'Mudar o formato para PDF', 'Bloquear a edição'], c: 0, e: 'Uma alteração errada pode sempre ser revertida.' },
  { m: 7, p: 'Um ficheiro **CSV** é:', o: ['Texto simples com uma linha por registo e campos separados por um delimitador', 'Um formato binário do Excel', 'Uma imagem de tabela', 'Uma base de dados com fórmulas'], c: 0, e: 'É o formato universal para trocar tabelas entre programas.' },
  { m: 7, p: 'Importaste um CSV e os acentos aparecem como "Ã§". O que deves ajustar?', o: ['A codificação (UTF-8)', 'O delimitador', 'O tipo de coluna', 'A largura da coluna'], c: 0, e: 'Caracteres estranhos nos acentos indicam codificação errada.' },
  { m: 7, p: 'Ao importar números de telefone, a coluna deve ser do tipo:', o: ['Texto', 'Número', 'Moeda', 'Data'], c: 0, e: 'Como número perde zeros à esquerda e o sinal +.' },
  { m: 7, p: 'Para colar o resultado de fórmulas sem as fórmulas, usas:', o: ['Colar especial → Valores', 'Ctrl+V', 'Colar como imagem', 'Transpor'], c: 0, e: 'O colar especial deixa escolher o que se cola.' },
  { m: 7, p: 'Qual é um cuidado a ter com ferramentas na nuvem?', o: ['Os dados ficam em servidores de terceiros: atenção a dados pessoais', 'Não permitem trabalhar a mais de uma pessoa', 'Não guardam versões', 'Só funcionam em Windows'], c: 0, e: 'Também dependem da ligação à internet.' },
]

export default { aulas, questoes, trabalhos: {} }
