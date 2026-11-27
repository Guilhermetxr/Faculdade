# Estruturas de repetição: for, while e do while

Os ciclos repetem um bloco de instruções. O C tem três, e escolher o certo torna o código mais legível.

## while

Testa a condição **antes** de cada iteração. Se for falsa logo de início, o bloco nunca é executado.

```c
int n = 1;
while (n <= 5) {
    printf("%d ", n);
    n++;
}
/* 1 2 3 4 5 */
```

Usa-se quando **não se sabe** à partida quantas vezes vai repetir. Exemplo: somar números até o utilizador escrever 0.

```c
int x, soma = 0;
printf("Número (0 para terminar): ");
scanf("%d", &x);
while (x != 0) {
    soma += x;
    printf("Número (0 para terminar): ");
    scanf("%d", &x);
}
printf("Soma: %d\n", soma);
```

## do … while

Testa a condição **depois** de cada iteração: o bloco executa **pelo menos uma vez**. É o ciclo natural para validar entradas e para menus.

```c
int nota;
do {
    printf("Nota (0-20): ");
    scanf("%d", &nota);
} while (nota < 0 || nota > 20);
```

Atenção ao `;` depois do `while (...)` no `do … while`: é obrigatório.

## for

Junta numa linha a inicialização, a condição e a atualização. Usa-se quando **se sabe** quantas vezes repetir.

```c
for (int i = 0; i < 10; i++) {
    printf("%d ", i);
}
```

A ordem de execução é:

1. Inicialização (`int i = 0`), uma só vez.
2. Teste da condição (`i < 10`). Se for falsa, o ciclo termina.
3. Corpo do ciclo.
4. Atualização (`i++`) e volta ao passo 2.

Qualquer `for` pode ser reescrito como `while`:

```c
int i = 0;
while (i < 10) {
    printf("%d ", i);
    i++;
}
```

### Contar para trás e com outros passos

```c
for (int i = 10; i >= 0; i -= 2)   /* 10 8 6 4 2 0 */
```

## break e continue

- `break` sai imediatamente do ciclo.
- `continue` salta o resto da iteração atual e passa à seguinte.

```c
for (int i = 1; i <= 10; i++) {
    if (i % 3 == 0) continue;   /* salta múltiplos de 3 */
    if (i > 8) break;           /* pára depois do 8 */
    printf("%d ", i);
}
/* 1 2 4 5 7 8 */
```

## Ciclos encaixados

Um ciclo dentro de outro. O interior completa todas as suas iterações por cada iteração do exterior.

```c
for (int i = 1; i <= 3; i++) {
    for (int j = 1; j <= 3; j++) {
        printf("%3d", i * j);
    }
    printf("\n");
}
```
```
  1  2  3
  2  4  6
  3  6  9
```

## Padrões comuns

- **Acumulador**: `soma = 0;` antes do ciclo, `soma += x;` dentro.
- **Contador**: `conta = 0;` antes, `conta++;` quando a condição se verifica.
- **Máximo/mínimo**: inicializar com o primeiro valor lido e comparar os seguintes.
- **Sentinela**: um valor especial (como o 0 acima) que indica o fim dos dados.

## Ciclos infinitos

Um ciclo cuja condição nunca fica falsa nunca termina. Causa típica: esquecer a atualização da variável de controlo.

```c
int i = 0;
while (i < 10) {
    printf("%d", i);
    /* falta i++ → ciclo infinito */
}
```

No terminal, `Ctrl+C` interrompe o programa.

## Exercícios

1. Mostra a tabuada de um número lido do teclado.
2. Calcula o fatorial de `n` (n! = 1 × 2 × … × n).
3. Lê números até aparecer um negativo e mostra a média dos positivos lidos.
4. Diz se um número é primo.

<details>
<summary>Ver resolução</summary>

**2.**
```c
int n;
long fat = 1;
scanf("%d", &n);
for (int i = 2; i <= n; i++) fat *= i;
printf("%d! = %ld\n", n, fat);
```

**3.**
```c
int x, conta = 0;
float soma = 0;
scanf("%d", &x);
while (x >= 0) {
    soma += x;
    conta++;
    scanf("%d", &x);
}
if (conta > 0) printf("Média: %.2f\n", soma / conta);
else printf("Não foram lidos números\n");
```

**4.**
```c
int n, primo = 1;
scanf("%d", &n);
if (n < 2) primo = 0;
for (int i = 2; i * i <= n && primo; i++)
    if (n % i == 0) primo = 0;
printf(primo ? "Primo\n" : "Não é primo\n");
```
Basta testar divisores até à raiz quadrada de `n`.

</details>
