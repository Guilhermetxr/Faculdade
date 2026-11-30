# O que é um algoritmo

> **No fim desta aula consegues:**
> - explicar o que é um algoritmo e distingui-lo de um programa;
> - verificar se uma sequência de passos cumpre as cinco propriedades de um algoritmo;
> - decompor um problema em subproblemas (abordagem *top-down*);
> - identificar a entrada, o processamento e a saída de qualquer enunciado;
> - reconhecer as três estruturas de controlo da programação estruturada.

## Porque começamos aqui

Quem começa a programar costuma querer ir logo para o teclado. É um erro compreensível, mas é a razão pela qual tantas pessoas ficam presas: o difícil em programação raramente é a linguagem. O difícil é **pensar a solução de forma tão precisa que uma máquina a consiga seguir**. Um computador não tem bom senso, não adivinha o que querias dizer e não preenche lacunas. Faz exatamente o que lhe mandas, nem mais nem menos.

Por isso, a primeira competência de um programador não é saber C, Python ou Java. É saber escrever **algoritmos**. A linguagem é só a forma de os comunicar à máquina; a maior parte das linguagens aprende-se em semanas, mas a capacidade de resolver problemas leva anos a treinar e serve-te em todas elas.

## Definição

Um **algoritmo** é uma **sequência finita de passos, sem ambiguidade, que resolve um problema ou executa uma tarefa**.

A palavra vem do nome do matemático persa al-Khwārizmī, do século IX, cujos livros ensinaram à Europa a fazer contas com algarismos árabes, passo a passo. Muito antes dos computadores já existiam algoritmos: o algoritmo de Euclides para calcular o máximo divisor comum tem mais de 2300 anos.

No dia a dia estás rodeado deles:

- uma **receita** (bacalhau à Brás: cortar, fritar, misturar, juntar os ovos…);
- as **instruções de montagem** de um móvel;
- o procedimento para **levantar dinheiro** no multibanco;
- as indicações do GPS para chegar a Mirandela.

### Algoritmo, programa e linguagem

Estas três palavras confundem-se muito, por isso convém separá-las desde já:

| Conceito | O que é | Exemplo |
|---|---|---|
| **Algoritmo** | A ideia da solução, os passos lógicos | "Somar as três notas e dividir por 3" |
| **Linguagem de programação** | Uma notação formal que o computador consegue traduzir | C, Python, Java |
| **Programa** | O algoritmo escrito numa linguagem concreta | `media = (n1 + n2 + n3) / 3;` |

O mesmo algoritmo pode ser escrito como programa em qualquer linguagem. Se a ideia estiver errada, não há linguagem que a salve; se a ideia estiver certa, passar para código é quase tradução.

## As cinco propriedades

Nem toda a lista de instruções é um algoritmo. Para o ser, tem de cumprir cinco propriedades, descritas por Donald Knuth em *The Art of Computer Programming*:

| Propriedade | O que significa | Contra-exemplo |
|---|---|---|
| **Finitude** | Termina sempre ao fim de um número finito de passos. | "Enquanto 1 for menor que 2, escreve olá." Nunca para. |
| **Definição** | Cada passo é preciso e só tem uma interpretação. | "Junta sal q.b." Quanto é q.b.? |
| **Entrada** | Tem zero ou mais dados de entrada, bem especificados. | Pedir "um número" sem dizer se pode ser negativo ou decimal. |
| **Saída** | Produz pelo menos um resultado. | Um procedimento que calcula, mas não mostra nem guarda nada. |
| **Eficácia** | Cada passo é simples o suficiente para ser executado num tempo finito, com os meios disponíveis. | "Escreve todos os números decimais entre 0 e 1." É impossível. |

Repara no papel da **definição**. "Mexer até ficar bom" é uma instrução perfeita para um cozinheiro com experiência, mas não para um computador. "Mexer durante 2 minutos em lume médio" já é bem definido. Uma boa parte do trabalho de programar é exatamente isto: transformar instruções vagas em instruções precisas.

E repara também na **finitude**. É a propriedade que mais vezes falha na prática: os chamados *ciclos infinitos* são um dos erros mais comuns de quem começa, e vais encontrá-los na aula sobre repetição.

## Decompor o problema

Raramente um problema real se resolve de uma vez. A técnica fundamental é a **decomposição**, também chamada abordagem ***top-down*** ou **refinamento sucessivo**: dividir o problema em subproblemas mais pequenos, e esses em subproblemas ainda mais pequenos, até cada parte ser tão simples que a solução é óbvia.

É o que fazes quando organizas uma mudança de casa: "mudar de casa" é demasiado grande para pensar de uma vez, por isso divides em "arranjar casa", "empacotar", "transportar", "desempacotar". Depois "empacotar" divide-se em "comprar caixas", "empacotar a cozinha", "empacotar o quarto"… e assim por diante.

### Exemplo resolvido 1: média de um aluno

**Enunciado:** calcular a média final de um aluno a partir de três notas e dizer se ficou aprovado (média igual ou superior a 9,5).

**Primeiro nível:**

1. Obter as notas.
2. Calcular a média.
3. Decidir se está aprovado.
4. Mostrar o resultado.

**Segundo nível (refinar cada passo):**

1. Obter as notas
   1. Pedir a primeira nota e guardá-la em `n1`.
   2. Pedir a segunda nota e guardá-la em `n2`.
   3. Pedir a terceira nota e guardá-la em `n3`.
2. Calcular a média
   1. `soma ← n1 + n2 + n3`
   2. `media ← soma / 3`
3. Decidir se está aprovado
   1. Se `media ≥ 9,5`, então `situacao ← "Aprovado"`.
   2. Senão, `situacao ← "Reprovado"`.
4. Mostrar `media` e `situacao`.

Neste ponto cada passo é tão simples que traduzi-lo para C vai ser quase mecânico. É esse o sinal de que a decomposição chegou ao fim: **quando já não precisas de pensar para escrever o passo**.

### Exemplo resolvido 2: o máximo divisor comum (Euclides)

O MDC de dois números é o maior número que divide ambos sem deixar resto. O MDC de 48 e 18 é 6. O algoritmo de Euclides diz:

1. Recebe dois números inteiros positivos, `a` e `b`.
2. Enquanto `b` for diferente de 0:
   1. `r ← resto da divisão de a por b`
   2. `a ← b`
   3. `b ← r`
3. O MDC é `a`.

Para perceberes um algoritmo, nada substitui **executá-lo à mão** numa tabela (chama-se fazer o *traçado* ou *teste de mesa*):

| Volta | a | b | r = a mod b |
|---|---|---|---|
| início | 48 | 18 | — |
| 1 | 18 | 12 | 12 |
| 2 | 12 | 6 | 6 |
| 3 | 6 | 0 | 0 |

Quando `b` chega a 0, o ciclo para e o resultado é `a = 6`. Repara como as cinco propriedades se verificam: há **entrada** (a e b), **saída** (o MDC), cada passo é **definido** e **eficaz** (calcular um resto), e há **finitude** porque `b` diminui sempre e nunca fica negativo, por isso tem de chegar a 0.

> **Hábito a criar:** sempre que vires um algoritmo novo, faz o traçado numa folha com valores pequenos. É a forma mais rápida de o perceber e de encontrar erros.

## Entrada, processamento e saída (EPS)

Quase todos os programas seguem o modelo **EPS**:

- **Entrada**: os dados que o programa recebe (do teclado, de um ficheiro, de um sensor, da rede).
- **Processamento**: os cálculos e as decisões sobre esses dados.
- **Saída**: o resultado apresentado ou guardado (no ecrã, num ficheiro, numa impressora).

Quando leres um enunciado, o primeiro exercício é sempre separar estas três partes. Muitas vezes é o próprio enunciado que as dá, escondidas no texto.

### Exemplo resolvido 3: ler um enunciado

> *Uma loja aplica 10 % de desconto às compras acima de 50 euros. Faz um algoritmo que, dado o valor de uma compra, mostre o valor a pagar.*

- **Entrada:** o valor da compra (um número real, positivo).
- **Processamento:** se o valor for superior a 50, calcular `valor × 0,9`; senão, o valor fica igual.
- **Saída:** o valor a pagar.

Algoritmo:

1. Ler `valor`.
2. Se `valor > 50`, então `pagar ← valor × 0,9`; senão `pagar ← valor`.
3. Escrever `pagar`.

Um detalhe que vale ouro: o enunciado diz "acima de 50". Uma compra de exatamente 50 € tem desconto? Não, porque "acima de" significa *estritamente maior*. Esta atenção às fronteiras (`>` ou `≥`?) é a origem de muitos erros, e os professores adoram testá-la nos exames.

## Programação estruturada

Nos anos 60, os programas eram escritos com saltos (`goto`) para qualquer ponto do código, o que os tornava difíceis de ler e cheios de erros. O resultado chamava-se, com razão, "código esparguete". Em 1966, Corrado Böhm e Giuseppe Jacopini demonstraram que **qualquer algoritmo pode ser escrito usando apenas três estruturas de controlo**:

- **Sequência**: os passos executam-se um após o outro, pela ordem em que estão escritos.
- **Decisão** (ou **seleção**): escolher entre caminhos conforme uma condição. *Se… então… senão.*
- **Repetição** (ou **iteração**): repetir um bloco enquanto uma condição se verificar. *Enquanto… fazer.*

Este resultado deu origem à **programação estruturada**, o paradigma em que vais programar em C nesta cadeira. Nos exemplos acima já usaste as três:

| Estrutura | Onde aparece |
|---|---|
| Sequência | Ler as notas, somar, dividir, mostrar |
| Decisão | Se a média ≥ 9,5 → Aprovado, senão Reprovado |
| Repetição | Enquanto b ≠ 0 (Euclides) |

É útil pensar nelas como peças de LEGO: todos os programas, por maiores que sejam, são estas três peças encaixadas umas dentro das outras.

## Como se escreve um algoritmo

Há três formas habituais de representar um algoritmo, que vais estudar em detalhe na próxima aula:

1. **Linguagem natural**: frases em português. Fácil de escrever, mas tende a ser ambígua.
2. **Pseudocódigo**: português estruturado, com palavras-chave como `SE`, `ENQUANTO`, `ESCREVER`. É próximo do código, mas sem as regras rígidas de uma linguagem.
3. **Fluxograma**: um diagrama com símbolos (losangos para decisões, retângulos para processamento) e setas.

## Erros comuns

- **Começar a escrever código antes de perceber o problema.** Se não consegues explicar a solução em português, também não a consegues escrever em C.
- **Passos vagos.** "Calcular o resultado" não é um passo; "multiplicar o preço por 1,23" é.
- **Esquecer casos especiais.** E se o utilizador escrever uma nota negativa? E se a lista estiver vazia? E se os dois números forem iguais?
- **Confundir "enquanto" com "até".** "Repetir enquanto x < 10" e "repetir até x < 10" fazem coisas opostas.
- **Fronteiras trocadas.** "Acima de 50" é `> 50`; "a partir de 50" é `≥ 50`.

## Resumo

- Um **algoritmo** é uma sequência finita de passos sem ambiguidade que resolve um problema; um **programa** é um algoritmo escrito numa linguagem de programação.
- Tem cinco propriedades: **finitude, definição, entrada, saída e eficácia**.
- Problemas grandes resolvem-se por **decomposição** (*top-down*): divide até cada passo ser trivial.
- Qualquer enunciado tem **entrada, processamento e saída**: identifica-os primeiro.
- Bastam três estruturas: **sequência, decisão e repetição** (teorema de Böhm-Jacopini).
- Para perceber um algoritmo, faz o **traçado** à mão com valores pequenos.

## Exercícios

### Aquecer

1. Escreve em linguagem natural um algoritmo para trocar um pneu furado. Depois relê-o e sublinha os passos que um robô não conseguiria executar por serem vagos.
2. Identifica a entrada, o processamento e a saída de um algoritmo que converte graus Celsius em Fahrenheit (F = C × 1,8 + 32).
3. O passo "repetir até a água ferver" respeita a propriedade da finitude? Justifica.

### Treinar

4. Faz o traçado do algoritmo de Euclides para `a = 105` e `b = 30`.
5. Escreve um algoritmo (em passos numerados) que, dados três números diferentes, mostre o maior.
6. Um parque de estacionamento cobra 1,50 € pela primeira hora e 1 € por cada hora seguinte (ou fração). Identifica a entrada, o processamento e a saída e escreve o algoritmo que calcula o valor a pagar.

### Desafio

7. Escreve um algoritmo que, dado um número inteiro positivo, diga se é primo (só divisível por 1 e por ele próprio). Pensa: até onde é preciso testar os divisores?

<details>
<summary>Ver resolução</summary>

**2.** Entrada: temperatura em Celsius. Processamento: multiplicar por 1,8 e somar 32. Saída: temperatura em Fahrenheit.

**3.** Em condições normais sim, porque a água acaba por ferver. Mas se o fogão estiver desligado o ciclo nunca termina. Um algoritmo robusto acrescentaria um limite: "repetir até a água ferver **ou** passarem 20 minutos".

**4.**

| Volta | a | b | r |
|---|---|---|---|
| início | 105 | 30 | — |
| 1 | 30 | 15 | 15 |
| 2 | 15 | 0 | 0 |

MDC = 15.

**5.**
1. Ler `a`, `b`, `c`.
2. `maior ← a`
3. Se `b > maior`, então `maior ← b`.
4. Se `c > maior`, então `maior ← c`.
5. Escrever `maior`.

Esta técnica (assumir que o primeiro é o maior e corrigir sempre que aparece um maior) generaliza-se para qualquer quantidade de números e vais usá-la muitas vezes com vetores.

**6.** Entrada: o tempo de estacionamento (em minutos, por exemplo). Processamento: converter em horas arredondando para cima; se for 1 hora ou menos, pagar 1,50; senão, `1,50 + (horas − 1) × 1`. Saída: o valor a pagar.
1. Ler `minutos`.
2. `horas ← minutos / 60`, arredondado para cima.
3. Se `horas ≤ 1`, então `valor ← 1,50`; senão `valor ← 1,50 + (horas − 1)`.
4. Escrever `valor`.

Repara que "ou fração" obriga a arredondar para cima: 61 minutos contam como 2 horas.

**7.**
1. Ler `n`.
2. Se `n < 2`, escrever "não é primo" e terminar.
3. `d ← 2`
4. Enquanto `d × d ≤ n`:
   1. Se o resto de `n / d` for 0, escrever "não é primo" e terminar.
   2. `d ← d + 1`
5. Escrever "é primo".

Basta testar até à raiz quadrada de `n`: se `n` tivesse um divisor maior que a raiz, teria também um menor, que já teria sido encontrado. Para `n = 97`, testas só de 2 a 9 em vez de 2 a 96.

</details>

## Para ir mais longe

- Damas, *Linguagem C*, capítulo 1 (introdução à programação).
- Experimenta descrever por escrito, com todo o rigor, uma tarefa do teu dia a dia (fazer café, por exemplo) e pede a alguém que a siga **à letra**. Vais descobrir quantas coisas assumes sem dizer.
