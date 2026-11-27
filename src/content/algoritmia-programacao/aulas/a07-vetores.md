# Vetores

Imagina guardar as notas de 30 alunos com 30 variáveis: `n1`, `n2`, …, `n30`. Impraticável. Um **vetor** (*array*) é uma coleção de elementos **do mesmo tipo**, guardados em posições **contíguas** de memória e acedidos por um **índice**.

## Declaração

```c
float notas[30];          /* 30 floats, índices 0 a 29 */
int dias[7] = {1, 2, 3, 4, 5, 6, 7};
int zeros[100] = {0};     /* todos os elementos a 0 */
int v[] = {4, 8, 15};     /* o tamanho (3) é deduzido */
```

**Os índices começam em 0.** Um vetor de tamanho N tem índices de `0` a `N-1`.

```c
notas[0] = 14.5;   /* primeiro elemento */
notas[29] = 12;    /* último elemento */
notas[30] = 10;    /* ERRO: fora dos limites */
```

O C **não verifica** os limites. Escrever fora do vetor não dá erro de compilação: corrompe outras variáveis ou faz o programa terminar abruptamente (*segmentation fault*). É uma das fontes de erro mais comuns e perigosas em C.

## Percorrer um vetor

O `for` é o parceiro natural dos vetores:

```c
#define N 5

int main(void) {
    float notas[N], soma = 0;

    for (int i = 0; i < N; i++) {
        printf("Nota %d: ", i + 1);
        scanf("%f", &notas[i]);
    }

    for (int i = 0; i < N; i++)
        soma += notas[i];

    printf("Média: %.2f\n", soma / N);
    return 0;
}
```

Usar uma constante (`#define N 5`) para o tamanho permite mudá-lo num só sítio.

## Operações típicas

**Máximo e a sua posição:**

```c
int pos = 0;
for (int i = 1; i < N; i++)
    if (v[i] > v[pos]) pos = i;
printf("Maior: %d na posição %d\n", v[pos], pos);
```

**Contar elementos que cumprem uma condição:**

```c
int positivas = 0;
for (int i = 0; i < N; i++)
    if (notas[i] >= 9.5) positivas++;
```

**Inverter um vetor:**

```c
for (int i = 0; i < N / 2; i++) {
    int aux = v[i];
    v[i] = v[N - 1 - i];
    v[N - 1 - i] = aux;
}
```

A troca de dois valores precisa sempre de uma **variável auxiliar**.

**Copiar:** não se pode fazer `b = a;` com vetores. Copia-se elemento a elemento:

```c
for (int i = 0; i < N; i++) b[i] = a[i];
```

## Matrizes (vetores bidimensionais)

```c
int m[3][4];   /* 3 linhas, 4 colunas */

for (int i = 0; i < 3; i++)
    for (int j = 0; j < 4; j++)
        m[i][j] = i * j;
```

O primeiro índice é a linha, o segundo a coluna. Em memória, as linhas ficam guardadas umas a seguir às outras.

## Exercícios

1. Lê 10 inteiros e mostra-os pela ordem inversa.
2. Lê 10 notas e mostra quantas estão acima da média.
3. Lê uma matriz 3×3 e mostra a soma da diagonal principal.

<details>
<summary>Ver resolução</summary>

**2.** É preciso guardar as notas, porque a média só se conhece depois de ler todas:
```c
float v[10], soma = 0, media;
int acima = 0;
for (int i = 0; i < 10; i++) { scanf("%f", &v[i]); soma += v[i]; }
media = soma / 10;
for (int i = 0; i < 10; i++) if (v[i] > media) acima++;
printf("%d notas acima de %.2f\n", acima, media);
```

**3.** Os elementos da diagonal principal têm `i == j`:
```c
int soma = 0;
for (int i = 0; i < 3; i++) soma += m[i][i];
```

</details>
