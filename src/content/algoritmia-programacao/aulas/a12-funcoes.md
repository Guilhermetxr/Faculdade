# Funções: parâmetros e escopo

À medida que os programas crescem, pôr tudo no `main` torna-os ilegíveis. Uma **função** é um bloco de código com nome, que executa uma tarefa concreta e pode ser chamado várias vezes. É a decomposição de problemas da primeira aula, agora em código.

## Definição

```c
tipo_de_retorno nome(parâmetros) {
    /* corpo */
    return valor;
}
```

```c
float media(float a, float b, float c) {
    return (a + b + c) / 3;
}

int main(void) {
    float m = media(12, 15.5, 9);
    printf("%.2f\n", m);
    return 0;
}
```

- `float` antes do nome: o tipo do valor devolvido.
- `(float a, float b, float c)`: os **parâmetros** formais.
- Na chamada, `12`, `15.5` e `9` são os **argumentos** (parâmetros reais).
- `return` termina a função e devolve o valor.

Uma função que não devolve nada tem tipo `void`:

```c
void linha(int n) {
    for (int i = 0; i < n; i++) putchar('-');
    putchar('\n');
}
```

## Declaração (protótipo) e definição

O compilador lê o ficheiro de cima para baixo. Se chamares uma função antes de a definir, tens de a **declarar** primeiro com um **protótipo**:

```c
#include <stdio.h>

int maior(int a, int b);         /* protótipo (declaração) */

int main(void) {
    printf("%d\n", maior(3, 8));
    return 0;
}

int maior(int a, int b) {        /* definição */
    return a > b ? a : b;
}
```

## Passagem de parâmetros

- **Por valor**: a função recebe uma cópia; alterações não afetam o original. É o comportamento padrão.
- **Por referência** (com apontadores): a função recebe o endereço e pode alterar o original. Viste isto com `trocar(&x, &y)`.

### Vetores como parâmetros

Os vetores são **sempre** passados por referência (o que se passa é o endereço do primeiro elemento). A função não sabe o tamanho, por isso passa-se também `n`:

```c
void ler_vetor(int v[], int n) {
    for (int i = 0; i < n; i++) scanf("%d", &v[i]);
}

int soma_vetor(const int v[], int n) {
    int s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    return s;
}
```

O `const` garante que a função não altera o vetor; é uma boa prática quando a função só lê.

## Escopo das variáveis

O **escopo** é a zona do programa onde uma variável existe e pode ser usada.

- **Variáveis locais**: declaradas dentro de uma função (ou bloco `{}`). Só existem durante a execução desse bloco e não são visíveis fora dele. Parâmetros são variáveis locais.
- **Variáveis globais**: declaradas fora de todas as funções. São visíveis em todo o ficheiro e existem durante toda a execução.

```c
int contador = 0;        /* global */

void incrementar(void) {
    int passo = 1;       /* local a incrementar */
    contador += passo;
}

int main(void) {
    incrementar();
    incrementar();
    printf("%d\n", contador);   /* 2 */
    /* printf("%d", passo);  ERRO: passo não existe aqui */
}
```

Se uma variável local tiver o mesmo nome de uma global, a local **esconde** a global dentro do seu bloco.

Evita variáveis globais: tornam difícil perceber que função alterou o quê. Prefere passar os dados por parâmetro.

### Variáveis static

Uma variável local declarada `static` mantém o valor entre chamadas:

```c
void chamadas(void) {
    static int n = 0;   /* inicializada só uma vez */
    n++;
    printf("Chamada n.º %d\n", n);
}
```

## Recursividade (introdução)

Uma função pode chamar-se a si própria. Precisa de um **caso base** que termina a recursão:

```c
long fatorial(int n) {
    if (n <= 1) return 1;          /* caso base */
    return n * fatorial(n - 1);    /* caso recursivo */
}
```

## Boas práticas

- Uma função, uma tarefa. Se precisas de "e" para descrever o que faz, talvez sejam duas.
- Nomes com verbo: `calcular_media`, `ler_aluno`, `mostrar_menu`.
- Funções curtas: idealmente cabem num ecrã.
- Evitar `printf` e `scanf` em funções de cálculo: devolve o valor e deixa quem chama decidir o que fazer com ele.

## Exercícios

1. Escreve `int e_primo(int n)` que devolve 1 se `n` for primo e 0 caso contrário. Usa-a para mostrar os primos até 100.
2. Escreve `float media_vetor(const float v[], int n)`.
3. Reorganiza a calculadora da aula de decisão em funções: `ler_operacao`, `calcular`, `mostrar_resultado`.

<details>
<summary>Ver resolução</summary>

**1.**
```c
int e_primo(int n) {
    if (n < 2) return 0;
    for (int i = 2; i * i <= n; i++)
        if (n % i == 0) return 0;
    return 1;
}

int main(void) {
    for (int i = 2; i <= 100; i++)
        if (e_primo(i)) printf("%d ", i);
    printf("\n");
    return 0;
}
```

</details>
