# Variáveis, tipos e operadores

> **No fim desta aula consegues:**
> - explicar o que é uma variável em termos de memória (nome, tipo, valor, endereço);
> - escolher o tipo certo (`char`, `int`, `float`, `double`) e conhecer os seus limites;
> - ler e escrever valores com `scanf` e `printf`, usando os especificadores de formato;
> - prever o resultado de expressões com divisão inteira, resto, conversões e incrementos;
> - escrever condições com operadores relacionais e lógicos e conhecer a precedência.

## A memória e as variáveis

A memória RAM do computador é uma enorme fila de **bytes**, cada um com um número único: o seu **endereço**. Um byte são 8 bits e guarda um número entre 0 e 255. Quando o programa precisa de guardar um valor, reserva um ou mais bytes seguidos, e tu dás um nome a esse espaço. É isso uma **variável**:

> Uma **variável** é um espaço da memória com um **nome**, um **tipo**, um **valor** e um **endereço**.

<figure>
<svg viewBox="0 0 540 170" role="img" aria-label="Memória como fila de caixas com endereços; a variável idade ocupa quatro bytes a partir do endereço 1000 e vale 19; a variável inicial ocupa um byte no endereço 1004 e vale G">
<text x="10" y="30" class="r">endereço</text>
<g font-size="12">
<text x="85" y="30" text-anchor="middle" class="r">1000</text><text x="145" y="30" text-anchor="middle" class="r">1001</text><text x="205" y="30" text-anchor="middle" class="r">1002</text><text x="265" y="30" text-anchor="middle" class="r">1003</text><text x="325" y="30" text-anchor="middle" class="r">1004</text><text x="385" y="30" text-anchor="middle" class="r">1005</text><text x="445" y="30" text-anchor="middle" class="r">1006</text><text x="505" y="30" text-anchor="middle" class="r">1007</text>
</g>
<rect class="d" x="55" y="40" width="240" height="50" rx="4"/>
<line class="l" x1="115" y1="40" x2="115" y2="90" style="stroke-dasharray: 3 3"/><line class="l" x1="235" y1="40" x2="235" y2="90" style="stroke-dasharray: 3 3"/>
<text x="175" y="71" text-anchor="middle" font-size="16">19</text>
<rect class="d" x="295" y="40" width="60" height="50" rx="4"/><text x="325" y="71" text-anchor="middle" font-size="16">'G'</text>
<rect class="f" x="355" y="40" width="60" height="50"/><text x="385" y="71" text-anchor="middle" class="r">?</text>
<rect class="f" x="415" y="40" width="60" height="50"/><text x="445" y="71" text-anchor="middle" class="r">?</text>
<rect class="f" x="475" y="40" width="60" height="50"/><text x="505" y="71" text-anchor="middle" class="r">?</text>
<text x="175" y="118" text-anchor="middle" font-size="14">int idade (4 bytes)</text>
<text x="325" y="118" text-anchor="middle" font-size="14">char inicial</text>
<text x="445" y="118" text-anchor="middle" class="r">livre / lixo</text>
<text x="270" y="155" text-anchor="middle" class="r">&amp;idade = 1000 · &amp;inicial = 1004</text>
</svg>
<figcaption>Cada variável ocupa um ou mais bytes seguidos; o endereço é o do primeiro byte.</figcaption>
</figure>

Em C, antes de usares uma variável tens de a **declarar**, dizendo o tipo e o nome:

```c
int idade;          /* declaração: reserva 4 bytes, valor desconhecido */
idade = 19;         /* atribuição */

int ano = 2027;     /* declaração com inicialização */
float altura = 1.78f, peso = 72.5f;   /* várias de uma vez */
```

Um pormenor crucial: uma variável **declarada e não inicializada** não vale 0. Vale o que estiver naquela zona da memória, deixado por outro programa ou por uma função anterior. Chama-se **lixo**. Usar uma variável antes de lhe dar valor é um dos erros mais frequentes em C, e o compilador com `-Wall` costuma avisar (*'x' is used uninitialized*).

## Identificadores

Os nomes que dás a variáveis, constantes e funções chamam-se **identificadores**. Regras do C:

- Começam por uma letra ou `_`, seguidos de letras, algarismos ou `_`.
- Não podem ter espaços, acentos nem símbolos (`ç`, `-`, `%`).
- O C distingue maiúsculas de minúsculas: `nota`, `Nota` e `NOTA` são três identificadores diferentes.
- Não podem ser **palavras reservadas**.

Válidos: `idade`, `nota_final`, `notaFinal`, `_temp`, `x2`. Inválidos: `2x` (começa por algarismo), `nota final` (espaço), `média` (acento), `int` (palavra reservada).

Há duas convenções habituais para nomes com várias palavras: `nota_final` (*snake case*) e `notaFinal` (*camel case*). Escolhe uma e usa-a em todo o programa. Constantes escrevem-se tradicionalmente em maiúsculas: `MAX_ALUNOS`.

### Palavras reservadas

São palavras com significado fixo na linguagem. As 32 do C clássico:

```
auto  break  case  char  const  continue  default  do  double  else
enum  extern  float  for  goto  if  int  long  register  return
short  signed  sizeof  static  struct  switch  typedef  union
unsigned  void  volatile  while
```

Não precisas de as decorar: vais aprendê-las a usar. Mas convém reconhecê-las numa pergunta de escolha múltipla.

## Tipos de dados elementares

| Tipo | Guarda | Tamanho típico | Intervalo aproximado | `printf` | `scanf` |
|---|---|---|---|---|---|
| `char` | um carácter | 1 byte | −128 a 127 | `%c` | `%c` |
| `int` | inteiro | 4 bytes | ±2 147 483 647 | `%d` | `%d` |
| `float` | real (precisão simples) | 4 bytes | ~7 algarismos significativos | `%f` | `%f` |
| `double` | real (precisão dupla) | 8 bytes | ~15 algarismos significativos | `%f` | `%lf` |

Os **modificadores** alteram o intervalo:

- `short int` (2 bytes, até 32 767) e `long long int` (8 bytes, até cerca de 9 × 10¹⁸);
- `unsigned`: não guarda negativos, mas chega ao dobro do valor positivo (`unsigned int` vai de 0 a 4 294 967 295).

O operador `sizeof` devolve o tamanho em bytes na tua máquina:

```c
printf("int: %zu bytes\n", sizeof(int));        /* int: 4 bytes */
printf("double: %zu bytes\n", sizeof(double));  /* double: 8 bytes */
```

### Porque é que os tipos têm limites

Com *n* bits consegues representar 2ⁿ valores diferentes. Um `int` de 32 bits tem 2³² ≈ 4,3 mil milhões de combinações, metade para negativos e metade para positivos. Se ultrapassares o limite, acontece **overflow**: o valor "dá a volta".

```c
int grande = 2147483647;
grande = grande + 1;
printf("%d\n", grande);    /* -2147483648 ! */
```

Não há erro nem aviso em tempo de execução: o resultado está simplesmente errado. Por isso escolhe o tipo a pensar no maior valor possível. Contar alunos: `int` chega. A população mundial em euros de dívida: talvez `long long` ou `double`.

### O problema dos reais

Os `float` e `double` guardam números em binário, e muitos decimais simples não têm representação exata em binário (tal como 1/3 não tem em decimal: 0,333…).

```c
double x = 0.1 + 0.2;
printf("%.17f\n", x);     /* 0.30000000000000004 */
```

Consequências práticas:

- **Nunca compares reais com `==`.** Em vez de `if (x == 0.3)`, usa `if (fabs(x - 0.3) < 0.000001)`.
- Prefere `double` a `float`: tem o dobro da precisão e, nos computadores atuais, é igualmente rápido.
- Para dinheiro em programas a sério, usa-se muitas vezes um inteiro em cêntimos.

### Caracteres e a tabela ASCII

Um `char` é, na verdade, um **inteiro pequeno**. Cada carácter tem um código na tabela **ASCII**: `'A'` é 65, `'B'` é 66, `'a'` é 97, `'0'` é 48.

```c
char c = 'A';
printf("%c %d\n", c, c);      /* A 65 */
printf("%c\n", c + 1);         /* B */
printf("%c\n", 'a' - 32);      /* A: maiúsculas e minúsculas distam 32 */
int digito = '7' - '0';        /* 7: converte o carácter no número */
```

Repara nas aspas: `'A'` (plicas) é **um carácter**; `"A"` (aspas) é uma ***string***, que vais estudar mais à frente. Não são a mesma coisa.

### Constantes

```c
#define MAX_ALUNOS 30        /* substituído pelo pré-processador antes de compilar */
const double IVA = 0.23;     /* variável que não pode ser alterada */
```

Usa constantes em vez de "números mágicos" espalhados pelo código. Se o IVA mudar, alteras uma linha em vez de procurar todos os `0.23`.

## Ler e escrever: `printf` e `scanf`

### `printf`: escrever

O `printf` recebe uma *string* de formato com **especificadores** (começados por `%`), e depois os valores, pela mesma ordem:

```c
int n = 3;
double preco = 2.5;
printf("%d unidades a %.2f euros = %.2f euros\n", n, preco, n * preco);
/* 3 unidades a 2.50 euros = 7.50 euros */
```

Entre o `%` e a letra podes controlar a largura e a precisão:

| Formato | Valor | Resultado | Explicação |
|---|---|---|---|
| `%d` | 42 | `42` | inteiro |
| `%5d` | 42 | `   42` | ocupa 5 posições, alinhado à direita |
| `%-5d` | 42 | `42   ` | alinhado à esquerda |
| `%05d` | 42 | `00042` | preenche com zeros |
| `%f` | 3.14159 | `3.141590` | 6 casas por omissão |
| `%.2f` | 3.14159 | `3.14` | 2 casas (arredonda) |
| `%8.2f` | 3.14159 | `    3.14` | 8 posições, 2 casas |
| `%e` | 1500.0 | `1.500000e+03` | notação científica |

A largura é muito útil para fazer tabelas alinhadas.

### `scanf`: ler

```c
int n;
double preco;
printf("Quantidade: ");
scanf("%d", &n);
printf("Preço unitário: ");
scanf("%lf", &preco);
```

Três regras:

1. **O `&` antes da variável é obrigatório** (para tipos simples). O `scanf` precisa de saber **onde** escrever o valor lido, por isso recebe o **endereço** da variável (`&n` = "o endereço de n"). Vais perceber isto a fundo na aula de apontadores. Esquecer o `&` compila (com aviso) e faz o programa rebentar.
2. **Para `double`, usa `%lf` no `scanf`** (no `printf` basta `%f`).
3. **Cuidado com `%c` depois de outra leitura.** Quando escreves `25` e carregas Enter, o `scanf("%d")` lê o 25 mas deixa o `\n` no *buffer*. Um `scanf("%c")` a seguir lê esse `\n` em vez do carácter que querias. A solução é pôr um espaço antes: `scanf(" %c", &op);` (o espaço manda ignorar espaços e mudanças de linha).

## Operadores aritméticos

| Operador | Operação | Exemplo | Resultado |
|---|---|---|---|
| `+` `-` `*` | soma, subtração, multiplicação | `7 * 2` | `14` |
| `/` | divisão | `7 / 2` | `3` (!) |
| `%` | resto da divisão inteira | `7 % 2` | `1` |

### A divisão inteira

**Se os dois operandos forem inteiros, o resultado é inteiro** e a parte decimal é descartada (não é arredondada!). `7 / 2` dá `3`; `-7 / 2` dá `-3`; `2 / 3` dá `0`.

Basta um dos operandos ser real para a divisão ser real: `7.0 / 2` dá `3.5`. Quando os dois são variáveis inteiras, usa uma **conversão explícita** (*cast*):

```c
int soma = 47, n = 3;
double media1 = soma / n;           /* 15.000000  ← errado! a divisão já foi inteira */
double media2 = (double) soma / n;  /* 15.666667  ← certo */
double media3 = (double) (soma / n);/* 15.000000  ← errado: converte depois de dividir */
```

Este erro é tão comum que vale a pena perceber a razão: o C calcula primeiro `soma / n` com as regras dos inteiros e **só depois** guarda o resultado na variável `double`. O tipo da variável de destino não influencia o cálculo.

### O operador resto `%`

Só funciona com inteiros e é surpreendentemente útil:

- `n % 2 == 0` → `n` é par;
- `n % 10` → o último algarismo de `n`;
- `n / 10` → `n` sem o último algarismo;
- `total % 60` → os segundos que sobram depois de tirar os minutos completos.

### Conversões automáticas

Quando misturas tipos numa expressão, o C converte o "menor" para o "maior" (`char` → `int` → `float` → `double`) antes de calcular. Na **atribuição**, o valor é convertido para o tipo da variável, o que pode perder informação:

```c
int i = 3.99;        /* i = 3: a parte decimal é cortada */
double d = 7 / 2;    /* d = 3.0: a divisão foi inteira */
char c = 300;        /* overflow: um char não chega a 300 */
```

### Atribuição composta, incremento e decremento

```c
x += 5;   /* x = x + 5 */
x -= 2;   /* x = x - 2 */
x *= 2;   /* x = x * 2 */
x /= 3;   /* x = x / 3 */
x %= 4;   /* x = x % 4 */
x++;      /* x = x + 1 */
x--;      /* x = x - 1 */
```

`x++` (**pós**-incremento) usa o valor e **depois** incrementa; `++x` (**pré**-incremento) incrementa **primeiro**. Se `x = 5`:

- `y = x++;` → `y = 5`, `x = 6`
- `y = ++x;` → `y = 6`, `x = 6`

Sozinhos numa linha (`x++;` ou `++x;`) fazem exatamente o mesmo. A diferença só aparece quando o resultado é usado na mesma expressão. Conselho: não escrevas expressões como `y = x++ + ++x`; o resultado nem sequer está definido pela norma.

## Operadores relacionais e lógicos

Em C clássico **não há tipo booleano**: **0 é falso e qualquer outro valor é verdadeiro**. As comparações devolvem `1` (verdadeiro) ou `0` (falso). Desde o C99 podes incluir `<stdbool.h>` e usar `bool`, `true` e `false`, que são apenas nomes para 1 e 0.

| Relacionais | | Lógicos | |
|---|---|---|---|
| `==` | igual | `&&` | E (*and*) |
| `!=` | diferente | `\|\|` | OU (*or*) |
| `<` `<=` `>` `>=` | ordem | `!` | NÃO (*not*) |

Tabelas de verdade (V = verdadeiro, F = falso):

| A | B | A && B | A \|\| B | !A |
|---|---|---|---|---|
| V | V | V | V | F |
| V | F | F | V | F |
| F | V | F | V | V |
| F | F | F | F | V |

```c
int aprovado = (nota >= 9.5 && faltas <= 10);
int fimDeSemana = (dia == 6 || dia == 7);
int valida = (nota >= 0 && nota <= 20);
```

### Dois erros clássicos

**1. `=` em vez de `==`.** `if (x = 5)` não compara: **atribui** 5 a `x`, e como 5 é diferente de 0, a condição é sempre verdadeira. Com `-Wall`, o GCC avisa (*suggest parentheses around assignment used as truth value*).

**2. Intervalos à matemática.** `if (0 <= nota <= 20)` compila, mas não faz o que parece. O C calcula `0 <= nota` (dá 0 ou 1) e depois compara esse 0 ou 1 com 20: é sempre verdadeiro! Escreve `nota >= 0 && nota <= 20`.

### Avaliação em curto-circuito

O `&&` e o `||` param assim que sabem a resposta: em `A && B`, se `A` for falso, `B` nem é calculado; em `A || B`, se `A` for verdadeiro, `B` também não. Isto permite escrever condições seguras:

```c
if (n != 0 && total / n > 10)   /* nunca divide por zero */
```

### Precedência (da maior para a menor)

1. `()` parênteses
2. `!` `++` `--` `(cast)` `-` unário
3. `*` `/` `%`
4. `+` `-`
5. `<` `<=` `>` `>=`
6. `==` `!=`
7. `&&`
8. `||`
9. `=` `+=` `-=` …

Exemplo: `a + b * c > d && e` calcula-se como `((a + (b * c)) > d) && e`. Na dúvida, **usa parênteses**: tornam o código mais claro e evitam erros.

## Exemplos resolvidos

### Exemplo 1: decompor segundos

Ler um número de segundos e mostrar horas, minutos e segundos (3725 → 1 h 2 min 5 s).

```c
#include <stdio.h>

int main(void) {
    int total, h, m, s;
    printf("Segundos: ");
    scanf("%d", &total);

    h = total / 3600;           /* horas completas */
    m = (total % 3600) / 60;    /* do que sobra, minutos completos */
    s = total % 60;             /* o que sobra */

    printf("%d h %d min %d s\n", h, m, s);
    return 0;
}
```

Traçado com 3725: `h = 3725 / 3600 = 1`; `3725 % 3600 = 125`; `m = 125 / 60 = 2`; `s = 3725 % 60 = 5`. Aqui a divisão inteira é exatamente o que queremos.

### Exemplo 2: média de três notas

```c
#include <stdio.h>

int main(void) {
    int n1, n2, n3;
    double media;
    printf("Três notas inteiras: ");
    scanf("%d %d %d", &n1, &n2, &n3);
    media = (n1 + n2 + n3) / 3.0;    /* 3.0 força a divisão real */
    printf("Média: %.2f\n", media);
    printf("Aprovado: %d\n", media >= 9.5);   /* 1 ou 0 */
    return 0;
}
```

Com 12, 9 e 8, a soma é 29. Com `/ 3` daria 9 (reprovado!). Com `/ 3.0` dá 9,67 (aprovado). Um único carácter muda a vida de um aluno.

### Exemplo 3: somar os algarismos de um número de 3 algarismos

```c
int n = 472;
int unidades = n % 10;          /* 2 */
int dezenas = (n / 10) % 10;    /* 7 */
int centenas = n / 100;         /* 4 */
printf("%d\n", unidades + dezenas + centenas);   /* 13 */
```

Quando estudares os ciclos, vais generalizar isto para números com qualquer quantidade de algarismos.

## Erros comuns

- Usar uma variável **sem a inicializar**.
- **Divisão inteira** sem querer: `soma / n` com dois `int`.
- Esquecer o **`&`** no `scanf`, ou usar `%f` para ler um `double`.
- **`=` em vez de `==`** numa condição.
- Escrever intervalos como na matemática: `0 <= x <= 20`.
- Comparar reais com `==`.
- Confundir `'A'` (carácter) com `"A"` (*string*).

## Resumo

- Uma variável tem **nome, tipo, valor e endereço**; sem inicialização contém **lixo**.
- Tipos básicos: `char` (1 B), `int` (4 B), `float` (4 B), `double` (8 B); todos têm **limites**, e ultrapassá-los causa **overflow**.
- `printf` usa especificadores (`%d`, `%f`, `%c`, `%.2f`, `%5d`); `scanf` precisa do **`&`** e de `%lf` para `double`.
- `int / int` é **divisão inteira**; usa `3.0` ou `(double)` para a divisão real. `%` dá o resto.
- 0 é falso, o resto é verdadeiro; `&&` e `||` avaliam em **curto-circuito**.
- Na dúvida sobre a precedência, **parênteses**.

## Exercícios

### Aquecer

1. Qual o valor de `17 / 5`, `17 % 5`, `17.0 / 5` e `-17 / 5`?
2. Quais destes identificadores são inválidos e porquê: `total2`, `2total`, `_soma`, `preço`, `num alunos`, `float`, `Float`?
3. Qual o valor de `x` e `y` no fim? `int x = 3; int y = x++ * 2;`

### Treinar

4. Escreve um programa que leia uma temperatura em Celsius (real) e mostre o valor em Fahrenheit com uma casa decimal.
5. Escreve um programa que leia um valor em cêntimos (inteiro) e mostre quantas moedas de 2 €, 1 €, 50 c, 20 c, 10 c, 5 c, 2 c e 1 c são precisas para o formar com o menor número de moedas.
6. Qual é o valor de cada expressão (1 ou 0), com `a = 5`, `b = 0`, `c = -2`? (a) `a > c && b`; (b) `a || b`; (c) `!b && c < 0`; (d) `a == 5 || b / b`.

### Desafio

7. Explica porque é que este programa mostra `0.00` e corrige-o:

```c
int acertos = 7, total = 10;
double pct = acertos / total * 100;
printf("%.2f%%\n", pct);
```

<details>
<summary>Ver resolução</summary>

**1.** `3`, `2`, `3.4` e `-3` (a divisão inteira corta para zero).

**2.** Inválidos: `2total` (começa por algarismo), `preço` (ç), `num alunos` (espaço), `float` (palavra reservada). `Float` é válido porque o C distingue maiúsculas, mas é uma péssima ideia.

**3.** `y = 6` (usa o valor 3 antes de incrementar) e `x = 4`.

**4.**
```c
#include <stdio.h>
int main(void) {
    double c;
    printf("Celsius: ");
    scanf("%lf", &c);
    printf("%.1f F\n", c * 1.8 + 32);
    return 0;
}
```

**5.**
```c
#include <stdio.h>
int main(void) {
    int c;
    printf("Cêntimos: ");
    scanf("%d", &c);
    printf("2 euros: %d\n", c / 200);  c %= 200;
    printf("1 euro: %d\n", c / 100);   c %= 100;
    printf("50 c: %d\n", c / 50);      c %= 50;
    printf("20 c: %d\n", c / 20);      c %= 20;
    printf("10 c: %d\n", c / 10);      c %= 10;
    printf("5 c: %d\n", c / 5);        c %= 5;
    printf("2 c: %d\n", c / 2);        c %= 2;
    printf("1 c: %d\n", c);
    return 0;
}
```
É o par divisão inteira / resto aplicado em cadeia. Trabalhar em cêntimos (inteiros) evita os problemas de precisão dos reais.

**6.** (a) `0`: `a > c` é 1, mas `b` é 0. (b) `1`. (c) `1`: `!b` é 1 e `c < 0` é 1. (d) `1`: como `a == 5` é verdadeiro, o curto-circuito faz com que `b / b` nunca seja calculado. Sem curto-circuito haveria uma divisão por zero.

**7.** `acertos / total` é `7 / 10` com dois inteiros: dá `0`. Depois `0 * 100` é `0`. Correções: `(double) acertos / total * 100` ou `acertos * 100.0 / total`. Resultado: `70.00%`.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulos 2 e 3 (tipos, operadores, `printf` e `scanf`).
- Corre `printf("%zu %zu %zu %zu\n", sizeof(char), sizeof(int), sizeof(long), sizeof(double));` no teu computador e compara com a tabela.
