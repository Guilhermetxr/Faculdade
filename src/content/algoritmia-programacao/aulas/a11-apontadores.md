# Apontadores

Toda a variável vive num **endereço** de memória. Um **apontador** (*pointer*) é uma variável cujo valor é o endereço de outra variável. É o conceito que mais distingue o C de linguagens de mais alto nível, e o que explica coisas que já usaste, como o `&` no `scanf`.

## Os operadores & e *

- `&x` → o **endereço** de `x`.
- `*p` → o **valor** guardado no endereço para onde `p` aponta (desreferenciação).

```c
int x = 10;
int *p;        /* p é um apontador para int */
p = &x;        /* p guarda o endereço de x */

printf("%d\n", x);     /* 10 */
printf("%p\n", &x);    /* endereço, ex.: 0x7ffd5e8c */
printf("%p\n", p);     /* o mesmo endereço */
printf("%d\n", *p);    /* 10: o valor apontado */

*p = 25;               /* altera x através de p */
printf("%d\n", x);     /* 25 */
```

Repara no duplo papel do `*`:

- Na **declaração** (`int *p;`) indica que `p` é um apontador.
- Numa **expressão** (`*p = 25;`) significa "o conteúdo apontado por p".

| expressão | significado | valor no exemplo |
|---|---|---|
| `x` | valor de x | 25 |
| `&x` | endereço de x | 0x7ffd5e8c |
| `p` | valor de p (um endereço) | 0x7ffd5e8c |
| `*p` | valor no endereço guardado em p | 25 |
| `&p` | endereço do próprio p | outro endereço |

## O apontador NULL

Um apontador que ainda não aponta para nada válido deve ser inicializado a `NULL`. Desreferenciar um apontador `NULL` ou não inicializado é um erro grave (normalmente *segmentation fault*).

```c
int *p = NULL;
if (p != NULL) printf("%d\n", *p);
```

## Porque precisamos de apontadores: passagem por referência

Em C, os argumentos das funções são passados **por valor**: a função recebe uma **cópia**. Esta função não funciona:

```c
void trocar(int a, int b) {
    int aux = a; a = b; b = aux;   /* troca só as cópias */
}
```

Passando os **endereços**, a função consegue alterar as variáveis originais:

```c
void trocar(int *a, int *b) {
    int aux = *a;
    *a = *b;
    *b = aux;
}

int main(void) {
    int x = 1, y = 2;
    trocar(&x, &y);
    printf("%d %d\n", x, y);   /* 2 1 */
}
```

É exatamente isto que o `scanf("%d", &n)` faz: recebe o endereço de `n` para lá escrever o valor lido.

## Apontadores e vetores

O nome de um vetor é, na prática, o endereço do seu primeiro elemento: `v` equivale a `&v[0]`. Por isso no `scanf("%s", nome)` não se usa `&`.

```c
int v[5] = {10, 20, 30, 40, 50};
int *p = v;          /* p aponta para v[0] */

printf("%d\n", *p);       /* 10 */
printf("%d\n", *(p + 2)); /* 30: equivale a v[2] */
p++;                      /* avança para v[1] */
printf("%d\n", *p);       /* 20 */
```

### Aritmética de apontadores

Somar 1 a um apontador avança **um elemento**, não um byte: num `int *` avança 4 bytes, num `double *` avança 8. Daí que `v[i]` e `*(v + i)` sejam a mesma coisa.

```c
for (int *q = v; q < v + 5; q++) printf("%d ", *q);
```

## Apontadores para estruturas

```c
Aluno a = {1234, "Rui", 14.0};
Aluno *pa = &a;

printf("%s\n", (*pa).nome);   /* forma longa */
printf("%s\n", pa->nome);     /* forma habitual: operador seta */
pa->media = 15.5;
```

`pa->campo` é apenas uma forma mais legível de escrever `(*pa).campo`.

## Exercícios

1. Qual o resultado?
```c
int a = 5, b = 7;
int *p = &a, *q = &b;
*p = *q + 1;
q = p;
*q = *q * 2;
printf("%d %d\n", a, b);
```
2. Escreve uma função `void minmax(int v[], int n, int *min, int *max)` que devolve o mínimo e o máximo de um vetor através dos apontadores.
3. Percorre uma string com um apontador e conta os caracteres sem usar `strlen`.

<details>
<summary>Ver resolução</summary>

**1.** `*p = *q + 1` faz a = 8. Depois `q = p`, logo q também aponta para a. `*q = *q * 2` faz a = 16. Saída: `16 7`.

**2.**
```c
void minmax(int v[], int n, int *min, int *max) {
    *min = *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}
/* chamada: minmax(v, n, &mn, &mx); */
```

**3.**
```c
int conta = 0;
for (char *c = s; *c != '\0'; c++) conta++;
```

</details>
