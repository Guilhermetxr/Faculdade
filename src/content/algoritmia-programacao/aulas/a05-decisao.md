# Estruturas de decisão: if e switch

As estruturas de decisão permitem que o programa siga caminhos diferentes conforme os dados.

## if

```c
if (condição) {
    /* executa se a condição for verdadeira */
}
```

## if … else

```c
if (nota >= 9.5) {
    printf("Aprovado\n");
} else {
    printf("Reprovado\n");
}
```

## if … else if … else

Quando há mais de dois casos, encadeiam-se condições. São avaliadas **por ordem** e só o primeiro bloco verdadeiro é executado.

```c
if (nota < 0 || nota > 20) {
    printf("Nota inválida\n");
} else if (nota < 9.5) {
    printf("Reprovado\n");
} else if (nota < 14) {
    printf("Suficiente / Bom\n");
} else if (nota < 18) {
    printf("Muito bom\n");
} else {
    printf("Excelente\n");
}
```

Repara que no segundo `else if` não é preciso escrever `nota >= 9.5 && nota < 14`: se chegámos lá, já sabemos que `nota >= 9.5`.

### Chavetas

Se o bloco tiver uma só instrução, as chavetas são opcionais. Mas usa-as sempre: evitam este erro clássico:

```c
if (saldo < 0)
    printf("Saldo negativo\n");
    bloquear_conta();   /* executa SEMPRE: não está dentro do if */
```

### if encaixados e o "else pendurado"

Um `else` pertence sempre ao `if` mais próximo que ainda não tem `else`. Com chavetas, a intenção fica explícita.

## O operador ternário

Forma compacta de um `if … else` que produz um valor:

```c
maior = (a > b) ? a : b;
printf("%s\n", (n % 2 == 0) ? "Par" : "Ímpar");
```

## switch

O `switch` compara uma expressão **inteira** (ou `char`) com vários valores constantes.

```c
int opcao;
printf("1-Somar 2-Subtrair 3-Sair: ");
scanf("%d", &opcao);

switch (opcao) {
    case 1:
        printf("Escolheu somar\n");
        break;
    case 2:
        printf("Escolheu subtrair\n");
        break;
    case 3:
        printf("Até logo\n");
        break;
    default:
        printf("Opção inválida\n");
}
```

Pontos importantes:

- O `break` termina o `switch`. **Sem `break`, a execução continua para o `case` seguinte** (*fall-through*). Às vezes é intencional, para agrupar casos:

```c
switch (letra) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
        printf("Vogal\n");
        break;
    default:
        printf("Consoante\n");
}
```

- O `default` trata todos os valores não previstos (é opcional, mas recomendado).
- O `switch` **não** funciona com `float`, `double` nem com intervalos (`case nota > 10` não é válido). Para isso usa `if`.

## Exercícios

1. Lê três números e mostra-os por ordem crescente.
2. Lê um ano e diz se é bissexto. Um ano é bissexto se for divisível por 4 e não por 100, ou se for divisível por 400.
3. Faz uma calculadora: lê dois números e um operador (`+ - * /`) e mostra o resultado com `switch`. Trata a divisão por zero.

<details>
<summary>Ver resolução</summary>

**2.**
```c
if ((ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0)
    printf("Bissexto\n");
else
    printf("Não é bissexto\n");
```
2024 é bissexto, 1900 não, 2000 sim.

**3.**
```c
float a, b;
char op;
printf("Expressão (ex.: 3 * 4): ");
scanf("%f %c %f", &a, &op, &b);
switch (op) {
    case '+': printf("%.2f\n", a + b); break;
    case '-': printf("%.2f\n", a - b); break;
    case '*': printf("%.2f\n", a * b); break;
    case '/':
        if (b == 0) printf("Não é possível dividir por zero\n");
        else printf("%.2f\n", a / b);
        break;
    default: printf("Operador desconhecido\n");
}
```

</details>
