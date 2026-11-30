# Controlo de gestão

> **No fim desta aula consegues:**
> - explicar o que é o controlo, porque é importante e como fecha o ciclo da gestão;
> - aplicar as quatro etapas do processo de controlo;
> - distinguir controlo preventivo, simultâneo e posterior e os níveis estratégico, tático e operacional;
> - calcular e interpretar desvios orçamentais;
> - escolher indicadores (KPI) adequados e construir um *balanced scorecard* simples;
> - reconhecer as características de um bom sistema de controlo e os seus efeitos perversos.

## O que é controlar

**Controlar** é **acompanhar o desempenho, compará-lo com os objetivos e os padrões definidos e tomar medidas para corrigir os desvios**. É a última das quatro funções da gestão e a que **fecha o ciclo**: o que se aprende no controlo alimenta o planeamento seguinte (aula 2).

A palavra "controlo" tem má fama: soa a vigilância e desconfiança. Mas no sentido da gestão significa sobretudo **saber onde estamos**. Pensa no GPS: o objetivo é o destino (planeamento), o percurso é a execução, e o GPS verifica constantemente a tua posição e recalcula a rota quando te desvias (controlo). Sem ele, só descobres que estás perdido quando já é tarde.

### Porque é importante

- **Deteta desvios a tempo** de os corrigir, antes que se tornem graves.
- **Adapta a organização à mudança**: mostra quando os planos deixaram de fazer sentido.
- **Gere a complexidade**: numa organização grande, ninguém vê tudo; os indicadores mostram o que se passa.
- **Permite delegar** (aula 5): só se dá autonomia com tranquilidade quando há forma de acompanhar os resultados.
- **Reduz custos e erros**, e melhora a qualidade.

## O processo de controlo

Em qualquer área (finanças, produção, projetos, pessoas), o controlo segue quatro etapas:

<figure>
<svg viewBox="0 0 540 150" role="img" aria-label="Processo de controlo: definir padrões, medir o desempenho, comparar com os padrões, corrigir os desvios; a correção volta ao início">
<defs><marker id="seta-o08" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<g font-size="13" text-anchor="middle">
<rect class="d" x="5" y="30" width="115" height="54" rx="8"/><text x="62" y="53">1. Definir</text><text x="62" y="71">padrões</text>
<rect class="d" x="143" y="30" width="115" height="54" rx="8"/><text x="200" y="53">2. Medir o</text><text x="200" y="71">desempenho</text>
<rect class="d" x="281" y="30" width="115" height="54" rx="8"/><text x="338" y="53">3. Comparar</text><text x="338" y="71">e analisar</text>
<rect class="d" x="419" y="30" width="115" height="54" rx="8"/><text x="476" y="53">4. Corrigir</text><text x="476" y="71">desvios</text>
</g>
<line class="l" x1="120" y1="57" x2="141" y2="57" marker-end="url(#seta-o08)"/><line class="l" x1="258" y1="57" x2="279" y2="57" marker-end="url(#seta-o08)"/><line class="l" x1="396" y1="57" x2="417" y2="57" marker-end="url(#seta-o08)"/>
<polyline class="l" points="476,84 476,125 62,125 62,86" marker-end="url(#seta-o08)"/>
<text x="270" y="118" text-anchor="middle" class="r">a correção pode ser na execução… ou nos próprios padrões</text>
</svg>
<figcaption>As quatro etapas do processo de controlo.</figcaption>
</figure>

### 1. Definir padrões

Um **padrão** é o nível de desempenho esperado, que serve de referência. Vem diretamente dos **objetivos SMART** (aula 3): se o objetivo for vago, não há padrão possível. Exemplos: "tempo de resposta ao cliente inferior a 24 h"; "disponibilidade do servidor de 99,9 %"; "custo do projeto até 40 000 €".

### 2. Medir o desempenho

Recolher dados sobre o que está a acontecer: relatórios, sistemas informáticos, observação, inquéritos. Duas perguntas importantes: **o que medir** (o que é realmente importante, não o que é fácil de medir) e **com que frequência** (o suficiente para corrigir a tempo, sem afogar as pessoas em relatórios).

### 3. Comparar e analisar

Comparar o real com o padrão, calcular o **desvio** e perceber a **causa**. Nem todos os desvios merecem atenção: define-se uma **margem de tolerância** (por exemplo ±5 %) e só se analisam os que a ultrapassam. É o chamado **princípio da exceção**: o gestor concentra-se no que foge ao normal.

### 4. Corrigir

Três respostas possíveis:

- **Não fazer nada**, se o desvio for pequeno ou passageiro.
- **Corrigir a execução**: mais recursos, formação, mudar processos, resolver a causa.
- **Rever o padrão**: às vezes o problema não é a execução, mas o objetivo, que era irrealista ou deixou de fazer sentido porque o ambiente mudou.

Uma distinção importante: corrigir o **sintoma** (pôr toda a equipa a fazer horas extra para recuperar o atraso) ou a **causa** (perceber que os atrasos vêm de requisitos mal definidos e mudar a forma de os recolher). A primeira resolve esta semana; só a segunda evita que se repita.

## Tipos de controlo

### Quanto ao momento

| Tipo | Quando | Pergunta | Exemplo em informática |
|---|---|---|---|
| **Preventivo** (*feedforward*) | **Antes** da atividade | Vamos ter problemas? | Rever os requisitos com o cliente antes de programar; testar a qualidade do material antes de comprar |
| **Simultâneo** (concorrente) | **Durante** a atividade | Está a correr bem agora? | Monitorização dos servidores em tempo real; reunião diária da equipa; revisão de código |
| **Posterior** (*feedback*) | **Depois** da atividade | Correu bem? | Relatório mensal de vendas; inquérito de satisfação no fim do projeto; análise de um incidente |

O **preventivo** é o mais desejável (evita o problema), mas exige prever o que pode correr mal. O **posterior** é o mais comum e o mais fácil, mas chega tarde para aquela atividade: serve sobretudo para aprender para a próxima. Um bom sistema combina os três.

### Quanto ao nível

| Nível | O quê | Horizonte | Instrumentos |
|---|---|---|---|
| **Estratégico** | A organização no seu todo e no ambiente | Anos | *Balanced scorecard*, análise da quota de mercado, rentabilidade |
| **Tático** | Cada departamento | Meses, ano | Orçamentos, indicadores por área |
| **Operacional** | Tarefas e equipas | Dias, semanas | Escalas, listas de verificação, quadros de tarefas, controlo de qualidade |

## Métodos de controlo

### O controlo orçamental

O **orçamento** é um plano expresso em números (normalmente em dinheiro) para um período. O **controlo orçamental** compara periodicamente o **real** com o **orçamentado** e analisa os **desvios**:

**Desvio = Real − Orçamentado**    **Desvio % = Desvio ÷ Orçamentado × 100**

### Exemplo resolvido: desvios de um projeto de *software* (1.º trimestre)

| Rubrica | Orçamentado | Real | Desvio | Desvio % | Favorável? |
|---|---|---|---|---|---|
| Receitas (licenças) | 60 000 € | 54 000 € | −6 000 € | −10 % | Desfavorável |
| Salários | 30 000 € | 31 500 € | +1 500 € | +5 % | Desfavorável |
| Alojamento na nuvem | 4 000 € | 6 200 € | +2 200 € | +55 % | Desfavorável |
| Formação | 3 000 € | 1 000 € | −2 000 € | −67 % | "Favorável"? |

Interpretação:

- Nas **receitas**, um desvio negativo é desfavorável (entrou menos); nos **custos**, é o desvio positivo que é desfavorável (gastou-se mais). Não te enganes no sinal.
- Os **salários** estão 5 % acima. Se a tolerância for ±5 %, está no limite: acompanhar.
- O **alojamento na nuvem** está 55 % acima: é o desvio mais grave em percentagem e merece análise imediata. Causas possíveis: mais clientes do que previsto (então as receitas deviam ter subido, e não desceram!), servidores esquecidos ligados, uma configuração ineficiente.
- A **formação** gastou muito menos. Parece bom, mas pode esconder um problema: a equipa não está a formar-se, e isso vai pesar no futuro. **Um desvio "favorável" não é necessariamente bom.**

### Indicadores de desempenho (KPI)

Um **indicador-chave de desempenho** (*Key Performance Indicator*, KPI) é uma **medida quantitativa que mostra se se está a atingir um objetivo importante**. Exemplos em informática:

| Área | KPI | Fórmula ou exemplo |
|---|---|---|
| Suporte | Tempo médio de resolução | Soma dos tempos ÷ número de *tickets* |
| Suporte | Resolução ao primeiro contacto | *Tickets* resolvidos sem reencaminhar ÷ total |
| Infraestrutura | Disponibilidade (*uptime*) | Tempo a funcionar ÷ tempo total (ex.: 99,9 %) |
| Desenvolvimento | Erros encontrados em produção | Por versão ou por mês |
| Comercial | Taxa de renovação de clientes | Clientes que renovam ÷ clientes no início |
| Pessoas | Rotatividade (*turnover*) | Saídas no ano ÷ média de trabalhadores |

Um bom indicador é **relevante** (mede algo que importa para os objetivos), **mensurável** de forma fiável, **compreensível** para quem o usa, **comparável** no tempo e **acionável** (se piorar, sabe-se o que fazer).

Uma nota sobre a disponibilidade: 99 % parece muito, mas num ano são mais de 3,5 dias com o serviço em baixo. 99,9 % são cerca de 8,8 horas; 99,99 %, menos de uma hora. É por isso que os contratos de nível de serviço (*SLA*) com clientes especificam estes números com tanto cuidado.

### O *balanced scorecard*

Kaplan e Norton, nos anos 90, criticaram os gestores que controlavam a empresa **só com indicadores financeiros**. Os números financeiros chegam **tarde** (mostram o resultado de decisões tomadas meses antes) e não mostram o que vai acontecer no futuro. Propuseram o ***balanced scorecard*** (BSC), que equilibra **quatro perspetivas**, todas ligadas à estratégia:

| Perspetiva | Pergunta | Exemplos de indicadores |
|---|---|---|
| **Financeira** | Como nos veem os acionistas? | Volume de negócios, margem, rentabilidade |
| **Clientes** | Como nos veem os clientes? | Satisfação, quota de mercado, renovação, novos clientes |
| **Processos internos** | Em que temos de ser excelentes? | Prazo de entrega, erros, disponibilidade, tempo de resposta |
| **Aprendizagem e crescimento** | Como continuamos a melhorar? | Horas de formação, rotatividade, satisfação dos trabalhadores, inovação |

As perspetivas estão ligadas numa relação de **causa e efeito**: pessoas mais competentes e motivadas (aprendizagem) → processos melhores (menos erros, entregas a tempo) → clientes mais satisfeitos (renovam e recomendam) → melhores resultados financeiros. Assim, os indicadores de aprendizagem e de processos funcionam como **sinais de aviso antecipado** do que vai acontecer às finanças.

**Exemplo** para uma empresa de *software* de gestão com a estratégia "crescer pela qualidade do serviço":

| Perspetiva | Objetivo | Indicador | Meta |
|---|---|---|---|
| Financeira | Crescer as receitas recorrentes | Receitas de subscrições | +20 % no ano |
| Clientes | Fidelizar | Taxa de renovação | ≥ 90 % |
| Processos | Suporte rápido | Tempo médio de resolução | < 8 h |
| Aprendizagem | Equipa qualificada | Horas de formação por pessoa | ≥ 40 h/ano |

Em França desenvolveu-se um instrumento parecido, mais antigo, o ***tableau de bord*** (painel de bordo): um conjunto reduzido de indicadores, financeiros e não financeiros, que cada gestor consulta regularmente, como o painel de um carro. Hoje, os ***dashboards*** dos sistemas de informação (que talvez venhas a desenvolver) são a sua versão digital.

### Outros métodos

- **Auditorias**: verificação independente (interna ou externa) das contas, dos processos ou dos sistemas. As auditorias de segurança informática são cada vez mais comuns.
- **Controlo de qualidade**: inspeções, testes, normas como a ISO 9001. No *software*, os **testes automáticos** são uma forma de controlo simultâneo e preventivo.
- **Controlo de projetos**: comparar o progresso real com o planeado (prazos, custos, âmbito), com ferramentas como o diagrama de Gantt ou os quadros Kanban.
- **Avaliação de desempenho** das pessoas.

## Características de um bom controlo

| Característica | Significa |
|---|---|
| **Focado no que importa** | Poucos indicadores, ligados aos objetivos estratégicos |
| **Atempado** | A informação chega a tempo de agir |
| **Exato e fiável** | Os dados são corretos |
| **Económico** | Os custos do controlo não superam os benefícios |
| **Compreensível** | Quem o usa percebe-o |
| **Flexível** | Adapta-se a mudanças |
| **Aceite** | As pessoas percebem-no como justo e útil |
| **Orientado para a ação** | Diz o que corrigir, não só que algo está mal |

## Os efeitos perversos do controlo

O controlo mal desenhado pode fazer **mais mal do que bem**:

- **"Aquilo que é medido é o que é feito"**: as pessoas concentram-se no que é medido e esquecem o resto. Se o suporte é avaliado só pelo número de *tickets* fechados, fecha-os depressa sem os resolver (e o cliente volta a abrir outro).
- **Lei de Goodhart**: "quando uma medida se torna um objetivo, deixa de ser uma boa medida". Se os programadores forem avaliados pelo número de linhas de código, escrevem código mais longo, não melhor.
- **Manipulação dos dados** quando os indicadores têm consequências graves (prémios, despedimentos).
- **Burocracia**: relatórios que ninguém lê, que consomem o tempo que devia ir para o trabalho.
- **Desmotivação** e perda de confiança quando o controlo é sentido como vigilância (lembra-te da teoria X da aula anterior).

Defesas: combinar vários indicadores que se equilibram (rapidez **e** satisfação do cliente), envolver as pessoas na escolha dos indicadores, usar o controlo para **aprender e melhorar**, não para castigar, e rever regularmente se os indicadores continuam a medir o que interessa.

## Caso para análise

> A **CloudMinho** fornece alojamento de *sites* a 400 PME. O diretor só olha para um número: o lucro mensal, que está a cair há três meses. Não sabe porquê. A equipa de suporte é avaliada pelo número de *tickets* fechados por dia e tem o melhor resultado de sempre. Os clientes queixam-se nas redes sociais de que os problemas "são fechados sem serem resolvidos". Dois técnicos experientes saíram este ano e não houve formação para os novos. Na semana passada, o serviço esteve em baixo 6 horas.

1. Que tipo de controlo usa o diretor (quanto ao momento)? Porque é insuficiente?
2. Explica o problema dos *tickets* com a lei de Goodhart.
3. Constrói um *balanced scorecard* com um objetivo, um indicador e uma meta por perspetiva.
4. Usando a relação causa-efeito do BSC, explica a queda do lucro.
5. Propõe um controlo preventivo e um simultâneo para evitar novas falhas de serviço.

## Erros comuns

- Ver o controlo só como vigilância e castigo.
- Controlar sem padrões claros (objetivos vagos).
- Enganar-se no sinal dos desvios (receitas vs custos).
- Achar que um desvio "favorável" é sempre bom.
- Usar demasiados indicadores, ou só financeiros.
- Corrigir os sintomas em vez das causas.
- Ignorar os efeitos perversos dos indicadores.

## Resumo

- **Controlar** = acompanhar, comparar com os padrões e corrigir; fecha o ciclo da gestão.
- Processo: **definir padrões → medir → comparar → corrigir** (a execução ou o padrão); princípio da exceção.
- Momento: **preventivo, simultâneo, posterior**. Nível: **estratégico, tático, operacional**.
- **Controlo orçamental**: desvio = real − orçamentado; cuidado com o sinal e com os "favoráveis".
- **KPI**: relevantes, mensuráveis, compreensíveis, comparáveis, acionáveis.
- ***Balanced scorecard***: financeira, clientes, processos, aprendizagem, ligadas por causa e efeito.
- Cuidado com os **efeitos perversos**: o que se mede é o que se faz (Goodhart).

## Exercícios

### Aquecer

1. Quais são as quatro etapas do processo de controlo?
2. Classifica quanto ao momento: (a) inquérito de satisfação no fim do curso; (b) testar o *backup* antes de atualizar o servidor; (c) monitorização em tempo real do tráfego da rede.
3. As vendas orçamentadas eram 80 000 € e as reais 72 000 €. Calcula o desvio e o desvio percentual. É favorável?

### Treinar

4. Calcula os desvios e comenta: custos de pessoal orçamentados 50 000 €, reais 49 000 €; custos de *marketing* orçamentados 10 000 €, reais 14 500 €; receitas orçamentadas 120 000 €, reais 131 000 €.
5. Propõe três KPI para uma equipa de desenvolvimento de *software* e explica, para cada um, que comportamento perverso poderia provocar se fosse usado sozinho.
6. Resolve o caso da CloudMinho.

### Desafio

7. Constrói o teu próprio *balanced scorecard* de estudante para este semestre, adaptando as quatro perspetivas (por exemplo: resultados = notas; "clientes" = professores e colegas; processos = rotina de estudo; aprendizagem = competências novas). Define um indicador e uma meta para cada uma, e decide com que frequência os vais controlar.

<details>
<summary>Ver resolução</summary>

**1.** Definir padrões, medir o desempenho, comparar e analisar, corrigir os desvios.

**2.** (a) Posterior; (b) preventivo; (c) simultâneo.

**3.** Desvio = 72 000 − 80 000 = −8 000 €; desvio % = −8 000 ÷ 80 000 = −10 %. Desfavorável (receitas abaixo do previsto).

**4.** Pessoal: −1 000 € (−2 %), favorável e dentro de qualquer tolerância razoável. *Marketing*: +4 500 € (+45 %), desfavorável e grande; mas repara que as receitas subiram +11 000 € (+9,2 %): talvez o investimento extra em *marketing* tenha gerado vendas. Antes de concluir, é preciso analisar a relação entre os dois. Um desvio de custos desfavorável pode ser uma boa decisão.

**5.** Exemplos: "número de funcionalidades entregues" (incentiva funcionalidades pequenas e mal testadas); "erros em produção" (incentiva esconder ou não registar erros, ou não arriscar nada de novo); "cumprimento das estimativas" (incentiva estimativas exageradas). Por isso combinam-se indicadores que se equilibram.

**6.** (pistas)
1. Posterior (o lucro mensal) e só financeiro: chega tarde e não diz a causa.
2. Os *tickets* fechados tornaram-se objetivo, por isso deixaram de medir a resolução de problemas: fecham-se sem resolver.
3. Financeira: travar a queda do lucro (lucro mensal, recuperar o nível de há 3 meses); clientes: satisfação (taxa de renovação ≥ 90 %, avaliação média ≥ 4/5); processos: fiabilidade (disponibilidade ≥ 99,9 %; *tickets* reabertos < 5 %); aprendizagem: competência da equipa (horas de formação ≥ 30 por técnico novo; rotatividade < 10 %).
4. A saída de técnicos experientes e a falta de formação (aprendizagem) → pior suporte e falhas de serviço (processos) → clientes insatisfeitos que saem (clientes) → menos receitas e lucro (financeira).
5. Preventivo: testes de carga e de recuperação antes das atualizações; redundância de servidores. Simultâneo: monitorização em tempo real com alertas automáticos à equipa de piquete.

</details>

## Para ir mais longe

- Teixeira, S. *Gestão das Organizações*, capítulo sobre controlo.
- Kaplan, R.; Norton, D. *The Balanced Scorecard: Translating Strategy into Action*: o livro original do BSC.
