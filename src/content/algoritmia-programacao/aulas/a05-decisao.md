# Estruturas de decisão: if e switch

> **No fim desta aula consegues:**
> - escrever decisões simples, com alternativa e encadeadas com `if`, `else if` e `else`;
> - escolher a ordem certa das condições e evitar testes redundantes;
> - reconhecer e corrigir o "else pendurado" e o `;` depois do `if`;
> - usar o operador ternário em atribuições simples;
> - usar `switch` com `case`, `break` e `default`, e saber quando não serve.

## Porque precisamos de decidir

Até aqui os programas eram uma **sequência**: todas as instruções executavam, sempre pela mesma ordem. Mas quase todos os problemas reais dependem dos dados. Uma loja dá desconto **se** a compra passar de 50 €. Um aluno é aprovado **se** tiver 9,5. Uma senha é aceite **se** coincidir com a guardada.

As **estruturas de decisão** (ou de **seleção**) permitem executar um bloco de instruções ou outro conforme uma condição. Em C há duas: `if` e `switch`.

## `if`

```c
if (condição) {
    instruções executadas só se a condição for verdadeira
}
```

A condição vai **sempre entre parênteses**. Lembra-te da aula anterior: em C, verdadeiro é qualquer valor diferente de 0.

```c
if (temperatura > 38.0) {
    printf("Tem febre.\n");
}
printf("Fim da consulta.\n");   /* executa sempre */
```

## `if … else`

```c
if (nota >= 9.5) {
    printf("Aprovado\n");
} else {
    printf("Reprovado\n");
}
```

Exatamente um dos dois blocos executa: nunca os dois, nunca nenhum.

## `if … else if … else`

Quando há mais de dois casos, encadeiam-se condições. São avaliadas **por ordem**, e só o **primeiro** bloco cuja condição é verdadeira é executado; os restantes são saltados.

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

<figure>
<svg viewBox="0 0 540 330" role="img" aria-label="Cadeia de decisões: nota inválida? senão menor que 9,5? senão menor que 14? senão menor que 18? senão Excelente; cada sim sai para a direita com a sua mensagem">
<defs><marker id="seta-a05" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<g font-size="13">
<polygon class="d" points="130,10 230,40 130,70 30,40"/><text x="130" y="45" text-anchor="middle">inválida?</text>
<line class="l" x1="230" y1="40" x2="338" y2="40" marker-end="url(#seta-a05)"/><text class="r" x="260" y="33">sim</text>
<rect class="f" x="340" y="22" width="180" height="36"/><text x="430" y="45" text-anchor="middle">"Nota inválida"</text>
<line class="l" x1="130" y1="70" x2="130" y2="88" marker-end="url(#seta-a05)"/>
<polygon class="d" points="130,90 230,120 130,150 30,120"/><text x="130" y="125" text-anchor="middle">nota &lt; 9,5?</text>
<line class="l" x1="230" y1="120" x2="338" y2="120" marker-end="url(#seta-a05)"/><text class="r" x="260" y="113">sim</text>
<rect class="f" x="340" y="102" width="180" height="36"/><text x="430" y="125" text-anchor="middle">"Reprovado"</text>
<line class="l" x1="130" y1="150" x2="130" y2="168" marker-end="url(#seta-a05)"/>
<polygon class="d" points="130,170 230,200 130,230 30,200"/><text x="130" y="205" text-anchor="middle">nota &lt; 14?</text>
<line class="l" x1="230" y1="200" x2="338" y2="200" marker-end="url(#seta-a05)"/><text class="r" x="260" y="193">sim</text>
<rect class="f" x="340" y="182" width="180" height="36"/><text x="430" y="205" text-anchor="middle">"Suficiente / Bom"</text>
<line class="l" x1="130" y1="230" x2="130" y2="248" marker-end="url(#seta-a05)"/>
<polygon class="d" points="130,250 230,280 130,310 30,280"/><text x="130" y="285" text-anchor="middle">nota &lt; 18?</text>
<line class="l" x1="230" y1="280" x2="338" y2="280" marker-end="url(#seta-a05)"/><text class="r" x="260" y="273">sim</text>
<rect class="f" x="340" y="262" width="180" height="36"/><text x="430" y="285" text-anchor="middle">"Muito bom"</text>
<text class="r" x="130" y="328" text-anchor="middle">não → "Excelente"</text>
</g>
</svg>
<figcaption>Cada condição só é testada se todas as anteriores forem falsas.</figcaption>
</figure>

### Aproveitar o que já se sabe

Repara que o segundo teste é só `nota < 9.5`, e não `nota >= 0 && nota < 9.5`. Não é preciso: se o programa chegou ao segundo teste, o primeiro foi falso, logo a nota já é válida. Da mesma forma, quando se testa `nota < 14`, já se sabe que `nota >= 9.5`. Escrever as condições completas não está errado, mas é redundante e dá mais hipóteses de errar.

### A ordem importa

Se trocares a ordem e começares por `nota < 18`, todas as notas abaixo de 18 (incluindo 5 e 12) são classificadas como "Muito bom". Regra prática: **numa cadeia de `<`, começa pelo valor mais baixo; numa cadeia de `>=`, começa pelo mais alto.**

### Vários `if` não são o mesmo que `else if`

```c
/* Versão A: else if */                 /* Versão B: if separados */
if (n > 0)       printf("positivo\n");  if (n > 0)   printf("positivo\n");
else if (n > 10) printf("grande\n");    if (n > 10)  printf("grande\n");
```

Com `n = 15`, a versão A escreve só "positivo" (o primeiro verdadeiro ganha). A versão B escreve "positivo" **e** "grande", porque cada `if` separado é avaliado de forma independente. As duas estão certas; dependem do que queres. Usa `else if` quando os casos são **mutuamente exclusivos** e `if` separados quando várias coisas podem ser verdade ao mesmo tempo.

## Chavetas, `;` e outros pormenores

### Chavetas

Se o bloco tiver **uma só instrução**, as chavetas são opcionais:

```c
if (n < 0)
    printf("Negativo\n");
```

Mas é uma armadilha. Se mais tarde acrescentares outra linha com a mesma indentação, ela fica **fora** do `if`:

```c
if (n < 0)
    printf("Negativo\n");
    n = -n;              /* executa SEMPRE: a indentação engana */
```

O compilador ignora a indentação. Por isso, a recomendação é **usar sempre chavetas**, mesmo com uma só instrução.

### O `;` depois do `if`

```c
if (n < 0);              /* ← este ; termina o if com uma instrução vazia */
{
    printf("Negativo\n");   /* executa SEMPRE */
}
```

Um ponto e vírgula depois do `)` é uma "instrução vazia": o `if` passa a controlar o nada, e o bloco a seguir executa sempre. O `-Wall` avisa (*suggest braces around empty body*).

### `if` encaixados e o "else pendurado"

Podes pôr um `if` dentro de outro. Mas sem chavetas há uma ambiguidade famosa:

```c
if (a > 0)
    if (b > 0)
        printf("ambos positivos\n");
else
    printf("???\n");
```

A indentação sugere que o `else` pertence ao primeiro `if`. Mas a regra do C é: **o `else` pertence ao `if` mais próximo que ainda não tenha `else`**, ou seja, ao segundo. Com `a = -1`, nada é escrito. Com chavetas não há dúvidas:

```c
if (a > 0) {
    if (b > 0) {
        printf("ambos positivos\n");
    }
} else {
    printf("a não é positivo\n");
}
```

### Comparar reais e caracteres

- Com reais, evita `==` (aula anterior). Para "é zero?", usa `fabs(x) < 1e-9`.
- Caracteres comparam-se com plicas: `if (resposta == 's' || resposta == 'S')`.
- *Strings* **não** se comparam com `==`; vais ver na aula de *strings* que se usa `strcmp`.

## O operador ternário

Para escolher entre **dois valores** há uma forma compacta:

```c
condição ? valor_se_verdadeiro : valor_se_falso
```

```c
int maior = (a > b) ? a : b;
printf("%s\n", nota >= 9.5 ? "Aprovado" : "Reprovado");
double desconto = (total > 50) ? total * 0.10 : 0;
```

É útil em atribuições e dentro de `printf`. Não o uses para lógica complicada; um ternário dentro de outro ternário fica ilegível depressa.

## `switch`

O `switch` compara **uma variável inteira (ou `char`)** com uma lista de **valores constantes**:

```c
switch (opcao) {
    case 1:
        printf("Novo jogo\n");
        break;
    case 2:
        printf("Carregar\n");
        break;
    case 3:
        printf("Sair\n");
        break;
    default:
        printf("Opção inválida\n");
}
```

Funciona assim: o valor de `opcao` é comparado com cada `case`; quando encontra um igual, **salta para lá e executa tudo daí para baixo** até encontrar um `break` (ou o fim do `switch`). O `default` apanha todos os valores que não correspondem a nenhum `case`, tal como o `else` final.

### O `break` e o *fall-through*

Esquecer o `break` é o erro mais comum com `switch`:

```c
switch (opcao) {
    case 1: printf("Um\n");
    case 2: printf("Dois\n");
    case 3: printf("Três\n");
}
```

Com `opcao = 1`, escreve "Um", "Dois" **e** "Três": a execução "cai" pelos casos seguintes (*fall-through*). Às vezes isso é útil, para agrupar casos:

```c
switch (letra) {
    case 'a': case 'e': case 'i': case 'o': case 'u':
    case 'A': case 'E': case 'I': case 'O': case 'U':
        printf("Vogal\n");
        break;
    default:
        printf("Não é vogal\n");
}
```

### Limitações do `switch`

- Só funciona com **inteiros** e **caracteres**. Não com `float`/`double` nem com *strings*.
- Cada `case` tem de ser um **valor constante**: não podes escrever `case n > 10:` nem `case x:` (com `x` variável).
- Não serve para intervalos. "Nota entre 10 e 13" exige `if`.

**Quando usar cada um:** `switch` para escolher entre valores exatos (menus, códigos, dias da semana); `if` para tudo o resto (intervalos, condições compostas, reais).

## Exemplos resolvidos

### Exemplo 1: ano bissexto

Um ano é bissexto se for divisível por 4, **exceto** se for divisível por 100, **a não ser** que também seja divisível por 400. Assim, 2024 é bissexto, 1900 não é, 2000 é.

```c
#include <stdio.h>

int main(void) {
    int ano;
    printf("Ano: ");
    scanf("%d", &ano);

    if ((ano % 4 == 0 && ano % 100 != 0) || ano % 400 == 0) {
        printf("%d é bissexto\n", ano);
    } else {
        printf("%d não é bissexto\n", ano);
    }
    return 0;
}
```

Testa com os quatro casos que interessam: 2023 (não é), 2024 (é), 1900 (não é), 2000 (é). Escolher os valores de teste que exercitam **cada ramo** da condição é uma técnica que vais usar sempre.

### Exemplo 2: calculadora com `switch`

```c
#include <stdio.h>

int main(void) {
    double a, b;
    char op;

    printf("Expressão (ex.: 7 * 3): ");
    scanf("%lf %c %lf", &a, &op, &b);

    switch (op) {
        case '+': printf("= %.2f\n", a + b); break;
        case '-': printf("= %.2f\n", a - b); break;
        case '*':
        case 'x': printf("= %.2f\n", a * b); break;
        case '/':
            if (b == 0) {
                printf("Erro: divisão por zero\n");
            } else {
                printf("= %.2f\n", a / b);
            }
            break;
        default:
            printf("Operador desconhecido: %c\n", op);
    }
    return 0;
}
```

Repara: um `if` dentro de um `case`, o agrupamento de `*` e `x`, e o `default` para entradas inválidas. Aqui o `b == 0` com reais é aceitável, porque queremos apanhar exatamente o zero escrito pelo utilizador.

### Exemplo 3: escalões de IRS simplificados

Um imposto fictício: até 10 000 € paga 10 %; de 10 000 a 25 000 € paga 20 %; acima disso 35 %. Primeira tentativa, a mais natural:

```c
if (rendimento <= 10000)
    taxa = 0.10;
else if (rendimento <= 25000)
    taxa = 0.20;
else
    taxa = 0.35;
imposto = rendimento * taxa;
```

Funciona, mas os escalões reais são **progressivos**: só a parte acima de 10 000 paga 20 %. A versão correta:

```c
if (rendimento <= 10000) {
    imposto = rendimento * 0.10;
} else if (rendimento <= 25000) {
    imposto = 10000 * 0.10 + (rendimento - 10000) * 0.20;
} else {
    imposto = 10000 * 0.10 + 15000 * 0.20 + (rendimento - 25000) * 0.35;
}
```

Para 30 000 €: 1000 + 3000 + 1750 = 5750 €. A lição: o código pode estar sintaticamente perfeito e errado, porque o **algoritmo** estava errado. Lê o enunciado com atenção.

## Erros comuns

- `=` em vez de `==` na condição.
- `;` logo a seguir ao `if (...)`.
- Falta de chavetas, e uma segunda instrução que fica fora do `if`.
- Ordem errada numa cadeia `else if`.
- `if` separados quando os casos deviam ser exclusivos (ou o contrário).
- Esquecer o `break` num `switch`.
- Tentar usar `switch` com reais, *strings* ou intervalos.

## Resumo

- `if` executa um bloco se a condição for verdadeira; `else` dá a alternativa.
- Numa cadeia `else if`, **só o primeiro verdadeiro executa**: a ordem importa e cada teste pode aproveitar os anteriores.
- Usa **sempre chavetas**; o `else` pertence ao `if` mais próximo.
- `cond ? a : b` escolhe entre dois valores.
- `switch` compara um inteiro ou `char` com constantes; cada `case` precisa de `break`; `default` apanha o resto.
- Testa cada ramo com valores escolhidos, incluindo as **fronteiras**.

## Exercícios

### Aquecer

1. Escreve um programa que leia um inteiro e diga se é par ou ímpar.
2. Escreve um programa que leia dois números e mostre o maior, usando o operador ternário.
3. O que escreve este código com `x = 7`? `if (x > 5) printf("A"); if (x > 3) printf("B"); else printf("C");`

### Treinar

4. Lê três lados de um triângulo e diz se é equilátero, isósceles ou escaleno. Antes, verifica se os lados formam um triângulo (cada lado tem de ser menor que a soma dos outros dois).
5. Lê um número de 1 a 7 e escreve o dia da semana correspondente (1 = segunda) usando `switch`. Outros valores dão "Dia inválido".
6. Um parque cobra: até 30 minutos, grátis; até 2 horas, 1,50 €; a partir daí, 1,50 € mais 0,80 € por cada hora extra **ou fração**. Lê os minutos e mostra o valor.

### Desafio

7. Lê três números e escreve-os por **ordem crescente**, usando apenas `if` (sem vetores nem ciclos). Testa com todas as 6 ordens possíveis de 1, 2 e 3.

<details>
<summary>Ver resolução</summary>

**1.**
```c
if (n % 2 == 0) printf("Par\n"); else printf("Ímpar\n");
```

**2.** `printf("%d\n", a > b ? a : b);`

**3.** Escreve `AB`. Os dois `if` são independentes; o `else` pertence ao segundo, e como `7 > 3` é verdadeiro, não escreve C.

**4.**
```c
if (a >= b + c || b >= a + c || c >= a + b) {
    printf("Não é um triângulo\n");
} else if (a == b && b == c) {
    printf("Equilátero\n");
} else if (a == b || b == c || a == c) {
    printf("Isósceles\n");
} else {
    printf("Escaleno\n");
}
```
A ordem importa: um equilátero também tem dois lados iguais, por isso tem de ser testado **antes** do isósceles.

**5.**
```c
switch (d) {
    case 1: printf("Segunda\n"); break;
    case 2: printf("Terça\n"); break;
    case 3: printf("Quarta\n"); break;
    case 4: printf("Quinta\n"); break;
    case 5: printf("Sexta\n"); break;
    case 6: printf("Sábado\n"); break;
    case 7: printf("Domingo\n"); break;
    default: printf("Dia inválido\n");
}
```

**6.**
```c
if (min <= 30) {
    valor = 0;
} else if (min <= 120) {
    valor = 1.50;
} else {
    int extra = min - 120;
    int horas = (extra + 59) / 60;   /* arredonda para cima */
    valor = 1.50 + horas * 0.80;
}
```
O truque `(extra + 59) / 60` arredonda para cima com divisão inteira: 1 a 60 minutos dão 1, 61 a 120 dão 2, e assim por diante.

**7.** Uma solução é trocar valores para pôr o menor em `a` e o maior em `c`:
```c
int t;
if (a > b) { t = a; a = b; b = t; }
if (a > c) { t = a; a = c; c = t; }
if (b > c) { t = b; b = c; c = t; }
printf("%d %d %d\n", a, b, c);
```
Depois do 1.º e 2.º `if`, o menor está em `a`; o 3.º ordena os outros dois. A troca com uma variável auxiliar `t` é um padrão fundamental: vais reencontrá-la no algoritmo de ordenação bolha.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo 4 (testes e condições).
- Repara como o exercício 7 é o início de um algoritmo de ordenação. Quantos `if` seriam precisos para 4 números? E para 100? É por isso que precisamos de ciclos e vetores.
