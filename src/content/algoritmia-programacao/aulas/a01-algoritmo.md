# O que é um algoritmo

Um **algoritmo** é uma sequência finita de passos, sem ambiguidade, que resolve um problema ou executa uma tarefa. Uma receita de bacalhau à Brás, as instruções para montar um móvel ou o procedimento para levantar dinheiro numa caixa multibanco são algoritmos do dia a dia. Em programação, o algoritmo é a ideia; o programa é essa ideia escrita numa linguagem que o computador consegue executar.

## Propriedades de um bom algoritmo

Para ser considerado um algoritmo, uma sequência de passos tem de cumprir cinco propriedades:

| Propriedade | O que significa |
|---|---|
| **Finitude** | Termina sempre ao fim de um número finito de passos. |
| **Definição** | Cada passo é preciso: não pode haver duas interpretações. |
| **Entrada** | Tem zero ou mais dados de entrada. |
| **Saída** | Produz pelo menos um resultado. |
| **Eficácia** | Cada passo é simples o suficiente para ser executado. |

"Mexer até ficar bom" não é um passo bem definido. "Mexer durante 2 minutos em lume médio" já é.

## Decompor o problema

Raramente um problema se resolve de uma vez. A técnica fundamental é a **decomposição** (também chamada abordagem *top-down*): dividir o problema em subproblemas mais pequenos, e esses em subproblemas ainda mais pequenos, até cada parte ser trivial.

Exemplo: *calcular a média final de um aluno a partir de três notas*.

1. Obter as três notas.
2. Calcular a soma.
3. Dividir a soma por 3.
4. Mostrar o resultado.

Cada passo é simples. Se o enunciado mudasse para "e dizer se o aluno ficou aprovado", acrescentávamos um passo: *se a média for maior ou igual a 9,5, mostrar "Aprovado"; caso contrário, mostrar "Reprovado"*.

## Programação estruturada

A **programação estruturada** é um paradigma que defende que qualquer algoritmo pode ser escrito usando apenas três estruturas de controlo:

- **Sequência**: os passos executam-se um após o outro.
- **Decisão (seleção)**: escolher entre caminhos conforme uma condição (*se… então… senão*).
- **Repetição (iteração)**: repetir um bloco enquanto uma condição se verificar.

Este resultado (o teorema de Böhm-Jacopini, 1966) acabou com o uso desordenado do `goto` e é a base de linguagens como o C, que vais usar nesta UC.

## Entrada, processamento e saída

Quase todos os programas seguem o modelo **EPS**:

- **Entrada**: dados que o programa recebe (do teclado, de um ficheiro, de um sensor).
- **Processamento**: cálculos e decisões sobre esses dados.
- **Saída**: o resultado apresentado (no ecrã, num ficheiro).

Quando leres um enunciado, o primeiro exercício é sempre identificar estas três partes. No exemplo da média: entrada = três notas; processamento = soma e divisão; saída = média.

## Exercícios

1. Escreve em linguagem natural um algoritmo para trocar um pneu furado.
2. Identifica a entrada, o processamento e a saída de um algoritmo que converte graus Celsius em Fahrenheit (F = C × 1,8 + 32).
3. O passo "repetir até a água ferver" respeita a propriedade da finitude? Justifica.

<details>
<summary>Ver resolução</summary>

**2.** Entrada: temperatura em Celsius. Processamento: multiplicar por 1,8 e somar 32. Saída: temperatura em Fahrenheit.

**3.** Em condições normais sim, porque a água acaba por ferver. Mas se o fogão estiver desligado o ciclo nunca termina. Um algoritmo robusto acrescentaria um limite: "repetir até a água ferver ou passarem 20 minutos".

</details>
