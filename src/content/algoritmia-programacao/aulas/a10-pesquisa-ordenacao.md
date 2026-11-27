# Pesquisa linear e ordenação bolha

Dois problemas aparecem em quase todos os programas: **encontrar** um valor numa coleção e **ordenar** essa coleção.

## Pesquisa linear (sequencial)

Percorre o vetor do início ao fim e compara cada elemento com o valor procurado. Pára quando o encontra.

```c
int pos = -1;   /* -1 significa "não encontrado" */
for (int i = 0; i < n; i++) {
    if (v[i] == procurado) {
        pos = i;
        break;
    }
}
if (pos >= 0) printf("Encontrado na posição %d\n", pos);
else printf("Não existe\n");
```

### Eficiência

- Melhor caso: o elemento está na primeira posição → **1 comparação**.
- Pior caso: está na última ou não existe → **n comparações**.
- Em média: cerca de **n/2 comparações**.

Diz-se que a pesquisa linear tem complexidade **O(n)**: o tempo cresce proporcionalmente ao tamanho do vetor. Funciona com qualquer vetor, ordenado ou não.

Com um vetor **ordenado** existe a pesquisa binária, muito mais rápida (O(log n)), que compara com o elemento do meio e descarta metade do vetor a cada passo. Não faz parte do programa desta UC, mas é bom saberes que existe.

## Ordenação bolha (bubble sort)

A ideia: percorrer o vetor comparando **pares de elementos vizinhos** e trocá-los se estiverem fora de ordem. No fim da primeira passagem, o maior elemento "subiu como uma bolha" até à última posição. Repete-se para o resto do vetor.

```c
for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - 1 - i; j++) {
        if (v[j] > v[j + 1]) {
            int aux = v[j];
            v[j] = v[j + 1];
            v[j + 1] = aux;
        }
    }
}
```

O ciclo interior vai até `n - 1 - i` porque, depois de `i` passagens, os últimos `i` elementos já estão no lugar certo.

### Exemplo passo a passo

Vetor inicial: `[5, 3, 8, 1]`

**Passagem 1** (i = 0):

| comparação | troca? | vetor |
|---|---|---|
| 5 e 3 | sim | `[3, 5, 8, 1]` |
| 5 e 8 | não | `[3, 5, 8, 1]` |
| 8 e 1 | sim | `[3, 5, 1, 8]` |

O 8 está no lugar final.

**Passagem 2** (i = 1): 3 e 5 não troca; 5 e 1 troca → `[3, 1, 5, 8]`.

**Passagem 3** (i = 2): 3 e 1 troca → `[1, 3, 5, 8]`. Ordenado.

### Versão otimizada

Se numa passagem completa não houver nenhuma troca, o vetor já está ordenado e pode-se parar:

```c
int trocou;
for (int i = 0; i < n - 1; i++) {
    trocou = 0;
    for (int j = 0; j < n - 1 - i; j++) {
        if (v[j] > v[j + 1]) {
            int aux = v[j]; v[j] = v[j + 1]; v[j + 1] = aux;
            trocou = 1;
        }
    }
    if (!trocou) break;
}
```

### Eficiência

O bubble sort faz cerca de n²/2 comparações: complexidade **O(n²)**. Para 1000 elementos são perto de 500 000 comparações. É simples de perceber e implementar, mas lento para grandes volumes; existem algoritmos melhores (quicksort, mergesort) que vais encontrar mais à frente no curso.

- Para ordem **decrescente**, troca-se `>` por `<`.
- Para ordenar **strings**, compara-se com `strcmp(a[j], a[j+1]) > 0` e troca-se com `strcpy` e um vetor auxiliar.
- Para ordenar **estruturas** por um campo: `if (t[j].media < t[j+1].media)` e troca-se a estrutura inteira (`Aluno aux = t[j]; …`).

## Exercícios

1. Faz o teste de mesa do bubble sort para `[4, 2, 7, 1, 3]` e indica o vetor após cada passagem.
2. Ordena uma turma (vetor de `Aluno`) por média decrescente e mostra a classificação.
3. Quantas comparações faz a versão não otimizada para n = 6?

<details>
<summary>Ver resolução</summary>

**1.** Passagem 1: `[2, 4, 1, 3, 7]`. Passagem 2: `[2, 1, 3, 4, 7]`. Passagem 3: `[1, 2, 3, 4, 7]`. Passagem 4: sem trocas.

**3.** 5 + 4 + 3 + 2 + 1 = **15** comparações, ou seja n(n−1)/2.

</details>
