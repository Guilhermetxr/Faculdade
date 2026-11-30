# Ficheiros: leitura e escrita

> **No fim desta aula consegues:**
> - explicar a diferença entre a memória (RAM) e o armazenamento persistente;
> - abrir, usar e fechar ficheiros com `fopen` / `fclose`, verificando erros;
> - escolher o modo de abertura certo (`"r"`, `"w"`, `"a"` e variantes);
> - escrever com `fprintf` / `fputs` e ler com `fscanf` / `fgets`, detetando o fim do ficheiro;
> - guardar e carregar um vetor de estruturas em formato de texto (CSV);
> - conhecer os ficheiros binários (`fwrite` / `fread`).

## Porque precisamos de ficheiros

Todos os programas que escreveste até agora têm um problema: **quando terminam, os dados desaparecem**. As variáveis vivem na memória RAM, que é rápida mas **volátil**: perde tudo quando o programa fecha ou o computador desliga. A agenda de contactos da aula de estruturas é inútil se tiveres de escrever os contactos todos de cada vez que a abres.

Um **ficheiro** guarda dados no disco (ou SSD, ou *pen*), que é mais lento mas **persistente**. É assim que os programas "se lembram" das coisas entre execuções: documentos, configurações, jogos guardados, bases de dados.

| | Memória (RAM) | Ficheiro (disco) |
|---|---|---|
| Velocidade | Muito rápida | Mais lenta |
| Duração | Até o programa terminar | Permanente |
| Acesso em C | Variáveis | Funções de `stdio.h` |

### Texto e binário

Há dois grandes tipos de ficheiro:

- **Texto**: contém caracteres legíveis, organizados em linhas. Abre-se em qualquer editor (`.txt`, `.csv`, `.c`, `.html`). O número 1234 ocupa 4 bytes, um por algarismo.
- **Binário**: contém os bytes tal como estão na memória. Não se lê num editor (`.jpg`, `.exe`, `.mp3`). O `int` 1234 ocupa 4 bytes, mas são os bytes do número em binário.

Nesta UC trabalhas sobretudo com **ficheiros de texto**: são fáceis de verificar (abres no editor e vês se está certo) e de corrigir à mão.

## O tipo `FILE` e o fluxo de trabalho

Em C, um ficheiro manipula-se através de um apontador para uma estrutura `FILE` (definida em `stdio.h`), que guarda tudo o que o sistema precisa de saber: que ficheiro é, em que posição se vai, o *buffer*… Nunca acedes aos campos dessa estrutura; só passas o apontador às funções.

O trabalho com ficheiros segue sempre **três passos**:

1. **Abrir** com `fopen`, que devolve um `FILE *` (ou `NULL` se falhar).
2. **Ler ou escrever** com as funções de ficheiro.
3. **Fechar** com `fclose`.

```c
#include <stdio.h>

int main(void) {
    FILE *f = fopen("notas.txt", "w");        /* 1. abrir para escrita */
    if (f == NULL) {                          /*    verificar SEMPRE */
        printf("Erro ao abrir o ficheiro.\n");
        return 1;
    }
    fprintf(f, "Ana 15.5\n");                 /* 2. escrever */
    fprintf(f, "Rui 12.0\n");
    fclose(f);                                /* 3. fechar */
    return 0;
}
```

### Porque é que se verifica o `NULL`

O `fopen` pode falhar por muitas razões: o ficheiro não existe (ao ler), a pasta não existe, não há permissões, o disco está cheio. Quando falha, devolve `NULL`, e usar esse `NULL` num `fprintf` rebenta o programa. **Verifica sempre.**

Uma forma de mostrar a razão do erro é a função `perror`:

```c
if (f == NULL) {
    perror("notas.txt");      /* ex.: notas.txt: No such file or directory */
    return 1;
}
```

### Porque é que se fecha

As escritas não vão diretamente para o disco: acumulam-se num *buffer* na memória e são escritas em blocos (é muito mais rápido). O `fclose` **despeja o que falta** e liberta o ficheiro. Se o programa terminar sem fechar, ou rebentar a meio, podes perder as últimas escritas. Além disso, há um limite de ficheiros abertos ao mesmo tempo.

### Onde fica o ficheiro?

Um nome simples como `"notas.txt"` é relativo à **pasta de trabalho** do programa: normalmente a pasta de onde o executas no terminal. Nos IDEs, pode ser a pasta do projeto ou a do executável, o que confunde muita gente ("o ficheiro não aparece!"). Podes também usar caminhos: `"dados/notas.txt"` ou caminhos absolutos.

## Modos de abertura

| Modo | Significado | Se o ficheiro não existe | Se já existe |
|---|---|---|---|
| `"r"` | Ler (*read*) | **Erro** (`NULL`) | Lê desde o início |
| `"w"` | Escrever (*write*) | Cria | **Apaga o conteúdo!** |
| `"a"` | Acrescentar (*append*) | Cria | Escreve no fim, mantendo o que havia |
| `"r+"` | Ler e escrever | Erro | Mantém o conteúdo |
| `"w+"` | Ler e escrever | Cria | Apaga o conteúdo |
| `"a+"` | Ler e acrescentar | Cria | Mantém; escreve no fim |

Acrescenta **`b`** para ficheiros binários: `"rb"`, `"wb"`, `"ab"`.

O erro mais destrutivo é abrir com `"w"` um ficheiro que querias **acrescentar**: perdes tudo o que lá estava, sem aviso. Pensa sempre: quero **substituir** (`"w"`) ou **juntar** (`"a"`)?

## Escrever em ficheiros de texto

| Função | Equivalente no ecrã | Faz |
|---|---|---|
| `fprintf(f, formato, …)` | `printf` | Escreve com formatação |
| `fputs(s, f)` | `puts` (sem `\n` automático) | Escreve uma *string* |
| `fputc(c, f)` | `putchar` | Escreve um carácter |

São exatamente as funções que já conheces, com o ficheiro como parâmetro extra. Na verdade, o ecrã e o teclado também são "ficheiros" que estão sempre abertos: `stdout` (saída) e `stdin` (entrada). Por isso `printf("olá")` é o mesmo que `fprintf(stdout, "olá")`, e é por isso que usavas `fgets(s, n, stdin)`.

### Exemplo: registo de acessos (modo `"a"`)

```c
#include <stdio.h>
#include <time.h>

void registar(const char msg[]) {
    FILE *f = fopen("registo.log", "a");     /* acrescenta: não apaga o histórico */
    if (f == NULL) return;
    time_t t = time(NULL);
    fprintf(f, "%ld %s\n", (long) t, msg);
    fclose(f);
}
```

Cada execução acrescenta uma linha. É assim que funcionam os ficheiros de *log* dos servidores que vais administrar no 2.º ano.

## Ler ficheiros de texto

| Função | Equivalente | Lê |
|---|---|---|
| `fscanf(f, formato, …)` | `scanf` | Valores formatados |
| `fgets(s, n, f)` | `fgets(s, n, stdin)` | Uma linha |
| `fgetc(f)` | `getchar` | Um carácter |

### Detetar o fim do ficheiro

Ao ler, não sabes quantos dados há. Cada função de leitura **avisa quando chega ao fim**, e é esse aviso que deve controlar o ciclo:

| Função | Devolve no fim (ou erro) |
|---|---|
| `fscanf` | `EOF` (ou menos valores do que pedidos) |
| `fgets` | `NULL` |
| `fgetc` | `EOF` |

```c
/* ler pares "nome nota" até ao fim */
char nome[50];
double nota;
while (fscanf(f, "%49s %lf", nome, &nota) == 2) {
    printf("%s tem %.1f\n", nome, nota);
}
```

O `fscanf` devolve **quantos valores leu com sucesso**. Comparar com `== 2` termina o ciclo tanto no fim do ficheiro como numa linha mal formatada, o que é mais seguro do que comparar com `EOF`.

```c
/* ler linha a linha */
char linha[200];
while (fgets(linha, sizeof(linha), f) != NULL) {
    linha[strcspn(linha, "\n")] = '\0';
    printf("[%s]\n", linha);
}

/* ler carácter a carácter: contar linhas */
int c, linhas = 0;
while ((c = fgetc(f)) != EOF) {
    if (c == '\n') linhas++;
}
```

Repara que `c` é `int` e não `char`: o `EOF` é um valor especial (normalmente −1) que tem de ser distinguível de todos os caracteres possíveis.

### A armadilha do `feof`

É muito comum ver isto:

```c
while (!feof(f)) {                          /* ✗ */
    fscanf(f, "%49s %lf", nome, &nota);
    printf("%s %.1f\n", nome, nota);
}
```

O problema: `feof` só fica verdadeiro **depois** de uma leitura falhar por ter chegado ao fim. Na última volta, o `fscanf` falha, mas o `printf` executa na mesma, e a última linha aparece **duas vezes**. Controla o ciclo pelo **resultado da leitura**, como nos exemplos anteriores.

## Ficheiros CSV

Um formato de texto muito usado para tabelas é o **CSV** (*comma-separated values*): uma linha por registo, campos separados por um carácter (vírgula ou, em Portugal, muitas vezes ponto e vírgula, porque a vírgula é o separador decimal).

```
numero;nome;media
1234;Ana Silva;15.4
1235;Rui Costa;11.0
```

Abre-se diretamente no Excel ou no LibreOffice Calc, o que o torna ótimo para trocar dados entre programas. Para ler campos com espaços (como "Ana Silva"), usa-se o especificador `%[^;]`, que lê **tudo até ao próximo `;`**:

```c
fscanf(f, "%d;%49[^;];%lf\n", &a.numero, a.nome, &a.media)
```

## Exemplo completo: guardar e carregar uma turma

```c
#include <stdio.h>
#define MAX 100

typedef struct {
    int numero;
    char nome[50];
    double media;
} Aluno;

int guardar(const char ficheiro[], const Aluno t[], int n) {
    FILE *f = fopen(ficheiro, "w");
    if (f == NULL) return 0;
    fprintf(f, "numero;nome;media\n");                 /* cabeçalho */
    for (int i = 0; i < n; i++)
        fprintf(f, "%d;%s;%.2f\n", t[i].numero, t[i].nome, t[i].media);
    fclose(f);
    return 1;
}

int carregar(const char ficheiro[], Aluno t[], int max) {
    FILE *f = fopen(ficheiro, "r");
    if (f == NULL) return 0;                           /* ainda não existe: turma vazia */
    char cab[100];
    fgets(cab, sizeof(cab), f);                        /* salta o cabeçalho */
    int n = 0;
    while (n < max &&
           fscanf(f, "%d;%49[^;];%lf\n", &t[n].numero, t[n].nome, &t[n].media) == 3) {
        n++;
    }
    fclose(f);
    return n;
}

int main(void) {
    Aluno turma[MAX];
    int n = carregar("turma.csv", turma, MAX);
    printf("Carregados %d alunos.\n", n);

    /* … menu para adicionar, alterar, listar … */
    if (n < MAX) {
        printf("Novo aluno (número nome média): ");
        scanf("%d %49s %lf", &turma[n].numero, turma[n].nome, &turma[n].media);
        n++;
    }

    if (!guardar("turma.csv", turma, n)) printf("Erro ao guardar!\n");
    return 0;
}
```

O padrão é universal: **carregar tudo para memória no início, trabalhar com o vetor, guardar tudo no fim**. Corre o programa várias vezes: a turma vai crescendo, porque cada execução começa com os dados da anterior. Abre o `turma.csv` no LibreOffice e vês a tabela.

Repara em três decisões:

- `carregar` devolve 0 alunos (e não um erro) se o ficheiro ainda não existir: é a primeira execução.
- `guardar` usa `"w"`: como escreve **toda** a turma, quer substituir a versão anterior.
- As funções recebem o nome do ficheiro como parâmetro, por isso servem para qualquer turma.

## Ficheiros binários

Para guardar estruturas tal como estão na memória, sem converter para texto, usam-se `fwrite` e `fread`:

```c
/* guardar o vetor inteiro de uma vez */
FILE *f = fopen("turma.dat", "wb");
fwrite(&n, sizeof(int), 1, f);              /* primeiro, quantos são */
fwrite(turma, sizeof(Aluno), n, f);         /* depois, os n alunos */
fclose(f);

/* carregar */
f = fopen("turma.dat", "rb");
fread(&n, sizeof(int), 1, f);
fread(turma, sizeof(Aluno), n, f);
fclose(f);
```

Os parâmetros são: o endereço dos dados, o tamanho de cada elemento, quantos elementos e o ficheiro. Ambas devolvem **quantos elementos** conseguiram escrever ou ler.

| | Texto | Binário |
|---|---|---|
| Legível num editor | Sim | Não |
| Código | Mais longo (formatar, separar campos) | Muito curto |
| Tamanho | Maior (números como texto) | Menor |
| Portável entre sistemas | Sim | Nem sempre (tamanhos e ordem dos bytes podem mudar) |
| Acesso direto ao registo *k* | Não (linhas de tamanho variável) | Sim, com `fseek` |

Nos binários, como todos os registos têm o mesmo tamanho, podes saltar diretamente para o registo *k* com `fseek(f, k * sizeof(Aluno), SEEK_SET)` sem ler os anteriores. É o princípio básico de como as bases de dados guardam tabelas em disco.

## Erros comuns

- **Não verificar o `NULL`** depois do `fopen`.
- **Abrir com `"w"`** quando se queria acrescentar ou ler: apaga tudo.
- **Esquecer o `fclose`**: dados perdidos.
- Ciclo controlado por **`while (!feof(f))`**: a última linha aparece duas vezes.
- Ler com `%s` campos com espaços (usa `fgets` ou `%[^;]`).
- Guardar `char` em vez de `int` o resultado de `fgetc` (não deteta o `EOF`).
- Ficheiro "que não aparece": está noutra pasta de trabalho.
- Ler com um formato diferente do que se usou para escrever.

## Resumo

- A RAM é **volátil**; os ficheiros são **persistentes**.
- Fluxo: **`fopen` → verificar `NULL` → ler/escrever → `fclose`**.
- Modos: `"r"` ler (tem de existir), **`"w"` apaga**, `"a"` acrescenta; `b` para binário.
- Escrever: `fprintf`, `fputs`, `fputc`. Ler: `fscanf`, `fgets`, `fgetc`.
- Controla os ciclos de leitura pelo **valor devolvido** (`== n`, `!= NULL`, `!= EOF`), não por `feof`.
- Padrão: **carregar no início, trabalhar em memória, guardar no fim**.
- Binários: `fwrite` / `fread`, compactos e com acesso direto, mas não legíveis.

## Exercícios

### Aquecer

1. Escreve num ficheiro `tabuada.txt` a tabuada do 7. Abre-o num editor e confirma.
2. Lê o ficheiro do exercício anterior e mostra-o no ecrã linha a linha.
3. Conta quantos caracteres, quantas linhas e quantas palavras tem um ficheiro de texto (como o comando `wc` do Linux).

### Treinar

4. Um ficheiro `temperaturas.txt` tem uma temperatura por linha. Mostra a média, a máxima e a mínima, sem saber à partida quantas são.
5. Copia um ficheiro para outro, convertendo todas as letras em maiúsculas.
6. Um diário: o programa pede uma frase e acrescenta-a, com a data, a `diario.txt`. Com a opção `ver`, mostra o diário todo.
7. Acrescenta à agenda de contactos (aulas 9 e 13) as funções `carregar` e `guardar` em CSV, para os contactos persistirem entre execuções.

### Desafio

8. Lê `turma.csv` (formato do exemplo) e gera `pauta.txt`, uma pauta formatada como tabela, ordenada por média decrescente, com a situação de cada aluno ("Aprovado" / "Reprovado") e, no fim, a média da turma e a taxa de aprovação.
9. Guarda a turma num ficheiro binário e escreve uma função que lê **só** o aluno na posição *k* usando `fseek`, sem ler os anteriores.

<details>
<summary>Ver resolução</summary>

**1.**
```c
FILE *f = fopen("tabuada.txt", "w");
if (f == NULL) return 1;
for (int i = 1; i <= 10; i++) fprintf(f, "7 x %2d = %2d\n", i, 7 * i);
fclose(f);
```

**3.**
```c
int c, car = 0, lin = 0, pal = 0, dentro = 0;
while ((c = fgetc(f)) != EOF) {
    car++;
    if (c == '\n') lin++;
    if (isspace(c)) dentro = 0;
    else if (!dentro) { dentro = 1; pal++; }
}
```
O contador de palavras é o da aula de *strings*, agora a ler de um ficheiro.

**4.**
```c
double t, soma = 0, max, min;
int n = 0;
while (fscanf(f, "%lf", &t) == 1) {
    if (n == 0) max = min = t;
    if (t > max) max = t;
    if (t < min) min = t;
    soma += t;
    n++;
}
if (n > 0) printf("Média %.1f, máx %.1f, mín %.1f\n", soma / n, max, min);
```

**5.**
```c
FILE *in = fopen("origem.txt", "r"), *out = fopen("destino.txt", "w");
if (in == NULL || out == NULL) return 1;
int c;
while ((c = fgetc(in)) != EOF) fputc(toupper(c), out);
fclose(in);
fclose(out);
```

**8.** Junta tudo o que aprendeste: `carregar` do exemplo, a ordenação bolha por média (aula 10) e `fprintf` com larguras para a tabela (aula 9). Para a taxa de aprovação: `100.0 * aprovados / n`.

**9.**
```c
int lerAluno(const char fich[], int k, Aluno *a) {
    FILE *f = fopen(fich, "rb");
    if (f == NULL) return 0;
    fseek(f, sizeof(int) + k * sizeof(Aluno), SEEK_SET);   /* salta o n e os k primeiros */
    int ok = fread(a, sizeof(Aluno), 1, f) == 1;
    fclose(f);
    return ok;
}
```

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo sobre ficheiros.
- Com esta aula, tens todas as peças para um trabalho prático completo: estruturas para os dados, vetores para as coleções, funções para organizar, bibliotecas para separar módulos e ficheiros para persistir. Um bom projeto de treino: um gestor de despesas pessoais, com categorias, totais por mês e gravação em CSV.
