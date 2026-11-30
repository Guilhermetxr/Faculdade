# Internet, pesquisa e correio eletrónico

> **No fim desta aula consegues:**
> - distinguir a internet da *web* e explicar, de forma simples, o que acontece quando abres um *site*;
> - ler um URL e identificar o protocolo, o domínio e o caminho;
> - usar o *browser* com eficiência (separadores, favoritos, histórico, navegação privada, *cookies*);
> - pesquisar com operadores avançados e avaliar a credibilidade de uma fonte;
> - escrever e organizar *emails* profissionais (Para, Cc, Bcc, anexos, assinatura);
> - reconhecer *phishing* e proteger as tuas contas com boas palavras-passe e autenticação de dois fatores.

## Internet e *web*: não são a mesma coisa

A **internet** é a **rede mundial de redes**: milhões de computadores e equipamentos ligados entre si, que comunicam usando um conjunto comum de regras (protocolos), o **TCP/IP**. É a infraestrutura: cabos submarinos, fibra ótica, antenas, *routers*.

A ***web*** (*World Wide Web*) é **um dos serviços** que funcionam sobre a internet: o conjunto de páginas ligadas por hiperligações, que vês no *browser*. Foi criada por Tim Berners-Lee em 1989, no CERN. Outros serviços que usam a internet, mas não são a *web*: o correio eletrónico, as videochamadas, os jogos *online*, a transferência de ficheiros.

Analogia: a internet é a rede de estradas; a *web* é um dos serviços que usam as estradas (como os autocarros), mas há outros (camiões, táxis).

### O que acontece quando escreves um endereço

Quando escreves `www.ipb.pt` e carregas em Enter, acontece em menos de um segundo:

1. **DNS**: o teu computador pergunta a um servidor DNS (*Domain Name System*, a "lista telefónica" da internet) qual é o **endereço IP** de `www.ipb.pt`. Os computadores não percebem nomes, só números (algo como `203.0.113.25` em IPv4, ou um endereço mais longo em IPv6).
2. **Ligação**: o *browser* liga-se ao servidor com esse IP.
3. **Pedido HTTP(S)**: o *browser* pede a página ("dá-me a página inicial").
4. **Resposta**: o servidor envia o HTML, as imagens, os estilos e os *scripts*.
5. **Apresentação**: o *browser* junta tudo e mostra a página.

Vais aprofundar tudo isto em Redes e em Desenvolvimento Web.

### Anatomia de um URL

Um **URL** (*Uniform Resource Locator*) é o endereço completo de um recurso:

```
https://www.ipb.pt/esact/cursos/ctesp?ano=2027#candidaturas
└─┬─┘   └────┬────┘└─────────┬──────┘└──┬───┘└─────┬─────┘
protocolo  domínio        caminho     parâmetros   âncora
```

| Parte | Exemplo | Significado |
|---|---|---|
| **Protocolo** | `https` | Como comunicar; **HTTPS** = HTTP com cifragem |
| **Domínio** | `www.ipb.pt` | O servidor. Lê-se da direita para a esquerda: `.pt` (domínio de topo, Portugal), `ipb` (o nome registado), `www` (subdomínio) |
| **Caminho** | `/esact/cursos/ctesp` | A página dentro do *site* (como as pastas da aula 2) |
| **Parâmetros** | `?ano=2027` | Dados passados à página |
| **Âncora** | `#candidaturas` | Uma secção dentro da página |

Saber ler o **domínio** é uma competência de segurança fundamental, como vais ver na parte do *phishing*: `www.ipb.pt.login-seguro.com` **não** é do IPB; o domínio real é `login-seguro.com`.

### HTTPS e o cadeado

O **HTTPS** cifra a comunicação entre o teu *browser* e o servidor: ninguém pelo caminho (por exemplo, numa rede Wi-Fi pública) consegue ler o que envias. O cadeado na barra de endereço indica isso. Mas atenção: o cadeado **não garante que o *site* é honesto**, só que a ligação é privada. Um *site* falso também pode ter HTTPS.

## O *browser*

Os *browsers* (navegadores) mais usados: Chrome, Edge, Firefox e Safari. Funções que vale a pena dominar:

| Função | Atalho | Para quê |
|---|---|---|
| Novo separador | Ctrl + T | Abrir várias páginas |
| Reabrir separador fechado | **Ctrl + Shift + T** | Recuperar o que fechaste sem querer |
| Abrir ligação noutro separador | Ctrl + clique (ou botão do meio) | Não perder a página atual |
| Favoritos (marcadores) | Ctrl + D | Guardar páginas que usas muito |
| Histórico | Ctrl + H | Encontrar uma página que viste |
| Transferências | Ctrl + J | Ver os ficheiros descarregados |
| Procurar na página | **Ctrl + F** | Encontrar uma palavra num texto longo |
| Zoom | Ctrl + + / Ctrl + − / Ctrl + 0 | Ajustar o tamanho |
| Navegação privada | Ctrl + Shift + N (Chrome/Edge) ou Ctrl + Shift + P (Firefox) | Não guardar histórico nem *cookies* no fim |

### *Cookies*, *cache* e navegação privada

- ***Cookies***: pequenos ficheiros que os *sites* guardam no teu *browser* para se lembrarem de ti (sessão iniciada, carrinho de compras, preferências). Os ***cookies* de terceiros** servem sobretudo para seguir a tua navegação entre *sites* e mostrar publicidade. Na União Europeia, os *sites* têm de pedir consentimento para os *cookies* não essenciais (são os avisos que aparecem em todo o lado).
- ***Cache***: cópias locais de imagens e ficheiros dos *sites*, para carregarem mais depressa da próxima vez. Quando um *site* parece "estragado" depois de uma atualização, limpar a *cache* (Ctrl + Shift + Delete) resolve muitas vezes.
- **Navegação privada**: não guarda histórico, *cookies* nem formulários **no teu computador** depois de fechares a janela. **Não te torna anónimo**: o *site*, o teu fornecedor de internet e a rede da escola ou da empresa continuam a ver o que fazes.

## Pesquisar bem

Saber pesquisar é uma das competências mais valiosas de um informático: grande parte do trabalho real é encontrar a resposta certa depressa (na documentação, em fóruns, nas mensagens de erro).

### Operadores de pesquisa

Funcionam no Google e, na maioria, nos outros motores (Bing, DuckDuckGo):

| Operador | Exemplo | Resultado |
|---|---|---|
| `"…"` | `"undefined reference to"` | A frase **exata**, por esta ordem |
| `-` | `jaguar -carro` | Exclui resultados com "carro" |
| `site:` | `propinas site:ipb.pt` | Só resultados desse *site* ou domínio |
| `filetype:` | `regulamento avaliação filetype:pdf` | Só ficheiros desse tipo |
| `OR` | `Word OR LibreOffice índice automático` | Um termo ou o outro |
| `intitle:` | `intitle:tutorial excel procv` | A palavra tem de estar no título |
| `*` | `"o * é a unidade mínima"` | Uma palavra qualquer nesse lugar |
| `..` | `portátil 600..800 euros` | Um intervalo de números |

Podes combiná-los: `"segmentation fault" site:stackoverflow.com` encontra discussões sobre esse erro num só *site*.

### Estratégias

- **Usa palavras-chave, não perguntas inteiras**: `excel somar se condição` em vez de "como é que eu faço para somar só algumas células no excel".
- **Copia as mensagens de erro** entre aspas (sem as partes específicas do teu computador, como nomes de ficheiros).
- **Pesquisa em inglês** para temas técnicos: há muito mais resultados. (A ajuda de Inglês Técnico vai ser útil aqui.)
- **Vai à fonte**: para uma função de programação, a documentação oficial; para uma lei, o Diário da República; para dados estatísticos, o INE ou a PORDATA.
- **Assistentes de inteligência artificial** são úteis para explicar e resumir, mas podem inventar respostas com toda a confiança. Para factos, números e referências, **confirma sempre numa fonte fiável**. Num trabalho académico, segue as regras do professor sobre o seu uso.

### Avaliar fontes

Nem tudo o que está na internet é verdade. Antes de usar uma informação (sobretudo num trabalho), aplica critérios como os do teste **CRAAP**:

| Critério | Pergunta |
|---|---|
| **Atualidade** (*Currency*) | Quando foi publicado ou atualizado? Ainda é válido? |
| **Relevância** | Responde mesmo à minha pergunta? |
| **Autoridade** | Quem escreveu? Tem competência no tema? É uma instituição reconhecida? |
| **Exatidão** (*Accuracy*) | Indica fontes? Outras fontes confirmam? |
| **Propósito** | Informar, vender, convencer? |

Um artigo de um *blog* anónimo, sem data nem fontes, a vender um produto, vale muito menos do que a página oficial do fabricante ou do que um artigo científico.

## Correio eletrónico

### Como funciona

Um endereço de *email* tem duas partes: `nome@dominio.pt`. O **domínio** identifica o servidor de correio (o teu fornecedor: `gmail.com`, `outlook.pt`, ou o da instituição, como `alunos.ipb.pt`).

Os protocolos principais:

| Protocolo | Para quê |
|---|---|
| **SMTP** | **Enviar** mensagens (do teu programa para o servidor, e entre servidores) |
| **IMAP** | **Ler** mantendo as mensagens **no servidor**, sincronizadas em todos os dispositivos (o habitual hoje) |
| **POP3** | Ler **descarregando** as mensagens para um dispositivo (antigo; deixas de as ver nos outros) |

Podes usar o *email* por ***webmail*** (no *browser*: Gmail, Outlook.com) ou num **cliente de *email*** instalado (Outlook, Thunderbird, a aplicação do telemóvel).

### Os campos de uma mensagem

| Campo | Para quê |
|---|---|
| **Para** | Os **destinatários principais**, de quem se espera ação ou resposta |
| **Cc** (*com cópia*) | Quem deve **ficar informado**, sem necessidade de agir. **Todos veem** quem está em Cc |
| **Bcc / Cco** (*cópia oculta*) | Destinatários que os outros **não veem**. Usa-se para enviar a muitas pessoas que não se conhecem (protege os endereços de todos, uma obrigação do RGPD) |
| **Assunto** | Resumo curto e claro: "Pedido de revisão da nota do TP1 – Algoritmia" |
| **Anexos** | Ficheiros enviados com a mensagem |

Diferença entre **Responder** (só ao remetente) e **Responder a todos** (a todos os que estavam em Para e Cc): responder a todos quando só o remetente precisava de saber é um dos erros mais irritantes do *email* profissional. E o **Reencaminhar** envia a mensagem (com anexos) a outra pessoa.

### O *email* profissional

Vais aprofundar a escrita em Técnicas de Expressão e Comunicação e em Inglês Técnico, mas fica com a estrutura básica:

```
Assunto: Pedido de esclarecimento sobre o TP2 – Ferramentas Informáticas

Exmo. Professor Doutor João Costa,

Sou aluno do 1.º ano do CTeSP em Informática (n.º 12345) e escrevo para
pedir um esclarecimento sobre o enunciado do segundo trabalho prático.

No ponto 3, não percebi se o gráfico deve incluir os dados de todos os
meses ou apenas do último trimestre. Poderia esclarecer?

Agradeço desde já a atenção.

Com os melhores cumprimentos,
Ana Silva
CTeSP em Informática – EsACT
```

Boas práticas:

- **Assunto informativo**: quem lê sabe do que se trata sem abrir.
- **Saudação adequada**: com professores e em contextos formais em Portugal, "Exmo./Exma. Senhor(a) Professor(a)" ou "Caro(a) Professor(a)"; usa o título ("Doutor", "Engenheiro") quando o conheces.
- **Identifica-te** logo no início, se não te conhecerem.
- **Uma mensagem, um assunto**. Curta e objetiva.
- **Anexos**: refere-os no texto ("envio em anexo o relatório"); **verifica que os anexaste antes de enviar**; envia em PDF o que não deve ser alterado; comprime ou partilha por ligação (OneDrive, Google Drive) os ficheiros grandes.
- **Endereço profissional**: `ana.silva@…`, não `princesinha_2005@…`.
- **Relê antes de enviar**: um *email* enviado não se apaga.

### Organizar a caixa de correio

- **Pastas** (ou etiquetas, no Gmail) por tema: uma por UC, por exemplo.
- **Regras** (ou filtros) automáticas: "mensagens de `@ipb.pt` com 'Algoritmia' no assunto → pasta Algoritmia".
- **Arquivar** em vez de deixar tudo na Caixa de Entrada.
- **Sinalizar** (bandeira, estrela) o que exige ação.
- A técnica "Caixa de Entrada zero": cada mensagem é respondida, arquivada, agendada ou eliminada; a Caixa de Entrada fica só com o que está pendente.

## Segurança

### *Phishing*

O ***phishing*** é uma **tentativa de enganar alguém para que revele dados (palavras-passe, dados bancários) ou instale *malware***, fazendo-se passar por uma entidade de confiança (o banco, os CTT, as Finanças, a Microsoft, a própria escola). É a forma de ataque mais comum de todas, e funciona porque explora pessoas, não máquinas.

**Sinais de alerta:**

| Sinal | Exemplo |
|---|---|
| **Urgência ou ameaça** | "A sua conta será bloqueada em 24 horas" |
| **Remetente estranho** | `apoio@cgd-seguranca-pt.com` em vez do domínio oficial do banco |
| **Ligações enganadoras** | O texto diz `www.portaldasfinancas.gov.pt`, mas ao passar o rato por cima a ligação real é para outro domínio |
| **Pedido de dados sensíveis** | Nenhuma entidade séria pede a palavra-passe ou o código do cartão por *email* ou SMS |
| **Anexos inesperados** | "Fatura.zip", "Documento.html", "Encomenda.exe" |
| **Saudação genérica e erros** | "Caro cliente", português estranho (embora os ataques com IA escrevam cada vez melhor) |
| **Bom demais para ser verdade** | "Ganhou um iPhone" |

**Exemplo resolvido**: recebes um SMS: "CTT: a sua encomenda está retida. Pague 1,99 € de taxas em ctt-entregas-pt.info". Análise: urgência e valor baixo (para parecer inofensivo); domínio `ctt-entregas-pt.info` não é o dos CTT (que é `ctt.pt`); pede pagamento por ligação. É *phishing*: o objetivo é roubar os dados do cartão.

**O que fazer**: não clicar; se tiveres dúvidas, vai diretamente ao *site* oficial (escrevendo o endereço) ou liga para o número oficial; reporta (no Outlook e no Gmail há a opção "Reportar *phishing*"); se já clicaste e introduziste dados, **muda a palavra-passe imediatamente** e, se forem dados bancários, contacta o banco.

### Palavras-passe e autenticação

- **Longas** valem mais do que complicadas: uma **frase-passe** de 4–5 palavras aleatórias (`cavalo-bateria-agrafo-correto`) é mais segura e mais fácil de memorizar do que `P@ssw0rd!`.
- **Uma palavra-passe diferente para cada serviço**. Se um *site* for atacado e as palavras-passe roubadas, os atacantes experimentam-nas em todos os outros (*credential stuffing*).
- Usa um **gestor de palavras-passe** (Bitwarden, o do *browser*, KeePass): só tens de memorizar uma.
- Ativa a **autenticação de dois fatores (2FA)**: além da palavra-passe, um código no telemóvel (aplicação autenticadora) ou uma chave física. Mesmo que roubem a palavra-passe, não entram. Ativa-a, pelo menos, no *email* (que serve para recuperar todas as outras contas) e no banco.

### Outras regras

- **Atualiza** o sistema operativo, o *browser* e as aplicações: a maioria dos ataques explora falhas já corrigidas.
- Em **Wi-Fi públicas**, evita aceder a serviços sensíveis, ou usa uma VPN.
- **Faz cópias de segurança** (aula 2): é a melhor defesa contra o *ransomware*, que cifra os teus ficheiros e pede resgate.
- Desconfia de **pens USB** encontradas por aí.

## Erros comuns

- Confundir **internet** com ***web***.
- Achar que o **cadeado** significa que o *site* é de confiança.
- Achar que a **navegação privada** torna anónimo.
- Usar **Cc** em vez de **Bcc** para enviar a muitas pessoas que não se conhecem.
- **Responder a todos** sem necessidade.
- Esquecer o **anexo** anunciado.
- Usar a **mesma palavra-passe** em vários serviços.
- Confiar em respostas de IA sem confirmar.

## Resumo

- A **internet** é a rede de redes (TCP/IP); a ***web*** é um serviço sobre ela. O **DNS** traduz nomes em endereços IP.
- Um **URL** tem protocolo, **domínio**, caminho, parâmetros e âncora; ler o domínio protege-te de fraudes.
- **HTTPS** cifra a ligação, mas não garante que o *site* é honesto; a **navegação privada** não te torna anónimo.
- Pesquisa com **operadores** (`""`, `-`, `site:`, `filetype:`, `OR`) e avalia as fontes (**CRAAP**).
- *Email*: **SMTP** envia, **IMAP** sincroniza; **Para** (ação), **Cc** (informação, visível), **Bcc** (oculto); assunto claro, saudação, identificação, anexos verificados.
- ***Phishing***: urgência, remetente e ligações falsas, pedidos de dados. Defesa: frases-passe únicas, gestor de palavras-passe, **2FA**, atualizações e cópias de segurança.

## Exercícios

### Aquecer

1. Identifica as partes do URL `https://www.ine.pt/xportal/xmain?xpid=INE#dados`.
2. Que operador usarias para encontrar apenas ficheiros PDF sobre "plano de estudos CTeSP" no *site* do IPB? Escreve a pesquisa completa.
3. Qual é a diferença entre Cc e Bcc?

### Treinar

4. Faz as pesquisas e regista o número do primeiro resultado útil: (a) a frase exata "a unidade mínima de informação"; (b) tutoriais de PROCV excluindo resultados com "vídeo"; (c) o regulamento de propinas do IPB em PDF.
5. Escreve um *email* para os serviços académicos a pedir uma declaração de matrícula, seguindo a estrutura desta aula.
6. Analisa o URL `https://login.microsoftonline.com.verificar-conta.net/entrar`: a quem pertence o domínio? É de confiança?
7. Verifica no teu *email* principal se tens a autenticação de dois fatores ativada. Se não, ativa-a.

### Desafio

8. Recolhe (do teu *email* de *spam* ou de SMS que tenhas recebido) dois exemplos reais de *phishing*. Para cada um, identifica todos os sinais de alerta da tabela desta aula. (Não cliques em nenhuma ligação!)

<details>
<summary>Ver resolução</summary>

**1.** Protocolo: `https`; domínio: `www.ine.pt`; caminho: `/xportal/xmain`; parâmetros: `xpid=INE`; âncora: `dados`.

**2.** `"plano de estudos" CTeSP site:ipb.pt filetype:pdf`

**3.** Os destinatários em **Cc** são visíveis para todos; os em **Bcc** não são visíveis para os outros destinatários.

**5.** (exemplo)
```
Assunto: Pedido de declaração de matrícula – CTeSP em Informática

Exmos. Senhores,

Sou aluno do 1.º ano do CTeSP em Informática da EsACT (n.º 12345) e
venho por este meio solicitar a emissão de uma declaração de matrícula
no presente ano letivo, para efeitos de candidatura a bolsa.

Agradeço antecipadamente a atenção.

Com os melhores cumprimentos,
[Nome]
[Número de estudante]
```

**6.** O domínio real é `verificar-conta.net` (lê-se da direita para a esquerda até à primeira barra: tudo o que está antes de `verificar-conta.net` são subdomínios escolhidos pelo atacante). **Não** é da Microsoft. É uma página de *phishing* para roubar credenciais.

</details>

## Para ir mais longe

- O *site* do Centro Nacional de Cibersegurança (cncs.gov.pt) tem guias e cursos gratuitos de cidadania digital e segurança.
- Experimenta o "Google Search Help" (ou a ajuda do teu motor de pesquisa) para ver a lista completa de operadores.
