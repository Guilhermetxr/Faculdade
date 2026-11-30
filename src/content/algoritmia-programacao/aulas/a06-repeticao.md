# Estruturas de repetição: for, while e do while

> **No fim desta aula consegues:**
> - escrever ciclos com `while`, `do … while` e `for` e escolher o mais adequado;
> - identificar as quatro partes de qualquer ciclo (inicialização, condição, corpo, atualização);
> - usar os padrões contador, acumulador, máximo/mínimo, sentinela e validação de entrada;
> - controlar ciclos com `break` e `continue` e escrever ciclos encaixados;
> - detetar e corrigir ciclos infinitos e erros *off-by-one* com o traçado.

## Porque precisamos de repetir

No fim da aula anterior ficou uma pergunta: para ordenar 3 números precisámos de 3 `if`; quantos seriam precisos para 100? Sem repetição, um programa que soma as notas de 30 alunos teria 30 `scanf` e 30 somas escritas à mão. Com repetição, escreve-se **uma vez** e o computador repete-a 30, 3000 ou 3 milhões de vezes.

A repetição é a terceira estrutura da programação estruturada, a par da sequência e da decisão, e é onde o computador realmente brilha: fazer a mesma coisa muitas vezes, depressa e sem se cansar.

## As quatro partes de um ciclo

Todos os ciclos, em qualquer linguagem, têm quatro ingredientes. Se identificares os quatro, o ciclo está quase sempre certo:

1. **Inicialização**: dar valor às variáveis de controlo antes de começar (`i = 1`).
2. **Condição**: a pergunta que decide se se repete outra vez (`i <= 10`).
3. **Corpo**: as instruções a repetir.
4. **Atualização**: o que muda em cada volta para que um dia a condição seja falsa (`i++`).

Se faltar a inicialização, o ciclo parte de lixo. Se faltar a atualização, o ciclo nunca termina.

## `while`

```c
while (condição) {
    corpo
}
```

Testa a condição **antes** de cada volta. Se for falsa logo à partida, o corpo **não executa nenhuma vez**.

```c
int i = 1;                 /* inicialização */
while (i <= 5) {           /* condição */
    printf("%d ", i);      /* corpo */
    i++;                   /* atualização */
}
printf("\nFim, i = %d\n", i);
```

Saída: `1 2 3 4 5` e depois `Fim, i = 6`. Repara que, quando o ciclo termina, `i` vale 6: foi esse valor que tornou a condição falsa.

O `while` é a escolha natural quando **não sabes à partida quantas voltas vai dar**: ler até aparecer um valor especial, repetir até o utilizador acertar, processar até ao fim de um ficheiro.

## `do … while`

```c
do {
    corpo
} while (condição);       /* ← atenção ao ; final */
```

Testa a condição **depois** de cada volta, por isso o corpo executa **pelo menos uma vez**. É ideal para **validar entradas** e para **menus**:

```c
int nota;
do {
    printf("Nota (0 a 20): ");
    scanf("%d", &nota);
    if (nota < 0 || nota > 20) {
        printf("Valor inválido, tenta outra vez.\n");
    }
} while (nota < 0 || nota > 20);
```

Faz sentido pedir a nota pelo menos uma vez, e repetir **enquanto** for inválida. Com `while` terias de pedir uma vez antes do ciclo e outra lá dentro.

Atenção: o `do … while` do C continua **enquanto** a condição for verdadeira, ao contrário do `REPETIR … ATÉ` do pseudocódigo, que continua **até** ela ser verdadeira. Ao traduzir, nega a condição: `REPETIR … ATÉ nota >= 0 E nota <= 20` torna-se `do { … } while (nota < 0 || nota > 20);`.

## `for`

```c
for (inicialização; condição; atualização) {
    corpo
}
```

O `for` junta as quatro partes numa só linha, o que o torna a escolha natural quando **sabes quantas vezes vais repetir**:

```c
for (int i = 1; i <= 5; i++) {
    printf("%d ", i);
}
```

Executa-se assim:

1. Executa a inicialização (`i = 1`), **uma só vez**.
2. Testa a condição. Se for falsa, sai do ciclo.
3. Executa o corpo.
4. Executa a atualização (`i++`).
5. Volta ao passo 2.

<figure>
<svg viewBox="0 0 540 300" role="img" aria-label="Fluxo do for: inicialização uma vez, depois condição; se verdadeira executa corpo, depois atualização, e volta à condição; se falsa sai">
<defs><marker id="seta-a06" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<rect class="f" x="170" y="10" width="200" height="40"/><text x="270" y="35" text-anchor="middle" font-size="14">① int i = 1</text>
<line class="l" x1="270" y1="50" x2="270" y2="78" marker-end="url(#seta-a06)"/>
<polygon class="d" points="270,80 360,120 270,160 180,120"/><text x="270" y="125" text-anchor="middle" font-size="14">② i &lt;= 5 ?</text>
<line class="l" x1="270" y1="160" x2="270" y2="188" marker-end="url(#seta-a06)"/><text class="r" x="282" y="178">sim</text>
<rect class="f" x="170" y="190" width="200" height="40"/><text x="270" y="215" text-anchor="middle" font-size="14">③ printf(i)</text>
<line class="l" x1="270" y1="230" x2="270" y2="248" marker-end="url(#seta-a06)"/>
<rect class="f" x="170" y="250" width="200" height="40"/><text x="270" y="275" text-anchor="middle" font-size="14">④ i++</text>
<polyline class="l" points="170,270 80,270 80,120 178,120" marker-end="url(#seta-a06)"/>
<line class="l" x1="360" y1="120" x2="458" y2="120" marker-end="url(#seta-a06)"/><text class="r" x="400" y="112" text-anchor="middle">não</text>
<rect class="f" x="460" y="100" width="70" height="40" rx="20"/><text x="495" y="125" text-anchor="middle" font-size="14">sai</text>
</svg>
<figcaption>O for: a inicialização acontece uma vez; condição, corpo e atualização repetem-se.</figcaption>
</figure>

Qualquer `for` pode escrever-se como `while` e vice-versa. Estes dois são equivalentes:

```c
for (int i = 0; i < n; i++) {        int i = 0;
    corpo                            while (i < n) {
}                                        corpo
                                         i++;
                                     }
```

Declarar a variável dentro do `for` (`for (int i = 0; …)`) é permitido desde o C99 e é boa prática: a variável só existe dentro do ciclo. Se o teu compilador se queixar, compila com `-std=c11`.

### Contar para trás e com outros passos

```c
for (int i = 10; i >= 1; i--)      /* 10, 9, …, 1 */
for (int i = 0; i <= 100; i += 5)  /* 0, 5, 10, …, 100 */
for (int i = 1; i < 1000; i *= 2)  /* 1, 2, 4, …, 512 */
```

### Quantas voltas dá?

| Ciclo | Voltas |
|---|---|
| `for (i = 0; i < n; i++)` | **n** (de 0 a n−1) |
| `for (i = 1; i <= n; i++)` | **n** (de 1 a n) |
| `for (i = 0; i <= n; i++)` | **n + 1** |
| `for (i = 1; i < n; i++)` | **n − 1** |

A primeira forma (`0` até `< n`) é a mais usada em C, porque é exatamente a que serve para percorrer vetores, que começam no índice 0. Habitua-te a ela.

## Qual escolher?

| Situação | Ciclo |
|---|---|
| Sabes o número de voltas (de 1 a 10, cada elemento de um vetor) | `for` |
| Repetir enquanto algo acontece, podendo não acontecer nenhuma vez | `while` |
| Executar pelo menos uma vez (menus, validação) | `do … while` |

## `break` e `continue`

- **`break`**: sai imediatamente do ciclo (o mesmo `break` do `switch`).
- **`continue`**: salta o resto **desta** volta e passa à seguinte (num `for`, a atualização ainda é executada).

```c
/* procurar o primeiro múltiplo de 7 entre 50 e 100 */
for (int i = 50; i <= 100; i++) {
    if (i % 7 == 0) {
        printf("Encontrado: %d\n", i);    /* 56 */
        break;
    }
}

/* somar só os positivos de 10 números */
int soma = 0, x;
for (int i = 0; i < 10; i++) {
    scanf("%d", &x);
    if (x <= 0) continue;    /* ignora este e passa ao seguinte */
    soma += x;
}
```

Usa-os com moderação. Um ciclo com vários `break` espalhados é difícil de seguir; muitas vezes é mais claro pôr a condição de saída na própria condição do ciclo.

## Padrões de ciclo

A grande maioria dos ciclos que vais escrever segue um destes padrões. Reconhecê-los poupa-te imenso tempo.

### Contador

Conta quantas vezes algo acontece. Começa em 0 e soma 1.

```c
int positivas = 0;
for (int i = 0; i < 30; i++) {
    scanf("%lf", &nota);
    if (nota >= 9.5) positivas++;
}
```

### Acumulador

Junta valores. Para somas começa em **0**; para produtos começa em **1**.

```c
int soma = 0;
for (int i = 1; i <= 100; i++) soma += i;     /* 5050 */

long fatorial = 1;
for (int i = 2; i <= n; i++) fatorial *= i;   /* n! */
```

### Máximo e mínimo

Assume que o primeiro valor é o maior e corrige sempre que aparecer outro maior. **Não** inicializes com 0: se todos os valores forem negativos, o resultado sai errado.

```c
scanf("%d", &x);
int maior = x, menor = x;
for (int i = 1; i < n; i++) {
    scanf("%d", &x);
    if (x > maior) maior = x;
    if (x < menor) menor = x;
}
```

### Sentinela

Lê até aparecer um valor especial (a **sentinela**) que não faz parte dos dados. É a *leitura antecipada* da aula de pseudocódigo:

```c
int soma = 0, cont = 0, x;
scanf("%d", &x);
while (x != -1) {
    soma += x;
    cont++;
    scanf("%d", &x);
}
if (cont > 0) printf("Média: %.2f\n", (double) soma / cont);
```

### Percorrer os algarismos de um número

Junta o `%` e o `/` da aula 4 com um ciclo:

```c
int n = 4721, soma = 0;
while (n > 0) {
    soma += n % 10;    /* último algarismo */
    n /= 10;           /* tira-o */
}
/* soma = 14 */
```

## Ciclos encaixados

Um ciclo dentro de outro. O ciclo interior completa **todas** as suas voltas por **cada** volta do exterior:

```c
for (int linha = 1; linha <= 3; linha++) {
    for (int col = 1; col <= 4; col++) {
        printf("%4d", linha * col);
    }
    printf("\n");
}
```

```
   1   2   3   4
   2   4   6   8
   3   6   9  12
```

O `printf` interior executa 3 × 4 = 12 vezes. Com ciclos encaixados, o número de operações multiplica-se, e é por isso que alguns algoritmos ficam lentos com muitos dados (vais ver isto na ordenação bolha).

O ciclo interior pode depender do exterior. Este desenha um triângulo:

```c
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) printf("*");
    printf("\n");
}
```

```
*
**
***
****
```

## Ciclos infinitos

Um ciclo cuja condição nunca fica falsa não termina. Causas habituais:

```c
int i = 0;
while (i < 10) {
    printf("%d\n", i);
    /* esqueceu-se do i++ */
}

for (int i = 10; i > 0; i++)    /* sobe em vez de descer */

while (x != 0.3)                /* reais nunca exatamente iguais */
    x += 0.1;
```

Se o teu programa "congela", provavelmente está num ciclo infinito. Para o interromper no terminal, carrega em **Ctrl + C**.

Também existem ciclos infinitos **propositados**, com saída por `break`:

```c
while (1) {
    mostrarMenu();
    scanf("%d", &op);
    if (op == 0) break;
    tratar(op);
}
```

## Exemplo resolvido: o jogo de adivinhar

O programa pensa num número de 1 a 100 e o utilizador tenta adivinhar, com pistas "maior" ou "menor".

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    srand(time(NULL));              /* semente aleatória (aula de bibliotecas) */
    int segredo = rand() % 100 + 1; /* 1 a 100 */
    int palpite, tentativas = 0;

    do {
        printf("Palpite: ");
        scanf("%d", &palpite);
        tentativas++;
        if (palpite < segredo) {
            printf("É maior.\n");
        } else if (palpite > segredo) {
            printf("É menor.\n");
        }
    } while (palpite != segredo);

    printf("Acertaste em %d tentativas!\n", tentativas);
    return 0;
}
```

Identifica as peças: um `do … while` (pede pelo menos um palpite), um **contador** (`tentativas`), uma decisão encadeada dentro do ciclo e uma condição de saída clara. Com a estratégia certa (começar em 50 e dividir sempre o intervalo ao meio) nunca precisas de mais de 7 tentativas. Essa ideia chama-se **pesquisa binária** e vais reencontrá-la.

## Traçado de um ciclo

Para perceberes um ciclo, faz a tabela. Que valor tem `s` no fim?

```c
int s = 0;
for (int i = 1; i <= 7; i += 2) {
    s += i;
}
```

| Volta | i | i <= 7? | s |
|---|---|---|---|
| antes | 1 | sim | 0 |
| 1 | 1 | | 1 |
| 2 | 3 | | 4 |
| 3 | 5 | | 9 |
| 4 | 7 | | 16 |
| sai | 9 | não | 16 |

`s = 16`, a soma dos ímpares até 7 (que é 4²: a soma dos *n* primeiros ímpares é sempre *n*²).

## Erros comuns

- Esquecer a **atualização** (ciclo infinito) ou a **inicialização** (acumulador com lixo).
- `;` depois do `for (...)` ou do `while (...)`: o ciclo repete o nada e o bloco executa uma vez.
- **Off-by-one**: `<=` em vez de `<`, ou começar em 1 em vez de 0.
- Inicializar o máximo com 0.
- Esquecer o `;` no fim do `do … while`.
- Usar `==` ou `!=` com reais na condição de um ciclo.

## Resumo

- Todo o ciclo tem **inicialização, condição, corpo e atualização**.
- `while` testa antes (0 ou mais voltas); `do … while` testa depois (1 ou mais); `for` junta tudo numa linha e é o preferido quando o número de voltas é conhecido.
- `for (i = 0; i < n; i++)` dá **n** voltas e é a forma típica do C.
- `break` sai do ciclo; `continue` salta para a volta seguinte.
- Padrões: **contador, acumulador, máximo/mínimo, sentinela**, algarismos.
- Em ciclos encaixados, o interior faz todas as voltas por cada volta do exterior.
- Programa "congelado" = ciclo infinito provável: **Ctrl + C** e verifica a atualização.

## Exercícios

### Aquecer

1. Mostra os números pares de 2 a 50 com um `for`.
2. Calcula a soma 1 + 2 + … + n para um `n` lido do teclado. Confirma com a fórmula n(n+1)/2.
3. Quantas vezes é escrito "olá"? `for (int i = 3; i < 15; i += 3) printf("olá\n");`

### Treinar

4. Lê números inteiros até aparecer 0 e mostra quantos foram lidos, a soma, a média, o maior e o menor.
5. Escreve um menu com as opções 1 (somar dois números), 2 (multiplicar) e 0 (sair), que se repete até o utilizador escolher 0. Valida a opção.
6. Mostra a tabuada completa do 1 ao 10 numa grelha alinhada (10 linhas × 10 colunas).
7. Lê um inteiro positivo e escreve-o ao contrário (1234 → 4321) usando `%` e `/`.

### Desafio

8. Mostra todos os números primos entre 2 e 100. (Usa ciclos encaixados: o exterior percorre os candidatos, o interior procura divisores até à raiz quadrada.)
9. Desenha um losango de asteriscos com altura 2n − 1 para um `n` lido. Para n = 3:

```
  *
 ***
*****
 ***
  *
```

<details>
<summary>Ver resolução</summary>

**1.** `for (int i = 2; i <= 50; i += 2) printf("%d ", i);`

**2.**
```c
int soma = 0;
for (int i = 1; i <= n; i++) soma += i;
printf("%d (fórmula: %d)\n", soma, n * (n + 1) / 2);
```

**3.** 4 vezes: i = 3, 6, 9, 12. Com 15, a condição `15 < 15` é falsa.

**4.**
```c
int x, cont = 0, soma = 0, maior, menor;
scanf("%d", &x);
if (x != 0) { maior = x; menor = x; }
while (x != 0) {
    cont++;
    soma += x;
    if (x > maior) maior = x;
    if (x < menor) menor = x;
    scanf("%d", &x);
}
if (cont > 0) {
    printf("%d números, soma %d, média %.2f, maior %d, menor %d\n",
           cont, soma, (double) soma / cont, maior, menor);
} else {
    printf("Nenhum número lido.\n");
}
```

**5.**
```c
int op;
double a, b;
do {
    printf("1 - Somar\n2 - Multiplicar\n0 - Sair\nOpção: ");
    scanf("%d", &op);
    switch (op) {
        case 1: scanf("%lf %lf", &a, &b); printf("%.2f\n", a + b); break;
        case 2: scanf("%lf %lf", &a, &b); printf("%.2f\n", a * b); break;
        case 0: printf("Adeus!\n"); break;
        default: printf("Opção inválida.\n");
    }
} while (op != 0);
```

**6.**
```c
for (int i = 1; i <= 10; i++) {
    for (int j = 1; j <= 10; j++) printf("%4d", i * j);
    printf("\n");
}
```

**7.**
```c
int inv = 0;
while (n > 0) {
    inv = inv * 10 + n % 10;
    n /= 10;
}
```
Traçado com 1234: inv = 4, 43, 432, 4321.

**8.**
```c
for (int n = 2; n <= 100; n++) {
    int primo = 1;
    for (int d = 2; d * d <= n; d++) {
        if (n % d == 0) { primo = 0; break; }
    }
    if (primo) printf("%d ", n);
}
```
O `break` interior só sai do ciclo dos divisores; o exterior continua.

**9.**
```c
for (int i = 1; i <= 2 * n - 1; i++) {
    int k = i <= n ? i : 2 * n - i;          /* 1, 2, …, n, …, 2, 1 */
    for (int e = 0; e < n - k; e++) printf(" ");
    for (int a = 0; a < 2 * k - 1; a++) printf("*");
    printf("\n");
}
```
Em cada linha, `k` diz em que "degrau" estamos; há `n − k` espaços e `2k − 1` asteriscos. Descobrir estas fórmulas com uma tabela (linha, espaços, asteriscos) é o verdadeiro exercício.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo 5 (ciclos).
- Desafio extra: escreve o jogo de adivinhar ao contrário: és tu que pensas no número e é o computador que adivinha, usando pesquisa binária.
