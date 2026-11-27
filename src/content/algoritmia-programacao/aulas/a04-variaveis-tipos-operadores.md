# Variáveis, tipos e operadores

Uma **variável** é um espaço da memória com um nome, um tipo e um valor. O tipo define quanto espaço ocupa e que operações se podem fazer com ela.

## Identificadores

Os nomes que dás a variáveis, constantes e funções chamam-se **identificadores**. Regras do C:

- Começam por uma letra ou `_`, seguidos de letras, algarismos ou `_`.
- Não podem ter espaços, acentos nem símbolos (`ç`, `-`, `%`).
- O C distingue maiúsculas de minúsculas: `nota`, `Nota` e `NOTA` são três identificadores diferentes.
- Não podem ser **palavras reservadas**.

Válidos: `idade`, `nota_final`, `_temp`, `x2`. Inválidos: `2x`, `nota final`, `média`, `int`.

### Palavras reservadas

São palavras com significado fixo na linguagem. As principais do C:

```
auto  break  case  char  const  continue  default  do  double  else
enum  extern  float  for  goto  if  int  long  register  return
short  signed  sizeof  static  struct  switch  typedef  union
unsigned  void  volatile  while
```

## Tipos de dados elementares

| Tipo | Guarda | Tamanho típico | Especificador |
|---|---|---|---|
| `char` | um carácter (`'A'`) | 1 byte | `%c` |
| `int` | inteiro | 4 bytes | `%d` |
| `float` | real, precisão simples | 4 bytes | `%f` |
| `double` | real, precisão dupla | 8 bytes | `%lf` (no `scanf`) |

Os modificadores `short`, `long` e `unsigned` alteram o intervalo: um `unsigned int` não guarda negativos mas chega ao dobro do valor positivo. O operador `sizeof(tipo)` devolve o tamanho em bytes na tua máquina.

```c
int idade = 19;
float altura = 1.78f;
double pi = 3.14159265358979;
char inicial = 'G';
```

Um `char` é, na verdade, um inteiro pequeno: `'A'` vale 65 na tabela ASCII. Por isso `'A' + 1` é `'B'`.

### Constantes

```c
#define MAX_ALUNOS 30        /* substituído pelo pré-processador */
const float IVA = 0.23f;     /* variável que não pode ser alterada */
```

## Ler e escrever: printf e scanf

```c
int n;
float preco;
printf("Quantidade: ");
scanf("%d", &n);
printf("Preço unitário: ");
scanf("%f", &preco);
printf("Total: %.2f\n", n * preco);
```

No `scanf` o `&` antes da variável é obrigatório (para tipos simples): passa o **endereço** da variável, para que a função lá escreva o valor lido. Vais perceber isto a fundo na aula de apontadores. No `printf`, `%.2f` mostra 2 casas decimais e `%5d` alinha um inteiro em 5 posições.

## Operadores aritméticos

| Operador | Operação | Exemplo | Resultado |
|---|---|---|---|
| `+` `-` `*` | soma, subtração, multiplicação | `7 * 2` | `14` |
| `/` | divisão | `7 / 2` | `3` (!) |
| `%` | resto da divisão inteira | `7 % 2` | `1` |

**Atenção à divisão inteira**: se os dois operandos forem inteiros, o resultado é inteiro e a parte decimal é descartada. `7 / 2` dá `3`; `7.0 / 2` dá `3.5`. Para forçar a divisão real usa uma conversão (*cast*): `(float) soma / n`.

O operador `%` só funciona com inteiros e é muito útil: `n % 2 == 0` testa se `n` é par.

### Atribuição composta, incremento e decremento

```c
x += 5;   /* x = x + 5 */
x *= 2;   /* x = x * 2 */
x++;      /* x = x + 1 */
x--;      /* x = x - 1 */
```

`x++` (pós-incremento) usa o valor e depois incrementa; `++x` (pré-incremento) incrementa primeiro. Se `x = 5`, então `y = x++` dá `y = 5, x = 6`, e `y = ++x` dá `y = 6, x = 6`.

## Operadores relacionais e lógicos

Em C não existe um tipo booleano nativo clássico: **0 é falso e qualquer outro valor é verdadeiro**. As comparações devolvem `1` ou `0`.

| Relacionais | | Lógicos | |
|---|---|---|---|
| `==` | igual | `&&` | E (*and*) |
| `!=` | diferente | `\|\|` | OU (*or*) |
| `<` `<=` `>` `>=` | ordem | `!` | NÃO (*not*) |

```c
int aprovado = (nota >= 9.5 && faltas <= 10);
```

O erro clássico: escrever `if (x = 5)` em vez de `if (x == 5)`. O primeiro **atribui** 5 a `x` e a condição é sempre verdadeira.

### Precedência (da maior para a menor)

1. `()` parênteses
2. `!` `++` `--` `(cast)`
3. `*` `/` `%`
4. `+` `-`
5. `<` `<=` `>` `>=`
6. `==` `!=`
7. `&&`
8. `||`
9. `=` `+=` `-=` …

Na dúvida, usa parênteses: tornam o código mais claro e evitam erros.

## Exercícios

1. Qual o valor de `17 / 5`, `17 % 5` e `17.0 / 5`?
2. Escreve um programa que lê um número de segundos e mostra quantas horas, minutos e segundos são (ex.: 3725 → 1 h 2 min 5 s).
3. Qual o valor de `x` e `y` no fim? `int x = 3; int y = x++ * 2;`

<details>
<summary>Ver resolução</summary>

**1.** `3`, `2` e `3.4`.

**2.**
```c
#include <stdio.h>
int main(void) {
    int total, h, m, s;
    printf("Segundos: ");
    scanf("%d", &total);
    h = total / 3600;
    m = (total % 3600) / 60;
    s = total % 60;
    printf("%d h %d min %d s\n", h, m, s);
    return 0;
}
```

**3.** `y = 6` (usa o valor 3 antes de incrementar) e `x = 4`.

</details>
