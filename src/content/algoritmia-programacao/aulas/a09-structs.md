# Estruturas (struct)

Um vetor junta elementos do mesmo tipo. Uma **estrutura** (`struct`) junta campos de **tipos diferentes** que descrevem uma mesma entidade: um aluno tem número (inteiro), nome (string) e média (real).

## Definir e usar

```c
struct Aluno {
    int numero;
    char nome[50];
    float media;
};

int main(void) {
    struct Aluno a;
    a.numero = 1234;
    strcpy(a.nome, "Guilherme");
    a.media = 15.3;

    printf("%d - %s - %.1f\n", a.numero, a.nome, a.media);
    return 0;
}
```

O operador `.` (ponto) acede a um campo. A definição da `struct` costuma ficar fora do `main`, para poder ser usada por várias funções.

### Inicialização

```c
struct Aluno b = {5678, "Marta", 17.0};
```

### typedef

`typedef` cria um nome alternativo para um tipo e poupa escrever `struct` sempre:

```c
typedef struct {
    int numero;
    char nome[50];
    float media;
} Aluno;

Aluno a, b;
```

### Atribuição

Ao contrário dos vetores, estruturas **podem** ser copiadas com `=` (todos os campos são copiados, incluindo os vetores lá dentro):

```c
b = a;
```

Mas **não** se podem comparar com `==`: é preciso comparar campo a campo.

## Vetores de estruturas

O caso mais comum: uma "tabela" de registos.

```c
#define MAX 100

Aluno turma[MAX];
int n;

printf("Quantos alunos? ");
scanf("%d", &n);
for (int i = 0; i < n; i++) {
    printf("Número, nome e média: ");
    scanf("%d %49s %f", &turma[i].numero, turma[i].nome, &turma[i].media);
}

/* melhor aluno */
int melhor = 0;
for (int i = 1; i < n; i++)
    if (turma[i].media > turma[melhor].media) melhor = i;
printf("Melhor: %s (%.1f)\n", turma[melhor].nome, turma[melhor].media);
```

## Estruturas dentro de estruturas

```c
typedef struct { int dia, mes, ano; } Data;

typedef struct {
    char titulo[100];
    Data entrega;
} Trabalho;

Trabalho t;
t.entrega.dia = 15;
```

## Exercícios

1. Define uma estrutura `Produto` (código, descrição, preço, quantidade) e lê 5 produtos. Mostra o valor total do stock (Σ preço × quantidade).
2. Com o vetor anterior, mostra os produtos com quantidade inferior a 10.
3. Define uma estrutura `Ponto` (x, y) e calcula a distância entre dois pontos lidos.

<details>
<summary>Ver resolução</summary>

**1.**
```c
typedef struct { int codigo; char desc[40]; float preco; int qtd; } Produto;

Produto p[5];
float total = 0;
for (int i = 0; i < 5; i++) {
    scanf("%d %39s %f %d", &p[i].codigo, p[i].desc, &p[i].preco, &p[i].qtd);
    total += p[i].preco * p[i].qtd;
}
printf("Valor do stock: %.2f euros\n", total);
```

**3.** `d = sqrt(pow(b.x - a.x, 2) + pow(b.y - a.y, 2));` com `#include <math.h>`.

</details>
