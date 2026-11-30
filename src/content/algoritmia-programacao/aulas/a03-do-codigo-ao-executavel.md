# Do código ao executável

> **No fim desta aula consegues:**
> - instalar um compilador de C e compilar um programa na linha de comandos;
> - explicar cada linha de um programa C mínimo;
> - descrever as fases de pré-processamento, compilação, ligação e execução;
> - classificar um erro como de sintaxe, de ligação, de execução ou lógico;
> - ler as mensagens do compilador e corrigir os erros mais frequentes.

## Porquê C?

O C foi criado por **Dennis Ritchie** nos Laboratórios Bell, entre 1969 e 1973, para escrever o sistema operativo **Unix**. Meio século depois continua em todo o lado: o núcleo do Linux, do Windows e do macOS está escrito em C, tal como bases de dados (SQLite, PostgreSQL), interpretadores de outras linguagens (o Python "oficial" é escrito em C) e o *firmware* de quase todos os microcontroladores, incluindo o Arduino.

Para quem aprende, o C tem uma vantagem e um custo, e são a mesma coisa: **não esconde nada**. Em Python ou JavaScript, a linguagem trata da memória por ti. Em C, és tu que decides quanto espaço cada dado ocupa e onde fica. Dá mais trabalho, mas obriga-te a perceber o que o computador está realmente a fazer. Quem aprende C aprende qualquer outra linguagem depressa; o inverso nem sempre é verdade.

O C é uma linguagem **compilada**: antes de correr, o programa é traduzido por inteiro para a linguagem máquina do processador. Outras linguagens, como o Python, são **interpretadas**: um programa (o interpretador) lê o código e executa-o instrução a instrução. Os programas compilados tendem a ser muito mais rápidos; os interpretados são mais cómodos para experimentar.

## Preparar o ambiente

Precisas de duas coisas: um **editor** para escrever o código e um **compilador** para o traduzir.

| Sistema | Compilador | Como instalar |
|---|---|---|
| Linux | GCC | Arch: `sudo pacman -S gcc` · Ubuntu: `sudo apt install build-essential` |
| Windows | GCC (MinGW-w64) | Instalar o MSYS2 e depois `pacman -S mingw-w64-ucrt-x86_64-gcc`; ou usar o Code::Blocks, que já traz compilador |
| macOS | Clang | `xcode-select --install` |

Como editor, o **VS Code** com a extensão *C/C++* da Microsoft é uma boa escolha. Muitos professores usam também o **Code::Blocks** ou o **Dev-C++**, que juntam editor e compilador num só programa. Seja qual for o IDE, vale a pena saberes compilar na linha de comandos: é o que o IDE faz por trás quando carregas no botão "Build".

Confirma que o compilador está instalado:

```bash
gcc --version
```

## O primeiro programa

```c
#include <stdio.h>

int main(void) {
    printf("Olá, Mirandela!\n");
    return 0;
}
```

Grava-o como `ola.c`, compila e executa:

```bash
gcc -Wall ola.c -o ola
./ola
```

No Windows, o executável chama-se `ola.exe` e corre-se com `ola` ou `.\ola.exe`.

### Linha a linha

- **`#include <stdio.h>`**: pede ao pré-processador que inclua o ficheiro de cabeçalho da biblioteca de **entrada e saída padrão** (*standard input/output*). É lá que estão declaradas as funções `printf` e `scanf`. Sem esta linha, o compilador não sabe o que é `printf`.
- **`int main(void)`**: define a função `main`, o **ponto de entrada** do programa. Todo o programa em C começa a executar na primeira linha de `main`, seja qual for a ordem em que as coisas estão escritas no ficheiro. O `int` indica que a função devolve um número inteiro ao sistema operativo; o `void` indica que não recebe parâmetros.
- **`{` e `}`**: delimitam o **bloco** de instruções da função.
- **`printf("Olá, Mirandela!\n");`**: chama a função `printf`, que escreve texto no ecrã. O texto entre aspas é uma *string*. O `\n` é uma **sequência de escape** que representa a mudança de linha.
- **`;`**: termina cada instrução. Esquecê-lo é o erro mais comum de quem começa.
- **`return 0;`**: termina `main` e devolve 0 ao sistema operativo, o que por convenção significa "correu tudo bem". Um valor diferente de 0 indica um erro.

### Sequências de escape mais usadas

| Sequência | Significado |
|---|---|
| `\n` | Nova linha |
| `\t` | Tabulação |
| `\\` | Uma barra invertida |
| `\"` | Aspas dentro de uma *string* |
| `%%` | Um sinal de percentagem (dentro de `printf`) |

```c
printf("Nome:\tAna\nNota:\t17\n");
printf("Ela disse \"olá\" e saiu.\n");
printf("Taxa: 23%%\n");
```

## As fases até ao executável

O ficheiro `.c` é **código-fonte**: texto que as pessoas conseguem ler. O processador não percebe texto; só executa instruções em **linguagem máquina** (sequências de bits). Entre um e outro há várias fases.

<figure>
<svg viewBox="0 0 540 330" role="img" aria-label="Fases: ola.c passa pelo pré-processador, compilador e ligador até ao executável, que o sistema operativo executa; as bibliotecas entram na ligação">
<defs><marker id="seta-a03" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<rect class="f" x="20" y="20" width="130" height="44" rx="6"/><text x="85" y="47" text-anchor="middle" font-size="14">ola.c</text>
<line class="l" x1="150" y1="42" x2="198" y2="42" marker-end="url(#seta-a03)"/>
<rect class="d" x="200" y="20" width="150" height="44" rx="6"/><text x="275" y="47" text-anchor="middle" font-size="14">Pré-processador</text>
<line class="l" x1="350" y1="42" x2="388" y2="42" marker-end="url(#seta-a03)"/>
<rect class="f" x="390" y="20" width="130" height="44" rx="6"/><text x="455" y="40" text-anchor="middle" font-size="13">código expandido</text><text x="455" y="56" text-anchor="middle" class="r">(sem #include)</text>
<line class="l" x1="455" y1="64" x2="455" y2="108" marker-end="url(#seta-a03)"/>
<rect class="d" x="390" y="110" width="130" height="44" rx="6"/><text x="455" y="137" text-anchor="middle" font-size="14">Compilador</text>
<line class="l" x1="390" y1="132" x2="352" y2="132" marker-end="url(#seta-a03)"/>
<rect class="f" x="200" y="110" width="150" height="44" rx="6"/><text x="275" y="130" text-anchor="middle" font-size="13">código objeto</text><text x="275" y="146" text-anchor="middle" class="r">ola.o</text>
<line class="l" x1="275" y1="154" x2="275" y2="198" marker-end="url(#seta-a03)"/>
<rect class="f" x="20" y="200" width="130" height="44" rx="6"/><text x="85" y="220" text-anchor="middle" font-size="13">bibliotecas</text><text x="85" y="236" text-anchor="middle" class="r">(printf…)</text>
<line class="l" x1="150" y1="222" x2="198" y2="222" marker-end="url(#seta-a03)"/>
<rect class="d" x="200" y="200" width="150" height="44" rx="6"/><text x="275" y="227" text-anchor="middle" font-size="14">Ligador (linker)</text>
<line class="l" x1="350" y1="222" x2="388" y2="222" marker-end="url(#seta-a03)"/>
<rect class="f" x="390" y="200" width="130" height="44" rx="6"/><text x="455" y="227" text-anchor="middle" font-size="14">executável</text>
<line class="l" x1="455" y1="244" x2="455" y2="268" marker-end="url(#seta-a03)"/>
<rect class="f" x="370" y="270" width="170" height="44" rx="22"/><text x="455" y="297" text-anchor="middle" font-size="14">Execução (SO)</text>
</svg>
<figcaption>O caminho de ola.c até ao programa em execução.</figcaption>
</figure>

1. **Edição.** Escreves o código num editor e gravas o ficheiro `.c`.
2. **Pré-processamento.** O pré-processador trata as linhas começadas por `#` (as **diretivas**). `#include` copia para ali o conteúdo do ficheiro indicado; `#define` substitui um nome por um valor em todo o código; os comentários são removidos. O resultado continua a ser C, só que "expandido".
3. **Compilação.** O compilador verifica se o código respeita as regras da linguagem e traduz-o para **código objeto**: linguagem máquina, mas ainda incompleta. Num programa com `printf`, o código objeto diz "aqui chama-se o `printf`", mas o código do `printf` não está lá. É nesta fase que aparecem os **erros de sintaxe**.
4. **Ligação** (*linking*). O **ligador** junta o teu código objeto com o código das bibliotecas usadas (onde está o `printf` verdadeiro) e com o código de arranque do sistema, e produz o **executável**.
5. **Execução.** O sistema operativo carrega o executável na memória e manda o processador começar em `main`.

Com o GCC, um só comando faz as fases 2 a 4. Mas podes pará-lo em cada fase para veres o que acontece, o que ajuda muito a perceber:

```bash
gcc -E ola.c -o ola.i     # só pré-processa (abre o ola.i: o stdio.h está lá dentro, centenas de linhas!)
gcc -S ola.c -o ola.s     # pré-processa e compila para assembly (legível por humanos)
gcc -c ola.c -o ola.o     # gera o código objeto
gcc ola.o -o ola          # liga e gera o executável
```

### Opções úteis do GCC

| Opção | Para que serve |
|---|---|
| `-o nome` | Dá nome ao ficheiro de saída (sem ela, o executável chama-se `a.out`) |
| `-Wall` | Ativa a maioria dos **avisos**. Usa sempre. |
| `-Wextra` | Ainda mais avisos |
| `-g` | Inclui informação para o *debugger* |
| `-lm` | Liga a biblioteca matemática (`math.h`), necessária no Linux |
| `-std=c11` | Usa a norma C11 da linguagem |

Um **aviso** (*warning*) não impede a compilação, mas é quase sempre sinal de um erro real. Um bom hábito: trata os avisos como se fossem erros e corrige-os todos.

## Tipos de erro

| Tipo | Quando aparece | Quem o deteta | Exemplo |
|---|---|---|---|
| **Sintaxe** | Compilação | Compilador | Falta de `;`, chaveta por fechar, palavra mal escrita |
| **Ligação** | Ligação | Ligador | Chamar uma função que não existe (`prinft`) |
| **Execução** | Ao correr | Sistema operativo | Dividir um inteiro por zero, aceder a memória proibida |
| **Lógico** | Nunca automaticamente | Tu, ao testar | Usar `+` onde devia ser `*`; `<` em vez de `<=` |

Os erros de sintaxe são os mais fáceis: o compilador diz-te onde estão. Os **lógicos** são os mais perigosos: o programa compila, corre e dá um resultado errado sem avisar. A única defesa é testar com valores cujo resultado conheces.

### Ler mensagens de erro

Este programa tem um erro:

```c
#include <stdio.h>

int main(void) {
    printf("Olá\n")
    return 0;
}
```

O GCC responde algo como:

```
ola.c: In function 'main':
ola.c:4:20: error: expected ';' before 'return'
    4 |     printf("Olá\n")
      |                    ^
      |                    ;
    5 |     return 0;
```

Lê-se assim: no ficheiro `ola.c`, **linha 4, coluna 20**, era esperado um `;` antes de `return`. O compilador até sugere a correção. Três conselhos:

1. **Corrige o primeiro erro primeiro.** Um só erro (uma chaveta em falta, por exemplo) pode gerar dezenas de mensagens a seguir. Corrige o primeiro, compila de novo e vê o que sobra.
2. **O erro está muitas vezes na linha anterior** à indicada. O compilador só percebe que falta o `;` quando encontra a palavra seguinte.
3. **Lê a mensagem inteira.** Mesmo em inglês, as mensagens são muito repetitivas e aprendes depressa a reconhecê-las: *expected* (era esperado), *undeclared* (não declarado), *undefined reference* (referência indefinida, um erro de ligação).

### Mensagens que vais ver muitas vezes

| Mensagem | Causa provável |
|---|---|
| `expected ';' before ...` | Falta um ponto e vírgula na instrução anterior |
| `'x' undeclared` | Usaste uma variável que não declaraste (ou escreveste mal o nome) |
| `implicit declaration of function 'prinft'` | Função desconhecida: nome mal escrito ou falta o `#include` |
| `undefined reference to 'prinft'` | Erro de **ligação**: a função não existe em nenhuma biblioteca |
| `expected declaration or statement at end of input` | Falta fechar uma chaveta `}` |
| `format '%d' expects argument of type 'int'` (aviso) | O formato do `printf`/`scanf` não corresponde ao tipo da variável |

## Comentários

```c
// comentário de uma linha (C99 em diante)

/* comentário
   de várias linhas */
```

O pré-processador remove os comentários antes da compilação, por isso não ocupam espaço no executável. Servem para explicar **o porquê** do código, não para repetir o que ele diz:

```c
i = i + 1;   // soma 1 a i             ← inútil: o código já o diz
i = i + 1;   // salta o cabeçalho      ← útil: explica a intenção
```

## Estrutura típica de um programa

```c
/* 1. Inclusão de bibliotecas */
#include <stdio.h>

/* 2. Constantes */
#define IVA 0.23

/* 3. Função principal */
int main(void) {
    /* 4. Declaração de variáveis */
    float preco, total;

    /* 5. Entrada */
    printf("Preço sem IVA: ");
    scanf("%f", &preco);

    /* 6. Processamento */
    total = preco * (1 + IVA);

    /* 7. Saída */
    printf("Preço com IVA: %.2f euros\n", total);

    return 0;
}
```

Repara como o modelo **entrada → processamento → saída** da primeira aula aparece diretamente na estrutura do programa. Os pormenores (`float`, `scanf`, `%.2f`, o `&`) são o tema da próxima aula.

### Estilo e indentação

O compilador ignora espaços e mudanças de linha, por isso este programa também compila:

```c
#include <stdio.h>
int main(void){printf("Olá\n");return 0;}
```

Mas ninguém o consegue ler com facilidade. Regras de estilo que vais seguir:

- **Uma instrução por linha.**
- **Indentação de 4 espaços** dentro de cada bloco `{ }`.
- Nomes de variáveis que digam o que guardam: `preco`, `total`, `numAlunos`, nunca `x1`, `aux2`.
- Uma linha em branco entre partes lógicas do programa.

O código é lido muitas mais vezes do que é escrito, a começar por ti daqui a uma semana.

## Erros comuns

- **Esquecer o `#include <stdio.h>`** e depois usar `printf`.
- **Esquecer o `;`** no fim das instruções, ou pô-lo onde não deve (depois do `)` do `int main(void)`).
- **Escrever `Main` ou `MAIN`**: o C distingue maiúsculas de minúsculas.
- **Executar uma versão antiga**: alteraste o código mas não compilaste outra vez.
- **Ignorar os avisos** porque "compilou na mesma".

## Resumo

- O C é uma linguagem **compilada**, criada para o Unix e ainda hoje usada em sistemas operativos e microcontroladores.
- Todo o programa começa em **`main`**; `#include <stdio.h>` dá acesso a `printf` e `scanf`; `return 0` indica sucesso.
- As fases: **edição → pré-processamento → compilação → ligação → execução**.
- `gcc -Wall ficheiro.c -o programa` compila e liga com avisos ativos.
- Há erros de **sintaxe** (compilação), **ligação**, **execução** e **lógicos**; estes últimos só se apanham a testar.
- Corrige sempre **o primeiro erro primeiro** e procura também na linha anterior.

## Exercícios

### Aquecer

1. Escreve, compila e executa um programa que mostre o teu nome e a tua cidade em duas linhas.
2. Retira o `;` depois do `printf` e compila. Que mensagem aparece e em que fase?
3. Em que fase é detetado um erro em que escreveste `prinft` em vez de `printf`?

### Treinar

4. Escreve um programa que mostre exatamente isto (com as tabulações e as aspas):
   ```
   Produto	Preço
   "Café"	0,70 €
   ```
5. Corre `gcc -E ola.c -o ola.i` e abre o `ola.i`. Quantas linhas tem, aproximadamente? Onde está o teu código?
6. Classifica cada erro: (a) `int main(void) { printf("Olá") return 0; }`; (b) um programa que calcula a área de um retângulo com `largura + altura`; (c) um programa que divide por uma variável que vale 0.

### Desafio

7. Este programa tem **quatro** erros. Encontra-os sem o compilar e depois confirma com o GCC.

```c
#include <stdio.h>

int Main(void) {
    printf("Início\n);
    printf("Fim\n")
    return 0;
```

<details>
<summary>Ver resolução</summary>

**2.** O compilador dá um erro de sintaxe do tipo `expected ';' before 'return'`. É detetado na fase de **compilação**.

**3.** O compilador gera apenas um **aviso** (*implicit declaration of function 'prinft'*), mas na **ligação** o ligador não encontra nenhuma função com esse nome e dá o erro `undefined reference to 'prinft'`.

**4.**
```c
printf("Produto\tPreço\n");
printf("\"Café\"\t0,70 €\n");
```

**5.** Várias centenas de linhas (o número exato depende do sistema): é o conteúdo do `stdio.h` e dos ficheiros que ele inclui. O teu código está no fim do ficheiro, já sem comentários.

**6.** (a) sintaxe (falta `;` depois do `printf`); (b) lógico (devia ser `largura * altura`); (c) execução (com inteiros, a divisão por zero faz o programa terminar abruptamente).

**7.**
1. `Main` com M maiúsculo: compila, mas o ligador não encontra `main` (*undefined reference to 'main'*). Erro de **ligação**.
2. `"Início\n);` falta fechar as aspas: `"Início\n");`.
3. `printf("Fim\n")` falta o `;`.
4. Falta a chaveta `}` que fecha `main`.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo 1.
- Deitel & Deitel, *C: How to Program*, capítulo 2 (em inglês, com muitos exemplos).
- Experimenta abrir o `ola.s` gerado com `gcc -S`: é o assembly, a linguagem que vais estudar em Arquitetura de Computadores no 2.º semestre.
