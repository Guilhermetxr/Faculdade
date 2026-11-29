// Inglês Técnico: aulas, banco de questões e apresentação oral.
// Explicações em português, exemplos em inglês. Videoaulas narradas em inglês com legenda em português.
// Gerado a partir da ficha ECTS (conteúdo detalhado); rever com o material das aulas.

const aulas = [
  { id: 'i01-reading-strategies', m: 1, titulo: 'Reading technical texts: estratégias de leitura', min: 12, video: true },
  { id: 'i02-word-formation', m: 1, titulo: 'Building vocabulary: como se formam as palavras', min: 11, video: true },
  { id: 'i03-hardware-software', m: 3, titulo: 'IT vocabulary: hardware and software', min: 10, video: true },
  { id: 'i04-networks-web', m: 3, titulo: 'IT vocabulary: networks and the web', min: 10, video: true },
  { id: 'i05-describing-instructions', m: 3, titulo: 'Describing products, processes and instructions', min: 12, video: true },
  { id: 'i06-opinions-requests', m: 2, titulo: 'Opinions, preferences, requests and suggestions', min: 11, video: true },
  { id: 'i07-past-narration', m: 2, titulo: 'Narrating past events: contar o que aconteceu', min: 11, video: true },
  { id: 'i08-emails-reports', m: 4, titulo: 'Professional communication: emails, memos and reports', min: 13, video: true },
  { id: 'i09-tenses-modals', m: 5, titulo: 'Grammar: verb tenses and modal verbs', min: 13, video: true },
  { id: 'i10-grammar-connectors', m: 5, titulo: 'Grammar: determiners, relatives, comparatives, connectors', min: 14, video: true },
]

const questoes = [
  // ── Módulo 1: reading technical texts ──
  { m: 1, p: 'Ler só o título, os subtítulos e as primeiras frases para saber de que trata um texto chama-se:', o: ['Skimming', 'Scanning', 'Detailed reading', 'Translating'], c: 0, e: 'Scanning é procurar uma informação concreta, como um número ou um nome.' },
  { m: 1, p: 'Procurar num manual só a página onde aparece "battery life" é:', o: ['Scanning', 'Skimming', 'Detailed reading', 'Summarizing'], c: 0, e: 'Procuras um dado concreto, sem ler o resto.' },
  { m: 1, p: 'O que significa **actually**?', o: ['Na verdade', 'Atualmente', 'Ativamente', 'Exatamente'], c: 0, e: 'É um falso amigo. "Atualmente" diz-se currently ou nowadays.' },
  { m: 1, p: 'Em programação, uma **library** é:', o: ['Uma biblioteca de código', 'Uma livraria', 'Um livro de instruções', 'Uma licença'], c: 0, e: 'Livraria diz-se bookshop.' },
  { m: 1, p: '**I realized that the file was missing** significa:', o: ['Percebi que o ficheiro faltava', 'Realizei o ficheiro que faltava', 'Recuperei o ficheiro perdido', 'Criei um ficheiro novo'], c: 0, e: 'To realize = perceber, dar-se conta.' },
  { m: 1, p: 'Qual é a tradução de **data**?', o: ['Dados', 'Data (dia do calendário)', 'Ficheiro', 'Base'], c: 0, e: 'Data do calendário diz-se date.' },
  { m: 1, p: 'Seguindo a regra *-tion* → *-ção*, **configuration** traduz-se por:', o: ['Configuração', 'Confirmação', 'Conferência', 'Ligação'], c: 0, e: 'É uma palavra transparente (cognate).' },
  { m: 1, p: 'O que significa **unreadable**?', o: ['Ilegível', 'Que se pode ler outra vez', 'Já lido', 'Fácil de ler'], c: 0, e: 'un- (não) + read (ler) + -able (que pode ser).' },
  { m: 1, p: 'O prefixo **re-** em *restart*, *reinstall*, *rewrite* significa:', o: ['Outra vez', 'Antes', 'Não', 'Demais'], c: 0, e: 'Restart = reiniciar.' },
  { m: 1, p: 'Como se traduz **network security policy**?', o: ['Política de segurança da rede', 'Rede de política de segurança', 'Segurança da política de rede', 'Polícia de segurança da rede'], c: 0, e: 'Nas palavras compostas, lê-se de trás para a frente: a palavra principal é a última.' },
  { m: 1, p: 'O sufixo **-less** em *wireless* significa:', o: ['Sem', 'Menos', 'Muito', 'Que pode ser'], c: 0, e: 'Wireless = sem fios.' },
  { m: 1, p: 'O que significa a sigla **ISP**?', o: ['Internet Service Provider', 'Internal System Program', 'Internet Security Protocol', 'Integrated Software Package'], c: 0, e: 'É o fornecedor de acesso à internet.' },

  // ── Módulo 3: IT vocabulary ──
  { m: 3, p: '**Keyboard** traduz-se por:', o: ['Teclado', 'Ecrã', 'Rato', 'Placa-mãe'], c: 0, e: 'Board de keys (teclas).' },
  { m: 3, p: 'O contrário de **to download** é:', o: ['To upload', 'To unload', 'To delete', 'To update'], c: 0, e: 'Download = descarregar; upload = carregar, enviar.' },
  { m: 3, p: '**My laptop freezes** significa:', o: ['O meu portátil bloqueia (fica sem responder)', 'O meu portátil está frio', 'O meu portátil desliga-se', 'O meu portátil aquece'], c: 0, e: 'To freeze = congelar, ficar parado.' },
  { m: 3, p: 'Como se diz **cópia de segurança** em inglês?', o: ['Backup', 'Safe copy', 'Security file', 'Copyright'], c: 0, e: 'Fazer uma cópia de segurança = to back up.' },
  { m: 3, p: '**Turn off the computer** significa:', o: ['Desliga o computador', 'Liga o computador', 'Vira o computador', 'Reinicia o computador'], c: 0, e: 'Turn on = ligar; turn off = desligar.' },
  { m: 3, p: '**Settings** traduz-se por:', o: ['Definições', 'Assentos', 'Instalações', 'Sessões'], c: 0, e: 'É o menu de configuração de uma aplicação.' },
  { m: 3, p: 'Em redes, **bandwidth** é:', o: ['A largura de banda', 'Uma banda de música', 'Um cabo', 'Uma falha'], c: 0, e: 'Mede quanta informação passa por segundo.' },
  { m: 3, p: 'Um **data breach** é:', o: ['Uma fuga de dados', 'Uma cópia de dados', 'Uma pausa no trabalho', 'Uma base de dados'], c: 0, e: 'Quando dados confidenciais são expostos ou roubados.' },
  { m: 3, p: '**To encrypt** significa:', o: ['Cifrar', 'Apagar', 'Comprimir', 'Imprimir'], c: 0, e: 'O contrário é to decrypt (decifrar).' },
  { m: 3, p: 'Qual a forma correta para descrever a função de um produto?', o: ['It is used for storing files.', 'It is used for store files.', 'It uses for storing files.', 'It is use to storing files.'], c: 0, e: 'Used for + -ing, ou used to + verbo (it is used to store files).' },
  { m: 3, p: 'Qual a ordem correta?', o: ['a fast reliable laptop', 'a laptop fast reliable', 'a laptop reliable and fast it is', 'a fast laptop reliable'], c: 0, e: 'Em inglês o adjetivo vem antes do nome.' },
  { m: 3, p: 'Passa para a voz passiva: **The system encrypts the data.**', o: ['The data is encrypted.', 'The data encrypts.', 'The data was encrypting.', 'The system is encrypted the data.'], c: 0, e: 'Passiva: is/are + particípio passado.' },
  { m: 3, p: 'Num processo, que palavra indica o **último** passo?', o: ['Finally', 'First', 'Then', 'Next'], c: 0, e: 'First, then, next, after that, finally.' },
  { m: 3, p: 'Como se diz "não partilhes a tua palavra-passe" numa instrução?', o: ["Don't share your password.", 'No share your password.', "You don't sharing your password.", 'Not to share you password.'], c: 0, e: 'Imperativo negativo: do not (don\'t) + verbo.' },

  // ── Módulo 5: grammar ──
  { m: 5, p: 'Qual está correta?', o: ['The program works.', 'The program work.', 'The program working.', 'The program is work.'], c: 0, e: 'Present simple na 3.ª pessoa do singular leva -s.' },
  { m: 5, p: 'Escolhe a forma correta: **The system ____ right now.**', o: ['is updating', 'updates', 'updated', 'has update'], c: 0, e: 'Right now pede o present continuous.' },
  { m: 5, p: 'Escolhe: **I ____ the antivirus yesterday.**', o: ['installed', 'have installed', 'install', 'am installing'], c: 0, e: 'Com um momento definido (yesterday) usa-se o past simple.' },
  { m: 5, p: '**I have already finished the report** usa o:', o: ['Present perfect', 'Past simple', 'Present continuous', 'Future'], c: 0, e: 'Have/has + particípio; already é típico do present perfect.' },
  { m: 5, p: '**You mustn\'t share your password** significa:', o: ['É proibido partilhares a palavra-passe', 'Não és obrigado a partilhá-la', 'Talvez devas partilhá-la', 'Podes partilhá-la'], c: 0, e: "Mustn't = proibição. Don't have to = não é necessário." },
  { m: 5, p: '**You don\'t have to restart the computer** significa:', o: ['Não é necessário reiniciar', 'É proibido reiniciar', 'Tens de reiniciar', 'Não consegues reiniciar'], c: 0, e: 'Não há obrigação, mas podes fazê-lo.' },
  { m: 5, p: 'Qual está correta?', o: ['She can code in Python.', 'She cans code in Python.', 'She can to code in Python.', 'She can codes in Python.'], c: 0, e: 'Os modais não levam -s nem to.' },
  { m: 5, p: 'Para dar um **conselho**, usa-se:', o: ['should', 'must', 'can', 'might'], c: 0, e: 'You should back up your files.' },
  { m: 5, p: 'Qual está correta?', o: ['I need some information.', 'I need an information.', 'I need informations.', 'I need many informations.'], c: 0, e: 'Information é incontável.' },
  { m: 5, p: 'Escolhe: **There aren\'t ____ errors in the code.**', o: ['any', 'some', 'a', 'much'], c: 0, e: 'Any em frases negativas e perguntas.' },
  { m: 5, p: 'Completa: **The technician ____ fixed the network is new.**', o: ['who', 'which', 'where', 'whose'], c: 0, e: 'Who para pessoas; which para coisas; where para lugares.' },
  { m: 5, p: 'Completa: **The office ____ I work has fast Wi-Fi.**', o: ['where', 'who', 'which', 'whose'], c: 0, e: 'Where refere-se a um lugar.' },
  { m: 5, p: 'Qual o comparativo correto?', o: ['An SSD is faster than a hard drive.', 'An SSD is more fast than a hard drive.', 'An SSD is fastest than a hard drive.', 'An SSD is faster that a hard drive.'], c: 0, e: 'Adjetivos curtos: -er + than.' },
  { m: 5, p: 'O superlativo de **good** é:', o: ['the best', 'the goodest', 'the better', 'the most good'], c: 0, e: 'Good, better, the best (irregular).' },
  { m: 5, p: 'Qual conector exprime **contraste**?', o: ['However', 'Therefore', 'Moreover', 'For example'], c: 0, e: 'Therefore = consequência; moreover = acrescentar.' },
  { m: 5, p: 'Completa: **The disk was full. ____, the server stopped.**', o: ['As a result', 'However', 'Although', 'For instance'], c: 0, e: 'Exprime consequência.' },
  { m: 5, p: 'Qual a diferença entre **its** e **it\'s**?', o: ["its = dele (de uma coisa); it's = it is", 'São a mesma coisa', "its = it is; it's = dele", "it's só se usa no plural"], c: 0, e: "The app updates its data. It's a good app." },

  // ── Módulo 2: language functions ──
  { m: 2, p: 'Qual está correta?', o: ['I agree with you.', 'I am agree with you.', 'I agreeing with you.', 'I am agreed you.'], c: 0, e: 'Agree é um verbo: não leva am.' },
  { m: 2, p: 'Qual é a forma **mais formal** de pedir um ficheiro?', o: ['I would be grateful if you could send me the file.', 'Send me the file.', 'Can you send me the file?', 'Give me the file, OK?'], c: 0, e: 'Usa-se em e-mails formais.' },
  { m: 2, p: 'Completa: **Would you mind ____ the door?**', o: ['closing', 'close', 'to close', 'closed'], c: 0, e: 'Mind + verbo em -ing.' },
  { m: 2, p: 'Qual frase faz uma **sugestão**?', o: ["Why don't we use the cloud?", 'I used the cloud.', 'The cloud is used.', 'I must use the cloud.'], c: 0, e: "Why don't we…?, Let's…, How about + -ing?" },
  { m: 2, p: 'Completa: **How about ____ the server?**', o: ['restarting', 'restart', 'to restart', 'restarted'], c: 0, e: 'How about + -ing.' },
  { m: 2, p: '**I\'d rather work from home** significa:', o: ['Preferia trabalhar a partir de casa', 'Trabalhei em casa', 'Tenho de trabalhar em casa', 'Raramente trabalho em casa'], c: 0, e: "I'd rather = I would rather (preferia)." },
  { m: 2, p: 'Para recusar um pedido com educação, dizes:', o: ["I'm afraid I can't.", 'No.', "I don't want.", 'Never.'], c: 0, e: "I'm afraid = lamento, receio que." },
  { m: 2, p: 'O passado de **send** é:', o: ['sent', 'sended', 'sanded', 'send'], c: 0, e: 'É um verbo irregular.' },
  { m: 2, p: 'Qual está correta?', o: ['Did you find the error?', 'Did you found the error?', 'Do you found the error?', 'You did find the error?'], c: 0, e: 'Com did, o verbo volta à forma base.' },
  { m: 2, p: 'Completa: **I ____ the system when the power went off.**', o: ['was updating', 'updated', 'am updating', 'have updated'], c: 0, e: 'Past continuous: ação a decorrer interrompida por outra.' },
  { m: 2, p: 'O passado de **lose** (perder) é:', o: ['lost', 'losed', 'loosed', 'lose'], c: 0, e: 'Lose, lost, lost.' },
  { m: 2, p: 'Escolhe a negativa correta: **The backup ____.**', o: ["didn't work", "didn't worked", "not worked", "doesn't worked"], c: 0, e: "Didn't + forma base." },

  // ── Módulo 4: professional communication ──
  { m: 4, p: 'Num e-mail formal a uma pessoa cujo nome **não sabes**, começas com:', o: ['Dear Sir or Madam,', 'Hi there,', 'Dear friend,', 'Hello!'], c: 0, e: 'E terminas com Yours faithfully (ou Kind regards).' },
  { m: 4, p: 'Para dizer que vai um ficheiro anexado, num e-mail formal:', o: ['Please find attached my CV.', 'Here is my CV, mate.', 'I attach you my CV.', 'Look at my CV.'], c: 0, e: 'Expressão fixa nos e-mails profissionais.' },
  { m: 4, p: '**I look forward to hearing from you** significa:', o: ['Aguardo a sua resposta', 'Olho para a frente para o ouvir', 'Vou telefonar-lhe', 'Obrigado pela resposta'], c: 0, e: 'Repara: forward to + -ing.' },
  { m: 4, p: 'Qual característica é do registo **formal**?', o: ['Sem contrações: I am, I would', 'Uso de Cheers no fim', 'Começar com Hi', 'Usar emojis'], c: 0, e: "As contrações (I'm, I'd) são do registo informal." },
  { m: 4, p: 'Um **memo** é:', o: ['Uma mensagem interna curta para pessoas da organização', 'Uma carta a um cliente', 'Um relatório anual', 'Um currículo'], c: 0, e: 'Tem To, From, Date e Subject.' },
  { m: 4, p: 'A primeira frase de um e-mail formal deve:', o: ['Dizer o motivo: I am writing to…', 'Falar do tempo', 'Pedir desculpa', 'Ter a assinatura'], c: 0, e: 'O destinatário deve perceber logo o assunto.' },
  { m: 4, p: 'Num relatório, a secção onde se propõem ações chama-se:', o: ['Recommendations', 'Findings', 'Introduction', 'Abstract'], c: 0, e: 'Findings são os resultados observados.' },
  { m: 4, p: '**Sorry for the delay in replying** significa:', o: ['Desculpe a demora na resposta', 'Lamento o atraso do comboio', 'Desculpe responder tão cedo', 'Peço desculpa pela resposta'], c: 0, e: 'Frase útil no início de um e-mail.' },
]

const trabalhos = {
  apresentacao: {
    titulo: 'Apresentação oral: present a tech product',
    enunciado: `A ficha prevê uma **apresentação oral** com 30% da nota (mínimo 7 valores). Vais apresentar **em inglês**, durante **5 minutos**, um produto ou serviço de informática à tua escolha (um portátil, uma app, um serviço na nuvem, um router…), seguido de 2 minutos de perguntas.

## Estrutura e frases que podes usar

1. **Introduction**: *Good morning, everyone. Today I'm going to talk about…* / *My presentation has three parts.*
2. **What it is**: *It is a… It is used for… It was launched in…* (módulo 3)
3. **Main features**: *It has… It allows you to… It is faster than…* (comparativos, módulo 5)
4. **How it works / how to use it**: *First… Then… Finally…* (passiva e imperativo, módulo 3)
5. **Your opinion**: *In my opinion… I think… However…* (módulo 2)
6. **Conclusion**: *To sum up… Thank you for listening. Do you have any questions?*

## Como preparar

- Escreve o texto completo e lê-o em voz alta com a ajuda de um tradutor com áudio, para ouvires a pronúncia.
- Faz diapositivos só com palavras-chave e imagens, sem o texto completo (módulo 4 de Ferramentas Informáticas).
- Ensaia com cronómetro: 5 minutos são cerca de 500 palavras faladas devagar.
- Prepara respostas para 3 perguntas prováveis (preço, vantagens, desvantagens).

Para a autoavaliação, grava-te em vídeo e avalia-te com os critérios abaixo.`,
    criterios: [
      { t: 'Estrutura clara: introdução, desenvolvimento e conclusão', peso: 15 },
      { t: 'Vocabulário técnico correto e variado', peso: 20 },
      { t: 'Gramática: tempos verbais, comparativos, passiva', peso: 20 },
      { t: 'Pronúncia e fluência', peso: 20 },
      { t: 'Apoio visual (diapositivos com palavras-chave e imagens)', peso: 10 },
      { t: 'Resposta às perguntas e cumprimento do tempo', peso: 15 },
    ],
  },
}

export default { aulas, questoes, trabalhos }
