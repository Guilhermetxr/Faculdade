# Bibliotecas standard e customizadas

Uma **biblioteca** é um conjunto de funções já escritas e testadas que podes reutilizar. A **biblioteca standard do C** vem com qualquer compilador; as bibliotecas **customizadas** são as que tu próprio crias para organizar o teu código.

## Ficheiros de cabeçalho

Cada biblioteca tem um **ficheiro de cabeçalho** (`.h`) com os protótipos das suas funções. O `#include` copia esse ficheiro para o teu código, para o compilador saber que as funções existem e que parâmetros recebem.

| Cabeçalho | Para quê |
|---|---|
| `stdio.h` | entrada/saída: `printf`, `scanf`, `fgets`, ficheiros |
| `stdlib.h` | utilitários: `rand`, `srand`, `atoi`, `exit`, `malloc` |
| `string.h` | strings: `strlen`, `strcpy`, `strcmp`, `strcat` |
| `math.h` | matemática: `sqrt`, `pow`, `fabs`, `sin`, `round` |
| `ctype.h` | caracteres: `toupper`, `isdigit`, `isalpha` |
| `time.h` | data e hora: `time`, `clock` |

## math.h

```c
#include <math.h>

double r = sqrt(16.0);        /* 4.0 */
double p = pow(2, 10);        /* 1024.0 */
double a = fabs(-3.7);        /* 3.7 (valor absoluto de reais) */
double c = ceil(2.1);         /* 3.0 (arredonda para cima) */
double f = floor(2.9);        /* 2.0 (arredonda para baixo) */
double rd = round(2.5);       /* 3.0 */
```

As funções de `math.h` trabalham com `double`. As funções trigonométricas (`sin`, `cos`, `tan`) usam ângulos em **radianos**.

No Linux, com GCC, é preciso ligar a biblioteca matemática com `-lm`:

```bash
gcc programa.c -o programa -lm
```

## string.h (revisão)

Já viste as principais na aula de strings: `strlen`, `strcpy`, `strncpy`, `strcat`, `strcmp`, `strchr`, `strstr`. Acrescenta-se `strcspn`, útil para retirar o `\n` deixado pelo `fgets`.

## stdlib.h: números aleatórios

```c
#include <stdlib.h>
#include <time.h>

srand(time(NULL));             /* semente diferente em cada execução */
int dado = rand() % 6 + 1;     /* inteiro entre 1 e 6 */
```

Sem o `srand`, o programa gera sempre a mesma sequência.

## Criar uma biblioteca customizada

Quando o programa cresce, separam-se as funções por ficheiros temáticos. Uma biblioteca tem duas partes:

**`notas.h`**: a interface (o que existe)

```c
#ifndef NOTAS_H
#define NOTAS_H

float media(const float v[], int n);
int aprovados(const float v[], int n);

#endif
```

O par `#ifndef / #define / #endif` é uma **guarda de inclusão**: impede que o cabeçalho seja incluído duas vezes.

**`notas.c`**: a implementação (como funciona)

```c
#include "notas.h"

float media(const float v[], int n) {
    float s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    return n ? s / n : 0;
}

int aprovados(const float v[], int n) {
    int c = 0;
    for (int i = 0; i < n; i++) if (v[i] >= 9.5) c++;
    return c;
}
```

**`main.c`**: o programa que a usa

```c
#include <stdio.h>
#include "notas.h"

int main(void) {
    float t[] = {12, 8, 15.5, 9.5};
    printf("Média: %.2f\n", media(t, 4));
    printf("Aprovados: %d\n", aprovados(t, 4));
    return 0;
}
```

Repara: `<stdio.h>` com **ângulos** procura nas pastas do sistema; `"notas.h"` com **aspas** procura primeiro na pasta do projeto.

Compilar os dois ficheiros `.c` juntos:

```bash
gcc main.c notas.c -o notas
```

## Exercícios

1. Escreve um programa que lê os catetos de um triângulo retângulo e calcula a hipotenusa.
2. Simula 1000 lançamentos de um dado e mostra quantas vezes saiu cada face.
3. Cria uma biblioteca `geometria.h` / `geometria.c` com funções para a área do círculo, do retângulo e do triângulo, e usa-a num `main.c`.

<details>
<summary>Ver resolução</summary>

**1.** `h = sqrt(a * a + b * b);` (ou `hypot(a, b)`), compilando com `-lm`.

**2.**
```c
int faces[7] = {0};
srand(time(NULL));
for (int i = 0; i < 1000; i++) faces[rand() % 6 + 1]++;
for (int f = 1; f <= 6; f++) printf("%d: %d\n", f, faces[f]);
```

</details>
