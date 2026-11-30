# Bibliotecas standard e customizadas

> **No fim desta aula consegues:**
> - explicar o que contém um ficheiro de cabeçalho e a diferença entre `<…>` e `"…"`;
> - usar as funções principais de `math.h`, `stdlib.h`, `time.h`, `string.h` e `ctype.h`;
> - gerar números aleatórios num intervalo e perceber o papel da semente;
> - criar a tua própria biblioteca (`.h` + `.c`) com *include guards*;
> - compilar um programa com vários ficheiros.

## O que é uma biblioteca

Uma **biblioteca** é uma coleção de funções já escritas, testadas e compiladas, prontas a usar. Quando escreves `printf`, não estás a escrever o código que desenha caracteres no terminal; estás a chamar uma função da **biblioteca standard do C**, que vem com qualquer compilador.

Uma biblioteca tem duas partes:

1. O **ficheiro de cabeçalho** (`.h`, de *header*): contém os **protótipos** das funções, as constantes e os tipos. É o "índice" que diz ao compilador o que existe e como se chama.
2. O **código compilado**: a implementação das funções, que o **ligador** junta ao teu programa (lembra-te das fases da aula 3).

O `#include` só trata da primeira parte: copia os protótipos para o teu ficheiro, para o compilador poder verificar se usas as funções corretamente. Se abrires o `stdio.h` (no Linux está em `/usr/include/stdio.h`), vais encontrar linhas como:

```c
extern int printf (const char *__restrict __format, ...);
```

É um protótipo, exatamente como os que escreveste na aula passada.

### `<…>` ou `"…"`?

```c
#include <stdio.h>      /* procura nas pastas do sistema */
#include "notas.h"      /* procura primeiro na pasta do teu projeto */
```

Usa `< >` para as bibliotecas standard e `" "` para as tuas.

## A biblioteca standard: as principais

| Cabeçalho | Para quê | Funções típicas |
|---|---|---|
| `stdio.h` | Entrada e saída | `printf`, `scanf`, `fgets`, `puts`, `fopen` |
| `stdlib.h` | Utilitários gerais | `rand`, `srand`, `abs`, `atoi`, `atof`, `exit`, `malloc` |
| `string.h` | *Strings* | `strlen`, `strcpy`, `strcat`, `strcmp`, `strstr` |
| `ctype.h` | Caracteres | `isdigit`, `isalpha`, `toupper`, `tolower` |
| `math.h` | Matemática | `sqrt`, `pow`, `fabs`, `round`, `floor`, `ceil`, `sin`, `cos` |
| `time.h` | Data e hora | `time`, `clock`, `localtime`, `strftime` |
| `stdbool.h` | Booleanos | `bool`, `true`, `false` |
| `limits.h` | Limites dos tipos | `INT_MAX`, `INT_MIN`, `CHAR_MAX` |

Não precisas de decorar tudo. Precisas de saber **que existe** e onde procurar. A referência online *cppreference.com* (secção C) documenta todas as funções com exemplos; e no Linux, `man 3 sqrt` mostra o manual de qualquer função.

## `math.h`

```c
#include <math.h>
```

| Função | Faz | Exemplo |
|---|---|---|
| `sqrt(x)` | Raiz quadrada | `sqrt(16)` → 4.0 |
| `pow(b, e)` | Potência | `pow(2, 10)` → 1024.0 |
| `fabs(x)` | Valor absoluto (reais) | `fabs(-3.5)` → 3.5 |
| `round(x)` | Arredonda ao inteiro mais próximo | `round(2.5)` → 3.0 |
| `floor(x)` | Arredonda para baixo | `floor(2.9)` → 2.0 |
| `ceil(x)` | Arredonda para cima | `ceil(2.1)` → 3.0 |
| `sin`, `cos`, `tan` | Trigonometria (ângulos em **radianos**) | `sin(M_PI / 2)` → 1.0 |
| `log`, `log10`, `exp` | Logaritmos e exponencial | `log10(1000)` → 3.0 |

Três pormenores:

- Todas devolvem **`double`**, mesmo quando o resultado é "inteiro" (`pow(2, 3)` é `8.0`). Para guardar num `int`, arredonda: `(int) round(pow(2, 3))`.
- No Linux, é preciso ligar a biblioteca matemática com **`-lm`**: `gcc -Wall prog.c -o prog -lm`. Sem isso aparece `undefined reference to 'sqrt'` (um erro de **ligação**, como viste na aula 3).
- Para arredondar a *n* casas decimais: `round(x * 100) / 100` arredonda a 2 casas.

### Exemplo resolvido: equação do 2.º grau

```c
#include <stdio.h>
#include <math.h>

int main(void) {
    double a, b, c;
    printf("a b c: ");
    scanf("%lf %lf %lf", &a, &b, &c);

    if (a == 0) { printf("Não é do 2.º grau.\n"); return 0; }

    double delta = b * b - 4 * a * c;
    if (delta < 0) {
        printf("Sem soluções reais.\n");
    } else if (delta == 0) {
        printf("x = %.3f\n", -b / (2 * a));
    } else {
        double r = sqrt(delta);
        printf("x1 = %.3f, x2 = %.3f\n", (-b + r) / (2 * a), (-b - r) / (2 * a));
    }
    return 0;
}
```

## `stdlib.h`

### Conversões de texto para número

```c
int n = atoi("123");         /* 123 */
double d = atof("3.14");     /* 3.14 */
```

Úteis quando lês tudo com `fgets` (aula de *strings*) e depois convertes. Limitação: se o texto não for um número, `atoi` devolve 0 sem avisar. A função `strtol` é a versão robusta, que diz onde a conversão parou.

### Outras

```c
abs(-7)            /* 7 (inteiros; para reais é fabs, de math.h) */
exit(1);           /* termina o programa imediatamente, com código de erro 1 */
```

### Números aleatórios

```c
#include <stdlib.h>
#include <time.h>

srand(time(NULL));           /* uma vez, no início do programa */
int x = rand();              /* um inteiro entre 0 e RAND_MAX (pelo menos 32767) */
```

O `rand` não gera números verdadeiramente aleatórios: usa uma fórmula matemática que produz uma sequência que **parece** aleatória (números *pseudoaleatórios*). A sequência depende de um valor inicial, a **semente**, definida com `srand`:

- **Sem `srand`**, a semente é sempre a mesma, e o programa gera **os mesmos números em todas as execuções**. Útil para testar, mau para um jogo.
- **`srand(time(NULL))`** usa a hora atual (em segundos) como semente, por isso cada execução é diferente.
- Chama `srand` **uma só vez**, no início. Chamá-lo antes de cada `rand` dentro do mesmo segundo repete o mesmo número.

Para obter um número num intervalo:

```c
int dado = rand() % 6 + 1;                    /* 1 a 6 */
int x = rand() % (max - min + 1) + min;       /* min a max, inclusive */
double r = (double) rand() / RAND_MAX;        /* real entre 0 e 1 */
```

O `rand() % 6` dá 0 a 5 (os restos possíveis da divisão por 6); somando 1, fica 1 a 6.

### Exemplo resolvido: lançar um dado 6000 vezes

```c
#include <stdio.h>
#include <stdlib.h>
#include <time.h>

int main(void) {
    int freq[7] = {0};
    srand(time(NULL));
    for (int i = 0; i < 6000; i++) freq[rand() % 6 + 1]++;
    for (int f = 1; f <= 6; f++) printf("%d: %d\n", f, freq[f]);
    return 0;
}
```

Cada face deve sair cerca de 1000 vezes. Repara que reutilizámos o padrão do histograma da aula de vetores: o valor sorteado é o índice.

## `time.h`

```c
#include <time.h>

time_t agora = time(NULL);                 /* segundos desde 1/1/1970 */
struct tm *t = localtime(&agora);          /* separa em dia, mês, ano… */
printf("%02d/%02d/%d %02d:%02d\n",
       t->tm_mday, t->tm_mon + 1, t->tm_year + 1900, t->tm_hour, t->tm_min);
```

Atenção às duas "surpresas" da `struct tm`: os meses vão de **0 a 11** (por isso `+ 1`) e o ano conta **a partir de 1900** (por isso `+ 1900`). E repara no `->`: `localtime` devolve um apontador para uma estrutura.

Para medir quanto tempo demora um pedaço de código (útil para comparar algoritmos, como a bolha com a pesquisa binária):

```c
clock_t ini = clock();
/* … código a medir … */
double seg = (double) (clock() - ini) / CLOCKS_PER_SEC;
printf("Demorou %.3f s\n", seg);
```

## Criar uma biblioteca customizada

Quando um programa cresce, ou quando tens funções que queres reutilizar em vários programas (ler uma nota válida, calcular médias…), separa-as num **módulo**: um par de ficheiros `.h` + `.c`.

### 1. O cabeçalho: `notas.h`

```c
#ifndef NOTAS_H
#define NOTAS_H

#define NOTA_MIN 0
#define NOTA_MAX 20
#define APROVACAO 9.5

double lerNota(void);
double media(const double v[], int n);
int aprovado(double nota);

#endif
```

Contém só o que os outros ficheiros precisam de **saber**: constantes, tipos (`typedef struct`) e protótipos. **Nunca** o código das funções.

### Os *include guards*

As três linhas `#ifndef` / `#define` / `#endif` protegem contra inclusões duplicadas. Se dois ficheiros incluírem `notas.h`, e um terceiro incluir esses dois, sem proteção os protótipos e tipos apareceriam duas vezes e o compilador queixar-se-ia de redefinições. Funcionam assim:

1. Da primeira vez, `NOTAS_H` não está definido, por isso o conteúdo é incluído e `NOTAS_H` fica definido.
2. Da segunda vez, `NOTAS_H` já está definido, e o pré-processador salta tudo até ao `#endif`.

Usa sempre: um nome único por ficheiro, normalmente o nome do ficheiro em maiúsculas.

### 2. A implementação: `notas.c`

```c
#include <stdio.h>
#include "notas.h"           /* inclui o seu próprio cabeçalho: o compilador
                                verifica que as definições batem com os protótipos */

double lerNota(void) {
    double x;
    do {
        printf("Nota (%d a %d): ", NOTA_MIN, NOTA_MAX);
        scanf("%lf", &x);
    } while (x < NOTA_MIN || x > NOTA_MAX);
    return x;
}

double media(const double v[], int n) {
    double s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    return n > 0 ? s / n : 0;
}

int aprovado(double nota) {
    return nota >= APROVACAO;
}
```

### 3. O programa: `main.c`

```c
#include <stdio.h>
#include "notas.h"

int main(void) {
    double v[3];
    for (int i = 0; i < 3; i++) v[i] = lerNota();
    double m = media(v, 3);
    printf("Média %.2f: %s\n", m, aprovado(m) ? "aprovado" : "reprovado");
    return 0;
}
```

### 4. Compilar

```bash
gcc -Wall main.c notas.c -o programa
```

O GCC compila cada `.c` separadamente (cada um gera o seu código objeto) e o ligador junta-os num só executável. **Os `.h` não se compilam**: são incluídos pelos `.c`.

Em projetos grandes, compila-se cada ficheiro à parte e só se recompila o que mudou:

```bash
gcc -Wall -c notas.c        # gera notas.o
gcc -Wall -c main.c         # gera main.o
gcc main.o notas.o -o programa
```

Ferramentas como o **`make`** (com um ficheiro `Makefile`) automatizam isto; os IDEs, como o Code::Blocks, fazem-no quando crias um "projeto" com vários ficheiros.

### Esconder o que é interno

Uma função auxiliar que só faz sentido dentro de `notas.c` deve ser declarada **`static`**. Assim fica invisível para os outros ficheiros (outro significado do `static`, diferente do das variáveis locais):

```c
static int valida(double x) {           /* só existe dentro de notas.c */
    return x >= NOTA_MIN && x <= NOTA_MAX;
}
```

O `.h` é o **contrato público** do módulo: o que os outros podem usar. O `.c` é a **implementação**, que pode mudar à vontade desde que o contrato se mantenha. É a mesma ideia de "interface" que vais encontrar na Programação Orientada a Objetos, no próximo semestre.

## Erros comuns

- Esquecer o `#include` e ter avisos de *implicit declaration*.
- Esquecer o `-lm` no Linux (erro de ligação com `sqrt`, `pow`…).
- Pôr o **código** das funções no `.h` (dá erros de "definição múltipla" quando dois `.c` o incluem).
- Esquecer os *include guards*.
- Compilar só `main.c` e esquecer `notas.c` (`undefined reference to 'media'`).
- Chamar `srand` dentro de um ciclo.
- Esquecer que `pow` devolve `double` e que os meses da `struct tm` começam em 0.

## Resumo

- Uma biblioteca = **cabeçalho** (`.h`, protótipos) + **código compilado** (junto pelo ligador).
- `<…>` para bibliotecas do sistema, `"…"` para as tuas.
- `math.h` (com `-lm`), `stdlib.h` (`rand`, `atoi`, `abs`, `exit`), `time.h`, `string.h`, `ctype.h`.
- `srand(time(NULL))` uma vez; `rand() % (max - min + 1) + min` dá um inteiro entre `min` e `max`.
- Biblioteca própria: **`.h`** com *include guards*, constantes, tipos e protótipos; **`.c`** com as definições; compila-se `gcc main.c modulo.c`.
- `static` numa função esconde-a dos outros ficheiros.

## Exercícios

### Aquecer

1. Mostra a raiz quadrada, o quadrado e o cubo dos números de 1 a 10, numa tabela alinhada.
2. Lê um real e mostra-o arredondado para baixo, para cima e ao inteiro mais próximo.
3. Simula o lançamento de duas moedas 1000 vezes e mostra quantas vezes saíram duas caras.

### Treinar

4. Gera um vetor de 20 inteiros aleatórios entre −50 e 50, mostra-o, ordena-o e volta a mostrá-lo.
5. Mede quanto tempo demora a ordenar com a bolha vetores aleatórios de 1000, 2000, 4000 e 8000 elementos. Confirma que, de cada vez que o tamanho duplica, o tempo multiplica por cerca de 4 (O(*n*²)).
6. Cria uma biblioteca `geometria.h` / `geometria.c` com funções para a área e o perímetro de círculos, retângulos e triângulos (fórmula de Heron para a área). Usa-a num `main.c` com menu.

### Desafio

7. Totoloto: gera uma aposta de 5 números **diferentes** entre 1 e 49, ordenados. (Cuidado com as repetições!)
8. Converte a agenda de contactos da aula de estruturas num módulo `agenda.h` / `agenda.c`, com um tipo `Agenda` (vetor + contador) e funções `adicionar`, `procurar`, `remover` e `listar`. O `main.c` só deve ter o menu.

<details>
<summary>Ver resolução</summary>

**1.**
```c
for (int i = 1; i <= 10; i++)
    printf("%3d %8.3f %5.0f %6.0f\n", i, sqrt(i), pow(i, 2), pow(i, 3));
```

**2.** `printf("%.0f %.0f %.0f\n", floor(x), ceil(x), round(x));`

**3.**
```c
int duas = 0;
for (int i = 0; i < 1000; i++)
    if (rand() % 2 == 0 && rand() % 2 == 0) duas++;
```
Deve dar perto de 250 (probabilidade ¼).

**4.** `v[i] = rand() % 101 - 50;` (101 valores possíveis, de 0 a 100, menos 50).

**7.**
```c
int aposta[5], n = 0;
while (n < 5) {
    int x = rand() % 49 + 1;
    int repetido = 0;
    for (int i = 0; i < n; i++) if (aposta[i] == x) repetido = 1;
    if (!repetido) aposta[n++] = x;
}
/* depois ordenar com a bolha e mostrar */
```

**8.** `agenda.h`:
```c
#ifndef AGENDA_H
#define AGENDA_H
#define MAXC 100

typedef struct { char nome[50], tel[15], email[60]; } Contacto;
typedef struct { Contacto c[MAXC]; int n; } Agenda;

void iniciar(Agenda *a);
int adicionar(Agenda *a, Contacto novo);         /* 0 se cheia */
int procurar(const Agenda *a, const char nome[]); /* posição ou -1 */
int remover(Agenda *a, const char nome[]);        /* 0 se não existe */
void listar(const Agenda *a);
#endif
```
As funções recebem um **apontador** para a agenda, para a poderem alterar (e para não copiar 100 contactos a cada chamada). As que só leem usam `const Agenda *`.

</details>

## Para ir mais longe

- *cppreference.com*, secção "C": a referência de todas as funções da biblioteca standard.
- No Linux, experimenta `man 3 printf`, `man 3 rand` e `man 3 strcmp`.
