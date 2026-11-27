# Ficheiros: leitura e escrita

As variáveis desaparecem quando o programa termina. Para guardar dados de forma **persistente** (uma lista de alunos, uma configuração, um registo), escreve-se num **ficheiro**.

## O tipo FILE e o fluxo de trabalho

Trabalhar com ficheiros segue sempre os mesmos três passos:

1. **Abrir** o ficheiro com `fopen`, que devolve um apontador `FILE *`.
2. **Ler ou escrever**.
3. **Fechar** com `fclose`.

```c
FILE *f = fopen("dados.txt", "w");
if (f == NULL) {
    printf("Não foi possível abrir o ficheiro\n");
    return 1;
}
fprintf(f, "Olá ficheiro\n");
fclose(f);
```

**Testa sempre se `fopen` devolveu `NULL`**: acontece quando o ficheiro não existe (em leitura), quando não tens permissões ou quando o caminho está errado.

## Modos de abertura

| Modo | Significado | Se não existir | Se existir |
|---|---|---|---|
| `"r"` | ler | erro (`NULL`) | lê desde o início |
| `"w"` | escrever | cria | **apaga o conteúdo** |
| `"a"` | acrescentar (*append*) | cria | escreve no fim |
| `"r+"` | ler e escrever | erro | mantém o conteúdo |

Para ficheiros binários acrescenta-se `b` (`"rb"`, `"wb"`).

## Escrever em ficheiros de texto

As funções são as que já conheces, com um `f` à frente e o ficheiro como argumento:

```c
fprintf(f, "%d;%s;%.1f\n", a.numero, a.nome, a.media);   /* com formato */
fputs("uma linha\n", f);                                 /* uma string */
fputc('x', f);                                           /* um carácter */
```

## Ler ficheiros de texto

```c
fscanf(f, "%d", &n);                   /* com formato */
fgets(linha, sizeof(linha), f);        /* uma linha inteira */
int c = fgetc(f);                      /* um carácter */
```

### Detetar o fim do ficheiro

As funções de leitura indicam quando já não há mais dados: `fgets` devolve `NULL`, `fgetc` devolve `EOF`, `fscanf` devolve o número de valores lidos (ou `EOF`). Usa esse valor como condição do ciclo:

```c
char linha[200];
FILE *f = fopen("alunos.txt", "r");
if (f == NULL) { perror("alunos.txt"); return 1; }

while (fgets(linha, sizeof(linha), f) != NULL) {
    printf("%s", linha);
}
fclose(f);
```

Evita o padrão `while (!feof(f))`: o `feof` só fica verdadeiro **depois** de uma leitura falhar, e o ciclo acaba por processar a última linha duas vezes.

## Exemplo completo: guardar e carregar uma turma

```c
#include <stdio.h>

typedef struct { int numero; char nome[50]; float media; } Aluno;

int guardar(const char *caminho, const Aluno t[], int n) {
    FILE *f = fopen(caminho, "w");
    if (!f) return 0;
    for (int i = 0; i < n; i++)
        fprintf(f, "%d %s %.2f\n", t[i].numero, t[i].nome, t[i].media);
    fclose(f);
    return 1;
}

int carregar(const char *caminho, Aluno t[], int max) {
    FILE *f = fopen(caminho, "r");
    if (!f) return 0;
    int n = 0;
    while (n < max && fscanf(f, "%d %49s %f", &t[n].numero, t[n].nome, &t[n].media) == 3)
        n++;
    fclose(f);
    return n;
}

int main(void) {
    Aluno t[3] = {{1, "Ana", 14.5}, {2, "Rui", 11}, {3, "Inês", 17.2}};
    guardar("turma.txt", t, 3);

    Aluno lidos[100];
    int n = carregar("turma.txt", lidos, 100);
    for (int i = 0; i < n; i++) printf("%s: %.1f\n", lidos[i].nome, lidos[i].media);
    return 0;
}
```

O `fscanf(...) == 3` garante que a linha tinha os três campos esperados; uma linha mal formada termina a leitura em vez de produzir dados errados.

## Ficheiros binários (nota)

`fwrite` e `fread` escrevem e leem blocos de memória diretamente, por exemplo um vetor de estruturas inteiro:

```c
fwrite(t, sizeof(Aluno), n, f);
fread(t, sizeof(Aluno), n, f);
```

São mais rápidos, mas o ficheiro não é legível num editor de texto.

## Exercícios

1. Escreve um programa que pede frases ao utilizador e as acrescenta a `diario.txt` até ele escrever `fim`.
2. Lê um ficheiro de texto e mostra quantas linhas, palavras e caracteres tem.
3. Lê um ficheiro com um número real por linha e escreve noutro ficheiro só os valores positivos.

<details>
<summary>Ver resolução</summary>

**1.**
```c
char frase[200];
FILE *f = fopen("diario.txt", "a");
if (!f) return 1;
while (1) {
    printf("> ");
    fgets(frase, sizeof(frase), stdin);
    if (strncmp(frase, "fim", 3) == 0) break;
    fputs(frase, f);
}
fclose(f);
```

**3.**
```c
FILE *in = fopen("valores.txt", "r"), *out = fopen("positivos.txt", "w");
float x;
if (!in || !out) return 1;
while (fscanf(in, "%f", &x) == 1)
    if (x > 0) fprintf(out, "%g\n", x);
fclose(in);
fclose(out);
```

</details>
