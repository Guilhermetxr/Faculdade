# Strings

Em C não existe um tipo `string`. Uma **string** é um vetor de `char` terminado pelo carácter nulo `'\0'`, que marca onde o texto acaba.

```c
char nome[10] = "Ana";
```

Em memória:

| índice | 0 | 1 | 2 | 3 | 4 … 9 |
|---|---|---|---|---|---|
| valor | `'A'` | `'n'` | `'a'` | `'\0'` | (lixo) |

Um vetor de 10 `char` guarda no máximo **9 caracteres** úteis, porque um lugar fica para o `'\0'`.

Atenção à diferença entre aspas: `'A'` é **um carácter**; `"A"` é **uma string** com dois bytes (`'A'` e `'\0'`).

## Ler e escrever strings

```c
char nome[50];
printf("Nome: ");
scanf("%49s", nome);     /* sem & : o nome do vetor já é um endereço */
printf("Olá, %s!\n", nome);
```

O `scanf` com `%s` pára no primeiro espaço: "Ana Silva" fica só "Ana". Para ler uma linha inteira usa `fgets`:

```c
fgets(nome, sizeof(nome), stdin);
nome[strcspn(nome, "\n")] = '\0';   /* retira o \n que o fgets guarda */
```

O `%49s` limita a leitura a 49 caracteres e evita escrever fora do vetor. Nunca uses `gets`: foi removida da linguagem por ser insegura.

## Percorrer uma string

Como o tamanho real é marcado pelo `'\0'`, o ciclo pára aí:

```c
int vogais = 0;
for (int i = 0; nome[i] != '\0'; i++) {
    char c = tolower(nome[i]);          /* ctype.h */
    if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') vogais++;
}
```

## A biblioteca string.h

Como as strings são vetores, **não se podem atribuir nem comparar com `=` e `==`**. Usam-se funções de `<string.h>`:

| Função | Faz | Exemplo |
|---|---|---|
| `strlen(s)` | comprimento (sem o `'\0'`) | `strlen("Ana")` → 3 |
| `strcpy(dest, orig)` | copia `orig` para `dest` | `strcpy(nome, "Rui");` |
| `strncpy(dest, orig, n)` | copia no máximo `n` caracteres | |
| `strcat(dest, orig)` | acrescenta `orig` ao fim de `dest` | |
| `strcmp(a, b)` | compara: 0 se iguais, <0 se `a` vem antes, >0 se depois | `strcmp("ana", "rui") < 0` |
| `strchr(s, c)` | procura o carácter `c` | |
| `strstr(s, sub)` | procura a substring `sub` | |

```c
char a[20] = "porto", b[20];
strcpy(b, a);                 /* b = "porto" */
if (strcmp(a, b) == 0) printf("Iguais\n");
strcat(b, " e braga");        /* b = "porto e braga" */
```

`strcpy` e `strcat` não verificam se o destino tem espaço suficiente. Garante sempre que o vetor de destino é grande o bastante.

## A biblioteca ctype.h

Funções para testar e converter caracteres: `isalpha`, `isdigit`, `isspace`, `isupper`, `islower`, `toupper`, `tolower`.

```c
for (int i = 0; s[i]; i++) s[i] = toupper(s[i]);   /* tudo em maiúsculas */
```

## Exercícios

1. Lê uma palavra e mostra-a ao contrário.
2. Verifica se uma palavra é um palíndromo (lê-se igual nos dois sentidos, como "radar").
3. Conta quantas palavras tem uma frase lida com `fgets`.

<details>
<summary>Ver resolução</summary>

**2.**
```c
char p[50];
int n, pal = 1;
scanf("%49s", p);
n = strlen(p);
for (int i = 0; i < n / 2; i++)
    if (p[i] != p[n - 1 - i]) { pal = 0; break; }
printf(pal ? "Palíndromo\n" : "Não é palíndromo\n");
```

**3.** Conta as transições de espaço para não-espaço:
```c
int palavras = 0, dentro = 0;
for (int i = 0; frase[i]; i++) {
    if (isspace(frase[i])) dentro = 0;
    else if (!dentro) { dentro = 1; palavras++; }
}
```

</details>
