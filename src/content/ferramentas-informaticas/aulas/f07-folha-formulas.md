# Folha de cálculo: fórmulas, funções e referências

> **No fim desta aula consegues:**
> - descrever a estrutura de uma folha de cálculo (livro, folhas, células, intervalos) e os tipos de dados;
> - escrever fórmulas com operadores e respeitar a precedência;
> - usar as funções essenciais com os nomes portugueses: `SOMA`, `MÉDIA`, `MÁXIMO`, `MÍNIMO`, `CONTAR`, `ARRED`, `SE`, `E`, `OU`;
> - usar funções condicionais e de pesquisa: `CONTAR.SE`, `SOMA.SE`, `SOMA.SE.S`, `PROCV` e `PROCX`;
> - distinguir referências relativas, absolutas e mistas e usar o F4;
> - formatar números, datas e percentagens e interpretar os erros mais comuns.

## A estrutura de uma folha de cálculo

Uma **folha de cálculo** (Excel, LibreOffice Calc, Google Sheets) é uma grelha onde se guardam dados e se fazem cálculos que **se atualizam automaticamente** quando os dados mudam. É, provavelmente, o programa mais usado nas empresas a seguir ao *email*: orçamentos, faturação, horários, inventários, notas, estatísticas.

| Conceito | O que é |
|---|---|
| **Livro** | O ficheiro (`.xlsx`) |
| **Folha** | Cada separador do livro (Folha1, Folha2…); muda-se o nome com duplo clique |
| **Coluna** | Identificada por letras: A, B, … Z, AA, AB… |
| **Linha** | Identificada por números: 1, 2, 3… |
| **Célula** | A interseção de uma coluna com uma linha; tem um **endereço**: `B3` é a coluna B, linha 3 |
| **Intervalo** | Um bloco retangular de células: `A1:C5` (de A1 a C5) |

Referências a outras folhas: `Notas!B3` (célula B3 da folha "Notas"); se o nome tiver espaços, `'Notas 2027'!B3`.

### Tipos de dados

O que escreves numa célula é interpretado como:

- **Número**: alinha à **direita** (por omissão). Inclui datas e horas, que internamente são números (dias desde 1 de janeiro de 1900).
- **Texto**: alinha à **esquerda**.
- **Fórmula**: começa por **`=`**. A célula mostra o resultado; a barra de fórmulas mostra a fórmula.

Um teste rápido: se escreveste um número e ele ficou alinhado à esquerda, o Excel tratou-o como texto, e não vai entrar nas contas. Acontece muito com dados copiados da internet ou com o separador decimal errado.

### Configuração portuguesa

Com o Excel configurado em **português de Portugal** (o que vais encontrar na escola e nas empresas em Portugal):

- o separador **decimal** é a **vírgula**: `14,5`;
- o separador de **argumentos** das funções é o **ponto e vírgula**: `=SE(B2>=9,5;"Aprovado";"Reprovado")`;
- os nomes das funções estão **em português**: `SOMA`, `MÉDIA`, `SE`, `PROCV`.

Em inglês, seria `=IF(B2>=9.5,"Aprovado","Reprovado")`. Quando encontrares tutoriais em inglês ou em português do Brasil (onde muitos nomes coincidem, mas outros não), adapta os nomes e os separadores. No LibreOffice Calc em português, os nomes são parecidos aos do Excel.

### Navegar e selecionar

| Atalho | Faz |
|---|---|
| **Ctrl + setas** | Salta para o fim de um bloco de dados |
| **Ctrl + Shift + setas** | Seleciona até ao fim do bloco |
| **Ctrl + Home / End** | Vai para A1 / última célula usada |
| **F2** | Editar a célula ativa |
| **Ctrl + ;** | Inserir a data de hoje (como valor fixo) |
| **Alt + Enter** | Nova linha dentro da mesma célula |
| **Ctrl + Z** | Anular |

## Fórmulas

Uma fórmula começa sempre por **`=`** e pode conter **valores**, **referências a células**, **operadores** e **funções**:

```
=B2*C2              (multiplica o conteúdo de B2 pelo de C2)
=B2*(1+23%)         (preço com IVA)
=SOMA(B2:B10)/9     (soma de um intervalo, a dividir por 9)
```

Usa **referências** e não valores: `=B2*C2` atualiza-se se B2 mudar; `=12*3` não.

### Operadores

| Tipo | Operadores | Exemplo |
|---|---|---|
| **Aritméticos** | `+` `-` `*` `/` `^` (potência) `%` | `=A1^2` |
| **Comparação** | `=` `<>` (diferente) `<` `<=` `>` `>=` | `=A1<>0` dá VERDADEIRO ou FALSO |
| **Texto** | `&` (concatenar) | `=A2&" "&B2` junta nome e apelido com um espaço |
| **Referência** | `:` (intervalo), `;` (união) | `=SOMA(A1:A5;C1:C5)` |

### Precedência

Como na matemática (e como em C, na aula de operadores de Algoritmia): primeiro os parênteses, depois `%`, `^`, depois `*` e `/`, depois `+` e `-`, depois `&`, e no fim as comparações.

`=2+3*4` dá **14**; `=(2+3)*4` dá **20**. A média de três células **não** é `=A1+A2+A3/3` (isso dá A1 + A2 + A3÷3), mas `=(A1+A2+A3)/3`, ou melhor, `=MÉDIA(A1:A3)`.

### Copiar fórmulas: a alça de preenchimento

O quadradinho no canto inferior direito da célula selecionada é a **alça de preenchimento**. Arrastá-la (ou **duplo clique** nela, para preencher até ao fim dos dados ao lado) copia a fórmula para as células vizinhas, **ajustando as referências**. É aqui que entra o tema mais importante da aula.

## Referências relativas, absolutas e mistas

### Relativas (o padrão)

Uma referência como `B2` é **relativa**: o Excel guarda-a como "a célula que está *x* colunas e *y* linhas desta". Quando copias a fórmula, a referência **desloca-se** na mesma proporção.

| | A | B | C | D |
|---|---|---|---|---|
| 1 | **Produto** | **Preço** | **Qtd** | **Total** |
| 2 | Teclado | 25 | 2 | `=B2*C2` → 50 |
| 3 | Rato | 12 | 3 | `=B3*C3` → 36 |
| 4 | Monitor | 140 | 1 | `=B4*C4` → 140 |

Escreveste só a fórmula em D2 e arrastaste: o Excel ajustou para B3\*C3 e B4\*C4. É exatamente o que queremos.

### Absolutas

Às vezes uma referência **não deve mudar** quando se copia: uma taxa de IVA, um câmbio, uma percentagem, guardados numa só célula. Uma referência **absoluta** tem **`$`** antes da coluna e da linha: **`$F$1`**.

| | A | B | C | … | E | F |
|---|---|---|---|---|---|---|
| 1 | **Produto** | **Preço** | **Com IVA** | | **Taxa IVA** | 23% |
| 2 | Teclado | 25 | `=B2*(1+$F$1)` → 30,75 | | | |
| 3 | Rato | 12 | `=B3*(1+$F$1)` → 14,76 | | | |
| 4 | Monitor | 140 | `=B4*(1+$F$1)` → 172,20 | | | |

Se em C2 tivesses escrito `=B2*(1+F1)` e arrastado, em C3 ficaria `=B3*(1+F2)`, e F2 está vazia: o resultado seria só o preço sem IVA, **sem nenhum erro visível**. É um dos erros mais traiçoeiros (e mais comuns no exame).

Vantagem de guardar a taxa numa célula: se o IVA mudar, alteras **uma** célula e tudo se recalcula.

### Mistas

Uma referência **mista** fixa só a coluna (`$A1`) ou só a linha (`A$1`). Serve para fórmulas que se copiam em duas direções. O exemplo clássico é uma tabuada:

| | A | B | C | D |
|---|---|---|---|---|
| 1 | | **1** | **2** | **3** |
| 2 | **1** | `=$A2*B$1` | | |
| 3 | **2** | | | |
| 4 | **3** | | | |

Em B2, `=$A2*B$1`: o `$A` fixa a coluna A (os números da esquerda) e o `$1` fixa a linha 1 (os números de cima). Copiando B2 para todo o bloco B2:D4, cada célula multiplica o número da sua linha pelo da sua coluna.

### A tecla F4

Ao escrever ou editar uma fórmula, com o cursor numa referência, **F4** roda pelas quatro formas: `F1` → `$F$1` → `F$1` → `$F1` → `F1`. Muito mais rápido do que escrever os `$`.

### Nomes de células

Em vez de `$F$1`, podes dar um **nome** à célula: seleciona-a, escreve `TaxaIVA` na **Caixa de Nome** (à esquerda da barra de fórmulas) e Enter. Depois: `=B2*(1+TaxaIVA)`. Os nomes são sempre absolutos e tornam as fórmulas legíveis.

## Funções essenciais

Uma **função** é uma fórmula pronta, com um nome e **argumentos** entre parênteses, separados por `;`. Começa a escrever `=SO` e o Excel sugere; **Tab** aceita. O botão ***fx*** abre um assistente que explica cada argumento.

### Estatísticas básicas

| Função | Faz | Exemplo |
|---|---|---|
| `SOMA` | Soma | `=SOMA(B2:B30)` |
| `MÉDIA` | Média aritmética | `=MÉDIA(B2:B30)` |
| `MÁXIMO` / `MÍNIMO` | Maior / menor valor | `=MÁXIMO(B2:B30)` |
| `CONTAR` | Conta células com **números** | `=CONTAR(B2:B30)` |
| `CONTAR.VAL` | Conta células **não vazias** (qualquer tipo) | `=CONTAR.VAL(A2:A30)` |
| `CONTAR.VAZIO` | Conta células vazias | `=CONTAR.VAZIO(B2:B30)` |
| `MED` | Mediana | `=MED(B2:B30)` |

A **Soma Automática** (**Alt + =**) insere uma `SOMA` com o intervalo adivinhado.

### Arredondar

| Função | Exemplo | Resultado |
|---|---|---|
| `ARRED(número; casas)` | `=ARRED(14,456;1)` | 14,5 |
| `ARRED.PARA.CIMA` | `=ARRED.PARA.CIMA(14,41;1)` | 14,5 |
| `ARRED.PARA.BAIXO` | `=ARRED.PARA.BAIXO(14,49;1)` | 14,4 |
| `INT` | `=INT(14,9)` | 14 |

Atenção: **formatar** uma célula para mostrar 1 casa decimal **não arredonda o valor**, só a apresentação. Se uma média de 9,46 aparecer como "9,5" mas o valor guardado for 9,46, a fórmula `=SE(B2>=9,5;…)` dá "Reprovado". Para decisões, arredonda com `ARRED`.

### Lógicas: `SE`, `E`, `OU`

```
=SE(teste_lógico; valor_se_verdadeiro; valor_se_falso)
```

```
=SE(D2>=9,5;"Aprovado";"Reprovado")
=SE(C2>50;C2*10%;0)                         desconto de 10 % acima de 50 €
=SE(E(D2>=9,5;F2<=10);"Aprovado";"Excluído") nota E faltas
=SE(OU(B2="Bragança";B2="Mirandela");"Norte";"Outra")
```

- `E(cond1; cond2; …)`: verdadeiro se **todas** forem verdadeiras.
- `OU(cond1; cond2; …)`: verdadeiro se **pelo menos uma** for.

Um `SE` dentro de outro (**SE encaixado**) permite mais de dois resultados, exatamente como o `else if` de Algoritmia:

```
=SE(D2<9,5;"Insuficiente";SE(D2<14;"Suficiente";SE(D2<18;"Bom";"Muito bom")))
```

A ordem importa, pelas mesmas razões. Nas versões recentes há a função `SE.S` que evita o encaixe: `=SE.S(D2<9,5;"Insuficiente";D2<14;"Suficiente";D2<18;"Bom";VERDADEIRO;"Muito bom")`.

### Condicionais: contar e somar com critérios

| Função | Faz | Exemplo |
|---|---|---|
| `CONTAR.SE(intervalo; critério)` | Conta as células que cumprem o critério | `=CONTAR.SE(D2:D30;">=9,5")` → n.º de aprovados |
| `SOMA.SE(intervalo; critério; intervalo_soma)` | Soma os valores das linhas que cumprem o critério | `=SOMA.SE(B2:B100;"Teclado";D2:D100)` → total vendido em teclados |
| `MÉDIA.SE` | Média com critério | `=MÉDIA.SE(C2:C30;"Mirandela";D2:D30)` |
| `CONTAR.SE.S`, `SOMA.SE.S` | Com **vários** critérios | `=SOMA.SE.S(D2:D100;B2:B100;"Teclado";E2:E100;"Março")` |

Os critérios escrevem-se entre aspas: `">=9,5"`, `"Teclado"`, `"<>"&""` (não vazio). Para usar o valor de uma célula no critério: `">="&F1`.

Repara na ordem dos argumentos: em `SOMA.SE` o intervalo a somar vem **no fim**; em `SOMA.SE.S` vem **no início**. É uma fonte frequente de erros.

### Pesquisa: `PROCV` e `PROCX`

Para **ir buscar um valor a uma tabela**, como o preço de um produto a partir do código, ou a classificação qualitativa a partir da nota.

```
=PROCV(valor_procurado; tabela; n.º_coluna; [procura_aproximada])
```

- procura o **valor** na **primeira coluna** da tabela;
- devolve o que está na coluna indicada pelo **número** (1 é a primeira coluna da tabela);
- o último argumento: **`FALSO`** (ou 0) para correspondência **exata**; **`VERDADEIRO`** (ou omitido) para **aproximada** (a tabela tem de estar ordenada; devolve o maior valor menor ou igual ao procurado: ideal para escalões).

**Exemplo 1: correspondência exata.** Uma tabela de produtos em `H2:J5` (código, nome, preço). Em B2 está um código.

```
=PROCV(B2;$H$2:$J$5;3;FALSO)        → o preço do produto com esse código
```

Repara no `$`: a tabela é absoluta, para a fórmula poder ser copiada para baixo.

**Exemplo 2: correspondência aproximada (escalões).** Uma tabela de escalões em `H2:I5`:

| H | I |
|---|---|
| 0 | Insuficiente |
| 9,5 | Suficiente |
| 14 | Bom |
| 18 | Muito bom |

```
=PROCV(D2;$H$2:$I$5;2;VERDADEIRO)
```

Para uma nota de 15,3, procura o maior valor ≤ 15,3 na primeira coluna (14) e devolve "Bom". Substitui um `SE` encaixado de quatro níveis, e se os escalões mudarem, muda-se a tabela e não as fórmulas.

**`PROCX`** (Excel 2021 e Microsoft 365) é a versão moderna: `=PROCX(B2;$H$2:$H$5;$J$2:$J$5;"Não existe")` procura B2 na coluna H e devolve o valor correspondente da coluna J. Procura em qualquer direção, é exata por omissão e permite definir o resultado quando não encontra. Se a tua versão a tiver, prefere-a. (A combinação `ÍNDICE` + `CORRESP` faz o mesmo nas versões antigas.)

### Texto e datas

| Função | Exemplo | Resultado |
|---|---|---|
| `&` ou `CONCATENAR` | `=A2&" "&B2` | "Ana Silva" |
| `MAIÚSCULAS` / `MINÚSCULAS` | `=MAIÚSCULAS(A2)` | "ANA" |
| `ESQUERDA` / `DIREITA` / `SEG.TEXTO` | `=ESQUERDA("5370-326";4)` | "5370" |
| `NÚM.CARAT` | `=NÚM.CARAT(A2)` | número de caracteres |
| `TEXTO` | `=TEXTO(B2;"0,00 €")` | número formatado como texto |
| `HOJE()` / `AGORA()` | `=HOJE()` | a data de hoje (atualiza-se) |
| `DATADIF` | `=DATADIF(B2;HOJE();"y")` | idade em anos a partir da data de nascimento |
| Diferença de datas | `=C2-B2` | número de dias entre duas datas |

## Formatação de números

A **formatação** muda a forma como um valor é **mostrado**, não o valor. **Base** → **Número**, ou **Ctrl + 1** para todas as opções:

| Formato | 0,2345 aparece como |
|---|---|
| Geral | 0,2345 |
| Número, 2 casas | 0,23 |
| Moeda / Contabilidade (€) | 0,23 € |
| Percentagem, 1 casa | 23,5% |
| Data | (para números de série de datas) 15/03/2027 |

Para escrever uma percentagem, escreve `23%` (o Excel guarda 0,23). Escrever `23` numa célula formatada como percentagem pode dar 2300% ou 23% consoante a versão: confirma sempre.

## Os erros mais comuns

| Erro | Significa | Causa típica |
|---|---|---|
| `#DIV/0!` | Divisão por zero | A média de um intervalo vazio; dividir por uma célula vazia |
| `#NOME?` | Nome desconhecido | Função mal escrita (`=SOMMA`), nome em inglês num Excel português, texto sem aspas |
| `#VALOR!` | Tipo de dado errado | Somar texto com números (`="abc"+1`) |
| `#REF!` | Referência inválida | Apagaste uma linha ou coluna usada pela fórmula |
| `#N/D` | Não disponível | `PROCV` que não encontrou o valor |
| `#####` | Não cabe | A coluna é estreita demais: alarga-a (duplo clique no limite do cabeçalho) |
| Referência circular | A fórmula depende de si própria | `=SOMA(A1:A10)` escrita em A10 |

Para tratar erros previstos: `=SE.ERRO(PROCV(B2;$H$2:$J$5;3;FALSO);"Código inexistente")`.

Para perceber de onde vêm os valores de uma fórmula complicada: **Fórmulas** → **Rastrear Precedentes** (desenha setas) e **Avaliar Fórmula** (calcula passo a passo, como um traçado à mão).

## Exemplo resolvido: a pauta de uma UC

Uma folha com: A = Número, B = Nome, C = Teste (60 %), D = Trabalho (40 %), F = Faltas. Mínimo de 7 em cada componente, máximo de 10 faltas. Os pesos estão em `C1` e `D1`.

| Coluna | Fórmula (linha 3) | Explicação |
|---|---|---|
| **E: Final** | `=ARRED(C3*$C$1+D3*$D$1;1)` | Média ponderada com os pesos absolutos, arredondada a 1 casa |
| **G: Situação** | `=SE(F3>10;"Excluído por faltas";SE(OU(C3<7;D3<7);"Reprovado (mínimos)";SE(E3>=9,5;"Aprovado";"Reprovado")))` | Ordem: primeiro as exclusões, depois os mínimos, depois a nota |
| **H: Qualitativa** | `=SE(G3="Aprovado";PROCV(E3;$K$2:$L$5;2;VERDADEIRO);"—")` | Escalões numa tabela à parte |

E as estatísticas no fundo:

```
Média da turma:       =MÉDIA(E3:E40)
Aprovados:            =CONTAR.SE(G3:G40;"Aprovado")
Taxa de aprovação:    =CONTAR.SE(G3:G40;"Aprovado")/CONTAR(E3:E40)      (formato %)
Melhor nota:          =MÁXIMO(E3:E40)
Quem teve a melhor:   =PROCX(MÁXIMO(E3:E40);E3:E40;B3:B40)
```

Repara como todas as ideias da aula aparecem juntas: referências absolutas para os pesos e para a tabela de escalões, `ARRED` antes de decidir, `SE` encaixados pela ordem certa, `CONTAR.SE` e `PROCV`.

## Erros comuns (de raciocínio)

- Esquecer o `=` (a fórmula fica como texto).
- Escrever números como texto (alinhados à esquerda) e eles não entrarem nas contas.
- Usar `,` como separador de argumentos num Excel em português (é `;`).
- Esquecer os `$` em referências que não devem mudar ao copiar.
- Esquecer o `FALSO` no `PROCV` de correspondência exata (devolve valores errados sem erro).
- Achar que formatar com 1 casa decimal arredonda o valor.
- Escrever valores fixos nas fórmulas (`=B2*1,23`) em vez de os pôr numa célula.

## Resumo

- Livro → folhas → células (`B3`) e intervalos (`A1:C5`); números à direita, texto à esquerda, fórmulas com `=`.
- Em PT-PT: vírgula decimal, **`;`** entre argumentos, nomes em português.
- Operadores e precedência como na matemática; `&` junta texto.
- Referências **relativas** (`B2`) deslocam-se ao copiar; **absolutas** (`$F$1`) ficam fixas; **mistas** (`$A2`, `B$1`) fixam uma parte; **F4** alterna.
- Funções: `SOMA`, `MÉDIA`, `MÁXIMO`, `MÍNIMO`, `CONTAR`, `CONTAR.VAL`, `ARRED`, `SE`, `E`, `OU`, `CONTAR.SE`, `SOMA.SE`, `SOMA.SE.S`, `PROCV` (com `FALSO` para exata), `PROCX`.
- Formatar não altera o valor; erros `#DIV/0!`, `#NOME?`, `#VALOR!`, `#REF!`, `#N/D`; `SE.ERRO` para os tratar.

## Exercícios

### Aquecer

1. Qual é o resultado de `=2+3*2^2`?
2. A fórmula `=A1*B1` em C1 é copiada para D3. Como fica?
3. Escreve a fórmula que diz "Par" ou "Ímpar" conforme o número em A2 (pista: `RESTO(A2;2)`).

### Treinar

4. Uma fatura tem quantidades em B2:B10, preços em C2:C10 e a taxa de IVA em F1. Escreve as fórmulas para: o total sem IVA de cada linha (D), o total com IVA de cada linha (E), o total da fatura e o número de linhas com quantidade superior a 5.
5. Numa lista de vendas (coluna A: vendedor; B: região; C: valor), escreve as fórmulas para: o total vendido pela "Ana"; o total da região "Norte"; o total da "Ana" no "Norte"; o número de vendas acima de 1000 €.
6. Constrói a pauta do exemplo resolvido com 10 alunos inventados. Testa com um aluno que tenha 6 no teste e 18 no trabalho: que situação aparece? Porquê?

### Desafio

7. Cria uma tabuada de 1 a 10 escrevendo **uma única fórmula** com referências mistas e copiando-a para todo o bloco.
8. Uma loja aplica descontos por escalão de compra: até 50 € sem desconto; de 50 a 200 € 5 %; de 200 a 500 € 10 %; acima de 500 € 15 %. Cria a tabela de escalões e calcula o desconto e o valor a pagar de 10 compras com `PROCV` aproximado. Depois muda os escalões e confirma que tudo se recalcula.

<details>
<summary>Ver resolução</summary>

**1.** Potência primeiro: 2^2 = 4; depois 3\*4 = 12; depois 2+12 = **14**.

**2.** Deslocou-se 1 coluna para a direita e 2 linhas para baixo: `=B3*C3`.

**3.** `=SE(RESTO(A2;2)=0;"Par";"Ímpar")`

**4.** D2: `=B2*C2`; E2: `=D2*(1+$F$1)` (copiar ambas até à linha 10); total: `=SOMA(E2:E10)`; linhas com quantidade > 5: `=CONTAR.SE(B2:B10;">5")`.

**5.** `=SOMA.SE(A:A;"Ana";C:C)`; `=SOMA.SE(B:B;"Norte";C:C)`; `=SOMA.SE.S(C:C;A:A;"Ana";B:B;"Norte")`; `=CONTAR.SE(C:C;">1000")`.

**6.** A média ponderada dá 6 × 0,6 + 18 × 0,4 = 10,8, que seria aprovado, mas como o teste está abaixo do mínimo de 7, a situação é "Reprovado (mínimos)". Por isso os mínimos são testados **antes** da nota final.

**7.** Números de 1 a 10 em B1:K1 e em A2:A11; em B2: `=$A2*B$1`; copiar para B2:K11.

**8.** Tabela de escalões (ex.: H2:I5): 0 → 0 %; 50 → 5 %; 200 → 10 %; 500 → 15 %. Desconto: `=B2*PROCV(B2;$H$2:$I$5;2;VERDADEIRO)`; a pagar: `=B2-C2`. (Atenção à fronteira: com esta tabela, exatamente 50 € já tem 5 %; ajusta os limites se o enunciado disser "mais de 50".)

</details>

## Para ir mais longe

- Martins, A.; Alturas, B. *Aprenda Excel com Casos Práticos*: o livro recomendado na ficha da UC, com exercícios resolvidos.
- No Excel, **Fórmulas** → **Inserir Função** mostra todas as funções por categoria, com a descrição de cada argumento em português.
