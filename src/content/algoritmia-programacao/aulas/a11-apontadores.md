# Apontadores

> **No fim desta aula consegues:**
> - explicar o que é um apontador e desenhar o diagrama de memória correspondente;
> - usar os operadores `&` (endereço de) e `*` (desreferenciação) sem os confundir;
> - inicializar apontadores com `NULL` e verificar antes de os usar;
> - usar apontadores para que uma função altere variáveis de quem a chama;
> - relacionar apontadores e vetores e usar a aritmética de apontadores;
> - aceder a estruturas através de apontadores com o operador `->`.

## Porque é que esta aula é diferente

Os apontadores têm fama de ser a parte mais difícil do C. Não é porque a ideia seja complicada (não é), mas porque são **invisíveis**: um erro com apontadores raramente dá uma mensagem clara, e muitas vezes o programa até parece funcionar. A forma de os dominar é **desenhar**. Ao longo desta aula vais ver diagramas de caixas e setas; faz o mesmo em papel em todos os exercícios.

E porque é que valem o esforço? Porque explicam coisas que já usaste sem perceber (o `&` do `scanf`, porque é que um vetor não leva `&`) e porque são indispensáveis para funções que alteram dados, para estruturas de dados dinâmicas e para perceber como qualquer linguagem funciona por dentro.

## Endereços

Lembra-te da aula 4: cada variável ocupa bytes na memória, e cada byte tem um **endereço**. O operador **`&`** dá o endereço de uma variável:

```c
int idade = 19;
printf("valor: %d\n", idade);        /* 19 */
printf("endereço: %p\n", (void *) &idade);   /* algo como 0x7ffd5c2a1b4c */
```

O `%p` mostra um endereço em hexadecimal. O número exato muda de execução para execução e não interessa: o que interessa é que **cada variável tem um**.

## O que é um apontador

Um **apontador** (*pointer*) é uma **variável que guarda um endereço**. Diz-se que "aponta para" a variável que está nesse endereço.

```c
int idade = 19;
int *p;            /* p é um apontador para int */
p = &idade;        /* p guarda o endereço de idade */
```

<figure>
<svg viewBox="0 0 540 160" role="img" aria-label="Variável idade no endereço 1000 com o valor 19; variável p no endereço 2000 com o valor 1000; uma seta vai de p para idade">
<defs><marker id="seta-a11" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--uc)"/></marker></defs>
<g text-anchor="middle">
<text x="110" y="28" font-size="14">idade</text>
<rect class="d" x="50" y="40" width="120" height="56" rx="6"/><text x="110" y="75" font-size="20">19</text>
<text x="110" y="118" class="r">endereço 1000</text>
<text x="400" y="28" font-size="14">p</text>
<rect class="f" x="340" y="40" width="120" height="56" rx="6"/><text x="400" y="75" font-size="20">1000</text>
<text x="400" y="118" class="r">endereço 2000</text>
</g>
<path d="M340,68 C280,68 240,68 172,68" style="fill: none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-a11)"/>
<text x="270" y="150" text-anchor="middle" class="r">p = &amp;idade   ·   *p é 19   ·   &amp;p é 2000</text>
</svg>
<figcaption>p é uma variável como outra qualquer; o seu valor é o endereço de idade.</figcaption>
</figure>

Repara que `p` é **uma variável como outra qualquer**: tem o seu próprio endereço (2000) e o seu próprio valor (1000). A diferença é que esse valor é um endereço.

### A declaração

```c
int *p;          /* apontador para int */
double *q;       /* apontador para double */
char *s;         /* apontador para char */
```

O tipo indica **para que tipo de dado aponta**. Um `int *` só deve apontar para `int`. Atenção a uma armadilha da sintaxe:

```c
int *a, b;       /* a é apontador, b é um int normal! */
int *a, *b;      /* dois apontadores */
```

O `*` pertence ao nome, não ao tipo. Por isso muitos programadores escrevem `int *p` (junto ao nome) e não `int* p`.

## Os operadores `&` e `*`

| Operador | Nome | Lê-se | Exemplo |
|---|---|---|---|
| `&x` | endereço de | "o endereço de x" | `p = &idade;` |
| `*p` | desreferenciação | "o valor apontado por p" | `printf("%d", *p);` |

São **operações inversas**: `*&x` é `x`.

```c
int idade = 19;
int *p = &idade;

printf("%d\n", *p);    /* 19: lê através do apontador */
*p = 20;               /* escreve através do apontador */
printf("%d\n", idade); /* 20! idade mudou sem ser referida pelo nome */
(*p)++;                /* idade passa a 21 (os parênteses são necessários) */
```

### O `*` tem dois significados

É a principal fonte de confusão:

- **Na declaração**, `int *p` quer dizer "p é um apontador para int".
- **Numa expressão**, `*p` quer dizer "o valor que está no endereço guardado em p".

```c
int *p = &x;   /* declaração: inicializa p (não *p!) com &x */
*p = 5;        /* expressão: escreve 5 em x */
```

A primeira linha é das que mais engana: parece que guarda `&x` em `*p`, mas guarda em `p`. É uma declaração com inicialização.

### Exemplo resolvido: traçado com dois apontadores

```c
int a = 5, b = 10;
int *p = &a, *q = &b;
*p = *q + 1;     /* a = b + 1 = 11 */
p = q;           /* p passa a apontar para b (copia o ENDEREÇO) */
*p = 0;          /* b = 0 */
printf("%d %d\n", a, b);   /* 11 0 */
```

| Instrução | a | b | p aponta para | q aponta para |
|---|---|---|---|---|
| início | 5 | 10 | a | b |
| `*p = *q + 1` | 11 | 10 | a | b |
| `p = q` | 11 | 10 | **b** | b |
| `*p = 0` | 11 | 0 | b | b |

A diferença entre `p = q` (copia o endereço: os dois apontam para o mesmo sítio) e `*p = *q` (copia o valor) é a chave de muitos exercícios de teste.

## O apontador `NULL`

Um apontador declarado sem inicialização contém **lixo**, ou seja, um endereço aleatório. Escrever através dele (`*p = 5`) escreve num sítio qualquer da memória: o programa pode rebentar ou, pior, estragar dados silenciosamente. Chama-se **apontador selvagem** (*wild pointer*).

Por isso, um apontador que ainda não aponta para nada deve valer **`NULL`** (o endereço 0, que nunca é válido):

```c
int *p = NULL;
/* … */
if (p != NULL) {
    printf("%d\n", *p);    /* só desreferencia se apontar para algo */
}
```

Desreferenciar `NULL` termina o programa com *segmentation fault*. Parece mau, mas é bom: o erro aparece logo, no sítio certo, em vez de estragar dados às escondidas.

## Porque precisamos de apontadores: passagem por referência

Vais estudar funções na próxima aula, mas este é **o** motivo principal para existirem apontadores, por isso vale a pena ver já. Em C, quando chamas uma função, ela recebe **cópias** dos valores (passagem por valor). Uma função que tenta trocar duas variáveis falha:

```c
void trocaErrada(int x, int y) {
    int t = x; x = y; y = t;      /* troca as CÓPIAS */
}

int a = 1, b = 2;
trocaErrada(a, b);
printf("%d %d\n", a, b);          /* 1 2: nada mudou */
```

Para a função alterar as variáveis de quem a chama, passam-se os **endereços**, e a função trabalha através deles:

```c
void troca(int *x, int *y) {
    int t = *x;
    *x = *y;
    *y = t;
}

int a = 1, b = 2;
troca(&a, &b);
printf("%d %d\n", a, b);          /* 2 1 */
```

<figure>
<svg viewBox="0 0 540 190" role="img" aria-label="Na função main existem a e b; na função troca, x aponta para a e y aponta para b, por isso as alterações através de x e y mudam a e b">
<defs><marker id="seta-a11b" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--uc)"/></marker></defs>
<rect class="f" x="20" y="20" width="200" height="150" rx="10" style="fill: none"/><text x="120" y="42" text-anchor="middle" class="r">main</text>
<rect class="d" x="50" y="60" width="140" height="40" rx="5"/><text x="70" y="85" font-size="14">a</text><text x="150" y="86" text-anchor="middle" font-size="16">1 → 2</text>
<rect class="d" x="50" y="115" width="140" height="40" rx="5"/><text x="70" y="140" font-size="14">b</text><text x="150" y="141" text-anchor="middle" font-size="16">2 → 1</text>
<rect class="f" x="320" y="20" width="200" height="150" rx="10" style="fill: none"/><text x="420" y="42" text-anchor="middle" class="r">troca</text>
<rect class="f" x="350" y="60" width="140" height="40" rx="5"/><text x="370" y="85" font-size="14">x</text><text x="450" y="86" text-anchor="middle" class="r">&amp;a</text>
<rect class="f" x="350" y="115" width="140" height="40" rx="5"/><text x="370" y="140" font-size="14">y</text><text x="450" y="141" text-anchor="middle" class="r">&amp;b</text>
<path d="M350,80 L192,80" style="fill: none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-a11b)"/>
<path d="M350,135 L192,135" style="fill: none; stroke: var(--uc); stroke-width: 2" marker-end="url(#seta-a11b)"/>
</svg>
<figcaption>A função recebe cópias dos endereços; através deles alcança as variáveis originais.</figcaption>
</figure>

E agora percebes finalmente o **`&` do `scanf`**: o `scanf` precisa de escrever na tua variável, por isso recebe o seu endereço. `scanf("%d", &n)` é exatamente como `troca(&a, &b)`.

Este padrão também serve para uma função **devolver mais do que um resultado**:

```c
void minMax(int v[], int n, int *min, int *max) {
    *min = *max = v[0];
    for (int i = 1; i < n; i++) {
        if (v[i] < *min) *min = v[i];
        if (v[i] > *max) *max = v[i];
    }
}

int menor, maior;
minMax(notas, 10, &menor, &maior);
```

## Apontadores e vetores

Em C, **o nome de um vetor, usado numa expressão, é convertido no endereço do seu primeiro elemento**:

```c
int v[5] = {10, 20, 30, 40, 50};
int *p = v;          /* o mesmo que p = &v[0] */
```

É por isso que um vetor (e uma *string*) **não leva `&` no `scanf`**: `v` já é um endereço.

### Aritmética de apontadores

Somar um inteiro a um apontador **avança esse número de elementos**, não de bytes:

```c
printf("%d\n", *p);         /* 10 */
printf("%d\n", *(p + 1));   /* 20: p + 1 avança um int (4 bytes) */
printf("%d\n", *(p + 3));   /* 40 */
p++;                        /* p passa a apontar para v[1] */
printf("%d\n", *p);         /* 20 */
```

O compilador multiplica pelo tamanho do tipo. Daqui sai uma equivalência fundamental:

> `v[i]` é exatamente o mesmo que `*(v + i)`

Os parênteses retos são só uma forma mais legível de escrever aritmética de apontadores. Por isso podes percorrer um vetor de duas maneiras:

```c
for (int i = 0; i < 5; i++) printf("%d ", v[i]);           /* com índice */
for (int *q = v; q < v + 5; q++) printf("%d ", *q);        /* com apontador */
```

Também se pode subtrair dois apontadores para o mesmo vetor: `q - v` dá quantos elementos os separam (a posição).

### Uma diferença importante

Um vetor e um apontador comportam-se de forma parecida, mas **não são a mesma coisa**:

```c
int v[5];
int *p = v;
p++;            /* ✓ p é uma variável, pode mudar */
v++;            /* ✗ v não é uma variável: é o nome de um bloco fixo de memória */
sizeof(v);      /* 20: o vetor inteiro */
sizeof(p);      /* 8: o tamanho de um endereço (em sistemas de 64 bits) */
```

### Vetores passados a funções

Quando passas um vetor a uma função, o que viaja é **o endereço do primeiro elemento**. Por isso:

- a função **pode alterar** os elementos do vetor original (não é uma cópia!);
- dentro da função, `sizeof` já não dá o tamanho do vetor, e é preciso **passar o tamanho** como parâmetro.

```c
void zerar(int v[], int n) {      /* int v[] é o mesmo que int *v */
    for (int i = 0; i < n; i++) v[i] = 0;
}
```

## Apontadores para estruturas

```c
typedef struct { char nome[50]; double media; } Aluno;

Aluno a = {"Ana", 15.4};
Aluno *pa = &a;

printf("%s\n", (*pa).nome);    /* os parênteses são obrigatórios: . tem precedência sobre * */
printf("%s\n", pa->nome);      /* forma abreviada, a que toda a gente usa */
pa->media = 16.0;              /* altera a.media */
```

O operador **`->`** junta o `*` e o `.`: `pa->campo` é o mesmo que `(*pa).campo`. Vais usá-lo sempre que uma função recebe uma estrutura para a alterar:

```c
void subirMedia(Aluno *a, double bonus) {
    a->media += bonus;
    if (a->media > 20) a->media = 20;
}

subirMedia(&turma[3], 0.5);
```

Passar um apontador para uma estrutura grande também é mais **eficiente** do que passá-la por valor: copia-se um endereço (8 bytes) em vez da estrutura inteira.

## Erros comuns

- **Usar um apontador sem o inicializar** (apontador selvagem).
- **Desreferenciar `NULL`**: verifica sempre antes.
- Confundir `p = q` (copia endereço) com `*p = *q` (copia valor).
- `*p++` quando querias `(*p)++`: o primeiro avança o apontador, o segundo incrementa o valor.
- Esquecer o `&` ao chamar uma função que espera um apontador: `troca(a, b)`.
- Declarar `int *a, b;` a pensar que são dois apontadores.
- Devolver o endereço de uma variável local de uma função (deixa de existir quando a função termina; verás na próxima aula).

## Resumo

- Um **apontador** é uma variável que guarda um **endereço**.
- **`&x`** dá o endereço de `x`; **`*p`** acede ao valor apontado por `p`.
- Inicializa com **`NULL`** e verifica antes de usar.
- Para uma função alterar variáveis de quem a chama, passa-lhe **endereços** (é o que faz o `scanf`).
- O nome de um vetor é o endereço do primeiro elemento; **`v[i]` ≡ `*(v + i)`**; `p + 1` avança um elemento.
- Com estruturas, **`p->campo`** ≡ `(*p).campo`.
- **Desenha** sempre caixas e setas.

## Exercícios

### Aquecer

1. Declara um `double x = 3.5` e um apontador `p` para ele. Usa `p` para duplicar o valor de `x` e mostra `x`.
2. O que escreve? `int a = 7; int *p = &a; *p = *p * 2; printf("%d", a);`
3. Qual a diferença entre `int *p = &x;` e `*p = x;`?

### Treinar

4. Faz o traçado e diz o que é escrito:
```c
int x = 1, y = 2, z = 3;
int *p = &x, *q = &y;
*p = *q + z;
q = p;
*q = *q * 10;
p = &z;
*p = x + y;
printf("%d %d %d\n", x, y, z);
```
5. Escreve uma função `void ordenaDois(int *a, int *b)` que garante que, no fim, `*a <= *b`.
6. Percorre uma *string* com um apontador (`char *c`) e conta as vogais, sem usar índices.
7. Escreve `void estatisticas(double v[], int n, double *media, double *desvio)` que calcula a média e o desvio padrão (√(Σ(vᵢ − média)² / n)).

### Desafio

8. Escreve uma função `int *procura(int v[], int n, int x)` que devolve um **apontador** para a primeira ocorrência de `x` em `v`, ou `NULL` se não existir. Usa-a para substituir o valor encontrado por 0.

<details>
<summary>Ver resolução</summary>

**1.**
```c
double x = 3.5;
double *p = &x;
*p = *p * 2;
printf("%.1f\n", x);   /* 7.0 */
```

**2.** `14`.

**3.** `int *p = &x;` **declara** `p` e guarda nele o endereço de `x`. `*p = x;` **copia o valor** de `x` para o sítio para onde `p` já aponta (se `p` não estiver inicializado, é um erro grave).

**4.**

| Instrução | x | y | z | p → | q → |
|---|---|---|---|---|---|
| início | 1 | 2 | 3 | x | y |
| `*p = *q + z` | 5 | 2 | 3 | x | y |
| `q = p` | 5 | 2 | 3 | x | x |
| `*q = *q * 10` | 50 | 2 | 3 | x | x |
| `p = &z` | 50 | 2 | 3 | z | x |
| `*p = x + y` | 50 | 2 | 52 | z | x |

Escreve `50 2 52`.

**5.**
```c
void ordenaDois(int *a, int *b) {
    if (*a > *b) { int t = *a; *a = *b; *b = t; }
}
```

**6.**
```c
int vogais = 0;
for (char *c = s; *c != '\0'; c++)
    if (strchr("aeiouAEIOU", *c)) vogais++;
```

**7.**
```c
void estatisticas(double v[], int n, double *media, double *desvio) {
    double s = 0;
    for (int i = 0; i < n; i++) s += v[i];
    *media = s / n;
    double q = 0;
    for (int i = 0; i < n; i++) q += (v[i] - *media) * (v[i] - *media);
    *desvio = sqrt(q / n);
}
```

**8.**
```c
int *procura(int v[], int n, int x) {
    for (int i = 0; i < n; i++)
        if (v[i] == x) return &v[i];
    return NULL;
}

int *r = procura(v, n, 42);
if (r != NULL) *r = 0;
```
Devolver `&v[i]` é seguro porque `v` pertence a quem chamou a função e continua a existir depois de ela terminar.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre apontadores (é um dos capítulos mais bem explicados do livro).
- O site *Python Tutor* (pythontutor.com) também aceita código C e desenha automaticamente as caixas e setas enquanto o programa corre. É a melhor ferramenta para estudar este tema.
