# Strings

> **No fim desta aula consegues:**
> - explicar como o C guarda texto (vetor de `char` terminado em `'\0'`);
> - ler texto com segurança com `scanf("%Ns")` e `fgets`, e tratar o `'\n'` que sobra;
> - percorrer uma *string* carácter a carácter até ao terminador;
> - usar as funções de `string.h` (`strlen`, `strcpy`, `strcat`, `strcmp`…) e de `ctype.h`;
> - evitar os erros clássicos: comparar com `==`, atribuir com `=` e esquecer o espaço do `'\0'`.

## Texto em C: um vetor de caracteres

Muitas linguagens têm um tipo próprio para texto. O C não: uma ***string*** é simplesmente um **vetor de `char` terminado pelo carácter nulo `'\0'`** (o carácter com código 0).

```c
char nome[10] = "Ana";
```

<figure>
<svg viewBox="0 0 540 120" role="img" aria-label="Vetor nome de 10 posições: A, n, a, barra zero, e seis posições não usadas">
<g font-size="15" text-anchor="middle">
<rect class="d" x="20" y="30" width="50" height="44"/><text x="45" y="58">'A'</text>
<rect class="d" x="70" y="30" width="50" height="44"/><text x="95" y="58">'n'</text>
<rect class="d" x="120" y="30" width="50" height="44"/><text x="145" y="58">'a'</text>
<rect class="d" x="170" y="30" width="50" height="44" style="stroke-width: 2.5"/><text x="195" y="58">'\0'</text>
<rect class="f" x="220" y="30" width="50" height="44"/><rect class="f" x="270" y="30" width="50" height="44"/><rect class="f" x="320" y="30" width="50" height="44"/><rect class="f" x="370" y="30" width="50" height="44"/><rect class="f" x="420" y="30" width="50" height="44"/><rect class="f" x="470" y="30" width="50" height="44"/>
</g>
<g class="r" text-anchor="middle"><text x="45" y="22">[0]</text><text x="95" y="22">[1]</text><text x="145" y="22">[2]</text><text x="195" y="22">[3]</text><text x="245" y="22">[4]</text><text x="495" y="22">[9]</text></g>
<text x="270" y="105" text-anchor="middle" class="r">10 bytes reservados · strlen(nome) = 3 · o '\0' marca o fim</text>
</svg>
<figcaption>"Ana" ocupa 4 posições: as três letras e o terminador.</figcaption>
</figure>

O `'\0'` é o que permite às funções saberem **onde acaba o texto**. O vetor tem 10 posições, mas o texto só tem 3 letras; tudo o que está depois do `'\0'` é ignorado.

Consequência fundamental: **uma *string* de *n* letras precisa de *n* + 1 posições**. Para guardar um nome com até 50 letras, declara `char nome[51]`.

### Aspas e plicas

| Escrita | O que é | Tamanho |
|---|---|---|
| `'A'` | um carácter (um número: 65) | 1 byte |
| `"A"` | uma *string*: `'A'` seguido de `'\0'` | 2 bytes |
| `""` | a *string* vazia: só `'\0'` | 1 byte |

### Inicialização

```c
char a[10] = "Ana";                    /* forma habitual */
char b[] = "Mirandela";                /* tamanho deduzido: 10 (9 letras + '\0') */
char c[4] = {'A', 'n', 'a', '\0'};     /* equivalente a "Ana", mais trabalhoso */
char d[3] = "Ana";                     /* ✗ sem espaço para '\0': não é uma string válida */
```

### Não se atribui com `=`

```c
char nome[20];
nome = "Ana";        /* ✗ erro de compilação: um vetor não se atribui */
strcpy(nome, "Ana"); /* ✓ copia carácter a carácter */
```

O `=` só funciona **na declaração** (é uma inicialização, não uma atribuição). Depois disso, usa-se `strcpy`, da biblioteca `string.h`.

## Ler e escrever *strings*

### Escrever

```c
printf("Olá, %s!\n", nome);    /* %s escreve até encontrar '\0' */
puts(nome);                    /* escreve e muda de linha */
printf("[%-10s]\n", nome);     /* [Ana       ]: alinhado à esquerda em 10 posições */
```

### Ler uma palavra com `scanf`

```c
char nome[20];
scanf("%19s", nome);     /* sem & : o nome de um vetor já é um endereço */
```

Dois pormenores:

- **Não há `&`**. O nome de um vetor já representa o endereço do seu primeiro elemento (vais perceber porquê na aula de apontadores).
- O **`%19s`** limita a leitura a 19 caracteres, deixando espaço para o `'\0'`. Sem o limite, um utilizador que escreva 30 letras escreve fora do vetor. É uma das falhas de segurança mais antigas que existem (*buffer overflow*).

E uma limitação: o `%s` **para no primeiro espaço**. Se escreveres "Ana Silva", só lê "Ana" (e o "Silva" fica no *buffer* à espera da próxima leitura).

### Ler uma linha inteira com `fgets`

```c
char frase[100];
fgets(frase, sizeof(frase), stdin);
```

O `fgets` lê **até ao fim da linha** (incluindo espaços), no máximo `sizeof(frase) − 1` caracteres, e põe o `'\0'`. É a forma segura e recomendada de ler texto. Tem uma particularidade: **guarda o `'\n'`** do Enter, se couber. Para o tirar:

```c
frase[strcspn(frase, "\n")] = '\0';
```

(`strcspn` devolve a posição do primeiro `'\n'`; se não houver, devolve o comprimento, e a linha substitui o `'\0'` por outro `'\0'`, sem estragar nada.)

### Misturar `scanf` e `fgets`

Um clássico que faz perder horas:

```c
int idade;
char nome[50];
scanf("%d", &idade);                 /* lê 25, deixa '\n' no buffer */
fgets(nome, sizeof(nome), stdin);    /* lê logo esse '\n': nome fica vazio! */
```

O `scanf("%d")` deixa o Enter no *buffer*, e o `fgets` encontra-o logo e termina. Solução: limpar o resto da linha depois do `scanf`:

```c
scanf("%d", &idade);
while (getchar() != '\n');           /* descarta tudo até ao fim da linha */
fgets(nome, sizeof(nome), stdin);
```

Ou usar só `fgets` para tudo e converter os números com `sscanf` ou `atoi`, o que muitos programadores preferem.

## Percorrer uma *string*

Como não sabes à partida o comprimento, o ciclo para no `'\0'`:

```c
int vogais = 0;
for (int i = 0; s[i] != '\0'; i++) {
    char c = s[i];
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vogais++;
}
```

É comum ver a condição escrita só como `s[i]`, porque `'\0'` vale 0, que é falso: `for (int i = 0; s[i]; i++)`.

### Exemplo: calcular o comprimento à mão

```c
int comprimento(char s[]) {
    int n = 0;
    while (s[n] != '\0') n++;
    return n;
}
```

É exatamente o que a função `strlen` faz. Fazê-lo à mão uma vez ajuda a perceber que o comprimento de uma *string* **não está guardado em lado nenhum**: é preciso contar até ao `'\0'` cada vez.

## A biblioteca `string.h`

```c
#include <string.h>
```

| Função | O que faz | Exemplo |
|---|---|---|
| `strlen(s)` | Comprimento (sem o `'\0'`) | `strlen("Ana")` → 3 |
| `strcpy(dest, orig)` | Copia `orig` para `dest` | `strcpy(nome, "Rui")` |
| `strncpy(dest, orig, n)` | Copia no máximo `n` caracteres | |
| `strcat(dest, orig)` | Junta `orig` ao fim de `dest` | `"Ana"` + `" Silva"` |
| `strncat(dest, orig, n)` | Junta no máximo `n` caracteres | |
| `strcmp(a, b)` | Compara: `0` se iguais, `< 0` se `a` vem antes, `> 0` se vem depois | `strcmp("ana", "rui")` < 0 |
| `strchr(s, c)` | Procura o carácter `c` em `s` | |
| `strstr(s, sub)` | Procura a *string* `sub` em `s` | |

### `strcpy` e `strcat`: o destino tem de ter espaço

Nenhuma destas funções sabe o tamanho do vetor de destino. Se não couber, escrevem para lá do fim:

```c
char nome[10] = "Ana";
strcat(nome, " Margarida Silva");   /* ✗ precisa de 20 posições, só há 10 */
```

Antes de copiar ou juntar, garante que `strlen(dest) + strlen(orig) + 1 <= tamanho`, ou usa as versões com `n`.

### Comparar: `strcmp`, nunca `==`

```c
if (resposta == "sim")             /* ✗ compara ENDEREÇOS: quase sempre falso */
if (strcmp(resposta, "sim") == 0)  /* ✓ compara o conteúdo */
```

O `strcmp` compara carácter a carácter pelos códigos ASCII e serve também para **ordenar** alfabeticamente:

```c
strcmp("Ana", "Rui")    /* < 0: "Ana" vem antes */
strcmp("rui", "Rui")    /* > 0: as minúsculas (97+) vêm depois das maiúsculas (65+) */
strcmp("Ana", "Ana")    /* 0 */
```

Atenção ao segundo caso: para o `strcmp`, "rui" e "Rui" são diferentes, e todas as maiúsculas vêm antes de todas as minúsculas. Para comparar sem distinguir, converte primeiro tudo para minúsculas.

## A biblioteca `ctype.h`

Funções para classificar e converter **um carácter**:

| Função | Verdadeiro se `c` for… |
|---|---|
| `isalpha(c)` | uma letra |
| `isdigit(c)` | um algarismo |
| `isalnum(c)` | letra ou algarismo |
| `isspace(c)` | espaço, tabulação ou mudança de linha |
| `isupper(c)` / `islower(c)` | maiúscula / minúscula |
| `ispunct(c)` | pontuação |

| Função | Devolve |
|---|---|
| `toupper(c)` | `c` em maiúscula (se for letra) |
| `tolower(c)` | `c` em minúscula |

```c
#include <ctype.h>

for (int i = 0; s[i]; i++) s[i] = toupper(s[i]);   /* "ola" → "OLA" */
```

Uma nota sobre acentos: estas funções e o `char` simples só tratam bem os caracteres ASCII (sem acentos). Letras como "ã" ou "ç" ocupam mais do que um byte em UTF-8, e `toupper` não as converte. Nos exercícios desta UC, trabalha sem acentos para evitar surpresas.

## Exemplos resolvidos

### Exemplo 1: palíndromo

Uma palavra é palíndromo se se lê igual nos dois sentidos ("radar", "ovo").

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char p[50];
    printf("Palavra: ");
    scanf("%49s", p);

    int n = strlen(p);
    int ok = 1;
    for (int i = 0; i < n / 2; i++) {
        if (p[i] != p[n - 1 - i]) {
            ok = 0;
            break;
        }
    }
    printf("%s %s palíndromo\n", p, ok ? "é" : "não é");
    return 0;
}
```

É o mesmo padrão do "inverter um vetor": comparar `i` com `n − 1 − i` até ao meio.

### Exemplo 2: contar palavras numa frase

Uma palavra começa sempre que encontramos uma letra **depois** de um espaço (ou no início).

```c
char frase[200];
fgets(frase, sizeof(frase), stdin);

int palavras = 0, dentro = 0;
for (int i = 0; frase[i]; i++) {
    if (isspace(frase[i])) {
        dentro = 0;
    } else if (!dentro) {
        dentro = 1;
        palavras++;
    }
}
printf("%d palavras\n", palavras);
```

A variável `dentro` guarda um **estado** (estou dentro de uma palavra ou não?). Isto funciona mesmo com vários espaços seguidos, coisa que "contar espaços e somar 1" não aguenta.

### Exemplo 3: iniciais de um nome

"Ana Margarida Silva" → "A.M.S."

```c
char nome[100], ini[20];
int k = 0;
fgets(nome, sizeof(nome), stdin);
for (int i = 0; nome[i]; i++) {
    if (isalpha(nome[i]) && (i == 0 || nome[i - 1] == ' ')) {
        ini[k++] = toupper(nome[i]);
        ini[k++] = '.';
    }
}
ini[k] = '\0';            /* não esquecer o terminador! */
printf("%s\n", ini);
```

Quando constróis uma *string* carácter a carácter, és tu que tens de pôr o `'\0'` no fim. Esquecê-lo faz o `printf` continuar a escrever lixo até encontrar, por acaso, um zero na memória.

### Vetores de *strings*

Uma lista de nomes é uma **matriz de `char`**: cada linha é uma *string*.

```c
char nomes[3][20] = {"Ana", "Rui", "Beatriz"};
for (int i = 0; i < 3; i++) printf("%s\n", nomes[i]);
strcpy(nomes[1], "Tiago");     /* nomes[i] é uma string normal */
```

## Erros comuns

- Esquecer o espaço para o `'\0'` (`char s[3] = "Ana"`).
- Atribuir com `=` em vez de `strcpy`.
- Comparar com `==` em vez de `strcmp`.
- Pôr `&` antes de uma *string* no `scanf` (funciona por acaso, mas está conceptualmente errado).
- Ler sem limite: `scanf("%s")` em vez de `scanf("%19s")`.
- Esquecer o `'\n'` que o `fgets` guarda, ou o que o `scanf` deixa no *buffer*.
- Construir uma *string* à mão sem pôr o `'\0'` no fim.

## Resumo

- Uma ***string*** é um vetor de `char` terminado em **`'\0'`**; *n* letras precisam de *n* + 1 posições.
- `"A"` é uma *string* (2 bytes); `'A'` é um carácter.
- Lê palavras com `scanf("%19s", s)` (sem `&`, com limite) e linhas com **`fgets`** (e retira o `'\n'`).
- Percorre com `for (i = 0; s[i] != '\0'; i++)`.
- `string.h`: `strlen`, `strcpy`, `strcat`, **`strcmp`** (0 = iguais); o destino tem de ter espaço.
- `ctype.h`: `isalpha`, `isdigit`, `isspace`, `toupper`, `tolower`.

## Exercícios

### Aquecer

1. Quantos bytes ocupam `"Mirandela"` e `'M'`?
2. Lê um nome e mostra quantas letras tem, sem usar `strlen`.
3. O que escreve `printf("%d\n", strcmp("abc", "abd") < 0);`?

### Treinar

4. Lê uma frase com `fgets` e mostra-a com todas as letras em maiúsculas e quantos algarismos contém.
5. Lê duas palavras e mostra-as por ordem alfabética.
6. Lê uma frase e substitui todos os espaços por `_`.
7. Lê uma palavra e mostra-a invertida, construindo uma nova *string* (não basta escrever ao contrário).

### Desafio

8. Verifica se uma frase é palíndromo **ignorando espaços e maiúsculas** ("Anotaram a data da maratona").
9. Cifra de César: lê uma frase e um deslocamento `k` e substitui cada letra pela que está `k` posições à frente no alfabeto, dando a volta de `z` para `a` (com k = 3: "ola" → "rod"). Mantém os outros caracteres.

<details>
<summary>Ver resolução</summary>

**1.** `"Mirandela"` ocupa 10 bytes (9 letras + `'\0'`); `'M'` ocupa 1.

**2.**
```c
int n = 0;
while (nome[n] != '\0') n++;
```

**3.** `1`: os dois primeiros caracteres são iguais, e `'c'` (99) é menor que `'d'` (100).

**4.**
```c
int alg = 0;
for (int i = 0; s[i]; i++) {
    if (isdigit(s[i])) alg++;
    s[i] = toupper(s[i]);
}
printf("%s%d algarismos\n", s, alg);   /* s ainda tem o '\n' do fgets */
```

**5.**
```c
if (strcmp(a, b) <= 0) printf("%s %s\n", a, b);
else printf("%s %s\n", b, a);
```

**7.**
```c
int n = strlen(p);
char inv[50];
for (int i = 0; i < n; i++) inv[i] = p[n - 1 - i];
inv[n] = '\0';
```

**8.** Primeiro constrói uma versão "limpa" só com letras minúsculas; depois aplica o teste do palíndromo:
```c
char limpa[200];
int k = 0;
for (int i = 0; s[i]; i++)
    if (isalpha(s[i])) limpa[k++] = tolower(s[i]);
limpa[k] = '\0';
int ok = 1;
for (int i = 0; i < k / 2; i++)
    if (limpa[i] != limpa[k - 1 - i]) { ok = 0; break; }
```
Dividir o problema em dois (limpar e depois testar) é a decomposição da primeira aula em ação.

**9.**
```c
for (int i = 0; s[i]; i++) {
    if (islower(s[i])) s[i] = 'a' + (s[i] - 'a' + k) % 26;
    else if (isupper(s[i])) s[i] = 'A' + (s[i] - 'A' + k) % 26;
}
```
`s[i] - 'a'` converte a letra em 0 a 25; somas `k`; o `% 26` dá a volta; somar `'a'` converte de novo em letra.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre *strings*.
- Lê sobre *buffer overflow*: o famoso *Morris worm* de 1988 explorava precisamente uma leitura de *string* sem limite numa função chamada `gets`, que entretanto foi retirada da linguagem.
