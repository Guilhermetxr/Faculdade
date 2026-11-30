// Algoritmia e Programação: aulas, banco de questões e trabalhos práticos.
// Gerado a partir da ficha ECTS (conteúdo detalhado); rever com o material das aulas.

const aulas = [
  { id: 'a01-algoritmo', m: 1, titulo: 'O que é um algoritmo', min: 50, video: true },
  { id: 'a02-pseudocodigo-fluxogramas', m: 1, titulo: 'Pseudocódigo e fluxogramas', min: 50, video: true },
  { id: 'a03-do-codigo-ao-executavel', m: 2, titulo: 'Do código ao executável', min: 50, video: true },
  { id: 'a04-variaveis-tipos-operadores', m: 2, titulo: 'Variáveis, tipos e operadores', min: 60, video: true },
  { id: 'a05-decisao', m: 3, titulo: 'Estruturas de decisão: if e switch', min: 50, video: true },
  { id: 'a06-repeticao', m: 3, titulo: 'Estruturas de repetição: for, while e do while', min: 55, video: true },
  { id: 'a07-vetores', m: 4, titulo: 'Vetores', min: 50, video: true },
  { id: 'a08-strings', m: 4, titulo: 'Strings', min: 50, video: true },
  { id: 'a09-structs', m: 4, titulo: 'Estruturas (struct)', min: 45, video: true },
  { id: 'a10-pesquisa-ordenacao', m: 5, titulo: 'Pesquisa linear e ordenação bolha', min: 50, video: true },
  { id: 'a11-apontadores', m: 6, titulo: 'Apontadores', min: 50, video: true },
  { id: 'a12-funcoes', m: 7, titulo: 'Funções: parâmetros e escopo', min: 55, video: true },
  { id: 'a13-bibliotecas', m: 7, titulo: 'Bibliotecas standard e customizadas', min: 50, video: true },
  { id: 'a14-ficheiros', m: 8, titulo: 'Ficheiros: leitura e escrita', min: 50, video: true },
]

const questoes = [
  // ── Módulo 1: algoritmia ──
  { m: 1, p: 'Qual destas propriedades garante que um algoritmo **termina** ao fim de um número limitado de passos?', o: ['Finitude', 'Definição', 'Eficácia', 'Entrada'], c: 0, e: 'A finitude exige que o algoritmo termine sempre; a definição trata da ausência de ambiguidade.' },
  { m: 1, p: 'Segundo a programação estruturada, qualquer algoritmo pode ser escrito apenas com:', o: ['Sequência, decisão e repetição', 'Sequência, `goto` e funções', 'Decisão, recursividade e vetores', 'Entrada, saída e variáveis globais'], c: 0, e: 'É o teorema de Böhm-Jacopini: sequência, seleção e iteração bastam.' },
  { m: 1, p: 'Num fluxograma, que símbolo representa uma **decisão**?', o: ['Losango', 'Retângulo', 'Paralelogramo', 'Oval'], c: 0, e: 'O losango tem uma condição e duas saídas (Sim/Não). O paralelogramo é para entrada/saída.' },
  { m: 1, p: 'Num fluxograma, a leitura de dados do teclado representa-se com:', o: ['Um paralelogramo', 'Um losango', 'Um retângulo', 'Um círculo'], c: 0, e: 'Entrada e saída de dados usam o paralelogramo.' },
  { m: 1, p: 'Qual é a saída deste pseudocódigo?\n\n```\nx ← 2\nENQUANTO x < 30 FAZER\n    x ← x * 2\nFIM ENQUANTO\nESCREVER x\n```', o: ['32', '16', '30', '64'], c: 0, e: 'x passa por 2, 4, 8, 16, 32. Com 32 a condição `x < 30` é falsa e o ciclo termina.' },
  { m: 1, p: 'No pseudocódigo, `media ← soma / 3` significa:', o: ['A variável media recebe o resultado de soma / 3', 'Compara media com soma / 3', 'Declara a variável media', 'Lê media do teclado'], c: 0, e: 'A seta `←` é a atribuição. A comparação seria `=`.' },
  { m: 1, p: 'No modelo EPS de um programa que converte euros em dólares, a taxa de câmbio e o valor em euros são:', o: ['Entrada', 'Processamento', 'Saída', 'Constantes de saída'], c: 0, e: 'São dados que o programa recebe; a multiplicação é o processamento e o valor em dólares é a saída.' },

  // ── Módulo 2: fundamentos de C ──
  { m: 2, p: 'Em que fase é detetado um erro de sintaxe, como a falta de um `;`?', o: ['Compilação', 'Ligação', 'Execução', 'Pré-processamento'], c: 0, e: 'O compilador analisa a sintaxe. O linker só junta código objeto e bibliotecas.' },
  { m: 2, p: 'Qual é a função do *linker* (ligador)?', o: ['Juntar o código objeto com o das bibliotecas e produzir o executável', 'Tratar as linhas começadas por `#`', 'Traduzir C para linguagem máquina', 'Executar o programa'], c: 0, e: 'O pré-processador trata `#include`/`#define`, o compilador gera código objeto e o linker cria o executável.' },
  { m: 2, p: 'Qual destes identificadores é **válido** em C?', o: ['`nota_final`', '`2nota`', '`nota final`', '`média`'], c: 0, e: 'Identificadores começam por letra ou `_` e não têm espaços nem acentos.' },
  { m: 2, p: 'Qual é o valor de `17 / 5` em C, sendo ambos inteiros?', o: ['3', '3.4', '4', '2'], c: 0, e: 'Divisão inteira: a parte decimal é descartada. `17 % 5` seria 2.' },
  { m: 2, p: 'Qual é o valor de `17 % 5`?', o: ['2', '3', '3.4', '0'], c: 0, e: '`%` devolve o resto da divisão inteira: 17 = 3 × 5 + 2.' },
  { m: 2, p: 'Depois de `int x = 3; int y = x++ * 2;` quais são os valores de x e y?', o: ['x = 4, y = 6', 'x = 4, y = 8', 'x = 3, y = 6', 'x = 3, y = 8'], c: 0, e: 'O pós-incremento usa o valor (3) na expressão e só depois incrementa x.' },
  { m: 2, p: 'Qual o especificador de formato para ler um `double` com `scanf`?', o: ['`%lf`', '`%f`', '`%d`', '`%ld`'], c: 0, e: 'No `scanf`, `%f` é para `float` e `%lf` para `double`.' },
  { m: 2, p: 'Porque se escreve `&` em `scanf("%d", &n);`?', o: ['Para passar o endereço de n, onde o scanf vai escrever o valor lido', 'Para converter n em inteiro', 'Porque n é uma constante', 'É opcional, serve só para legibilidade'], c: 0, e: 'O scanf precisa do endereço da variável para lá guardar o valor.' },
  { m: 2, p: 'Qual o resultado de `(float) 7 / 2`?', o: ['3.5', '3', '3.0', '4'], c: 0, e: 'O cast converte 7 em real antes da divisão, que passa a ser real.' },
  { m: 2, p: 'Qual destas é uma palavra reservada do C?', o: ['`while`', '`inteiro`', '`print`', '`main`'], c: 0, e: '`main` é o nome de uma função, não uma palavra reservada.' },

  // ── Módulo 3: decisão e repetição ──
  { m: 3, p: 'Qual o problema em `if (x = 5) { ... }`?', o: ['Atribui 5 a x e a condição é sempre verdadeira', 'É um erro de compilação', 'Compara x com 5 corretamente', 'A condição é sempre falsa'], c: 0, e: '`=` é atribuição. A comparação faz-se com `==`.' },
  { m: 3, p: 'O que acontece num `switch` quando um `case` não tem `break`?', o: ['A execução continua para o case seguinte', 'O programa dá erro', 'O switch termina', 'Salta para o default'], c: 0, e: 'É o *fall-through*: continua até encontrar um break ou o fim do switch.' },
  { m: 3, p: 'Qual destes tipos **não** pode ser usado na expressão de um `switch`?', o: ['`float`', '`int`', '`char`', '`short`'], c: 0, e: 'O switch só aceita tipos inteiros (incluindo char).' },
  { m: 3, p: 'Qual ciclo executa o bloco **pelo menos uma vez**?', o: ['`do … while`', '`while`', '`for`', 'Nenhum'], c: 0, e: 'O do…while testa a condição no fim de cada iteração.' },
  { m: 3, p: 'Quantas vezes é executado o corpo de `for (int i = 0; i < 10; i += 3)`?', o: ['4', '3', '10', '5'], c: 0, e: 'i toma os valores 0, 3, 6 e 9.' },
  { m: 3, p: 'Qual a saída?\n\n```c\nfor (int i = 1; i <= 6; i++) {\n    if (i % 2 == 0) continue;\n    printf("%d", i);\n}\n```', o: ['135', '246', '123456', '1'], c: 0, e: 'O `continue` salta os pares, ficando só os ímpares.' },
  { m: 3, p: 'Qual o valor de `maior` em `maior = (a > b) ? a : b;` com a = 4 e b = 9?', o: ['9', '4', '1', '0'], c: 0, e: 'Como `a > b` é falso, o operador ternário devolve b.' },
  { m: 3, p: 'Qual a causa mais comum de um ciclo `while` infinito?', o: ['Esquecer de atualizar a variável da condição', 'Usar chavetas', 'Usar `<=` em vez de `<`', 'Declarar variáveis dentro do ciclo'], c: 0, e: 'Se a condição nunca muda, nunca fica falsa.' },
  { m: 3, p: 'Num `if … else if … else`, quantos blocos podem ser executados numa mesma passagem?', o: ['No máximo um', 'Todos os que forem verdadeiros', 'Sempre dois', 'Nenhum, se houver else'], c: 0, e: 'As condições avaliam-se por ordem e só o primeiro bloco verdadeiro executa.' },

  // ── Módulo 4: vetores, strings, structs ──
  { m: 4, p: 'Num vetor declarado `int v[10];`, quais são o primeiro e o último índices válidos?', o: ['0 e 9', '1 e 10', '0 e 10', '1 e 9'], c: 0, e: 'Os índices em C começam em 0; um vetor de N elementos vai até N−1.' },
  { m: 4, p: 'O que acontece ao escrever em `v[10]` num vetor `int v[10]`?', o: ['Comportamento indefinido: pode corromper memória ou terminar o programa', 'Erro de compilação', 'O vetor cresce automaticamente', 'O valor é ignorado'], c: 0, e: 'O C não verifica limites; o erro só se manifesta (ou não) em execução.' },
  { m: 4, p: 'Quantos caracteres úteis cabe, no máximo, em `char s[8];`?', o: ['7', '8', '9', '6'], c: 0, e: 'Uma posição fica reservada para o terminador `\'\\0\'`.' },
  { m: 4, p: 'Como se compara corretamente o conteúdo de duas strings `a` e `b`?', o: ['`strcmp(a, b) == 0`', '`a == b`', '`strcpy(a, b)`', '`strlen(a) == strlen(b)`'], c: 0, e: '`a == b` compara endereços, não o texto. `strcmp` devolve 0 se forem iguais.' },
  { m: 4, p: 'Qual o valor de `strlen("Braga")`?', o: ['5', '6', '4', '7'], c: 0, e: '`strlen` não conta o `\'\\0\'`.' },
  { m: 4, p: 'Qual a diferença entre `\'A\'` e `"A"`?', o: ['`\'A\'` é um carácter; `"A"` é uma string com `\'A\'` e `\'\\0\'`', 'São equivalentes', '`"A"` é um carácter; `\'A\'` é uma string', '`\'A\'` só existe em C++'], c: 0, e: 'Aspas simples para caracteres, duplas para strings.' },
  { m: 4, p: 'Dada `struct Aluno a;`, como se acede ao campo `media`?', o: ['`a.media`', '`a->media`', '`a[media]`', '`media(a)`'], c: 0, e: 'Usa-se o ponto com uma variável estrutura; a seta é para apontadores para estruturas.' },
  { m: 4, p: 'Qual afirmação é verdadeira sobre estruturas em C?', o: ['Podem ser copiadas com `=` mas não comparadas com `==`', 'Podem ser comparadas com `==`', 'Não podem conter vetores', 'Todos os campos têm de ser do mesmo tipo'], c: 0, e: 'A atribuição copia todos os campos; a comparação tem de ser feita campo a campo.' },
  { m: 4, p: 'Porque se prefere `fgets` a `scanf("%s", ...)` para ler um nome completo?', o: ['O scanf com %s pára no primeiro espaço', 'O fgets é mais rápido', 'O scanf não lê strings', 'O fgets converte para maiúsculas'], c: 0, e: '"Ana Silva" com %s fica só "Ana"; o fgets lê a linha inteira.' },

  // ── Módulo 5: pesquisa e ordenação ──
  { m: 5, p: 'No pior caso, quantas comparações faz a pesquisa linear num vetor de n elementos?', o: ['n', 'n/2', 'log n', 'n²'], c: 0, e: 'Se o elemento estiver no fim ou não existir, compara com todos.' },
  { m: 5, p: 'A pesquisa linear exige que o vetor esteja ordenado?', o: ['Não', 'Sim, crescente', 'Sim, decrescente', 'Só para strings'], c: 0, e: 'Funciona com qualquer vetor. É a pesquisa binária que exige ordenação.' },
  { m: 5, p: 'No bubble sort, o que fica garantido no fim da primeira passagem (ordem crescente)?', o: ['O maior elemento está na última posição', 'O menor elemento está na primeira posição', 'O vetor está ordenado', 'Metade do vetor está ordenada'], c: 0, e: 'O maior valor "sobe" como uma bolha até ao fim.' },
  { m: 5, p: 'Qual o vetor após a **primeira** passagem do bubble sort sobre `[5, 1, 4, 2]`?', o: ['`[1, 4, 2, 5]`', '`[1, 2, 4, 5]`', '`[1, 5, 2, 4]`', '`[5, 4, 2, 1]`'], c: 0, e: '5↔1 → [1,5,4,2]; 5↔4 → [1,4,5,2]; 5↔2 → [1,4,2,5].' },
  { m: 5, p: 'Quantas comparações faz o bubble sort não otimizado com n = 5?', o: ['10', '25', '5', '20'], c: 0, e: '4 + 3 + 2 + 1 = 10, ou seja n(n−1)/2.' },
  { m: 5, p: 'Qual a complexidade do bubble sort?', o: ['O(n²)', 'O(n)', 'O(log n)', 'O(1)'], c: 0, e: 'Dois ciclos encaixados sobre n elementos.' },
  { m: 5, p: 'Na versão otimizada do bubble sort, quando se pode parar mais cedo?', o: ['Quando uma passagem completa não faz nenhuma troca', 'Quando se encontra o maior elemento', 'A meio do vetor', 'Nunca'], c: 0, e: 'Sem trocas, todos os vizinhos estão em ordem: o vetor está ordenado.' },
  { m: 5, p: 'Para trocar `v[j]` com `v[j+1]` é necessário:', o: ['Uma variável auxiliar', 'Uma função da biblioteca', 'Um apontador NULL', 'Ordenar primeiro o vetor'], c: 0, e: '`aux = v[j]; v[j] = v[j+1]; v[j+1] = aux;`' },

  // ── Módulo 6: apontadores ──
  { m: 6, p: 'Se `int x = 10; int *p = &x;`, o que vale `*p`?', o: ['10', 'O endereço de x', 'O endereço de p', '0'], c: 0, e: '`*p` desreferencia: dá o valor guardado no endereço apontado.' },
  { m: 6, p: 'O que guarda um apontador?', o: ['Um endereço de memória', 'Uma cópia do valor', 'O tipo da variável', 'O tamanho da variável'], c: 0, e: 'Um apontador é uma variável cujo valor é um endereço.' },
  { m: 6, p: 'Qual a saída?\n\n```c\nint a = 5, b = 7;\nint *p = &a;\n*p = b + 1;\nprintf("%d %d", a, b);\n```', o: ['8 7', '5 8', '5 7', '8 8'], c: 0, e: '`*p = b + 1` escreve 8 em a, porque p aponta para a.' },
  { m: 6, p: 'Num vetor `int v[5]`, a expressão `*(v + 2)` é equivalente a:', o: ['`v[2]`', '`v[0] + 2`', '`&v[2]`', '`v[1]`'], c: 0, e: 'A aritmética de apontadores avança elementos, não bytes.' },
  { m: 6, p: 'Sendo `pa` um apontador para uma estrutura, `pa->nome` equivale a:', o: ['`(*pa).nome`', '`*pa.nome`', '`&pa.nome`', '`pa.nome`'], c: 0, e: 'A seta é abreviatura de desreferenciar e aceder ao campo.' },
  { m: 6, p: 'Porque é que `void trocar(int a, int b)` não troca os valores originais?', o: ['Os parâmetros são passados por valor: a função troca cópias', 'Falta o return', 'int não pode ser trocado', 'Só funciona com float'], c: 0, e: 'É preciso passar os endereços: `trocar(int *a, int *b)` e chamar `trocar(&x, &y)`.' },
  { m: 6, p: 'Para que serve inicializar um apontador com `NULL`?', o: ['Indicar que ainda não aponta para nada válido', 'Apontar para o endereço 1', 'Libertar memória', 'Torná-lo constante'], c: 0, e: 'Permite testar `if (p != NULL)` antes de o usar.' },

  // ── Módulo 7: funções e bibliotecas ──
  { m: 7, p: 'O que é um protótipo de função?', o: ['A declaração do nome, tipo de retorno e parâmetros, sem o corpo', 'A primeira versão da função', 'Uma função sem parâmetros', 'Uma função da biblioteca standard'], c: 0, e: 'Ex.: `int maior(int a, int b);` permite chamar a função antes da definição.' },
  { m: 7, p: 'Qual o tipo de retorno de uma função que não devolve valor?', o: ['`void`', '`int`', '`null`', '`empty`'], c: 0, e: '`void` indica ausência de valor devolvido.' },
  { m: 7, p: 'Uma variável declarada dentro de uma função é:', o: ['Local: só existe dentro dessa função', 'Global', 'Visível em todo o ficheiro', 'Partilhada com o main'], c: 0, e: 'O escopo de uma variável local é o bloco onde foi declarada.' },
  { m: 7, p: 'Como são passados os vetores a uma função em C?', o: ['Por referência: passa-se o endereço do primeiro elemento', 'Por valor: copia-se o vetor inteiro', 'Não podem ser passados', 'Só com `static`'], c: 0, e: 'Por isso a função pode alterar o vetor e precisa de receber o tamanho à parte.' },
  { m: 7, p: 'Uma variável local `static` …', o: ['Mantém o valor entre chamadas da função', 'É visível em todo o programa', 'Não pode ser alterada', 'É apagada no fim de cada chamada'], c: 0, e: 'É inicializada uma só vez e conserva o valor.' },
  { m: 7, p: 'Em que biblioteca está a função `sqrt`?', o: ['`math.h`', '`stdlib.h`', '`string.h`', '`stdio.h`'], c: 0, e: 'No Linux é preciso ligar com `-lm` ao compilar.' },
  { m: 7, p: 'Qual a diferença entre `#include <x.h>` e `#include "x.h"`?', o: ['Com aspas procura primeiro na pasta do projeto', 'Não há diferença', 'Com ângulos é para bibliotecas do utilizador', 'Com aspas o ficheiro é opcional'], c: 0, e: 'Os ângulos procuram nas pastas do sistema; as aspas, primeiro no projeto.' },
  { m: 7, p: 'Para que serve o par `#ifndef NOTAS_H / #define NOTAS_H / #endif`?', o: ['Evitar que o cabeçalho seja incluído duas vezes', 'Definir uma constante', 'Compilar o ficheiro .c', 'Ligar a biblioteca'], c: 0, e: 'É a guarda de inclusão.' },
  { m: 7, p: 'Qual expressão gera um inteiro aleatório de 1 a 6?', o: ['`rand() % 6 + 1`', '`rand() % 7`', '`rand(1, 6)`', '`rand() % 6`'], c: 0, e: '`rand() % 6` dá 0–5; somando 1 fica 1–6.' },

  // ── Módulo 8: ficheiros ──
  { m: 8, p: 'Que modo de `fopen` apaga o conteúdo de um ficheiro já existente?', o: ['`"w"`', '`"a"`', '`"r"`', '`"r+"`'], c: 0, e: '`"w"` cria ou trunca. Para acrescentar ao fim usa-se `"a"`.' },
  { m: 8, p: 'O que devolve `fopen` quando não consegue abrir o ficheiro?', o: ['`NULL`', '`0` como inteiro', '`EOF`', 'Um ficheiro vazio'], c: 0, e: 'Deve-se testar sempre `if (f == NULL)`.' },
  { m: 8, p: 'Que modo usar para acrescentar linhas a um registo sem perder o que já lá está?', o: ['`"a"`', '`"w"`', '`"r"`', '`"wb"`'], c: 0, e: 'O modo append escreve sempre no fim.' },
  { m: 8, p: 'O que devolve `fgets` quando chega ao fim do ficheiro?', o: ['`NULL`', '`EOF`', '`0`', 'Uma string vazia'], c: 0, e: 'Por isso o ciclo típico é `while (fgets(...) != NULL)`.' },
  { m: 8, p: 'Porque se evita `while (!feof(f))`?', o: ['O feof só fica verdadeiro depois de uma leitura falhar, o que leva a processar a última linha duas vezes', 'O feof não existe em C', 'É mais lento', 'Fecha o ficheiro'], c: 0, e: 'Deve-se testar o valor devolvido pela própria função de leitura.' },
  { m: 8, p: 'Qual função escreve texto formatado num ficheiro?', o: ['`fprintf`', '`printf`', '`fputc`', '`fwrite`'], c: 0, e: '`fprintf(f, "%d\\n", x)` funciona como o printf, mas para o ficheiro f.' },
  { m: 8, p: 'Depois de terminar de trabalhar com um ficheiro deve-se:', o: ['Chamar `fclose`', 'Chamar `free`', 'Pôr o apontador a 0', 'Nada, fecha sozinho'], c: 0, e: 'O fclose garante que os dados em memória são escritos e liberta o recurso.' },
]

const trabalhos = {
  tp: {
    titulo: 'Trabalhos Práticos: gestão de uma turma em C',
    enunciado: `A ficha da UC prevê **dois trabalhos práticos** (40% da nota, mínimo 7 valores). Este enunciado junta os dois numa aplicação que cresce.

## Trabalho 1 · Turma em memória (módulos 1–5)

Desenvolve em C um programa de consola com um menu que permita:

1. Inserir alunos (número, nome, três notas) num vetor de estruturas, até 50 alunos.
2. Listar todos os alunos com a média de cada um.
3. Pesquisar um aluno pelo número (pesquisa linear).
4. Ordenar a turma por média decrescente (ordenação bolha) e mostrar a classificação.
5. Mostrar estatísticas: média da turma, melhor e pior aluno, número de aprovados (média ≥ 9,5).

Valida todas as entradas (notas entre 0 e 20, números de aluno sem repetição).

## Trabalho 2 · Modularização e persistência (módulos 6–8)

Evolui o Trabalho 1:

1. Organiza o código em funções e numa biblioteca própria (\`turma.h\` / \`turma.c\`), com o \`main.c\` só a tratar do menu.
2. Usa apontadores para as funções que alteram alunos (por exemplo \`void editar(Aluno *a)\`).
3. Guarda a turma num ficheiro de texto ao sair e carrega-a ao arrancar.
4. Exporta um relatório \`pauta.txt\` com a lista ordenada e as estatísticas.

## Entrega

Código-fonte comentado, um ficheiro \`LEIA-ME.txt\` com as instruções de compilação e um pequeno relatório (2–3 páginas) com as decisões tomadas e os testes feitos.`,
    criterios: [
      { t: 'T1: menu, inserção, listagem e validação de dados', peso: 20 },
      { t: 'T1: pesquisa linear e ordenação bolha corretas', peso: 15 },
      { t: 'T1: estatísticas da turma', peso: 10 },
      { t: 'T2: funções e biblioteca própria (.h / .c)', peso: 20 },
      { t: 'T2: uso correto de apontadores', peso: 10 },
      { t: 'T2: persistência em ficheiro e relatório exportado', peso: 15 },
      { t: 'Boas práticas: nomes, indentação, comentários e relatório', peso: 10 },
    ],
  },
}

export default { aulas, questoes, trabalhos }
