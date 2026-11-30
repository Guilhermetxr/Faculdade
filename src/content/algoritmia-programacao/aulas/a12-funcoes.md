# Funções: parâmetros e escopo

> **No fim desta aula consegues:**
> - definir funções com parâmetros e valor de retorno, e chamá-las;
> - distinguir declaração (protótipo) de definição e organizar um programa em funções;
> - explicar a passagem por valor e usar apontadores para a passagem por referência;
> - passar vetores, *strings* e estruturas a funções;
> - prever o escopo e o tempo de vida de variáveis locais, globais e `static`;
> - escrever funções recursivas simples e identificar o caso base.

## Porque precisamos de funções

Os programas que fizeste até agora têm tudo dentro de `main`. Com 30 linhas, isso funciona. Com 300, deixa de funcionar: o código fica difícil de ler, há blocos repetidos (o mesmo código para ler uma nota válida aparece em três sítios), e uma alteração obriga a mexer em vários lugares.

Uma **função** é um bloco de código **com nome**, que faz **uma tarefa bem definida**, pode **receber dados** (parâmetros) e pode **devolver um resultado**. Já usaste muitas: `printf`, `scanf`, `strlen`, `sqrt`. Agora vais escrever as tuas.

As funções são a aplicação direta da **decomposição** da primeira aula: cada subproblema torna-se uma função. Os benefícios:

- **Reutilização**: escreve-se uma vez e chama-se onde for preciso.
- **Legibilidade**: `if (ehPrimo(n))` diz o que faz; um ciclo de 8 linhas não.
- **Teste**: cada função pode ser testada sozinha.
- **Manutenção**: corrigir um erro numa função corrige-o em todos os sítios onde é usada.

## Definição

```c
tipo_de_retorno nome(parâmetros) {
    corpo
    return valor;
}
```

```c
double media3(double a, double b, double c) {
    return (a + b + c) / 3;
}
```

- **Tipo de retorno**: o tipo do valor devolvido (`double`). Se a função não devolve nada, é **`void`**.
- **Nome**: segue as regras dos identificadores; usa um **verbo** ou uma pergunta (`calcularMedia`, `lerNota`, `ehPar`).
- **Parâmetros**: a lista de dados que recebe, cada um com o seu tipo. Se não recebe nada, escreve `void`.
- **`return`**: termina a função **imediatamente** e devolve o valor.

### Chamar uma função

```c
double m = media3(12, 15.5, 9);
printf("%.2f\n", media3(n1, n2, n3));
if (media3(x, y, z) >= 9.5) …
```

Na chamada, os valores passados chamam-se **argumentos**. São copiados, **pela ordem**, para os **parâmetros**: `a` recebe 12, `b` recebe 15.5, `c` recebe 9. Os nomes não têm de coincidir: na segunda chamada, `a` recebe o valor de `n1`.

O que acontece numa chamada:

1. Os argumentos são calculados.
2. O programa "salta" para a função e cria os parâmetros com cópias desses valores.
3. A função executa até um `return` (ou até ao fim, se for `void`).
4. O programa volta ao ponto da chamada, e a chamada é **substituída pelo valor devolvido**.

### Funções `void` e funções sem parâmetros

```c
void linha(int n) {                  /* não devolve nada */
    for (int i = 0; i < n; i++) putchar('-');
    putchar('\n');
}

int lerNota(void) {                  /* não recebe nada */
    int x;
    do {
        printf("Nota (0-20): ");
        scanf("%d", &x);
    } while (x < 0 || x > 20);
    return x;
}

int main(void) {
    linha(30);
    int n1 = lerNota();              /* os () são obrigatórios mesmo sem argumentos */
    int n2 = lerNota();
    linha(30);
    printf("Média: %.1f\n", (n1 + n2) / 2.0);
    return 0;
}
```

Repara como `main` ficou curta e legível: lê-se quase como o algoritmo em português. E a validação, que estaria repetida, está escrita **uma só vez**.

### Vários `return`

Uma função pode ter vários `return`; o primeiro que for executado termina-a:

```c
int ehPrimo(int n) {
    if (n < 2) return 0;
    for (int d = 2; d * d <= n; d++)
        if (n % d == 0) return 0;     /* encontrou um divisor: sai já */
    return 1;                         /* não encontrou nenhum */
}
```

Atenção: numa função que não é `void`, **todos os caminhos têm de chegar a um `return`**. Se algum caminho chegar ao fim sem `return`, o valor devolvido é lixo (o `-Wall` avisa: *control reaches end of non-void function*).

## Declaração (protótipo) e definição

O compilador lê o ficheiro de cima para baixo. Se `main` chama `media3` e `media3` só aparece **depois**, o compilador ainda não sabe que tipos tem. Duas soluções:

1. Definir todas as funções **antes** de `main`.
2. Pôr no início um **protótipo** (a declaração: só o cabeçalho, terminado em `;`) e a definição completa depois.

```c
#include <stdio.h>

/* protótipos */
double media3(double a, double b, double c);
int ehPrimo(int n);

int main(void) {
    printf("%.2f\n", media3(10, 12, 14));
    printf("%d\n", ehPrimo(97));
    return 0;
}

/* definições */
double media3(double a, double b, double c) {
    return (a + b + c) / 3;
}

int ehPrimo(int n) { … }
```

A segunda forma é a mais usada: `main` fica logo no topo e os protótipos funcionam como um **índice** do programa. Na próxima aula vais ver que os protótipos vão para ficheiros `.h`, e é assim que funcionam as bibliotecas (`stdio.h` é, no essencial, uma lista de protótipos).

## Passagem de parâmetros

### Por valor (o padrão)

Em C, os argumentos são sempre **copiados** para os parâmetros. A função trabalha com a cópia, e alterá-la não afeta o original:

```c
void dobrar(int x) {
    x = x * 2;                /* altera a cópia */
}

int n = 5;
dobrar(n);
printf("%d\n", n);            /* 5 */
```

Isto é uma **proteção**: podes chamar qualquer função sabendo que ela não te estraga as variáveis. Se quiseres o resultado, a função **devolve-o**:

```c
int dobro(int x) { return x * 2; }
n = dobro(n);                 /* 10 */
```

### Por referência (com apontadores)

Quando a função **tem** de alterar variáveis de quem a chama (ou devolver mais de um resultado), passa-se o **endereço**, como viste na aula de apontadores:

```c
void dobrar(int *x) {
    *x = *x * 2;
}

int n = 5;
dobrar(&n);
printf("%d\n", n);            /* 10 */
```

Regra prática: **se a função só calcula, devolve o resultado com `return`; usa apontadores apenas quando precisas de alterar o original ou de devolver vários valores.**

### Vetores como parâmetros

Um vetor passa-se sempre como **endereço** (aula anterior). Consequências:

- A função **pode alterar** os elementos.
- É preciso **passar o tamanho** separadamente.
- No parâmetro, `int v[]` e `int *v` são equivalentes.

```c
double mediaVetor(const double v[], int n) {
    double s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    return n > 0 ? s / n : 0;
}

void ordenar(int v[], int n) {           /* altera o vetor de quem chama */
    for (int i = 0; i < n - 1; i++)
        for (int j = 0; j < n - 1 - i; j++)
            if (v[j] > v[j + 1]) { int t = v[j]; v[j] = v[j + 1]; v[j + 1] = t; }
}
```

O **`const`** em `const double v[]` promete que a função **não altera** o vetor; se tentar, o compilador dá erro. É boa prática usá-lo sempre que a função só lê.

Para **matrizes**, o número de colunas tem de ser indicado:

```c
void mostrar(int m[][4], int linhas);
```

### *Strings* como parâmetros

Uma *string* é um vetor de `char`, mas **não precisa de tamanho**: o `'\0'` marca o fim.

```c
int contaVogais(const char s[]) {
    int c = 0;
    for (int i = 0; s[i]; i++)
        if (strchr("aeiouAEIOU", s[i])) c++;
    return c;
}
```

### Estruturas como parâmetros

As estruturas passam **por valor** (são copiadas inteiras), ao contrário dos vetores. Para alterar, ou para evitar copiar estruturas grandes, usa-se um apontador:

```c
void mostrar(Aluno a) {                 /* cópia: só para ler */
    printf("%s %.1f\n", a.nome, a.media);
}

void bonificar(Aluno *a, double b) {    /* altera o original */
    a->media += b;
}

Aluno lerAluno(void) {                  /* uma função pode DEVOLVER uma estrutura */
    Aluno a;
    scanf("%49s %lf", a.nome, &a.media);
    return a;
}
```

Devolver uma estrutura é uma forma elegante de "devolver vários valores" sem apontadores.

## Escopo e tempo de vida

O **escopo** de uma variável é a zona do código onde ela é **visível** (onde se pode usar o nome). O **tempo de vida** é o período durante o qual ela **existe** na memória.

### Variáveis locais

Uma variável declarada dentro de uma função (ou de um bloco `{ }`) é **local**:

- só é visível dentro dessa função ou bloco;
- é criada quando a execução entra no bloco e **destruída quando sai**;
- os **parâmetros** também são variáveis locais.

```c
int quadrado(int x) {
    int r = x * x;         /* r e x são locais a quadrado */
    return r;
}

int main(void) {
    int r = 3;             /* outro r, sem relação com o de quadrado */
    printf("%d\n", quadrado(r));   /* 9 */
    printf("%d\n", r);             /* 3 */
    return 0;
}
```

Duas funções podem ter variáveis com o mesmo nome sem qualquer conflito. É isso que permite escrever funções sem saber como são as outras.

Uma consequência importante: **nunca devolvas o endereço de uma variável local**.

```c
int *errado(void) {
    int x = 5;
    return &x;      /* ✗ x deixa de existir quando a função termina */
}
```

### Variáveis globais

Declaradas **fora de todas as funções**, são visíveis em todo o ficheiro e existem durante todo o programa:

```c
int contador = 0;           /* global */

void registar(void) { contador++; }

int main(void) {
    registar(); registar();
    printf("%d\n", contador);   /* 2 */
}
```

Parece prático, mas é perigoso: qualquer função pode alterar uma global, e quando o valor está errado é difícil descobrir quem o estragou. **Evita globais**; passa os dados como parâmetros. Exceção aceitável: constantes (`const` ou `#define`).

### Sombreamento

Se uma variável local tiver o mesmo nome de uma global (ou de uma variável de um bloco exterior), a local **esconde** a outra dentro do seu escopo:

```c
int x = 10;
void f(void) {
    int x = 3;           /* esconde a global */
    printf("%d\n", x);   /* 3 */
}
```

Funciona, mas confunde quem lê. Evita.

### Variáveis `static` locais

Uma variável local declarada com **`static`** continua visível só dentro da função, mas **não é destruída** quando a função termina: mantém o valor entre chamadas, e é inicializada uma só vez.

```c
int proximoNumero(void) {
    static int n = 0;     /* inicializada só na primeira chamada */
    n++;
    return n;
}

printf("%d ", proximoNumero());   /* 1 */
printf("%d ", proximoNumero());   /* 2 */
printf("%d ", proximoNumero());   /* 3 */
```

### Resumo do escopo

| Tipo | Onde se declara | Visível em | Existe |
|---|---|---|---|
| Local | dentro de uma função/bloco | só nesse bloco | enquanto o bloco executa |
| Parâmetro | no cabeçalho da função | só na função | durante a chamada |
| Global | fora das funções | todo o ficheiro | todo o programa |
| `static` local | dentro de uma função, com `static` | só na função | todo o programa |

## Recursividade (introdução)

Uma função **recursiva** é uma função que **se chama a si própria**. Serve para problemas que se definem em termos de versões mais pequenas de si mesmos. O exemplo clássico é o fatorial:

- 0! = 1
- n! = n × (n − 1)! para n > 0

```c
long fatorial(int n) {
    if (n == 0) return 1;              /* caso base: para a recursão */
    return n * fatorial(n - 1);        /* caso recursivo: problema mais pequeno */
}
```

Toda a função recursiva precisa de:

1. Um **caso base**, que responde diretamente sem nova chamada.
2. Um **caso recursivo**, que chama a função com um problema **mais pequeno**, que se aproxima do caso base.

Sem caso base (ou se o problema não diminuir), a função chama-se infinitamente até esgotar a memória (*stack overflow*).

Traçado de `fatorial(3)`:

```
fatorial(3) = 3 * fatorial(2)
                  fatorial(2) = 2 * fatorial(1)
                                    fatorial(1) = 1 * fatorial(0)
                                                      fatorial(0) = 1
                                    fatorial(1) = 1 * 1 = 1
                  fatorial(2) = 2 * 1 = 2
fatorial(3) = 3 * 2 = 6
```

As chamadas "empilham-se" até ao caso base e depois "desempilham-se", cada uma a usar o resultado da seguinte. Tudo o que se faz com recursão pode fazer-se com ciclos (o fatorial é mais simples com um `for`), mas há problemas, como percorrer pastas dentro de pastas, em que a solução recursiva é muito mais natural.

## Exemplo resolvido: programa organizado em funções

Um programa que lê as notas de uma turma e mostra estatísticas, com `main` reduzida ao "índice" do que se faz:

```c
#include <stdio.h>
#define MAX 50

int lerNotas(double v[], int max);
double media(const double v[], int n);
int acimaDe(const double v[], int n, double limite);
void mostrar(const double v[], int n);

int main(void) {
    double notas[MAX];
    int n = lerNotas(notas, MAX);
    if (n == 0) { printf("Sem notas.\n"); return 0; }

    double m = media(notas, n);
    mostrar(notas, n);
    printf("Média: %.2f\n", m);
    printf("Acima da média: %d\n", acimaDe(notas, n, m));
    printf("Aprovados: %d\n", acimaDe(notas, n, 9.49));
    return 0;
}

int lerNotas(double v[], int max) {
    int n = 0;
    double x;
    printf("Notas (-1 para terminar): ");
    while (n < max && scanf("%lf", &x) == 1 && x >= 0) v[n++] = x;
    return n;
}

double media(const double v[], int n) {
    double s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    return s / n;
}

int acimaDe(const double v[], int n, double limite) {
    int c = 0;
    for (int i = 0; i < n; i++) if (v[i] > limite) c++;
    return c;
}

void mostrar(const double v[], int n) {
    for (int i = 0; i < n; i++) printf("%5.1f", v[i]);
    printf("\n");
}
```

Repara em `acimaDe`: escrita **uma vez** e usada para duas perguntas diferentes, só mudando o argumento. E repara no `scanf(...) == 1`: o `scanf` devolve quantos valores conseguiu ler, o que permite detetar entradas inválidas (alguém escrever letras).

## Boas práticas

- **Uma função, uma tarefa.** Se precisas de "e" para descrever o que faz ("lê **e** calcula **e** mostra"), divide-a.
- **Funções curtas**: se não cabe no ecrã, provavelmente faz demasiado.
- **Nomes com verbos**: `calcularMedia`, `lerAluno`, `mostrarMenu`; para perguntas, `ehPrimo`, `estaVazio`.
- **Sem `printf` nem `scanf` em funções de cálculo**: uma função que calcula a média devolve-a; quem chama decide se a mostra. Assim pode ser reutilizada noutro contexto.
- **`const`** nos parâmetros que não devem ser alterados.
- **Sem globais**.

## Erros comuns

- Chamar a função sem os parênteses: `lerNota;` (não chama nada).
- Esquecer o `return` num dos caminhos.
- Ignorar o valor devolvido: `dobro(n);` sem guardar o resultado.
- Esperar que uma função altere um argumento passado por valor.
- Protótipo diferente da definição (tipos ou número de parâmetros).
- Devolver o endereço de uma variável local.
- Recursão sem caso base.

## Resumo

- Uma **função** tem tipo de retorno, nome, parâmetros e corpo; `return` termina-a e devolve o valor; `void` = não devolve nada.
- O **protótipo** declara a função antes de ser usada; a **definição** tem o corpo.
- Os argumentos passam **por valor** (cópias); para alterar o original, passa **endereços**.
- Vetores passam como endereço (com o **tamanho** à parte); estruturas passam por valor (usa apontador para alterar).
- Variáveis **locais** só existem durante a chamada; **globais** em todo o programa (evita-as); **`static`** locais mantêm o valor entre chamadas.
- Uma função **recursiva** chama-se a si própria e precisa de um **caso base**.

## Exercícios

### Aquecer

1. Escreve `int maior(int a, int b)` e usa-a para mostrar o maior de três números lidos.
2. Escreve `int ehPar(int n)` e `void tabuada(int n)`.
3. O que escreve? `int f(int x) { x = x + 10; return x * 2; }` e em `main`: `int a = 1; int b = f(a); printf("%d %d", a, b);`

### Treinar

4. Escreve `double potencia(double base, int exp)` (sem `pow`), que funcione também com expoentes negativos.
5. Escreve `int contaOcorrencias(const char s[], char c)`.
6. Escreve `void normalizar(double v[], int n)`, que divide todos os elementos pelo maior (ficam entre 0 e 1). Que funções auxiliares fazem sentido?
7. Reescreve a calculadora com menu da aula 6 de forma a que `main` só tenha o ciclo do menu e cada operação seja uma função.

### Desafio

8. Escreve uma função recursiva `int somaAlgarismos(int n)` e outra `int mdc(int a, int b)` (Euclides: mdc(a, 0) = a; mdc(a, b) = mdc(b, a % b)).
9. Escreve `int fibonacci(int n)` recursiva e iterativa. Mede a diferença com n = 40 (conta quantas chamadas faz a recursiva com uma variável `static`). Explica porque é tão lenta.

<details>
<summary>Ver resolução</summary>

**1.** `printf("%d\n", maior(maior(a, b), c));` O resultado de uma chamada pode ser argumento de outra.

**3.** `1 22`. `a` não muda (passagem por valor); `f` devolve (1 + 10) × 2 = 22.

**4.**
```c
double potencia(double base, int exp) {
    double r = 1;
    int e = exp < 0 ? -exp : exp;
    for (int i = 0; i < e; i++) r *= base;
    return exp < 0 ? 1 / r : r;
}
```

**5.**
```c
int contaOcorrencias(const char s[], char c) {
    int n = 0;
    for (int i = 0; s[i]; i++) if (s[i] == c) n++;
    return n;
}
```

**6.** Faz sentido uma `double maximo(const double v[], int n)` e depois:
```c
void normalizar(double v[], int n) {
    double m = maximo(v, n);
    if (m == 0) return;               /* evita dividir por zero */
    for (int i = 0; i < n; i++) v[i] /= m;
}
```

**8.**
```c
int somaAlgarismos(int n) {
    if (n < 10) return n;
    return n % 10 + somaAlgarismos(n / 10);
}

int mdc(int a, int b) {
    if (b == 0) return a;
    return mdc(b, a % b);
}
```

**9.**
```c
int fibR(int n) {
    if (n < 2) return n;
    return fibR(n - 1) + fibR(n - 2);
}

int fibI(int n) {
    int a = 0, b = 1;
    for (int i = 0; i < n; i++) { int c = a + b; a = b; b = c; }
    return a;
}
```
A recursiva recalcula os mesmos valores vezes sem conta: `fibR(40)` chama `fibR(38)` duas vezes, `fibR(37)` três vezes, e por aí fora. São mais de 300 milhões de chamadas para n = 40, contra 40 voltas da versão iterativa. A recursão é elegante, mas nem sempre é eficiente.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre funções.
- Deitel & Deitel, *C: How to Program*, capítulo 5 (funções, escopo e recursividade, com muitos exemplos).
