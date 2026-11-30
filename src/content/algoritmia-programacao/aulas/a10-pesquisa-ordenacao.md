# Pesquisa linear e ordenação bolha

> **No fim desta aula consegues:**
> - implementar a pesquisa linear e devolver a posição (ou −1);
> - explicar e implementar a ordenação bolha, incluindo a versão otimizada;
> - fazer o traçado de cada passagem da ordenação à mão;
> - contar comparações e explicar o que significam O(n) e O(n²);
> - ordenar vetores de estruturas por qualquer campo, e por ordem crescente ou decrescente;
> - reconhecer a pesquisa binária e quando pode ser usada.

## Dois problemas fundamentais

Procurar e ordenar estão entre as operações mais frequentes da informática. Sempre que pesquisas um contacto no telemóvel, filtras produtos por preço numa loja online ou vês a classificação de um campeonato, há um algoritmo de pesquisa ou de ordenação a trabalhar. Há dezenas de algoritmos para cada um; nesta UC estudas os dois mais simples, que são também a melhor porta de entrada para perceber **eficiência**: porque é que um algoritmo pode estar certo e, mesmo assim, ser inútil com muitos dados.

## Pesquisa linear (sequencial)

A ideia é a mais natural possível: **percorrer o vetor do início ao fim, comparando cada elemento com o valor procurado**, e parar quando o encontrar.

```c
int pos = -1;                       /* -1 = ainda não encontrado */
for (int i = 0; i < n; i++) {
    if (v[i] == procurado) {
        pos = i;
        break;                      /* encontrou: não vale a pena continuar */
    }
}

if (pos == -1) printf("Não existe.\n");
else printf("Encontrado na posição %d.\n", pos);
```

Porquê **−1**? Porque nenhuma posição válida é negativa, por isso −1 nunca se confunde com um resultado real. É uma convenção que vais ver em muitas bibliotecas.

Variações úteis:

- **Contar** quantas vezes aparece: sem `break`, com um contador.
- **Todas as posições**: sem `break`, a mostrar cada `i`.
- **A última ocorrência**: percorrer do fim para o início.
- **Pesquisar por um campo** de um vetor de estruturas: `if (turma[i].numero == num)`.
- **Pesquisar texto**: `if (strcmp(turma[i].nome, alvo) == 0)`.

### Eficiência da pesquisa linear

Quantas comparações faz, num vetor de *n* elementos?

| Caso | Comparações | Quando |
|---|---|---|
| Melhor | 1 | o valor está na primeira posição |
| Pior | *n* | está na última, ou não existe |
| Médio | cerca de *n*/2 | em média, a meio |

Diz-se que a pesquisa linear é **O(*n*)** (lê-se "ó de n"): o tempo cresce **proporcionalmente** ao tamanho. Duplicar os dados duplica o tempo. Para 1000 elementos é instantâneo; para mil milhões, já demora.

A grande vantagem: **funciona com qualquer vetor**, ordenado ou não.

## Ordenação bolha (*bubble sort*)

A ideia: **percorrer o vetor comparando elementos vizinhos (`v[j]` e `v[j+1]`) e trocá-los se estiverem pela ordem errada**. No fim da primeira passagem, o maior elemento "subiu" até à última posição, como uma bolha que sobe na água. Repetimos a passagem; em cada uma, mais um elemento fica no sítio certo.

```c
for (int i = 0; i < n - 1; i++) {             /* n − 1 passagens */
    for (int j = 0; j < n - 1 - i; j++) {     /* os últimos i já estão no sítio */
        if (v[j] > v[j + 1]) {                /* vizinhos fora de ordem? */
            int t = v[j];                     /* troca */
            v[j] = v[j + 1];
            v[j + 1] = t;
        }
    }
}
```

Três peças a reter:

- O ciclo **exterior** conta as passagens (`n − 1` chegam: quando os `n − 1` maiores estão no sítio, o que sobra também está).
- O ciclo **interior** vai até `n − 1 − i`: a cada passagem, há menos uma posição a verificar no fim. E vai até `n − 1` (e não `n`) porque acede a `v[j + 1]`, que não pode passar do último índice.
- A **troca** com variável auxiliar `t`, que já conheces da aula de decisão.

### Traçado passo a passo

Vetor inicial: `[5, 3, 8, 1, 4]`.

**Passagem 1** (`i = 0`, j de 0 a 3):

| j | compara | troca? | vetor depois |
|---|---|---|---|
| 0 | 5 > 3 | sim | `[3, 5, 8, 1, 4]` |
| 1 | 5 > 8 | não | `[3, 5, 8, 1, 4]` |
| 2 | 8 > 1 | sim | `[3, 5, 1, 8, 4]` |
| 3 | 8 > 4 | sim | `[3, 5, 1, 4, 8]` |

O 8, o maior, chegou ao fim.

**Passagem 2** (`i = 1`, j de 0 a 2): `[3, 5, 1, 4, 8]` → 3>5 não → 5>1 troca `[3, 1, 5, 4, 8]` → 5>4 troca → `[3, 1, 4, 5, 8]`.

**Passagem 3** (`i = 2`, j de 0 a 1): 3>1 troca `[1, 3, 4, 5, 8]` → 3>4 não → `[1, 3, 4, 5, 8]`.

**Passagem 4** (`i = 3`, j = 0): 1>3 não → `[1, 3, 4, 5, 8]`. Ordenado.

<figure>
<svg viewBox="0 0 540 230" role="img" aria-label="Estado do vetor no fim de cada passagem: 3 5 1 4 8; 3 1 4 5 8; 1 3 4 5 8; 1 3 4 5 8. A parte final fica fixa e cresce a cada passagem.">
<g font-size="15" text-anchor="middle">
<text x="70" y="40" class="r" text-anchor="start">início</text>
<rect class="f" x="160" y="18" width="60" height="34"/><text x="190" y="41">5</text><rect class="f" x="220" y="18" width="60" height="34"/><text x="250" y="41">3</text><rect class="f" x="280" y="18" width="60" height="34"/><text x="310" y="41">8</text><rect class="f" x="340" y="18" width="60" height="34"/><text x="370" y="41">1</text><rect class="f" x="400" y="18" width="60" height="34"/><text x="430" y="41">4</text>
<text x="70" y="90" class="r" text-anchor="start">passagem 1</text>
<rect class="f" x="160" y="68" width="60" height="34"/><text x="190" y="91">3</text><rect class="f" x="220" y="68" width="60" height="34"/><text x="250" y="91">5</text><rect class="f" x="280" y="68" width="60" height="34"/><text x="310" y="91">1</text><rect class="f" x="340" y="68" width="60" height="34"/><text x="370" y="91">4</text><rect class="d" x="400" y="68" width="60" height="34"/><text x="430" y="91">8</text>
<text x="70" y="140" class="r" text-anchor="start">passagem 2</text>
<rect class="f" x="160" y="118" width="60" height="34"/><text x="190" y="141">3</text><rect class="f" x="220" y="118" width="60" height="34"/><text x="250" y="141">1</text><rect class="f" x="280" y="118" width="60" height="34"/><text x="310" y="141">4</text><rect class="d" x="340" y="118" width="60" height="34"/><text x="370" y="141">5</text><rect class="d" x="400" y="118" width="60" height="34"/><text x="430" y="141">8</text>
<text x="70" y="190" class="r" text-anchor="start">passagem 3</text>
<rect class="f" x="160" y="168" width="60" height="34"/><text x="190" y="191">1</text><rect class="f" x="220" y="168" width="60" height="34"/><text x="250" y="191">3</text><rect class="d" x="280" y="168" width="60" height="34"/><text x="310" y="191">4</text><rect class="d" x="340" y="168" width="60" height="34"/><text x="370" y="191">5</text><rect class="d" x="400" y="168" width="60" height="34"/><text x="430" y="191">8</text>
</g>
<text x="310" y="224" text-anchor="middle" class="r">a zona destacada já está no sítio final e não volta a ser comparada</text>
</svg>
<figcaption>Em cada passagem, o maior dos que faltam "sobe" para o fim.</figcaption>
</figure>

### Versão otimizada

Repara que a passagem 4 não trocou nada. Se uma passagem inteira não faz **nenhuma troca**, o vetor já está ordenado e podemos parar:

```c
for (int i = 0; i < n - 1; i++) {
    int trocou = 0;
    for (int j = 0; j < n - 1 - i; j++) {
        if (v[j] > v[j + 1]) {
            int t = v[j]; v[j] = v[j + 1]; v[j + 1] = t;
            trocou = 1;
        }
    }
    if (!trocou) break;       /* nenhuma troca: já está ordenado */
}
```

Num vetor que já vem ordenado (ou quase), esta versão faz uma única passagem e termina. É uma melhoria grande em casos reais, em que os dados muitas vezes chegam "quase ordenados".

### Crescente, decrescente e outros critérios

Toda a "inteligência" da ordenação está na **comparação**. Mudando-a, muda-se a ordem:

| Ordem | Condição de troca |
|---|---|
| Crescente | `v[j] > v[j + 1]` |
| Decrescente | `v[j] < v[j + 1]` |
| Por média, decrescente (estruturas) | `turma[j].media < turma[j + 1].media` |
| Por nome, alfabética | `strcmp(turma[j].nome, turma[j + 1].nome) > 0` |

Com estruturas, troca-se a **estrutura inteira**, para os dados de cada registo não se separarem:

```c
for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (turma[j].media < turma[j + 1].media) {    /* melhor média primeiro */
            Aluno t = turma[j];
            turma[j] = turma[j + 1];
            turma[j + 1] = t;
        }
```

**Desempate**: e se dois alunos tiverem a mesma média? Podes acrescentar um segundo critério:

```c
if (turma[j].media < turma[j + 1].media ||
    (turma[j].media == turma[j + 1].media &&
     strcmp(turma[j].nome, turma[j + 1].nome) > 0))
```

(Médias iguais → ordem alfabética. Aqui o `==` com reais é aceitável porque são valores lidos, não calculados.)

### Eficiência da ordenação bolha

No pior caso (vetor ordenado ao contrário), cada passagem compara todos os vizinhos que faltam:

(*n* − 1) + (*n* − 2) + … + 2 + 1 = *n*(*n* − 1)/2 comparações

Para *n* = 1000, são cerca de **500 000** comparações. Diz-se que a ordenação bolha é **O(*n*²)**: duplicar os dados **quadruplica** o tempo.

| *n* | comparações (≈ *n*²/2) |
|---|---|
| 10 | 45 |
| 1 000 | 500 000 |
| 1 000 000 | 500 000 000 000 |

Com um milhão de elementos, mesmo um computador rápido demora vários minutos. Algoritmos mais avançados (como o *quicksort* ou o *mergesort*) são **O(*n* log *n*)** e ordenam um milhão de elementos numa fração de segundo. Vais estudá-los mais à frente no curso. A bolha é ensinada não por ser boa, mas por ser **a mais fácil de perceber**, e por mostrar a diferença entre um algoritmo correto e um algoritmo eficiente.

## Pesquisa binária (para ir mais longe)

Se o vetor estiver **ordenado**, há uma forma muito mais rápida de procurar, a mesma do jogo de adivinhar da aula 6: olha para o elemento do **meio**. Se for o procurado, acabou. Se o procurado for menor, só pode estar na metade esquerda; se for maior, na direita. Repete na metade que sobra.

```c
int ini = 0, fim = n - 1, pos = -1;
while (ini <= fim) {
    int meio = (ini + fim) / 2;
    if (v[meio] == x) { pos = meio; break; }
    else if (x < v[meio]) fim = meio - 1;
    else ini = meio + 1;
}
```

Em cada volta, o espaço de procura reduz-se a metade. Num vetor de 1 000 000 de elementos, a pesquisa linear pode fazer um milhão de comparações; a binária faz **no máximo 20** (porque 2²⁰ ≈ 1 000 000). Diz-se **O(log *n*)**.

O preço: o vetor tem de estar ordenado. Se vais pesquisar muitas vezes, compensa ordenar uma vez e depois pesquisar com a binária. Se só pesquisas uma vez, a linear é suficiente.

## Exemplo resolvido: classificação da turma

Ler alunos (número, nome, média), ordená-los por média decrescente e mostrar a classificação com a posição de cada um.

```c
#include <stdio.h>
#include <string.h>
#define MAX 50

typedef struct {
    int numero;
    char nome[30];
    double media;
} Aluno;

int main(void) {
    Aluno t[MAX];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++)
        scanf("%d %29s %lf", &t[i].numero, t[i].nome, &t[i].media);

    for (int i = 0; i < n - 1; i++) {
        int trocou = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (t[j].media < t[j + 1].media) {
                Aluno aux = t[j]; t[j] = t[j + 1]; t[j + 1] = aux;
                trocou = 1;
            }
        }
        if (!trocou) break;
    }

    printf("%3s  %-6s %-15s %5s\n", "Pos", "Núm.", "Nome", "Média");
    for (int i = 0; i < n; i++)
        printf("%3d. %-6d %-15s %5.1f\n", i + 1, t[i].numero, t[i].nome, t[i].media);
    return 0;
}
```

## Erros comuns

- Ciclo interior até `n` em vez de `n − 1`: acede a `v[n]`, fora do vetor.
- Trocar sem variável auxiliar: `v[j] = v[j+1]; v[j+1] = v[j];` deixa os dois iguais.
- Ordenar só um campo de vetores paralelos (os dados misturam-se).
- Comparar *strings* com `>` em vez de `strcmp`.
- Pesquisa binária num vetor **não** ordenado (dá resultados errados sem avisar).
- Pôr `pos = -1` dentro do ciclo, apagando o resultado.

## Resumo

- **Pesquisa linear**: percorre e compara; devolve a posição ou **−1**; funciona sempre; **O(*n*)**.
- **Ordenação bolha**: compara vizinhos e troca; cada passagem põe o maior que falta no fim; **O(*n*²)**.
- **Otimização**: se uma passagem não troca nada, para.
- O critério de ordenação está **todo na comparação**; com estruturas troca-se a estrutura inteira.
- **Pesquisa binária**: só em vetores ordenados; **O(log *n*)**: 20 comparações para um milhão.

## Exercícios

### Aquecer

1. Faz o traçado completo da ordenação bolha (versão otimizada) para `[4, 2, 7, 1]`. Quantas trocas e quantas comparações?
2. Altera a pesquisa linear para devolver a **última** posição onde o valor aparece.
3. Quantas comparações faz a bolha (sem otimização) num vetor de 6 elementos?

### Treinar

4. Lê 10 números, ordena-os por ordem decrescente e mostra os 3 maiores.
5. Lê nomes (até 20) e mostra-os por ordem alfabética.
6. Lê um vetor e diz se já está ordenado por ordem crescente, **sem o ordenar** (basta uma passagem).
7. Com o exemplo da classificação, permite ao utilizador escolher se quer ordenar por número, por nome ou por média.

### Desafio

8. Calcula a **mediana** de um vetor de notas: ordena e escolhe o elemento do meio (ou a média dos dois do meio, se *n* for par).
9. Implementa a **ordenação por seleção** (*selection sort*): em cada passagem, procura o **menor** dos elementos que faltam e troca-o com o primeiro dessa zona. Compara o número de trocas com a bolha para o mesmo vetor.

<details>
<summary>Ver resolução</summary>

**1.**
- Passagem 1: 4>2 troca `[2,4,7,1]`; 4>7 não; 7>1 troca `[2,4,1,7]` (3 comparações, 2 trocas).
- Passagem 2: 2>4 não; 4>1 troca `[2,1,4,7]` (2 comparações, 1 troca).
- Passagem 3: 2>1 troca `[1,2,4,7]` (1 comparação, 1 troca).

Total: 6 comparações e 4 trocas. (Como a passagem 3 trocou, a otimização não poupou nada neste caso.)

**2.**
```c
int pos = -1;
for (int i = n - 1; i >= 0; i--)
    if (v[i] == x) { pos = i; break; }
```

**3.** 5 + 4 + 3 + 2 + 1 = 15 = 6 × 5 / 2.

**4.** Ordenar com `v[j] < v[j+1]` e mostrar `v[0]`, `v[1]`, `v[2]`.

**5.**
```c
char nomes[20][30], aux[30];
/* … ler n nomes … */
for (int i = 0; i < n - 1; i++)
    for (int j = 0; j < n - 1 - i; j++)
        if (strcmp(nomes[j], nomes[j + 1]) > 0) {
            strcpy(aux, nomes[j]);
            strcpy(nomes[j], nomes[j + 1]);
            strcpy(nomes[j + 1], aux);
        }
```
*Strings* trocam-se com `strcpy` (não com `=`), porque são vetores.

**6.**
```c
int ordenado = 1;
for (int i = 0; i < n - 1; i++)
    if (v[i] > v[i + 1]) { ordenado = 0; break; }
```

**8.**
```c
/* depois de ordenar v */
double mediana = (n % 2 == 1) ? v[n / 2] : (v[n / 2 - 1] + v[n / 2]) / 2.0;
```

**9.**
```c
for (int i = 0; i < n - 1; i++) {
    int min = i;
    for (int j = i + 1; j < n; j++)
        if (v[j] < v[min]) min = j;
    if (min != i) { int t = v[i]; v[i] = v[min]; v[min] = t; }
}
```
A seleção faz o mesmo número de comparações que a bolha (O(*n*²)), mas **no máximo *n* − 1 trocas**, uma por passagem. Quando trocar é caro (estruturas grandes), é melhor.

</details>

## Para ir mais longe

- Procura "visualgo sorting" num motor de busca: há animações excelentes de dezenas de algoritmos de ordenação, incluindo a bolha, lado a lado.
- Guerreiro, *Elementos de Programação com C*, capítulos sobre pesquisa e ordenação.
