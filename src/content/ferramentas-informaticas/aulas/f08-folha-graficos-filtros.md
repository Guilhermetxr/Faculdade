# Folha de cálculo: séries, tabelas, filtros e gráficos

> **No fim desta aula consegues:**
> - criar séries automáticas (números, datas, meses) e usar o Preenchimento Relâmpago;
> - transformar dados numa tabela formatada e tirar partido das suas vantagens;
> - ordenar por vários critérios e filtrar com filtros de texto, número e data;
> - destacar dados com formatação condicional e controlar a entrada com validação de dados;
> - escolher o tipo de gráfico adequado à mensagem, criá-lo e formatá-lo corretamente;
> - resumir dados com uma tabela dinâmica simples;
> - preparar uma folha para imprimir (congelar painéis, área de impressão, ajustar à página, repetir títulos).

## Séries e preenchimento automático

### A alça de preenchimento

Na aula anterior usaste a **alça de preenchimento** (o quadradinho no canto inferior direito da seleção) para copiar fórmulas. Com valores, ela **continua padrões**:

| Escreves | Arrastas e obténs |
|---|---|
| `1` e `2` (selecionas as duas) | 3, 4, 5… |
| `5` e `10` | 15, 20, 25… |
| `janeiro` | fevereiro, março… |
| `seg` | ter, qua… |
| `15/03/2027` | 16/03, 17/03… |
| `Aula 1` | Aula 2, Aula 3… |
| `1` (sozinho) | 1, 1, 1… (copia); com **Ctrl** a arrastar: 1, 2, 3… |

Depois de arrastar, aparece o botão **Opções de Preenchimento Automático**, com escolhas como "Preencher Série", "Copiar Células", "Preencher Só a Formatação", ou, para datas, "Preencher Dias Úteis" ou "Preencher Meses".

Para séries com mais controlo: **Base** → **Preencher** → **Série…**: escolhes linhas ou colunas, tipo (linear, crescimento, data), incremento e **valor final** (por exemplo, todos os dias úteis entre duas datas).

As **listas personalizadas** (Ficheiro → Opções → Avançadas → Editar Listas Personalizadas) permitem criar as tuas próprias séries: os nomes das UCs, os turnos de uma escala.

### Preenchimento Relâmpago

O **Preenchimento Relâmpago** (*Flash Fill*, **Ctrl + E**) deteta um padrão a partir de um exemplo. Se a coluna A tem "Ana Silva", "Rui Costa"… e escreves "Ana" em B2, Ctrl + E preenche "Rui"… Funciona para separar nomes, extrair partes de códigos, juntar colunas, mudar maiúsculas. Atenção: os resultados são **valores fixos**, não fórmulas; se os dados mudarem, não se atualizam.

## Tabelas formatadas

Um intervalo de dados com cabeçalhos pode ser transformado numa **Tabela** do Excel: seleciona uma célula dos dados → **Inserir** → **Tabela** (ou **Ctrl + T**), confirma "A minha tabela tem cabeçalhos".

Vantagens:

- **Formatação** com linhas alternadas, que se estende sozinha quando acrescentas linhas;
- **filtros** automáticos nos cabeçalhos;
- **cabeçalhos visíveis** ao descer (substituem as letras das colunas);
- **fórmulas que se propagam** sozinhas a toda a coluna;
- **linha de totais** (Estrutura da Tabela → Linha de Totais), com uma lista pendente para escolher soma, média, contagem…;
- **referências estruturadas**: `=SOMA(Vendas[Valor])` em vez de `=SOMA(C2:C500)`, e que crescem quando a tabela cresce;
- serve de origem perfeita para gráficos e tabelas dinâmicas, que se atualizam com os dados novos.

Dá um nome à tabela em **Estrutura da Tabela** → **Nome da Tabela** (por exemplo, `Vendas`).

### Regras para dados "bem feitos"

Tudo o que se segue (ordenar, filtrar, gráficos, tabelas dinâmicas) só funciona bem se os dados respeitarem as regras que já viste na impressão em série:

- uma linha de **cabeçalhos**, uma **linha por registo**, uma **coluna por campo**;
- sem linhas ou colunas vazias no meio, sem células unidas, sem subtotais escritos à mão no meio dos dados;
- cada coluna com um só tipo de dado (só datas, só números).

Uma lista de vendas "bem feita" tem as colunas Data, Vendedor, Região, Produto, Quantidade, Valor, e uma linha por venda. Os totais por vendedor ou por mês calculam-se **a partir** dela, noutro sítio, nunca escritos lá dentro.

## Ordenar e filtrar

### Ordenar

- **Rápido**: clica numa célula da coluna → **Dados** → **A→Z** ou **Z→A**. O Excel ordena as linhas inteiras (os dados de cada registo mantêm-se juntos).
- **Vários níveis**: **Dados** → **Ordenar** → **Adicionar Nível**. Exemplo: por Região (A→Z), depois por Valor (do maior para o menor) dentro de cada região.
- Também se pode ordenar por **cor** da célula ou do tipo de letra, ou por uma **lista personalizada** (meses pela ordem do calendário e não alfabética).

**Cuidado**: se selecionares **só uma coluna** e ordenares, o Excel pergunta se queres expandir a seleção. Diz **sempre que sim**: ordenar só uma coluna desalinha os dados de todos os registos, um desastre difícil de desfazer depois de guardar.

### Filtrar

**Dados** → **Filtro** (Ctrl + Shift + L) acrescenta setas aos cabeçalhos. Ao clicar numa seta:

- marcas ou desmarcas **valores** (só "Norte" e "Centro");
- **Filtros de Texto**: contém, começa por, termina em ("contém 'Silva'");
- **Filtros Numéricos**: maior do que, entre, os 10 maiores, acima da média;
- **Filtros de Data**: este mês, o trimestre passado, entre duas datas;
- filtrar por **cor**.

Vários filtros em colunas diferentes **acumulam-se** (funcionam como E). As linhas filtradas ficam **escondidas**, não apagadas; os números das linhas aparecem a azul. **Limpar** (Dados → Limpar) mostra tudo de novo.

Atenção: a `SOMA` normal soma também as linhas escondidas. Para somar só o que está visível, usa `=SUBTOTAL(109;C2:C500)` ou a linha de totais da Tabela, que já o faz.

O **Filtro Avançado** (Dados → Avançadas) permite critérios mais complexos (OU entre colunas) e copiar o resultado para outro sítio.

## Formatação condicional

A **formatação condicional** muda o aspeto das células **conforme o seu valor**, e atualiza-se sozinha. **Base** → **Formatação Condicional**:

| Tipo | Exemplo |
|---|---|
| **Realçar Regras de Células** | Notas abaixo de 9,5 a vermelho; valores duplicados; datas na próxima semana |
| **Regras de Superiores/Inferiores** | Os 10 % melhores a verde; abaixo da média |
| **Barras de Dados** | Uma barra proporcional ao valor dentro da célula (um gráfico instantâneo) |
| **Escalas de Cores** | Do vermelho (baixo) ao verde (alto), como um mapa de calor |
| **Conjuntos de Ícones** | Setas ou semáforos |
| **Nova Regra → fórmula** | Pinta a **linha inteira** do aluno se a situação for "Reprovado": seleciona A3:H40 e usa `=$G3="Reprovado"` |

O último exemplo usa uma **referência mista**: `$G3` fixa a coluna G (a da situação) e deixa a linha variar, para cada linha olhar para a sua própria célula G. As referências relativas e absolutas da aula anterior aparecem em todo o lado.

**Gerir Regras** mostra e edita todas as regras da folha. Usa a formatação condicional com moderação: se tudo estiver colorido, nada se destaca.

## Validação de dados

A **validação de dados** controla **o que se pode escrever** numa célula, evitando erros antes de acontecerem (controlo preventivo, como viste em Organizacional). **Dados** → **Validação de Dados**:

| Permitir | Exemplo |
|---|---|
| **Número inteiro** / **Decimal** entre | Nota entre 0 e 20 |
| **Lista** | Lista pendente com "Norte; Centro; Sul" ou a partir de um intervalo |
| **Data** | Só datas deste ano |
| **Comprimento do texto** | Código postal com 8 caracteres |
| **Personalizado** (fórmula) | Não deixar repetir números de aluno: `=CONTAR.SE($A:$A;A2)=1` |

Nos separadores **Mensagem de Entrada** e **Aviso de Erro** escreves a ajuda que aparece ao selecionar a célula e a mensagem quando alguém tenta escrever um valor inválido. As **listas pendentes** são especialmente úteis: garantem que "Norte" aparece sempre escrito da mesma forma, sem "norte", "Norte " ou "N", o que estragaria os filtros e o `CONTAR.SE`.

## Gráficos

Um gráfico transforma números em algo que se percebe de relance. Mas um gráfico mal escolhido engana ou confunde.

### Escolher o tipo pela mensagem

Antes de escolher, pergunta: **o que quero mostrar?**

| Quero mostrar… | Tipo | Exemplo |
|---|---|---|
| **Comparação** entre categorias | **Colunas** (verticais) | Vendas por vendedor |
| Comparação com **nomes longos** ou muitas categorias | **Barras** (horizontais) | Satisfação por UC |
| **Evolução no tempo** | **Linhas** | Vendas mensais ao longo do ano |
| **Partes de um todo** (poucas categorias) | **Circular** (ou anel) | Distribuição do orçamento por 4 rubricas |
| **Relação** entre duas variáveis | **Dispersão** (XY) | Horas de estudo vs nota |
| Composição a **somar** por categoria | **Colunas empilhadas** | Vendas por região, divididas por produto |
| Duas grandezas com escalas diferentes | **Combinado** (colunas + linha, eixo secundário) | Vendas (€) e número de clientes |

Regras práticas:

- **Circular** só para partes de um todo que somam 100 %, com **poucas** fatias (até 5–6); para comparar valores, as colunas são quase sempre melhores, porque o olho compara alturas muito melhor do que ângulos.
- **Linhas** só quando o eixo horizontal é **ordenado** (tempo); ligar categorias como "Ana, Rui, Inês" com uma linha sugere uma evolução que não existe.
- **Evita o 3D**: distorce as proporções e dificulta a leitura.
- Nas colunas e barras, o eixo dos valores deve **começar em zero**; começar em 90 faz uma diferença de 5 % parecer enorme (é uma das formas mais comuns de enganar com gráficos).

### Criar

1. Seleciona os dados **com os cabeçalhos** (a primeira coluna com as categorias, as outras com os valores).
2. **Inserir** → escolhe o tipo, ou **Gráficos Recomendados**. Atalho: **Alt + F1** cria um gráfico de colunas na hora.
3. O gráfico fica ligado aos dados: muda um número e o gráfico muda.

Se as séries aparecerem trocadas (meses na legenda e produtos no eixo, quando querias o contrário): **Estrutura do Gráfico** → **Mudar Linha/Coluna**. Para escolher exatamente que dados entram: **Selecionar Dados**.

### Elementos do gráfico

O botão **+** ao lado do gráfico (ou **Estrutura do Gráfico** → **Adicionar Elemento de Gráfico**) controla:

| Elemento | Boas práticas |
|---|---|
| **Título** | Diz a conclusão ou, pelo menos, o que se mostra e o período: "Vendas mensais 2026 (milhares de €)" |
| **Títulos dos eixos** | Com as unidades: "€", "n.º de alunos", "%" |
| **Legenda** | Só se houver mais de uma série; se só houver uma, remove-a |
| **Rótulos de dados** | Úteis com poucas barras; com muitas, poluem |
| **Linhas de grelha** | Discretas, ou nenhumas |

Para formatar qualquer elemento, **duplo clique** nele (abre o painel de formatação): cores, limites do eixo, formato dos números, espaço entre colunas. Destaca a série ou a barra mais importante com uma cor forte e deixa as restantes em cinzento: o olho vai direto ao que interessa.

Para mover o gráfico para uma folha própria: **Estrutura do Gráfico** → **Mover Gráfico**.

### Gráficos de linhas: *sparklines*

**Inserir** → **Gráficos Sparkline**: minigráficos dentro de uma célula, um por linha de dados. Ótimos numa tabela para mostrar a tendência de cada vendedor ao longo dos meses sem ocupar espaço.

## Tabelas dinâmicas (introdução)

Uma **tabela dinâmica** resume uma lista grande em segundos, sem fórmulas. Com uma lista de 2000 vendas (Data, Vendedor, Região, Produto, Valor):

1. Clica nos dados → **Inserir** → **Tabela Dinâmica** → Nova folha.
2. No painel da direita, arrasta os campos para as quatro áreas:
   - **Linhas**: Vendedor;
   - **Colunas**: Região;
   - **Valores**: Valor (aparece "Soma de Valor");
   - **Filtros**: Produto (opcional).
3. Em segundos tens uma tabela com o total vendido por vendedor e por região, com totais gerais.

Arrastar os campos para outras áreas reorganiza o resumo ("rodar" a tabela, daí o nome *pivot*). Em **Definições do Campo de Valor** mudas de Soma para Média, Contagem, Máximo. As datas podem ser **agrupadas** por mês ou trimestre. E a partir da tabela dinâmica cria-se um **gráfico dinâmico** com um clique. Quando os dados mudam: **Analisar** → **Atualizar** (a tabela dinâmica não se atualiza sozinha).

É uma das funções mais valiosas do Excel no mercado de trabalho, e a ponte para o que vais fazer com bases de dados (o `GROUP BY` do SQL, em Bases de Dados I, faz exatamente isto).

## Imprimir uma folha

As folhas de cálculo são, por natureza, maiores do que uma página. Antes de imprimir (ou exportar para PDF):

| Problema | Solução |
|---|---|
| Quero imprimir só uma parte | Seleciona → **Esquema de Página** → **Área de Impressão** → Definir |
| A tabela sai cortada em várias páginas | **Esquema de Página** → **Ajustar à página**: Largura 1 página (e altura automática); ou **Orientação** horizontal |
| Nas páginas 2, 3… não aparecem os cabeçalhos | **Esquema de Página** → **Imprimir Títulos** → **Linhas a repetir no início**: `$1:$1` |
| As páginas quebram no sítio errado | **Ver** → **Pré-visualização de Quebras de Página**: arrasta as linhas azuis |
| Quero número de página e nome do ficheiro | **Inserir** → **Cabeçalho e Rodapé** |
| Quero ver a grelha impressa | Esquema de Página → Linhas de Grelha → Imprimir |

Sempre **pré-visualiza** (Ctrl + P) antes de imprimir.

### Congelar painéis

Para os cabeçalhos ficarem visíveis **no ecrã** enquanto desces numa lista longa: **Ver** → **Fixar Painéis** → **Fixar Linha de Cima** (ou **Fixar Painéis** na célula abaixo e à direita do que queres fixar, para fixar linhas e colunas ao mesmo tempo). Não afeta a impressão.

## Exercício guiado

Cria uma folha `Vendas` com as colunas Data, Vendedor, Região, Produto, Quantidade, Preço unitário, Total.

1. Gera uma série de datas de 2 a 31 de janeiro com a alça (dias úteis).
2. Põe validação de dados com lista pendente em Vendedor (4 nomes) e Região (Norte, Centro, Sul); preenche 30 linhas.
3. Transforma os dados numa Tabela (Ctrl + T), chamada `Vendas`, e escreve em Total `=[@Quantidade]*[@[Preço unitário]]`; repara que se propaga sozinha. Ativa a linha de totais.
4. Ordena por Região e, dentro de cada região, por Total decrescente.
5. Filtra só as vendas do Norte acima de 100 €. Repara no que mostra a linha de totais. Limpa os filtros.
6. Aplica uma escala de cores à coluna Total e uma regra que pinta a linha inteira quando a Quantidade é maior que 10.
7. Cria uma tabela dinâmica com o total por Vendedor (linhas) e Região (colunas), e um gráfico de colunas a partir dela.
8. Numa folha `Resumo`, faz um gráfico de linhas com o total por dia. Dá-lhe um título que diga uma conclusão e títulos aos eixos.
9. Fixa a linha de cima, define a impressão numa página de largura com os títulos repetidos e exporta para PDF.

## Erros comuns

- Ordenar **só uma coluna** e desalinhar os registos.
- Dados com linhas vazias, subtotais e células unidas no meio.
- Esquecer que os filtros escondem linhas e que a `SOMA` as continua a contar.
- Escolher o gráfico pelo aspeto e não pela mensagem; circulares com 12 fatias; linhas para categorias; 3D.
- Eixo das colunas a começar acima de zero.
- Gráficos sem título, sem unidades ou com legenda inútil.
- Esquecer de **atualizar** a tabela dinâmica.
- Imprimir sem pré-visualizar.

## Resumo

- **Séries** com a alça de preenchimento (e Ctrl), **Série…** para controlo fino; **Preenchimento Relâmpago** (Ctrl + E).
- **Tabelas** (Ctrl + T): formatação, filtros, fórmulas que se propagam, linha de totais, referências estruturadas.
- Dados bem feitos: cabeçalhos, uma linha por registo, uma coluna por campo.
- **Ordenar** por vários níveis (expandindo a seleção); **filtrar** por valores, texto, número, data; `SUBTOTAL` para somar o visível.
- **Formatação condicional** (incluindo regras com fórmula) e **validação de dados** (listas pendentes).
- **Gráficos**: escolhe pela mensagem (colunas = comparar, linhas = tempo, circular = partes de um todo); título, eixos com unidades, eixo a partir de zero, sem 3D.
- **Tabelas dinâmicas** para resumir; **imprimir** com área de impressão, ajuste à página e títulos repetidos.

## Exercícios

### Aquecer

1. Que tipo de gráfico usas para: (a) a evolução do número de alunos inscritos de 2015 a 2027; (b) a percentagem do orçamento gasta em 4 rubricas; (c) a comparação das notas médias de 12 UCs?
2. Escreves `Seg` numa célula e arrastas a alça 6 células para baixo. O que aparece?
3. Que opção usas para que a linha dos cabeçalhos apareça em todas as páginas impressas?

### Treinar

4. Uma lista de 500 alunos tem as colunas Número, Nome, Curso, Ano, Média. Descreve como obténs: (a) os alunos de Informática do 2.º ano com média acima de 14, ordenados pela média; (b) a média de cada curso por ano, numa tabela.
5. Cria uma regra de formatação condicional que pinta a vermelho a linha inteira dos produtos com stock (coluna E) abaixo do stock mínimo (coluna F).
6. Faz o exercício guiado desta aula.

### Desafio

7. Encontra um gráfico enganador numa notícia ou publicidade (procura "misleading graphs" para ver exemplos famosos). Explica o que engana (eixo truncado, 3D, escalas diferentes, circular que não soma 100 %…) e refaz o gráfico corretamente no Excel com os mesmos dados.

<details>
<summary>Ver resolução</summary>

**1.** (a) Linhas; (b) circular (são partes de um todo, com poucas categorias) ou colunas; (c) barras horizontais (muitas categorias com nomes longos), ordenadas da maior para a menor.

**2.** Seg, Ter, Qua, Qui, Sex, Sáb, Dom (a série continua os dias da semana).

**3.** Esquema de Página → Imprimir Títulos → Linhas a repetir no início (`$1:$1`).

**4.** (a) Filtros: Curso = Informática, Ano = 2, Média → Filtros Numéricos → Maior do que 14; depois ordenar a Média de Z→A. (b) Tabela dinâmica: Curso nas Linhas, Ano nas Colunas, Média nos Valores, com a definição do campo mudada para **Média** (por omissão seria Soma).

**5.** Seleciona as linhas de dados (ex.: A2:F200) → Formatação Condicional → Nova Regra → Utilizar uma fórmula → `=$E2<$F2` → Formatar → preenchimento vermelho. O `$` antes de E e de F fixa as colunas para todas as células da linha olharem para o stock do seu produto.

</details>

## Para ir mais longe

- Martins, A.; Alturas, B. *Aprenda Excel com Casos Práticos*: capítulos sobre gráficos, listas e tabelas dinâmicas.
- Knaflic, C. N. *Storytelling with Data*: um livro excelente sobre como escolher e simplificar gráficos para comunicar uma mensagem.
