# Vetores

> **No fim desta aula consegues:**
> - declarar, inicializar e percorrer vetores com índices de 0 a n − 1;
> - explicar como um vetor fica na memória e porque é que sair dos limites é perigoso;
> - usar um vetor parcialmente preenchido com uma variável de tamanho;
> - aplicar as operações típicas: somar, procurar, contar, máximo, inverter, copiar, inserir e remover;
> - declarar e percorrer matrizes (vetores bidimensionais).

## Porque precisamos de vetores

Imagina que queres ler as notas de 30 alunos, calcular a média e depois mostrar **quais ficaram acima da média**. Com o que sabes até agora, consegues calcular a média num ciclo, mas quando chegas ao fim já perdeste as notas: cada `scanf` escreveu por cima da anterior. Para comparar cada nota com a média, precisas de **guardar todas**.

Declarar `nota1`, `nota2`, …, `nota30` não resolve: não dá para percorrer 30 variáveis diferentes com um ciclo. A solução é um **vetor** (em inglês *array*): uma coleção de elementos **do mesmo tipo**, guardados **em posições seguidas da memória**, acedidos por um **índice**.

## Declaração e acesso

```c
int notas[5];          /* 5 inteiros: notas[0], notas[1], …, notas[4] */
```

- O número entre parênteses retos na declaração é o **tamanho**: quantos elementos o vetor tem.
- Cada elemento acede-se com `nome[índice]`, e o índice vai de **0 a tamanho − 1**.

```c
notas[0] = 14;
notas[4] = 17;
printf("%d\n", notas[0] + notas[4]);   /* 31 */
notas[2]++;                             /* um elemento é uma variável como as outras */
```

Porquê começar em 0? Porque o índice é o **deslocamento** a partir do início. O primeiro elemento está a 0 posições do início; o segundo, a 1; o quinto, a 4.

### Como fica na memória

<figure>
<svg viewBox="0 0 540 150" role="img" aria-label="Vetor notas de 5 inteiros em posições seguidas: índices 0 a 4, endereços 2000, 2004, 2008, 2012, 2016; notas[5] está fora do vetor">
<g font-size="14">
<rect class="d" x="20" y="40" width="90" height="46"/><text x="65" y="69" text-anchor="middle">14</text>
<rect class="d" x="110" y="40" width="90" height="46"/><text x="155" y="69" text-anchor="middle">9</text>
<rect class="d" x="200" y="40" width="90" height="46"/><text x="245" y="69" text-anchor="middle">12</text>
<rect class="d" x="290" y="40" width="90" height="46"/><text x="335" y="69" text-anchor="middle">18</text>
<rect class="d" x="380" y="40" width="90" height="46"/><text x="425" y="69" text-anchor="middle">17</text>
<rect class="f" x="470" y="40" width="60" height="46" style="stroke-dasharray: 4 3"/><text x="500" y="69" text-anchor="middle" class="r">?</text>
</g>
<g class="r" text-anchor="middle">
<text x="65" y="28">[0]</text><text x="155" y="28">[1]</text><text x="245" y="28">[2]</text><text x="335" y="28">[3]</text><text x="425" y="28">[4]</text><text x="500" y="28">[5] ✗</text>
<text x="65" y="108">2000</text><text x="155" y="108">2004</text><text x="245" y="108">2008</text><text x="335" y="108">2012</text><text x="425" y="108">2016</text><text x="500" y="108">2020</text>
</g>
<text x="270" y="140" text-anchor="middle" class="r">int notas[5]: 5 × 4 bytes = 20 bytes seguidos · endereço de notas[i] = início + i × 4</text>
</svg>
<figcaption>Os elementos ficam lado a lado; o índice é o deslocamento a partir do primeiro.</figcaption>
</figure>

Como os elementos estão seguidos e têm todos o mesmo tamanho, o computador calcula o endereço de qualquer elemento com uma conta simples: `início + índice × tamanho do tipo`. Por isso aceder a `notas[3]` ou a `notas[3000]` é igualmente rápido. É esta a grande vantagem dos vetores.

### Inicialização

```c
int a[5] = {3, 1, 4, 1, 5};      /* todos os valores */
int b[5] = {7, 2};               /* {7, 2, 0, 0, 0}: os restantes ficam a 0 */
int c[5] = {0};                  /* tudo a 0: truque muito usado */
int d[] = {10, 20, 30};          /* o tamanho (3) é deduzido */
int e[5];                        /* sem inicialização: LIXO */
```

### O tamanho é fixo

Em C, o tamanho de um vetor declarado assim é **fixo** e deve ser conhecido quando escreves o programa. Usa uma constante:

```c
#define N 30
double notas[N];
```

Se amanhã a turma tiver 35 alunos, mudas uma linha. (O C99 permite `int v[n]` com `n` lido do teclado, os chamados VLA, mas muitos professores e normas de estilo desaconselham-nos; fica pela constante.)

### Não se atribui nem compara um vetor inteiro

```c
int a[3] = {1, 2, 3}, b[3];
b = a;          /* ✗ erro de compilação */
if (a == b)     /* ✗ compila, mas compara endereços, não conteúdos */
```

Para copiar ou comparar, percorre-se elemento a elemento (ver mais abaixo).

## Percorrer um vetor

O `for` de 0 até `< N` foi feito para isto:

```c
#include <stdio.h>
#define N 5

int main(void) {
    int v[N];
    int soma = 0;

    for (int i = 0; i < N; i++) {
        printf("Valor %d: ", i + 1);    /* para o utilizador, conta-se a partir de 1 */
        scanf("%d", &v[i]);
    }

    for (int i = 0; i < N; i++) {
        soma += v[i];
    }

    printf("Média: %.2f\n", (double) soma / N);
    return 0;
}
```

Repara no `&v[i]` no `scanf`: cada elemento é uma variável, e precisa do `&` como qualquer outra.

### Sair dos limites

O C **não verifica** se o índice é válido. Escrever `v[5]` num vetor de 5 elementos compila e corre: simplesmente lê ou escreve no que estiver a seguir na memória, que pode ser outra variável tua.

```c
int v[5];
for (int i = 0; i <= 5; i++)   /* ✗ <= : a última volta escreve v[5] */
    v[i] = 0;
```

O resultado é imprevisível: às vezes nada acontece, às vezes outra variável muda de valor "sozinha", às vezes o programa termina com *segmentation fault* (acesso a memória proibida). É um dos erros mais perigosos do C e a origem de muitas falhas de segurança reais. Defesa: usa sempre `i < N` e nunca índices vindos do utilizador sem os validar.

## Vetores parcialmente preenchidos

Muitas vezes não sabes quantos elementos vais ter. A solução é declarar um vetor com o **máximo** possível e usar uma variável com o número **efetivo** de elementos:

```c
#define MAX 100
double notas[MAX];
int n = 0;                    /* quantos elementos estão ocupados */
double x;

printf("Notas (-1 para terminar):\n");
scanf("%lf", &x);
while (x != -1 && n < MAX) {  /* não ultrapassar a capacidade */
    notas[n] = x;
    n++;
    scanf("%lf", &x);
}
/* a partir daqui, os elementos válidos são notas[0] … notas[n-1] */
```

A partir daqui, todos os ciclos usam `n` e não `MAX`. Este par vetor + contador é tão comum que vais vê-lo em todos os trabalhos práticos.

## Operações típicas

Em todos os exemplos, `v` tem `n` elementos válidos.

### Soma e média

```c
double soma = 0;
for (int i = 0; i < n; i++) soma += v[i];
double media = soma / n;
```

### Acima da média (o problema inicial)

```c
for (int i = 0; i < n; i++)
    if (v[i] > media) printf("%.1f ", v[i]);
```

Só é possível porque as notas ficaram guardadas.

### Máximo e a sua posição

```c
int pos = 0;
for (int i = 1; i < n; i++)
    if (v[i] > v[pos]) pos = i;
printf("Maior: %d na posição %d\n", v[pos], pos);
```

Guardar a **posição** em vez do valor dá mais informação: tens as duas coisas.

### Contar ocorrências

```c
int cont = 0;
for (int i = 0; i < n; i++)
    if (v[i] == procurado) cont++;
```

### Inverter

Troca o primeiro com o último, o segundo com o penúltimo, até ao meio:

```c
for (int i = 0; i < n / 2; i++) {
    int t = v[i];
    v[i] = v[n - 1 - i];
    v[n - 1 - i] = t;
}
```

Se fores até `n` em vez de `n / 2`, trocas tudo duas vezes e o vetor fica igual ao início.

### Copiar e comparar

```c
for (int i = 0; i < n; i++) b[i] = a[i];          /* copiar */

int iguais = 1;
for (int i = 0; i < n && iguais; i++)
    if (a[i] != b[i]) iguais = 0;                  /* comparar */
```

### Inserir numa posição

Para inserir `x` na posição `p`, empurra-se tudo o que está de `p` para a frente uma casa, **começando pelo fim** (senão escreves por cima do que ainda não moveste):

```c
for (int i = n; i > p; i--) v[i] = v[i - 1];
v[p] = x;
n++;
```

### Remover uma posição

Puxa-se tudo o que está depois de `p` uma casa para trás:

```c
for (int i = p; i < n - 1; i++) v[i] = v[i + 1];
n--;
```

Inserir e remover no meio obrigam a mover muitos elementos. Num vetor de um milhão de elementos, inserir no início move um milhão de valores. Vais estudar estruturas que resolvem isto (listas ligadas) mais tarde no curso.

## Matrizes (vetores bidimensionais)

Uma **matriz** é um vetor de vetores: tem **linhas** e **colunas**.

```c
int m[3][4];               /* 3 linhas, 4 colunas: 12 inteiros */
m[1][2] = 7;               /* linha 1, coluna 2 */

int t[2][3] = {
    {1, 2, 3},
    {4, 5, 6}
};
```

Percorre-se com dois ciclos encaixados: o exterior para as linhas, o interior para as colunas.

```c
#define L 3
#define C 4

for (int i = 0; i < L; i++) {
    for (int j = 0; j < C; j++) {
        printf("%4d", m[i][j]);
    }
    printf("\n");
}
```

Na memória, a matriz fica guardada **linha a linha** (primeiro toda a linha 0, depois toda a linha 1…).

Usos típicos: tabuleiros de jogos (jogo do galo, xadrez), folhas de cálculo, imagens (cada pixel é um elemento), notas de vários alunos a várias disciplinas.

### Exemplo: somas por linha e por coluna

Uma matriz `notas[ALUNOS][DISC]` guarda as notas de cada aluno (linha) a cada disciplina (coluna):

```c
/* média de cada aluno: percorre cada linha */
for (int a = 0; a < ALUNOS; a++) {
    double s = 0;
    for (int d = 0; d < DISC; d++) s += notas[a][d];
    printf("Aluno %d: %.2f\n", a + 1, s / DISC);
}

/* média de cada disciplina: percorre cada coluna */
for (int d = 0; d < DISC; d++) {
    double s = 0;
    for (int a = 0; a < ALUNOS; a++) s += notas[a][d];
    printf("Disciplina %d: %.2f\n", d + 1, s / ALUNOS);
}
```

Repara que a única diferença é qual ciclo fica por fora. Saber trocar os ciclos é a competência-chave com matrizes.

## Exemplo resolvido: histograma de notas

Ler as notas (inteiras, 0 a 20) de uma turma e mostrar quantos alunos tiveram cada nota, com uma barra de asteriscos.

```c
#include <stdio.h>

int main(void) {
    int freq[21] = {0};    /* freq[k] = quantos tiveram nota k */
    int nota;

    printf("Notas (-1 para terminar): ");
    scanf("%d", &nota);
    while (nota != -1) {
        if (nota >= 0 && nota <= 20) {
            freq[nota]++;          /* a própria nota é o índice! */
        }
        scanf("%d", &nota);
    }

    for (int k = 0; k <= 20; k++) {
        if (freq[k] > 0) {
            printf("%2d | ", k);
            for (int j = 0; j < freq[k]; j++) printf("*");
            printf(" (%d)\n", freq[k]);
        }
    }
    return 0;
}
```

A ideia-chave é usar **o valor como índice**: em vez de 21 variáveis `conta0`, `conta1`… há um vetor de 21 contadores, e a nota diz diretamente qual incrementar. Repara na validação antes de `freq[nota]++`: uma nota de 25 escreveria fora do vetor.

## Erros comuns

- Usar o índice `N` num vetor de tamanho `N` (o último é `N − 1`).
- `<=` em vez de `<` nos ciclos.
- Esquecer de inicializar o vetor (contadores com lixo).
- Usar `MAX` em vez de `n` num vetor parcialmente preenchido.
- Tentar `b = a` ou `a == b` com vetores.
- Inserir a mover os elementos da esquerda para a direita (estraga os dados).

## Resumo

- Um **vetor** guarda vários elementos do mesmo tipo, em posições **seguidas**, acedidos por índice de **0 a N − 1**.
- Declara-se com tamanho constante: `int v[N];` e inicializa-se com `{…}` (`{0}` põe tudo a zero).
- Percorre-se com `for (int i = 0; i < n; i++)`.
- O C **não verifica limites**: sair do vetor causa erros imprevisíveis.
- Para quantidades variáveis, usa um vetor com capacidade `MAX` e uma variável `n` com o número de elementos.
- Uma **matriz** `m[L][C]` percorre-se com dois ciclos encaixados.

## Exercícios

### Aquecer

1. Lê 10 inteiros para um vetor e mostra-os pela ordem inversa.
2. Lê 10 inteiros e mostra quantos são pares.
3. O que tem o vetor no fim? `int v[5] = {1}; for (int i = 1; i < 5; i++) v[i] = v[i-1] * 2;`

### Treinar

4. Lê as notas de uma turma (até 50 alunos, terminando com −1) e mostra a média, a nota mais alta, quantos ficaram acima da média e a posição (número de aluno) de quem teve a nota mais alta.
5. Dado um vetor, cria um segundo vetor só com os elementos positivos do primeiro (vais precisar de dois índices diferentes).
6. Lê uma matriz 3 × 3 e mostra a soma da diagonal principal e a matriz transposta (linhas trocadas com colunas).

### Desafio

7. Lê um vetor e remove todos os elementos repetidos, mantendo a primeira ocorrência de cada um e a ordem original. Exemplo: `4 2 4 7 2 9` → `4 2 7 9`.
8. Jogo do galo: representa o tabuleiro com `char t[3][3]` e escreve o código que verifica se o jogador `'X'` ganhou (três em linha, coluna ou diagonal).

<details>
<summary>Ver resolução</summary>

**1.** `for (int i = 9; i >= 0; i--) printf("%d ", v[i]);`

**3.** `{1, 2, 4, 8, 16}`: o primeiro é 1 (os restantes começam a 0) e cada um é o dobro do anterior.

**4.**
```c
double notas[50], x, soma = 0;
int n = 0, pos = 0, acima = 0;
scanf("%lf", &x);
while (x != -1 && n < 50) { notas[n++] = x; scanf("%lf", &x); }
if (n == 0) { printf("Sem notas.\n"); return 0; }
for (int i = 0; i < n; i++) {
    soma += notas[i];
    if (notas[i] > notas[pos]) pos = i;
}
double media = soma / n;
for (int i = 0; i < n; i++) if (notas[i] > media) acima++;
printf("Média %.2f, máximo %.1f (aluno %d), %d acima da média\n",
       media, notas[pos], pos + 1, acima);
```
`notas[n++] = x` guarda na posição `n` e só depois incrementa: é o pós-incremento da aula 4 a ser útil.

**5.**
```c
int k = 0;                       /* índice do vetor de destino */
for (int i = 0; i < n; i++)
    if (a[i] > 0) b[k++] = a[i];
/* b tem k elementos */
```

**6.**
```c
int diag = 0;
for (int i = 0; i < 3; i++) diag += m[i][i];
for (int i = 0; i < 3; i++) {
    for (int j = 0; j < 3; j++) printf("%4d", m[j][i]);   /* índices trocados */
    printf("\n");
}
```

**7.**
```c
int k = 0;
for (int i = 0; i < n; i++) {
    int repetido = 0;
    for (int j = 0; j < k; j++)
        if (v[j] == v[i]) { repetido = 1; break; }
    if (!repetido) v[k++] = v[i];
}
n = k;
```
Usa o próprio vetor como destino: `k` avança só quando o elemento é novo, e nunca ultrapassa `i`, por isso não se estraga nada que ainda não foi lido.

**8.**
```c
int ganhou = 0;
for (int i = 0; i < 3; i++) {
    if (t[i][0] == 'X' && t[i][1] == 'X' && t[i][2] == 'X') ganhou = 1;   /* linha */
    if (t[0][i] == 'X' && t[1][i] == 'X' && t[2][i] == 'X') ganhou = 1;   /* coluna */
}
if (t[0][0] == 'X' && t[1][1] == 'X' && t[2][2] == 'X') ganhou = 1;
if (t[0][2] == 'X' && t[1][1] == 'X' && t[2][0] == 'X') ganhou = 1;
```

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre vetores.
- Experimenta escrever de propósito em `v[10]` num vetor de 5 e mostrar outra variável declarada logo a seguir. Compila com `-fsanitize=address` e vê o GCC apanhar o erro: é uma ferramenta excelente para os teus trabalhos.
