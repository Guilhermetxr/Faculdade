# Do código ao executável

O C foi criado por Dennis Ritchie nos Laboratórios Bell, no início dos anos 70, para escrever o sistema operativo Unix. Continua a ser usado em sistemas operativos, microcontroladores (como o Arduino), bases de dados e em tudo onde a eficiência conta. Aprender C obriga-te a perceber o que o computador faz realmente com a memória, e isso torna mais fácil aprender qualquer outra linguagem depois.

## O primeiro programa

```c
#include <stdio.h>

int main(void) {
    printf("Olá, Mirandela!\n");
    return 0;
}
```

Linha a linha:

- `#include <stdio.h>`: inclui a biblioteca de **entrada e saída padrão** (*standard input/output*), onde estão `printf` e `scanf`.
- `int main(void)`: a função **main** é o ponto de entrada. Todo o programa em C começa a executar aqui. `int` indica que devolve um inteiro ao sistema operativo.
- `{ … }`: delimitam o **bloco** de instruções da função.
- `printf(...)`: escreve texto no ecrã. `\n` é a mudança de linha.
- `;`: termina cada instrução. Esquecê-lo é o erro mais comum de quem começa.
- `return 0;`: indica ao sistema que o programa terminou sem erros.

## Preparação e execução: as fases

O ficheiro `.c` que escreves é **código-fonte**: texto legível por pessoas. Para o processador o executar, passa por várias fases:

1. **Edição**: escreves o código num editor (VS Code, Code::Blocks, Dev-C++).
2. **Pré-processamento**: o pré-processador trata as linhas começadas por `#` (copia o conteúdo dos `#include`, substitui os `#define`).
3. **Compilação**: o compilador traduz o C para **código objeto** (linguagem máquina), num ficheiro `.o` / `.obj`. Aqui são detetados os **erros de sintaxe**.
4. **Ligação (*linking*)**: o *linker* junta o teu código objeto com o das bibliotecas usadas (por exemplo o código real do `printf`) e produz o **executável**.
5. **Execução**: o sistema operativo carrega o executável na memória e corre-o. Aqui podem surgir **erros de execução** (divisão por zero, acesso a memória inválida) e **erros lógicos** (o programa corre, mas o resultado está errado).

Com o compilador GCC, as fases 2 a 4 fazem-se de uma vez:

```bash
gcc ola.c -o ola     # compila e liga
./ola                # executa (Linux/macOS); no Windows: ola.exe
```

A opção `-Wall` liga os avisos (*warnings*) e é muito recomendada: `gcc -Wall ola.c -o ola`.

## Tipos de erro

| Tipo | Quando aparece | Exemplo |
|---|---|---|
| Sintaxe | Compilação | Falta de `;` ou chaveta por fechar |
| Ligação | Ligação | Usar uma função que não existe em nenhuma biblioteca |
| Execução | Execução | Dividir um inteiro por zero |
| Lógico | Nunca é detetado automaticamente | Usar `+` onde devia ser `*` |

## Comentários

```c
// comentário de uma linha
/* comentário
   de várias linhas */
```

Comentários são ignorados pelo compilador. Servem para explicar o *porquê* do código, não para repetir o que ele já diz.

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

    /* 5. Instruções */
    printf("Preço sem IVA: ");
    scanf("%f", &preco);
    total = preco * (1 + IVA);
    printf("Preço com IVA: %.2f euros\n", total);

    return 0;
}
```

## Exercícios

1. Escreve, compila e executa um programa que mostre o teu nome e a tua cidade em duas linhas.
2. Retira o `;` depois do `printf` e compila. Que mensagem aparece e em que fase?
3. Em que fase é detetado um erro em que escreveste `prinft` em vez de `printf`?

<details>
<summary>Ver resolução</summary>

**2.** O compilador dá um erro de sintaxe do tipo `expected ';' before 'return'`. É detetado na fase de compilação.

**3.** O compilador gera apenas um aviso (declaração implícita da função `prinft`), mas na **ligação** o *linker* não encontra nenhuma função com esse nome e dá o erro `undefined reference to 'prinft'`.

</details>
