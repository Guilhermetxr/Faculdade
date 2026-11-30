# Estruturas (struct)

> **No fim desta aula consegues:**
> - definir uma `struct` para agrupar dados relacionados de tipos diferentes;
> - declarar, inicializar, atribuir e aceder aos campos com o operador `.`;
> - simplificar o código com `typedef`;
> - trabalhar com vetores de estruturas (a base de qualquer "mini base de dados");
> - encaixar estruturas dentro de estruturas e modelar dados de um problema real.

## Porque precisamos de estruturas

Queres guardar os dados de um aluno: número, nome, idade e média. Com vetores, terias de manter **quatro vetores paralelos**:

```c
int numeros[MAX];
char nomes[MAX][50];
int idades[MAX];
double medias[MAX];
```

Funciona, mas é frágil. O aluno 7 está espalhado por quatro sítios; se ordenares as médias, tens de te lembrar de mover também os números, os nomes e as idades, senão os dados misturam-se. E passar "um aluno" a uma função obriga a passar quatro coisas.

Uma **estrutura** (`struct`) resolve isto: **agrupa num só tipo vários dados relacionados, que podem ser de tipos diferentes**. Cada um desses dados chama-se **campo** (ou membro).

| Vetor | Estrutura |
|---|---|
| Vários elementos **do mesmo tipo** | Vários campos **de tipos diferentes** |
| Acedidos por **índice** (`v[3]`) | Acedidos por **nome** (`a.idade`) |

## Definir e usar

```c
struct Aluno {
    int numero;
    char nome[50];
    int idade;
    double media;
};                 /* ← o ; aqui é obrigatório e esquece-se muito */
```

Isto **não cria nenhuma variável**: define um novo **tipo**, um "molde". Para criar variáveis desse tipo:

```c
struct Aluno a1, a2;
```

Cada campo acede-se com o **operador ponto**:

```c
a1.numero = 1234;
strcpy(a1.nome, "Ana Silva");     /* nome é uma string: strcpy, não = */
a1.idade = 19;
a1.media = 15.4;

printf("%s (%d), média %.1f\n", a1.nome, a1.numero, a1.media);

scanf("%d", &a1.idade);           /* & antes de a1.idade, como numa variável */
scanf("%49s", a1.nome);           /* sem &: é uma string */
```

Cada campo comporta-se exatamente como uma variável do seu tipo: `a1.idade++`, `a1.media * 2`, `strlen(a1.nome)`, tudo funciona.

### Como fica na memória

Os campos ficam guardados **seguidos**, pela ordem em que foram declarados. Uma `struct Aluno` ocupa aproximadamente 4 + 50 + 4 + 8 bytes. "Aproximadamente" porque o compilador pode deixar pequenos espaços entre campos (*padding*) para os alinhar com a arquitetura do processador; usa sempre `sizeof(struct Aluno)` em vez de fazer a conta à mão.

### Inicialização

```c
struct Aluno a = {1234, "Ana Silva", 19, 15.4};        /* pela ordem dos campos */

struct Aluno b = { .nome = "Rui", .numero = 1235 };    /* por nome (C99); o resto fica a 0 */
```

A forma por nome é mais clara e não depende da ordem; os campos não mencionados ficam a zero.

### Atribuição: aqui funciona!

Ao contrário dos vetores, as estruturas **podem ser atribuídas** com `=`, e a cópia é completa, incluindo os vetores lá dentro:

```c
struct Aluno c;
c = a;               /* copia todos os campos, incluindo o nome */
```

Isto torna as estruturas muito cómodas. Mas **não se podem comparar** com `==`: para saber se dois alunos são "iguais", tens de decidir o critério (o mesmo número? todos os campos?) e comparar campo a campo.

## `typedef`

Escrever `struct Aluno` em todo o lado cansa. O `typedef` dá um **nome novo** a um tipo:

```c
typedef struct {
    int numero;
    char nome[50];
    int idade;
    double media;
} Aluno;

Aluno a1, a2;        /* já não é preciso escrever struct */
```

O `typedef` serve para qualquer tipo, não só estruturas: `typedef unsigned long long ull;`. Mas o uso mais comum é este. Daqui em diante, usamos sempre `typedef`.

Convenção habitual: nomes de tipos com **maiúscula inicial** (`Aluno`, `Data`, `Produto`), variáveis com minúscula (`aluno`, `hoje`, `p`).

## Vetores de estruturas

É aqui que as estruturas mostram o que valem. Um **vetor de estruturas** é uma tabela: cada elemento é uma linha, cada campo é uma coluna.

```c
#define MAX 100

Aluno turma[MAX];
int n = 0;

/* acesso: primeiro o índice, depois o campo */
turma[0].numero = 1234;
strcpy(turma[0].nome, "Ana");
printf("%s\n", turma[2].nome);
```

| índice | numero | nome | idade | media |
|---|---|---|---|---|
| `turma[0]` | 1234 | Ana | 19 | 15.4 |
| `turma[1]` | 1235 | Rui | 21 | 11.0 |
| `turma[2]` | 1236 | Beatriz | 20 | 17.2 |

### Exemplo resolvido: gestão de uma turma

```c
#include <stdio.h>
#include <string.h>
#define MAX 100

typedef struct {
    int numero;
    char nome[50];
    double media;
} Aluno;

int main(void) {
    Aluno turma[MAX];
    int n;

    printf("Quantos alunos? ");
    scanf("%d", &n);
    if (n < 1 || n > MAX) return 1;

    /* 1. ler */
    for (int i = 0; i < n; i++) {
        printf("Aluno %d - número, nome e média: ", i + 1);
        scanf("%d %49s %lf", &turma[i].numero, turma[i].nome, &turma[i].media);
    }

    /* 2. melhor aluno (guardamos a posição) */
    int melhor = 0;
    for (int i = 1; i < n; i++)
        if (turma[i].media > turma[melhor].media) melhor = i;
    printf("Melhor: %s com %.1f\n", turma[melhor].nome, turma[melhor].media);

    /* 3. procurar por número */
    int num, pos = -1;
    printf("Número a procurar: ");
    scanf("%d", &num);
    for (int i = 0; i < n; i++)
        if (turma[i].numero == num) { pos = i; break; }
    if (pos == -1) printf("Não existe.\n");
    else printf("%s tem média %.1f\n", turma[pos].nome, turma[pos].media);

    /* 4. listagem em tabela */
    printf("\n%-8s %-20s %6s\n", "Número", "Nome", "Média");
    for (int i = 0; i < n; i++)
        printf("%-8d %-20s %6.1f\n", turma[i].numero, turma[i].nome, turma[i].media);

    return 0;
}
```

Repara em três coisas:

- As operações (procurar, máximo, listar) são **as mesmas dos vetores**; só muda o acesso: `turma[i].media` em vez de `medias[i]`.
- Procurar devolve a **posição**, com `-1` a significar "não encontrado". É uma convenção muito comum.
- Para **ordenar** a turma por média (na próxima aula), basta trocar estruturas inteiras com `=`: os dados de cada aluno nunca se separam.

```c
Aluno t = turma[i];
turma[i] = turma[j];
turma[j] = t;
```

## Estruturas dentro de estruturas

Um campo pode ser, ele próprio, uma estrutura:

```c
typedef struct {
    int dia, mes, ano;
} Data;

typedef struct {
    int numero;
    char nome[50];
    Data nascimento;      /* uma estrutura dentro de outra */
    Data inscricao;
} Aluno;

Aluno a;
a.nascimento.dia = 14;
a.nascimento.mes = 3;
a.nascimento.ano = 2006;
printf("%02d/%02d/%d\n", a.nascimento.dia, a.nascimento.mes, a.nascimento.ano);
```

Os pontos encadeiam-se: `a.nascimento.dia` lê-se "o dia da data de nascimento do aluno a". Definir `Data` uma vez e reutilizá-la em vários sítios é exatamente o tipo de organização que torna os programas grandes manejáveis.

E podes combinar tudo: uma estrutura com um vetor de estruturas dentro.

```c
typedef struct {
    char codigo[10];
    char nome[60];
    int ects;
} UC;

typedef struct {
    char nome[50];
    UC ucs[10];
    int numUcs;          /* vetor parcialmente preenchido dentro da estrutura */
} Semestre;
```

## Modelar um problema

Escolher os campos é uma decisão de desenho, parecida com o que vais fazer em Bases de Dados. Algumas perguntas que ajudam:

1. **Que coisas existem no problema?** Numa biblioteca: livros, sócios, empréstimos. Cada uma é candidata a uma estrutura.
2. **Que informação tem cada uma?** Um livro tem ISBN, título, autor, ano, número de exemplares.
3. **Que tipo tem cada campo?** O ISBN tem 13 algarismos: não cabe num `int` (e começa às vezes por 0), por isso é uma *string*. O ano é `int`. Um preço é `double`.
4. **Como se ligam?** Um empréstimo refere um livro e um sócio. Em vez de copiar o livro todo para dentro do empréstimo, guarda-se o ISBN (ou o índice no vetor de livros).

```c
typedef struct {
    char isbn[14];        /* 13 algarismos + '\0' */
    char titulo[80];
    char autor[60];
    int ano;
    int exemplares;
} Livro;

typedef struct {
    char isbn[14];        /* que livro */
    int socio;            /* que sócio */
    Data saida, devolucao;
} Emprestimo;
```

## Erros comuns

- Esquecer o `;` depois da chaveta que fecha a `struct`.
- Tentar `a.nome = "Ana"`: o campo é uma *string*, usa `strcpy`.
- Esquecer o `&` no `scanf` de campos numéricos (`&turma[i].media`), ou pô-lo em campos *string*.
- Escrever `turma.nome[i]` em vez de `turma[i].nome` (o índice vai **no vetor**, não no campo).
- Comparar estruturas com `==`.
- Escolher tipos maus para os campos: números de telefone ou códigos postais como `int` (perdem zeros à esquerda e não cabem).

## Resumo

- Uma **`struct`** agrupa campos de **tipos diferentes** num só tipo; acede-se com **`.`**.
- **`typedef`** dá-lhe um nome curto: `typedef struct { … } Aluno;`.
- Estruturas **atribuem-se** com `=` (cópia completa), mas **não se comparam** com `==`.
- Um **vetor de estruturas** é uma tabela: `turma[i].campo`.
- Estruturas podem conter outras estruturas (`a.nascimento.dia`) e vetores.
- Modelar = escolher as entidades, os campos, os tipos e as ligações.

## Exercícios

### Aquecer

1. Define uma estrutura `Ponto` com coordenadas `x` e `y` (reais). Lê dois pontos e mostra a distância entre eles (√((x₂−x₁)² + (y₂−y₁)²), com `sqrt` de `math.h`).
2. Define uma estrutura `Data` e escreve o código que lê uma data e a mostra no formato `dd/mm/aaaa`.
3. Qual é o erro? `typedef struct { char nome[20]; } P; P p; p.nome = "Rui";`

### Treinar

4. Define uma estrutura `Produto` (código, nome, preço, quantidade em stock). Lê até 50 produtos e mostra: o valor total do stock (soma de preço × quantidade), os produtos com stock abaixo de 5 e o produto mais caro.
5. Escreve o código que compara duas datas e diz qual é a mais antiga (compara primeiro o ano, depois o mês, depois o dia).
6. Com o vetor `turma` do exemplo, mostra a média da turma e a lista dos alunos acima dessa média.

### Desafio

7. Uma agenda de contactos com menu: 1) adicionar, 2) listar, 3) procurar por nome, 4) remover por nome, 0) sair. Cada contacto tem nome, telemóvel (*string*!) e email. Usa um vetor de estruturas com um contador. Para remover, usa a técnica de "puxar para trás" da aula de vetores.

<details>
<summary>Ver resolução</summary>

**1.**
```c
typedef struct { double x, y; } Ponto;
Ponto a, b;
scanf("%lf %lf %lf %lf", &a.x, &a.y, &b.x, &b.y);
double dx = b.x - a.x, dy = b.y - a.y;
printf("%.3f\n", sqrt(dx * dx + dy * dy));    /* compilar com -lm no Linux */
```

**2.** `printf("%02d/%02d/%04d\n", d.dia, d.mes, d.ano);` O `%02d` acrescenta o zero à esquerda (3 → 03).

**3.** `p.nome` é um vetor; não se atribui com `=`. Correto: `strcpy(p.nome, "Rui");`.

**4.** (excerto)
```c
double total = 0;
int caro = 0;
for (int i = 0; i < n; i++) {
    total += p[i].preco * p[i].qtd;
    if (p[i].qtd < 5) printf("Stock baixo: %s (%d)\n", p[i].nome, p[i].qtd);
    if (p[i].preco > p[caro].preco) caro = i;
}
printf("Valor do stock: %.2f €\nMais caro: %s\n", total, p[caro].nome);
```

**5.**
```c
int antes(Data a, Data b) {          /* 1 se a é anterior a b */
    if (a.ano != b.ano) return a.ano < b.ano;
    if (a.mes != b.mes) return a.mes < b.mes;
    return a.dia < b.dia;
}
```
(Vais ver funções a sério na aula 12; aqui já dá para perceber a ideia.) Um truque alternativo: converte cada data num número `ano * 10000 + mes * 100 + dia` e compara os números.

**7.** Estrutura base:
```c
typedef struct { char nome[50], tel[15], email[60]; } Contacto;
Contacto ag[100];
int n = 0, op;
do {
    printf("1-Adicionar 2-Listar 3-Procurar 4-Remover 0-Sair: ");
    scanf("%d", &op);
    while (getchar() != '\n');
    if (op == 1 && n < 100) {
        fgets(ag[n].nome, 50, stdin);  ag[n].nome[strcspn(ag[n].nome, "\n")] = '\0';
        fgets(ag[n].tel, 15, stdin);   ag[n].tel[strcspn(ag[n].tel, "\n")] = '\0';
        fgets(ag[n].email, 60, stdin); ag[n].email[strcspn(ag[n].email, "\n")] = '\0';
        n++;
    } else if (op == 4) {
        char alvo[50];
        fgets(alvo, 50, stdin); alvo[strcspn(alvo, "\n")] = '\0';
        for (int i = 0; i < n; i++) {
            if (strcmp(ag[i].nome, alvo) == 0) {
                for (int j = i; j < n - 1; j++) ag[j] = ag[j + 1];   /* = copia a estrutura toda */
                n--;
                break;
            }
        }
    }
    /* 2 e 3: percorrer e mostrar / comparar com strcmp */
} while (op != 0);
```
Na aula 14 vais guardar esta agenda num ficheiro para não se perder quando o programa fecha.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre estruturas.
- Repara que um vetor de estruturas é, na prática, uma tabela de uma base de dados. É exatamente esta ideia que vais aprofundar em Bases de Dados I, no próximo semestre.
