# As funções do gestor

> **No fim desta aula consegues:**
> - definir gestão e reconhecer quem é gestor numa organização;
> - descrever as quatro funções da gestão (planear, organizar, dirigir, controlar) e como formam um ciclo;
> - distinguir os três níveis de gestão e o tipo de decisões de cada um;
> - aplicar as competências de Katz e os dez papéis de Mintzberg a situações concretas;
> - explicar o contributo de Fayol e Taylor e o que ainda hoje se aproveita deles.

## O que é gerir

**Gerir** é **conseguir que as coisas sejam feitas através de outras pessoas, usando os recursos de forma eficaz e eficiente**. A definição tem três partes importantes:

- *através de outras pessoas*: o gestor não faz tudo sozinho; o seu resultado é o resultado da equipa;
- *recursos*: pessoas, dinheiro, tempo, equipamento, informação;
- *eficaz e eficiente*: atingir os objetivos (eficácia) sem desperdiçar recursos (eficiência), como viste na aula anterior.

O gestor não é só o diretor-geral. O chefe de uma equipa de três técnicos de suporte, a coordenadora de um projeto de *software* e o dono de uma microempresa também são gestores. E, num certo sentido, tu também serás gestor do teu próprio trabalho e do teu estudo: a rotina de estudo desta plataforma é um exercício de planeamento e controlo.

## As quatro funções

No início do século XX, **Henri Fayol**, engenheiro francês que dirigiu uma grande empresa mineira, propôs que a atividade de qualquer gestor se resume a um conjunto de funções. A versão moderna, usada em quase todos os manuais, tem quatro, conhecidas como **POCD** (ou PODC):

| Função | Pergunta a que responde | Exemplo numa equipa de desenvolvimento |
|---|---|---|
| **Planeamento** | Onde queremos chegar e como? | Definir que a nova *app* sai em março, com as funcionalidades X, Y e Z |
| **Organização** | Quem faz o quê, com que recursos? | Dividir o trabalho entre *front-end* e *back-end*, atribuir tarefas, pedir servidores |
| **Direção** | Como pôr as pessoas a trabalhar para isso? | Motivar, comunicar, decidir, resolver conflitos |
| **Controlo** | Estamos a conseguir? | Comparar o progresso semanal com o plano e corrigir |

### Planeamento

Consiste em **definir objetivos e decidir antecipadamente como os atingir**: que ações, por que ordem, com que recursos, em que prazos. É a função que vem primeiro, porque todas as outras dependem dela. Sem plano, não há como organizar (organizar para quê?) nem controlar (comparar com quê?). É o tema do módulo 2.

### Organização

Consiste em **distribuir o trabalho, os recursos e a autoridade** para executar o plano: dividir as tarefas, agrupá-las em funções e departamentos, definir quem responde a quem, coordenar as partes. É o tema do módulo 3 (estruturas organizacionais).

### Direção

Consiste em **influenciar as pessoas para que trabalhem para os objetivos**: liderar, motivar, comunicar, gerir conflitos. É a função mais "humana" e, para muitos gestores, a mais difícil. É o tema do módulo 4 (liderança e motivação).

### Controlo

Consiste em **acompanhar os resultados, compará-los com o planeado e corrigir os desvios**. É o tema do módulo 5.

### Um ciclo, não uma sequência

As quatro funções não se fazem uma vez e por ordem. Formam um **ciclo contínuo**: o controlo revela desvios, que obrigam a ajustar o plano, que exige reorganizar, e assim por diante.

<figure>
<svg viewBox="0 0 540 300" role="img" aria-label="Ciclo de gestão: planeamento leva a organização, organização a direção, direção a controlo, e o controlo volta ao planeamento">
<defs><marker id="seta-o02" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--uc)"/></marker></defs>
<rect class="d" x="190" y="15" width="160" height="50" rx="25"/><text x="270" y="46" text-anchor="middle" font-size="15">Planeamento</text>
<rect class="d" x="370" y="125" width="160" height="50" rx="25"/><text x="450" y="156" text-anchor="middle" font-size="15">Organização</text>
<rect class="d" x="190" y="235" width="160" height="50" rx="25"/><text x="270" y="266" text-anchor="middle" font-size="15">Direção</text>
<rect class="d" x="10" y="125" width="160" height="50" rx="25"/><text x="90" y="156" text-anchor="middle" font-size="15">Controlo</text>
<path d="M350,45 Q440,55 450,122" style="fill:none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-o02)"/>
<path d="M450,175 Q440,245 352,258" style="fill:none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-o02)"/>
<path d="M190,262 Q100,245 90,178" style="fill:none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-o02)"/>
<path d="M90,125 Q100,55 188,42" style="fill:none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-o02)"/>
<text x="270" y="145" text-anchor="middle" class="r">os desvios detetados</text>
<text x="270" y="162" text-anchor="middle" class="r">no controlo alimentam</text>
<text x="270" y="179" text-anchor="middle" class="r">o novo planeamento</text>
</svg>
<figcaption>As funções da gestão formam um ciclo contínuo.</figcaption>
</figure>

Se te parece familiar, é porque é a mesma lógica dos métodos ágeis de desenvolvimento de *software* (que vais encontrar em Engenharia de Software): planear uma iteração curta (*sprint*), executá-la, rever o que correu bem e mal, e planear a seguinte com essa informação.

## Os níveis de gestão

Nas organizações com alguma dimensão, os gestores distribuem-se por três níveis, que diferem no **horizonte temporal** e no **tipo de decisões**:

| Nível | Quem | Decisões | Horizonte | Exemplo numa empresa de *software* |
|---|---|---|---|---|
| **Topo** (estratégico) | Administração, direção-geral, CEO | Para onde vai a organização como um todo | Longo prazo (3–5 anos) | Entrar no mercado espanhol; apostar em IA |
| **Intermédio** (tático) | Diretores de departamento ou de área | Como cada área contribui para a estratégia | Médio prazo (1 ano) | Plano anual do departamento de desenvolvimento |
| **Operacional** | Chefes de equipa, supervisores, coordenadores | Como fazer o trabalho do dia a dia | Curto prazo (dias, semanas) | Distribuir os *tickets* da semana pela equipa |

Numa microempresa, uma só pessoa (o sócio-gerente) acumula os três níveis, o que é uma das razões pelas quais gerir uma empresa pequena é tão exigente.

## As competências do gestor (Katz)

Em 1955, **Robert Katz** identificou três tipos de competências que um gestor precisa:

- **Técnicas**: saber fazer o trabalho específico da área (programar, configurar uma rede, fazer a contabilidade).
- **Humanas**: trabalhar com pessoas e através delas: comunicar, motivar, ouvir, gerir conflitos, negociar.
- **Conceptuais**: ver a organização como um todo, perceber as relações entre as partes e com o ambiente, pensar de forma abstrata e a longo prazo.

O peso de cada uma **muda com o nível**:

<figure>
<svg viewBox="0 0 540 230" role="img" aria-label="Competências por nível: no topo pesam mais as conceptuais; no nível operacional pesam mais as técnicas; as humanas são importantes em todos os níveis">
<g font-size="13">
<text x="80" y="50" text-anchor="end">Topo</text>
<rect x="95" y="30" width="80" height="34" style="fill: var(--superficie-3)"/><rect x="175" y="30" width="150" height="34" class="d"/><rect x="325" y="30" width="190" height="34" style="fill: var(--uc); opacity: .55"/>
<text x="80" y="110" text-anchor="end">Intermédio</text>
<rect x="95" y="90" width="140" height="34" style="fill: var(--superficie-3)"/><rect x="235" y="90" width="150" height="34" class="d"/><rect x="385" y="90" width="130" height="34" style="fill: var(--uc); opacity: .55"/>
<text x="80" y="170" text-anchor="end">Operacional</text>
<rect x="95" y="150" width="210" height="34" style="fill: var(--superficie-3)"/><rect x="305" y="150" width="150" height="34" class="d"/><rect x="455" y="150" width="60" height="34" style="fill: var(--uc); opacity: .55"/>
</g>
<g class="r"><rect x="95" y="205" width="14" height="12" style="fill: var(--superficie-3)"/><text x="115" y="215">técnicas</text>
<rect x="200" y="205" width="14" height="12" class="d"/><text x="220" y="215">humanas</text>
<rect x="310" y="205" width="14" height="12" style="fill: var(--uc); opacity: .55"/><text x="330" y="215">conceptuais</text></g>
</svg>
<figcaption>Quanto mais alto o nível, mais pesam as competências conceptuais (ilustrativo).</figcaption>
</figure>

- As **técnicas** pesam sobretudo no nível operacional: o chefe de equipa tem de perceber o código para rever o trabalho e ajudar.
- As **conceptuais** pesam sobretudo no topo: quem decide a estratégia tem de ver o todo.
- As **humanas** são importantes **em todos os níveis**: todos os gestores trabalham através de pessoas.

### O dilema do bom técnico

Isto explica uma situação muito comum em informática: o **melhor programador da equipa é promovido a chefe de equipa** e corre mal. Não por falta de competência técnica, mas porque o novo cargo exige sobretudo competências humanas (dar *feedback*, resolver conflitos, delegar) que ninguém lhe ensinou, e porque passa a ter menos tempo para a parte de que gostava. Há até um nome para isto, o **princípio de Peter**: numa hierarquia, as pessoas tendem a ser promovidas até atingirem um cargo para o qual já não são competentes.

Muitas empresas de tecnologia criaram por isso **duas carreiras paralelas**: uma de gestão (chefe de equipa, diretor) e outra técnica (programador sénior, arquiteto de *software*, *principal engineer*), com salários equivalentes. Quando chegares a essa encruzilhada, vale a pena perguntar qual delas queres.

## Os papéis de Mintzberg

Os autores clássicos descreviam o que o gestor **devia** fazer. Nos anos 70, **Henry Mintzberg** foi ver o que os gestores **realmente** faziam: acompanhou diretores durante semanas, registando cada atividade. Concluiu que o dia de um gestor não é a sequência ordenada "planear, organizar, dirigir, controlar", mas uma sucessão de atividades curtas, fragmentadas e constantemente interrompidas (a maioria durava menos de nove minutos). E identificou **dez papéis**, agrupados em três famílias:

| Família | Papel | O que faz | Exemplo |
|---|---|---|---|
| **Interpessoais** | Figura de proa | Representa a organização em atos simbólicos | Discursar na entrega de prémios aos estagiários |
| | Líder | Motiva, orienta e desenvolve a equipa | Conversa individual com um programador desmotivado |
| | Elemento de ligação | Mantém contactos fora da sua equipa | Almoço com o responsável de outra empresa parceira |
| **Informacionais** | Monitor | Recolhe informação do interior e do exterior | Lê relatórios e notícias sobre o setor |
| | Disseminador | Transmite informação à equipa | Reunião para explicar as novas prioridades |
| | Porta-voz | Transmite informação para fora | Apresenta os resultados aos jornalistas |
| **Decisórios** | Empreendedor | Inicia mudanças e novos projetos | Propõe migrar os sistemas para a nuvem |
| | Gestor de perturbações | Reage a crises inesperadas | Reorganiza a equipa quando um servidor crítico vai abaixo |
| | Distribuidor de recursos | Decide quem recebe o quê | Decide que projeto fica com os dois novos programadores |
| | Negociador | Negoceia com outras partes | Negoceia o prazo com um cliente |

Os papéis estão ligados: a posição formal dá ao gestor **contactos** (papéis interpessoais), que lhe dão **informação** (papéis informacionais), que lhe permite **decidir** (papéis decisórios).

Uma pergunta típica de exame é dar uma situação e pedir o papel. A chave é perguntar: **o gestor está a representar/relacionar-se, a recolher ou passar informação, ou a decidir?** E, dentro de cada família, para quem e com que finalidade.

## As origens: Taylor e Fayol

As ideias desta aula vêm da **escola clássica**, do início do século XX, quando as fábricas cresciam e era preciso perceber como geri-las.

**Frederick Taylor** (EUA), com a **administração científica**, estudou ao pormenor as tarefas dos operários (cronometrando cada movimento) para encontrar "a melhor maneira" de fazer cada uma. Defendia a especialização, a separação entre quem planeia (gestores) e quem executa (operários) e os incentivos ligados à produtividade. Conseguiu aumentos enormes de produção, mas foi criticado por tratar as pessoas como peças de uma máquina. A **linha de montagem** de Henry Ford é a sua aplicação mais famosa.

**Henri Fayol** (França), com a **teoria administrativa**, olhou para a organização de cima para baixo. Além das funções do gestor, propôs **14 princípios de gestão**, dos quais alguns continuam atuais:

| Princípio | Ideia | Hoje |
|---|---|---|
| Divisão do trabalho | Especializar aumenta a eficiência | Equipas de *front-end*, *back-end*, testes |
| Autoridade e responsabilidade | Quem tem autoridade responde pelos resultados | Responsável de projeto |
| Unidade de comando | Cada pessoa recebe ordens de um só chefe | Posto em causa pelas estruturas matriciais (módulo 3) |
| Unidade de direção | Um só plano para cada grupo de atividades com o mesmo objetivo | Um *roadmap* por produto |
| Hierarquia (cadeia escalar) | Linha de autoridade do topo à base | Organograma |
| Remuneração justa | Pagamento equitativo | Tabelas salariais |
| Equidade | Tratamento justo e benévolo | Políticas de recursos humanos |
| Espírito de equipa | A união faz a força | Cultura organizacional (módulo 6) |

O que ficou destas ideias é a noção de que **gerir é uma atividade que se pode estudar e aprender**, com funções e princípios próprios, e não apenas um talento inato.

## Caso para análise

> A Marta foi a melhor programadora da equipa durante quatro anos. Há três meses, foi promovida a chefe de equipa de seis pessoas. Continua a pegar nas tarefas mais difíceis "porque é mais rápido fazer eu do que explicar", chega a casa às dez da noite e a equipa queixa-se de que nunca sabe quais são as prioridades da semana. Na última reunião com a diretora, não soube dizer se o projeto estava dentro do prazo.

1. Que funções da gestão a Marta está a descurar? Dá exemplos do caso.
2. Que competências de Katz precisa de desenvolver?
3. Em que papéis de Mintzberg está a falhar?
4. Que três mudanças concretas lhe recomendarias para as próximas semanas?

## Erros comuns

- Achar que só o topo da organização é "gestão".
- Tratar as funções como passos que se fazem uma vez e por ordem, em vez de um ciclo.
- Confundir **organização** (distribuir trabalho e recursos) com **planeamento** (decidir o que fazer).
- Confundir os papéis informacionais: **monitor** recolhe, **disseminador** passa para dentro, **porta-voz** passa para fora.
- Dizer que as competências humanas só importam no topo: importam em todos os níveis.

## Resumo

- **Gerir** é conseguir resultados através de outras pessoas, de forma eficaz e eficiente.
- Quatro funções em ciclo: **planeamento, organização, direção, controlo**.
- Três níveis: **topo** (estratégico, longo prazo), **intermédio** (tático), **operacional** (dia a dia).
- **Katz**: competências técnicas (mais em baixo), humanas (em todos), conceptuais (mais em cima).
- **Mintzberg**: dez papéis em três famílias: **interpessoais, informacionais, decisórios**.
- **Taylor** (administração científica) e **Fayol** (funções e 14 princípios) fundaram a escola clássica.

## Exercícios

### Aquecer

1. Um gerente de loja decide o horário dos funcionários para o próximo mês. Que função do POCD está a exercer?
2. Porque é que as competências conceptuais são mais importantes na gestão de topo?
3. Identifica o papel de Mintzberg: a diretora apresenta os resultados anuais aos jornalistas.

### Treinar

4. Classifica cada decisão como de topo, intermédia ou operacional: (a) abrir uma filial em Braga; (b) definir quem fica de piquete no fim de semana; (c) aprovar o orçamento anual do departamento de informática; (d) deixar de vender o produto antigo e concentrar a empresa no novo.
5. Identifica o papel de Mintzberg em cada situação: (a) o chefe lê um estudo sobre as tendências do mercado de *software*; (b) negoceia um aumento de orçamento com a administração; (c) depois de uma reunião de direção, explica à equipa o que foi decidido; (d) um cliente importante ameaça sair e o chefe muda os planos da semana para o atender.
6. Resolve o caso da Marta.

### Desafio

7. Entrevista (ou imagina com base na tua experiência) alguém com cargo de chefia. Regista o que fez num dia de trabalho e classifica cada atividade por função do POCD e por papel de Mintzberg. O dia confirma a conclusão de Mintzberg sobre a fragmentação do trabalho dos gestores?

<details>
<summary>Ver resolução</summary>

**1.** Organização (distribuição de pessoas por tarefas e horários). Pode argumentar-se que envolve planeamento, mas a atribuição de pessoas a tarefas é organização.

**2.** Porque o topo decide a direção da organização inteira, o que exige ver as relações entre as partes e com o meio envolvente.

**3.** Porta-voz (papel informacional: transmite informação para o exterior).

**4.** (a) Topo; (b) operacional; (c) intermédio; (d) topo.

**5.** (a) Monitor; (b) negociador; (c) disseminador; (d) gestor de perturbações.

**6.** (pistas)
1. **Planeamento**: a equipa não conhece as prioridades da semana. **Controlo**: não sabe se o projeto está no prazo. **Organização**: não delega, concentra as tarefas difíceis em si. **Direção**: não comunica nem desenvolve a equipa.
2. Sobretudo **humanas** (delegar, comunicar, desenvolver pessoas) e **conceptuais** (ver o projeto como um todo). As técnicas já tem de sobra.
3. **Líder** (não desenvolve a equipa), **disseminador** (não passa prioridades), **distribuidor de recursos** (não distribui o trabalho), **monitor** (não acompanha o estado do projeto).
4. Exemplos: uma reunião curta à segunda-feira para fixar as prioridades da semana; delegar as tarefas difíceis a quem tem potencial, oferecendo apoio em vez de as fazer; um quadro visível (Kanban) com o estado de cada tarefa, revisto à sexta-feira.

</details>

## Para ir mais longe

- Teixeira, S. *Gestão das Organizações*, capítulos sobre a gestão e o gestor.
- Mintzberg, H. "The Manager's Job: Folklore and Fact", *Harvard Business Review* (1975). É um artigo curto e muito legível (em inglês) que mudou a forma como se vê o trabalho do gestor.
