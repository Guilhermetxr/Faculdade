# Pseudocódigo e fluxogramas

> **No fim desta aula consegues:**
> - escrever algoritmos em pseudocódigo com a convenção usada nesta UC;
> - desenhar e ler fluxogramas com os símbolos normalizados;
> - converter pseudocódigo em fluxograma e vice-versa;
> - fazer o teste de mesa de um algoritmo para verificar se está correto.

## Porque precisamos de notações intermédias

Na aula anterior escreveste algoritmos em linguagem natural. Funciona para ideias simples, mas o português é ambíguo. "Se o valor for grande, divide-o por dois e mostra-o" levanta logo perguntas: o que é "grande"? Mostra-se o valor original ou o dividido? E se não for grande, mostra-se alguma coisa?

Por outro lado, escrever logo em C obriga-te a pensar ao mesmo tempo no problema **e** em pormenores da linguagem (pontos e vírgulas, tipos, chavetas). Para quem começa, é demasiado de uma vez.

Por isso usam-se duas notações intermédias:

- o **pseudocódigo**, que é texto estruturado;
- o **fluxograma**, que é um diagrama.

Ambas te deixam concentrar na lógica. Quando a lógica estiver certa, a tradução para C é rápida.

## Pseudocódigo

O pseudocódigo é texto com **palavras-chave fixas** e **indentação**, mas sem as regras rígidas de uma linguagem real. Não existe uma norma única: cada livro e cada professor usa a sua variante. O que importa é seres **consistente**. Nesta UC vamos usar esta convenção:

```
ALGORITMO Media
VARIÁVEIS
    n1, n2, n3, media : real
INÍCIO
    ESCREVER "Introduza as três notas:"
    LER n1, n2, n3
    media ← (n1 + n2 + n3) / 3
    SE media >= 9.5 ENTÃO
        ESCREVER "Aprovado com ", media
    SENÃO
        ESCREVER "Reprovado com ", media
    FIM SE
FIM
```

### As partes de um algoritmo

1. **Cabeçalho**: `ALGORITMO` seguido do nome.
2. **Declaração de variáveis**: cada variável usada, com o seu tipo. Os tipos habituais são `inteiro` (números sem casas decimais), `real` (com casas decimais), `carácter` (uma letra ou símbolo), `cadeia` (texto) e `lógico` (verdadeiro ou falso).
3. **Corpo**: as instruções, entre `INÍCIO` e `FIM`.

### Instruções básicas

| Instrução | Significado | Exemplo |
|---|---|---|
| `LER x` | Recebe um valor do utilizador e guarda-o em `x` | `LER idade` |
| `ESCREVER ...` | Mostra texto e/ou valores | `ESCREVER "Olá ", nome` |
| `x ← expressão` | Atribuição: calcula a expressão e guarda o resultado em `x` | `total ← preco * 1.23` |

A **atribuição** merece atenção. `x ← x + 1` não é uma equação (seria impossível!). Lê-se "x recebe o valor atual de x mais 1": primeiro calcula-se o lado direito, depois o resultado substitui o valor antigo de `x`. A seta existe precisamente para não a confundir com o `=` de comparação.

### Estruturas de decisão

```
SE condição ENTÃO
    instruções
FIM SE

SE condição ENTÃO
    instruções
SENÃO
    instruções
FIM SE
```

Para mais de dois caminhos, encadeiam-se:

```
SE nota >= 17.5 ENTÃO
    ESCREVER "Excelente"
SENÃO SE nota >= 13.5 ENTÃO
    ESCREVER "Bom"
SENÃO SE nota >= 9.5 ENTÃO
    ESCREVER "Suficiente"
SENÃO
    ESCREVER "Insuficiente"
FIM SE
```

Repara que a ordem importa. Se a primeira condição fosse `nota >= 9.5`, uma nota de 18 escreveria "Suficiente", porque a primeira condição verdadeira ganha e as restantes já não são testadas.

### Estruturas de repetição

Há três, e cada uma tem o seu uso natural:

```
ENQUANTO condição FAZER       ← testa ANTES; pode não executar nenhuma vez
    instruções
FIM ENQUANTO

REPETIR                       ← testa DEPOIS; executa pelo menos uma vez
    instruções
ATÉ condição

PARA i DE 1 ATÉ 10 FAZER      ← quando sabes quantas vezes vais repetir
    instruções
FIM PARA
```

Atenção à diferença entre `ENQUANTO` e `REPETIR … ATÉ`. O `ENQUANTO` continua **enquanto a condição for verdadeira**. O `REPETIR … ATÉ` continua **até a condição ser verdadeira**, ou seja, enquanto for falsa. São lógicas opostas.

### Exemplo resolvido 1: somar números até aparecer um zero

**Enunciado:** ler números inteiros até o utilizador escrever 0 e mostrar a soma.

```
ALGORITMO SomaAteZero
VARIÁVEIS
    n, soma : inteiro
INÍCIO
    soma ← 0
    LER n
    ENQUANTO n <> 0 FAZER
        soma ← soma + n
        LER n
    FIM ENQUANTO
    ESCREVER "Soma: ", soma
FIM
```

Três pormenores que vais ver muitas vezes:

- `soma ← 0` antes do ciclo: um **acumulador** tem de começar com um valor conhecido.
- O primeiro `LER` está **fora** do ciclo e o segundo está **no fim** do ciclo. Este padrão chama-se *leitura antecipada*: garante que o zero nunca é somado e que, se o primeiro número for zero, o ciclo nem chega a executar.
- `<>` significa "diferente de".

## Fluxogramas

Um fluxograma representa o algoritmo com **símbolos ligados por setas**. É especialmente útil para ver os caminhos de uma decisão e o "regresso" de um ciclo.

| Símbolo | Forma | Uso |
|---|---|---|
| Terminal | Retângulo de cantos arredondados (ou oval) | Início e fim |
| Processo | Retângulo | Cálculo ou atribuição |
| Entrada/saída | Paralelogramo | Ler ou escrever dados |
| Decisão | Losango | Condição com duas saídas: *Sim* e *Não* |
| Conector | Círculo pequeno | Ligar partes do diagrama |
| Seta | Linha com ponta | Sentido do fluxo |

Este é o fluxograma do algoritmo `Media`:

<figure>
<svg viewBox="0 0 520 510" role="img" aria-label="Fluxograma: Início, ler três notas, calcular a média, decisão média maior ou igual a 9,5, escrever Aprovado ou Reprovado, Fim">
<defs><marker id="seta-a02" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<rect class="f" x="185" y="10" width="150" height="40" rx="20"/><text x="260" y="35" text-anchor="middle" font-size="15">Início</text>
<line class="l" x1="260" y1="50" x2="260" y2="78" marker-end="url(#seta-a02)"/>
<polygon class="f" points="190,80 360,80 340,120 170,120"/><text x="265" y="105" text-anchor="middle" font-size="14">Ler n1, n2, n3</text>
<line class="l" x1="260" y1="120" x2="260" y2="148" marker-end="url(#seta-a02)"/>
<rect class="f" x="140" y="150" width="240" height="40"/><text x="260" y="175" text-anchor="middle" font-size="14">media ← (n1 + n2 + n3) / 3</text>
<line class="l" x1="260" y1="190" x2="260" y2="218" marker-end="url(#seta-a02)"/>
<polygon class="d" points="260,220 355,270 260,320 165,270"/><text x="260" y="275" text-anchor="middle" font-size="14">media ≥ 9,5?</text>
<polyline class="l" points="165,270 90,270 90,348" marker-end="url(#seta-a02)"/><text class="r" x="125" y="262" text-anchor="middle">Sim</text>
<polyline class="l" points="355,270 430,270 430,348" marker-end="url(#seta-a02)"/><text class="r" x="395" y="262" text-anchor="middle">Não</text>
<polygon class="f" points="30,350 170,350 150,390 10,390"/><text x="90" y="375" text-anchor="middle" font-size="13">Escrever Aprovado</text>
<polygon class="f" points="370,350 510,350 490,390 350,390"/><text x="430" y="375" text-anchor="middle" font-size="13">Escrever Reprovado</text>
<polyline class="l" points="90,390 90,425 430,425 430,390"/>
<line class="l" x1="260" y1="425" x2="260" y2="458" marker-end="url(#seta-a02)"/>
<rect class="f" x="185" y="460" width="150" height="40" rx="20"/><text x="260" y="485" text-anchor="middle" font-size="15">Fim</text>
</svg>
<figcaption>Fluxograma do algoritmo Media: um losango, dois caminhos que voltam a juntar-se.</figcaption>
</figure>

### Regras para um fluxograma correto

- Tem **um só início** e **um só fim**.
- Cada losango tem **exatamente duas saídas**, etiquetadas *Sim* e *Não* (ou *V* e *F*).
- As setas não se cruzam sempre que for possível evitá-lo.
- Cada caixa contém **uma só ação**.
- Num ciclo, a seta de regresso volta **para antes da decisão**, que é testada de novo.

### Como um ciclo aparece num fluxograma

No fluxograma não existe uma "caixa de ciclo". Um ciclo é simplesmente uma **seta que volta para trás**. No `SomaAteZero`:

<figure>
<svg viewBox="0 0 520 470" role="img" aria-label="Fluxograma de um ciclo: soma recebe zero, ler n, decisão n diferente de zero; se sim, soma recebe soma mais n, ler n, e volta à decisão; se não, escrever a soma">
<defs><marker id="seta-a02b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<rect class="f" x="175" y="10" width="150" height="38" rx="19"/><text x="250" y="34" text-anchor="middle" font-size="15">Início</text>
<line class="l" x1="250" y1="48" x2="250" y2="68" marker-end="url(#seta-a02b)"/>
<rect class="f" x="175" y="70" width="150" height="38"/><text x="250" y="94" text-anchor="middle" font-size="14">soma ← 0</text>
<line class="l" x1="250" y1="108" x2="250" y2="128" marker-end="url(#seta-a02b)"/>
<polygon class="f" points="195,130 325,130 305,168 175,168"/><text x="250" y="154" text-anchor="middle" font-size="14">Ler n</text>
<line class="l" x1="250" y1="168" x2="250" y2="193" marker-end="url(#seta-a02b)"/>
<polygon class="d" points="250,195 330,240 250,285 170,240"/><text x="250" y="245" text-anchor="middle" font-size="14">n ≠ 0?</text>
<polyline class="l" points="330,240 420,240 420,268" marker-end="url(#seta-a02b)"/><text class="r" x="370" y="232" text-anchor="middle">Sim</text>
<rect class="f" x="345" y="270" width="150" height="38"/><text x="420" y="294" text-anchor="middle" font-size="14">soma ← soma + n</text>
<line class="l" x1="420" y1="308" x2="420" y2="328" marker-end="url(#seta-a02b)"/>
<polygon class="f" points="365,330 495,330 475,368 345,368"/><text x="420" y="354" text-anchor="middle" font-size="14">Ler n</text>
<polyline class="l" points="420,368 420,385 510,385 510,180 250,180" marker-end="url(#seta-a02b)"/>
<line class="l" x1="250" y1="285" x2="250" y2="398" marker-end="url(#seta-a02b)"/><text class="r" x="235" y="320" text-anchor="end">Não</text>
<polygon class="f" points="175,400 335,400 315,438 155,438"/><text x="245" y="424" text-anchor="middle" font-size="14">Escrever soma</text>
</svg>
<figcaption>Um ciclo num fluxograma é uma seta que regressa à decisão.</figcaption>
</figure>

## Converter entre as duas notações

Pseudocódigo e fluxograma descrevem **exatamente a mesma coisa**. A correspondência é direta:

| Pseudocódigo | Fluxograma |
|---|---|
| `INÍCIO` / `FIM` | Terminal |
| `LER`, `ESCREVER` | Paralelogramo |
| `x ← ...` | Retângulo |
| `SE ... ENTÃO ... SENÃO` | Losango com dois ramos que voltam a juntar-se |
| `ENQUANTO ... FAZER` | Losango com um ramo que volta para trás do losango |

Na prática, o pseudocódigo é mais rápido de escrever e mais próximo do código; o fluxograma é melhor para explicar a alguém ou para perceber caminhos complicados. Nos testes podem pedir-te qualquer um dos dois, ou a conversão de um para o outro.

## Teste de mesa

O **teste de mesa** (ou traçado) é executar o algoritmo à mão, numa tabela com uma coluna por variável e uma coluna para o que é escrito no ecrã. Cada linha da tabela é um momento da execução.

### Exemplo resolvido 2: teste de mesa do SomaAteZero

Entradas do utilizador: `4`, `7`, `-2`, `0`.

| Passo | n | soma | n ≠ 0? | Ecrã |
|---|---|---|---|---|
| soma ← 0 | ? | 0 | | |
| LER n | 4 | 0 | | |
| teste | 4 | 0 | sim | |
| soma ← soma + n | 4 | 4 | | |
| LER n | 7 | 4 | | |
| teste | 7 | 4 | sim | |
| soma ← soma + n | 7 | 11 | | |
| LER n | -2 | 11 | | |
| teste | -2 | 11 | sim | |
| soma ← soma + n | -2 | 9 | | |
| LER n | 0 | 9 | | |
| teste | 0 | 9 | não | |
| ESCREVER | 0 | 9 | | Soma: 9 |

O `?` no início lembra que uma variável ainda não atribuída tem um valor **desconhecido**. Em C, usar uma variável sem lhe dar valor é um erro clássico, e o teste de mesa ajuda a apanhá-lo.

### Exemplo resolvido 3: encontrar o erro

Este algoritmo devia mostrar os números de 1 a 5:

```
i ← 1
ENQUANTO i < 5 FAZER
    ESCREVER i
    i ← i + 1
FIM ENQUANTO
```

Teste de mesa: escreve 1, 2, 3, 4. Quando `i` chega a 5, `5 < 5` é falso e o ciclo termina **sem escrever o 5**. A correção é `i <= 5`. Este tipo de erro, falhar por uma unidade, tem nome: **erro *off-by-one***. É talvez o erro mais frequente em programação, e só o teste de mesa com atenção às fronteiras o apanha antes de correres o programa.

## Erros comuns

- **Usar `=` para atribuir** no pseudocódigo. Usa `←`; o `=` é comparação.
- **Esquecer de inicializar** acumuladores e contadores.
- **Losangos com uma só saída**, ou com saídas sem etiqueta.
- **Ciclos sem nada que mude a condição**: se nada dentro do `ENQUANTO` altera as variáveis da condição, o ciclo nunca termina.
- **Ordem errada num SE encadeado**: as condições mais restritivas vêm primeiro.
- **Indentação descuidada**: no pseudocódigo é a indentação que mostra o que está dentro de cada bloco.

## Resumo

- O **pseudocódigo** é texto estruturado com palavras-chave (`LER`, `ESCREVER`, `SE`, `ENQUANTO`, `PARA`, `REPETIR … ATÉ`) e atribuição com `←`.
- O **fluxograma** usa terminal (início/fim), paralelogramo (entrada/saída), retângulo (processo) e losango (decisão).
- Num fluxograma, um ciclo é uma **seta que volta para trás**.
- `ENQUANTO` testa antes e continua enquanto a condição é verdadeira; `REPETIR … ATÉ` testa depois e continua até a condição ser verdadeira.
- O **teste de mesa** executa o algoritmo à mão e apanha erros como o *off-by-one* antes de programares.

## Exercícios

### Aquecer

1. Escreve em pseudocódigo um algoritmo que leia o raio de um círculo e mostre a área (π × r²).
2. Desenha o fluxograma do exercício anterior.
3. Qual é a diferença entre `x = 5` e `x ← 5`?

### Treinar

4. Escreve em pseudocódigo um algoritmo que leia a idade de uma pessoa e escreva "Criança" (menos de 13), "Adolescente" (13 a 17) ou "Adulto" (18 ou mais).
5. Escreve em pseudocódigo um algoritmo que mostre a tabuada de um número lido do teclado (de 1 a 10), usando `PARA`.
6. Faz o teste de mesa deste algoritmo e diz o que aparece no ecrã:

```
a ← 1
b ← 1
PARA i DE 1 ATÉ 5 FAZER
    ESCREVER a
    c ← a + b
    a ← b
    b ← c
FIM PARA
```

### Desafio

7. Escreve um algoritmo que leia notas até aparecer uma nota negativa e, no fim, mostre a média das notas válidas e quantas foram positivas (≥ 9,5). Cuidado: e se a primeira nota já for negativa?

<details>
<summary>Ver resolução</summary>

**1.**
```
ALGORITMO AreaCirculo
VARIÁVEIS
    r, area : real
INÍCIO
    LER r
    area ← 3.14159 * r * r
    ESCREVER "Área: ", area
FIM
```

**3.** `x = 5` é uma **comparação** (x é igual a 5? verdadeiro ou falso). `x ← 5` é uma **atribuição** (guarda 5 em x).

**4.**
```
LER idade
SE idade < 13 ENTÃO
    ESCREVER "Criança"
SENÃO SE idade < 18 ENTÃO
    ESCREVER "Adolescente"
SENÃO
    ESCREVER "Adulto"
FIM SE
```
Repara que no segundo teste não é preciso escrever `idade >= 13 E idade < 18`: se chegámos ao `SENÃO`, já sabemos que a idade não é menor que 13.

**5.**
```
LER n
PARA i DE 1 ATÉ 10 FAZER
    ESCREVER n, " x ", i, " = ", n * i
FIM PARA
```

**6.** Escreve 1, 1, 2, 3, 5: é a **sequência de Fibonacci**, em que cada termo é a soma dos dois anteriores.

| i | escreve a | c | a | b |
|---|---|---|---|---|
| 1 | 1 | 2 | 1 | 2 |
| 2 | 1 | 3 | 2 | 3 |
| 3 | 2 | 5 | 3 | 5 |
| 4 | 3 | 8 | 5 | 8 |
| 5 | 5 | 13 | 8 | 13 |

**7.**
```
ALGORITMO MediaNotas
VARIÁVEIS
    nota, soma : real
    cont, positivas : inteiro
INÍCIO
    soma ← 0
    cont ← 0
    positivas ← 0
    LER nota
    ENQUANTO nota >= 0 FAZER
        soma ← soma + nota
        cont ← cont + 1
        SE nota >= 9.5 ENTÃO
            positivas ← positivas + 1
        FIM SE
        LER nota
    FIM ENQUANTO
    SE cont > 0 ENTÃO
        ESCREVER "Média: ", soma / cont
        ESCREVER "Positivas: ", positivas
    SENÃO
        ESCREVER "Não foram introduzidas notas."
    FIM SE
FIM
```
O `SE cont > 0` final evita a **divisão por zero** quando a primeira nota já é negativa. Pensar nos casos extremos é o que distingue um algoritmo que "funciona no exemplo" de um algoritmo correto.

</details>

## Para ir mais longe

- Guerreiro, *Elementos de Programação com C*, capítulos iniciais sobre algoritmos.
- Ferramentas gratuitas para desenhar fluxogramas: draw.io (diagrams.net). Há também o Flowgorithm, que executa fluxogramas e mostra o traçado passo a passo.
