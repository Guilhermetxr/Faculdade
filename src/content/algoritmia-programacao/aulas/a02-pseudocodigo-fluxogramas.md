# Pseudocódigo e fluxogramas

A linguagem natural é ambígua. "Se o valor for grande, divide-o" deixa por responder o que é "grande". Por isso usam-se duas notações intermédias entre o português e o código: o **pseudocódigo** e o **fluxograma**.

## Pseudocódigo

O pseudocódigo é texto estruturado, com palavras-chave fixas, mas sem as regras rígidas de sintaxe de uma linguagem real. Não há uma norma única; o importante é ser consistente. Nesta UC vamos usar esta convenção:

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

Repara em três detalhes:

- **Declaração de variáveis** antes do início, com o tipo (`inteiro`, `real`, `carácter`, `lógico`).
- **Atribuição** com a seta `←`: lê-se "media recebe…". Não confundir com o `=` de comparação.
- **Indentação** para mostrar o que está dentro de cada bloco.

### Estruturas principais

```
SE condição ENTÃO ... SENÃO ... FIM SE

ENQUANTO condição FAZER
    ...
FIM ENQUANTO

PARA i DE 1 ATÉ 10 FAZER
    ...
FIM PARA

REPETIR
    ...
ATÉ condição
```

## Fluxogramas

Um fluxograma representa o algoritmo com símbolos ligados por setas. É útil para visualizar caminhos de decisão e ciclos.

| Símbolo | Forma | Uso |
|---|---|---|
| Terminal | Oval / retângulo arredondado | Início e fim |
| Processo | Retângulo | Cálculo ou atribuição |
| Entrada/saída | Paralelogramo | Ler ou escrever dados |
| Decisão | Losango | Condição com saídas *Sim* e *Não* |
| Conector | Círculo | Ligar partes do diagrama |
| Seta | — | Sentido do fluxo |

O fluxograma da média seria: **Início** → paralelogramo *Ler n1, n2, n3* → retângulo *media ← (n1+n2+n3)/3* → losango *media ≥ 9,5?* → (Sim) paralelogramo *Escrever "Aprovado"* / (Não) paralelogramo *Escrever "Reprovado"* → ambos convergem em **Fim**.

Um ciclo aparece no fluxograma como uma seta que **volta atrás** para um losango de decisão.

## Teste de mesa

Antes de programar, verifica o algoritmo "à mão" com um **teste de mesa** (*trace*): uma tabela com uma coluna por variável, onde vais registando os valores passo a passo.

Algoritmo que soma os números de 1 a 4:

```
soma ← 0
PARA i DE 1 ATÉ 4 FAZER
    soma ← soma + i
FIM PARA
ESCREVER soma
```

| Passo | i | soma |
|---|---|---|
| início | — | 0 |
| 1.ª iteração | 1 | 1 |
| 2.ª iteração | 2 | 3 |
| 3.ª iteração | 3 | 6 |
| 4.ª iteração | 4 | 10 |

Saída: `10`. O teste de mesa é das ferramentas mais úteis nas provas escritas: muitas questões pedem "qual é o valor final de X?".

## Exercícios

1. Escreve em pseudocódigo um algoritmo que lê um número inteiro e diz se é par ou ímpar.
2. Escreve em pseudocódigo um algoritmo que lê 10 números e mostra o maior.
3. Faz o teste de mesa do seguinte algoritmo e indica a saída:

```
x ← 1
ENQUANTO x < 20 FAZER
    x ← x * 3
FIM ENQUANTO
ESCREVER x
```

<details>
<summary>Ver resolução</summary>

**1.**
```
LER n
SE n MOD 2 = 0 ENTÃO
    ESCREVER "Par"
SENÃO
    ESCREVER "Ímpar"
FIM SE
```

**2.**
```
LER maior
PARA i DE 2 ATÉ 10 FAZER
    LER n
    SE n > maior ENTÃO
        maior ← n
    FIM SE
FIM PARA
ESCREVER maior
```
O primeiro número inicializa `maior`; assim o algoritmo funciona mesmo com números negativos.

**3.** x passa por 1 → 3 → 9 → 27. Quando x = 27 a condição `x < 20` é falsa e o ciclo termina. Saída: `27`.

</details>
