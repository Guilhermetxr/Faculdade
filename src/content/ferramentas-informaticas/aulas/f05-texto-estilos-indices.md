# Processamento de texto: estilos, campos e índices

> **No fim desta aula consegues:**
> - explicar porque é que os estilos são a base de qualquer documento longo;
> - aplicar, modificar e criar estilos de parágrafo e de carácter;
> - ligar a numeração dos títulos aos estilos (1, 1.1, 1.1.1) e navegar com o Painel de Navegação;
> - usar quebras de página e de secção para mudar a orientação, os cabeçalhos e a numeração das páginas;
> - inserir campos (números de página, datas, legendas, referências cruzadas) e atualizá-los;
> - gerar índices automáticos (sumário, índice de figuras) e gerir citações e bibliografia;
> - estruturar um relatório académico.

## Porque é que os estilos importam

Imagina um relatório de 30 páginas com 25 títulos. Formataste cada título à mão: Calibri, 16 pt, negrito, azul. O professor pede para mudar todos os títulos para preto e 14 pt. Vais mudar 25 títulos um a um, e de certeza que te escapa algum.

Com **estilos**, mudas **um** estilo e os 25 títulos mudam sozinhos. Mas o mais importante não é poupar tempo: é que o Word passa a **saber a estrutura do documento**. Um texto formatado à mão com letra grande é, para o Word, só texto com letra grande. Um texto com o estilo **Título 1** é um **título**, e isso permite:

- gerar o **índice automático**;
- navegar pelo documento com o **Painel de Navegação**;
- **numerar** os capítulos automaticamente (1, 1.1, 1.2, 2…);
- criar **referências cruzadas** ("ver capítulo 3");
- exportar para PDF com **marcadores** clicáveis;
- tornar o documento **acessível** a quem usa leitores de ecrã.

Regra de ouro desta aula: **formata com estilos, não à mão**.

## Mostrar o que não se vê

Antes de mais, ativa **Base** → **Mostrar Tudo** (¶), ou **Ctrl + Shift + 8**. Passas a ver as marcas de formatação: `¶` (fim de parágrafo), `·` (espaço), `→` (tabulação), as quebras de página e de secção. Muitos "mistérios" de formatação resolvem-se assim: aquela página em branco que não desaparece é afinal uma quebra de página escondida.

E dois maus hábitos a abandonar:

- **Enter repetido para mudar de página.** Quando o texto acima mudar, tudo se desalinha. Usa **quebra de página**: **Ctrl + Enter**.
- **Espaços repetidos para alinhar.** Usa tabulações, avanços ou tabelas.

## Estilos

### Tipos de estilo

| Tipo | Aplica-se a | Exemplo |
|---|---|---|
| **Parágrafo** | Ao parágrafo inteiro: letra, espaçamento, avanços, alinhamento, nível de destaque | Normal, Título 1, Título 2, Citação |
| **Carácter** | Só ao texto selecionado | Ênfase, Forte, Código |
| **Ligado** | Funciona como parágrafo ou como carácter, conforme o que estiver selecionado | A maioria dos títulos |
| **Tabela** e **lista** | Tabelas e listas | Grelha de Tabela |

### Os estilos principais

- **Normal**: o estilo base do texto corrido. Quase todos os outros estilos são baseados nele: mudar o tipo de letra do Normal muda o de quase todo o documento.
- **Título 1, Título 2, Título 3**: os níveis de títulos (capítulos, secções, subsecções). São estes que entram no índice.
- **Título** (sem número): o título do documento, na capa; **não** entra no índice.
- **Legenda**: o texto por baixo de figuras e tabelas.

### Aplicar

Coloca o cursor no parágrafo (não precisas de selecionar tudo) e clica no estilo na galeria **Base** → **Estilos**. Atalhos: **Ctrl + Alt + 1 / 2 / 3** para Título 1/2/3; **Ctrl + Shift + N** para Normal. O painel completo de estilos abre-se com **Ctrl + Alt + Shift + S**.

### Modificar

Botão direito no estilo → **Modificar…**: tipo de letra, tamanho, cor, alinhamento, e em **Formatar** → **Parágrafo**: espaçamento antes e depois, entrelinhamento, avanços, e as opções de **Quebras de linha e de página**:

- **Manter com o seguinte**: o título nunca fica sozinho no fundo de uma página, separado do texto que lhe pertence (ativo por omissão nos títulos);
- **Quebra de página antes**: cada capítulo começa numa página nova (útil no Título 1).

Outra forma: formata um parágrafo à mão como queres, botão direito no estilo → **Atualizar [estilo] para Corresponder à Seleção**.

No fundo da janela, escolhe **Novos documentos baseados neste modelo** se quiseres que a alteração fique para todos os documentos futuros; caso contrário, só afeta este.

### Criar

Na galeria de estilos → **Criar um Estilo**. Define: nome, tipo, **estilo baseado em** (herda as características; se mudares o original, o novo também muda) e **estilo do parágrafo seguinte** (por exemplo, depois de um Título 1 vem um Normal, para não teres de mudar à mão).

### Conjuntos de estilos e temas

Em **Estrutura** (*Design*) há **conjuntos de estilos** (que mudam todos os estilos de uma vez) e **temas** (cores e tipos de letra), como no PowerPoint.

## Numeração de títulos e Painel de Navegação

### Lista de vários níveis ligada aos títulos

Para os capítulos ficarem numerados automaticamente (1, 1.1, 1.1.1):

1. Põe o cursor num Título 1.
2. **Base** → **Lista de Vários Níveis** (o botão com 1, a, i) → escolhe na biblioteca a opção que mostra "1 Título 1, 1.1 Título 2, 1.1.1 Título 3".

A partir daí, todos os títulos ficam numerados e a numeração atualiza-se sozinha quando acrescentas, removes ou mudas a ordem dos capítulos. **Nunca escrevas os números dos capítulos à mão.**

### Painel de Navegação

**Ver** → **Painel de Navegação** (ou Ctrl + F). Mostra a árvore de títulos: clica para saltar para um capítulo; **arrasta** um título para mover o capítulo inteiro com todo o texto; botão direito para promover/despromover. Só funciona se usaste os estilos de título.

## Secções

Uma **secção** é uma parte do documento que pode ter **configuração de página própria**: orientação, margens, colunas, cabeçalhos e rodapés, numeração de páginas. Um documento novo tem uma só secção. Para criar mais: **Esquema** → **Quebras** → **Quebras de Secção** → **Página Seguinte**.

Usos típicos num relatório:

| Necessidade | Solução |
|---|---|
| Uma página **horizontal** (uma tabela larga) no meio de páginas verticais | Quebra de secção antes e depois; mudar a orientação só nessa secção |
| **Capa sem número**; índice com numeração romana (i, ii, iii); texto principal a começar em 1 | Uma secção para cada parte, com formatos de número diferentes |
| Cabeçalho com o nome do capítulo, diferente em cada capítulo | Uma secção por capítulo |
| Texto a **duas colunas** só numa parte | Quebra de secção **Contínua** |

### Cabeçalhos, rodapés e números de página

**Inserir** → **Cabeçalho** / **Rodapé** / **Número de Página**. Dentro do cabeçalho:

- **Primeira página diferente**: a capa não tem cabeçalho nem número;
- **Páginas pares e ímpares diferentes**: para documentos impressos frente e verso;
- **Ligar ao Anterior**: ativo por omissão, faz a secção repetir o cabeçalho da anterior. **Desativa-o** para teres um cabeçalho diferente numa secção. É a causa de 90 % das frustrações com cabeçalhos!
- **Formatar Números de Página**: escolher o formato (1, 2, 3 ou i, ii, iii) e **Começar em** um número específico.

### Exemplo resolvido: numeração de um relatório

Objetivo: capa sem número; índice numerado em romano; introdução a começar na página 1.

1. Depois da capa, **Quebra de secção** → Página Seguinte. Depois do índice, outra.
2. Na secção 2 (índice): abre o rodapé, **desativa Ligar ao Anterior**, insere o número de página, **Formatar Números de Página** → i, ii, iii, começar em i.
3. Na secção 3 (texto): abre o rodapé, **desativa Ligar ao Anterior**, **Formatar Números de Página** → 1, 2, 3, **Começar em 1**.
4. Na secção 1 (capa): apaga o número de página (ou ativa Primeira página diferente).

## Campos

Um **campo** é um **código que o Word substitui por um valor calculado automaticamente**: o número da página, a data, o número de páginas, o nome do ficheiro, o número de uma figura. Os índices também são campos.

| Campo | Onde | Exemplo |
|---|---|---|
| Número de página | Inserir → Número de Página | "Página 3 de 28" (campos PAGE e NUMPAGES) |
| Data e hora | Inserir → Data e Hora (com **Atualizar automaticamente**) | Num modelo de carta, a data fica sempre a do dia |
| Outros | **Inserir** → **Peças Rápidas** → **Campo** | Nome do ficheiro, autor, tamanho |

Os campos aparecem com **fundo cinzento** quando clicas neles. Atalhos:

- **F9**: atualizar o campo selecionado (Ctrl + A, F9 atualiza todos);
- **Alt + F9**: alternar entre ver os **códigos** dos campos e os **resultados**.

Os campos atualizam-se automaticamente ao imprimir ou exportar para PDF (verifica em Ficheiro → Opções → Apresentar → "Atualizar campos antes de imprimir").

### Legendas

Figuras e tabelas devem ter legenda numerada: "Figura 3 – Diagrama da base de dados". Faz-se com **Referências** → **Inserir Legenda**: escolhes o rótulo (Figura, Tabela, Equação), e o número é um campo que se atualiza sozinho quando acrescentas figuras antes. Convenção habitual: legendas de **tabelas por cima**, de **figuras por baixo**.

### Referências cruzadas

No texto, em vez de escreveres "como se vê na Figura 3" à mão (e ficar errado quando a figura passar a ser a 4), usa **Referências** → **Referência Cruzada** → tipo Figura → "Apenas rótulo e número". O Word insere um campo que acompanha a numeração. Funciona também para títulos ("ver capítulo 2.3"), páginas e notas.

## Índices

### O índice (sumário)

**Referências** → **Índice** → escolhe um estilo automático. O Word recolhe todos os parágrafos com estilos de Título 1, 2 e 3 e cria o índice com os números de página, com hiperligações (Ctrl + clique para saltar).

O índice **não se atualiza sozinho** enquanto escreves: **Referências** → **Atualizar Índice** (ou clica nele e F9) → **Atualizar o índice inteiro**. Faz isto sempre antes de entregar.

Em **Índice Personalizado** escolhes quantos níveis aparecem, o carácter de preenchimento (os pontinhos) e os formatos. Para um parágrafo que não é título aparecer no índice, usa **Adicionar Texto** (atribui um nível).

### Outros índices

- **Índice de figuras** / **de tabelas**: **Referências** → **Inserir Índice de Ilustrações**, escolhendo o rótulo. Só funciona se usaste **Inserir Legenda**.
- **Índice remissivo** (alfabético de termos, no fim de livros): marcar as entradas (**Referências** → **Marcar Entrada**) e depois **Inserir Índice Remissivo**.

### Notas de rodapé

**Referências** → **Inserir Nota de Rodapé** (Ctrl + Alt + F): insere um número no texto e a nota no fundo da página, numerada automaticamente. As **notas de fim** ficam no fim do documento ou da secção.

### Citações e bibliografia

Num trabalho académico, cada ideia que não é tua precisa de uma **citação**, e as fontes vão numa **bibliografia** no fim. O Word ajuda:

1. **Referências** → **Estilo** → escolhe a norma pedida (muito usada: **APA**).
2. **Inserir Citação** → **Adicionar Nova Origem**: tipo (livro, artigo, *site*), autor, título, ano…
3. Insere as citações no texto: (Damas, 1999).
4. No fim, **Bibliografia** → escolhe um formato. A lista é gerada e ordenada automaticamente.

Copiar texto de outros sem citar é **plágio**, uma falta grave em qualquer instituição de ensino superior.

## Estrutura recomendada para um relatório

| Parte | Notas | Numeração |
|---|---|---|
| **Capa** | Instituição, curso, UC, título, autor, número, docente, data | sem número |
| **Resumo** (opcional) | 150–250 palavras | romana |
| **Índice** | Automático; e índices de figuras e tabelas se houver | romana |
| **1. Introdução** | Contexto, objetivos, estrutura do relatório | árabe, a partir de 1 |
| **2… Desenvolvimento** | Capítulos com Título 1, secções com Título 2 | |
| **Conclusão** | Síntese, resultados, limitações, trabalho futuro | |
| **Referências bibliográficas** | Automáticas, na norma pedida | |
| **Anexos** | Material de apoio (código, inquéritos) | |

Formatação habitual (confirma sempre as normas do professor): texto em 11–12 pt, entrelinha 1,15–1,5, **justificado**, margens de 2,5 cm, títulos numerados, figuras e tabelas com legenda e referidas no texto.

### Usar modelos

Se vais fazer muitos documentos com a mesma formatação, guarda um como **modelo** (**Ficheiro** → **Guardar Como** → tipo **Modelo do Word (.dotx)**). Ao abrires o modelo, é criado um documento novo com todos os estilos, a capa e as secções prontos.

## Exercício guiado

1. Abre um documento novo e ativa o Mostrar Tudo (¶).
2. Escreve uma capa, depois Ctrl + Enter, e depois três capítulos (Introdução, Desenvolvimento, Conclusão), cada um com duas secções e dois parágrafos de texto (podes usar `=lorem(2)` e Enter para gerar texto de exemplo).
3. Aplica Título 1 aos capítulos e Título 2 às secções. Abre o Painel de Navegação e arrasta a Conclusão para antes do Desenvolvimento, e depois volta a pô-la no sítio.
4. Aplica a Lista de Vários Níveis ligada aos títulos.
5. Modifica o estilo Título 1: 16 pt, cor preta, Quebra de página antes.
6. Insere uma imagem no capítulo 2 com uma legenda; no texto, faz uma referência cruzada para ela.
7. Depois da capa, insere um índice automático; depois do índice, uma quebra de secção. Configura a numeração: capa sem número, índice em romano, texto a começar em 1.
8. Acrescenta um capítulo novo e atualiza o índice e os campos (Ctrl + A, F9).
9. Exporta para PDF e verifica os marcadores no leitor de PDF.

## Erros comuns

- Formatar títulos à mão em vez de usar estilos.
- Escrever os números dos capítulos à mão.
- Usar Enter repetido para mudar de página, ou espaços para alinhar.
- Não desativar **Ligar ao Anterior** e estragar os cabeçalhos de outras secções.
- Esquecer de **atualizar o índice** antes de entregar.
- Escrever "Figura 3" à mão em vez de usar legendas e referências cruzadas.
- Usar o estilo **Título** (da capa) para os capítulos, que depois não aparecem no índice.

## Resumo

- **Estilos** = formatação consistente **e** estrutura; Título 1/2/3 para títulos, Normal para texto; modifica o estilo, não o texto.
- **Mostrar Tudo** (¶); **Ctrl + Enter** para quebras de página.
- **Lista de Vários Níveis** para numerar capítulos; **Painel de Navegação** para reorganizar.
- **Secções** para orientação, cabeçalhos e numeração diferentes; atenção ao **Ligar ao Anterior**.
- **Campos** (página, data, legendas, referências cruzadas): **F9** atualiza, **Alt + F9** mostra os códigos.
- **Índices** automáticos a partir dos estilos; índice de figuras a partir das legendas; **atualizar** antes de entregar.
- **Citações e bibliografia** automáticas, numa norma como a APA.

## Exercícios

### Aquecer

1. Indica três vantagens de usar estilos de título.
2. Que atalho insere uma quebra de página? E qual atualiza os campos?
3. Para que serve a opção "Manter com o seguinte"?

### Treinar

4. Acrescentaste dois capítulos e o índice não mudou. Porquê, e como resolves?
5. O teu relatório tem uma tabela muito larga na página 12. Explica, passo a passo, como pôr só essa página na horizontal.
6. Faz o exercício guiado desta aula.

### Desafio

7. Cria um modelo (`.dotx`) para os relatórios do curso, com: capa com os campos da EsACT preenchidos e espaços para título, aluno e UC; secções para capa, índice e texto com a numeração correta; estilos de título e de texto definidos; índice automático já inserido; e cabeçalho com o nome da UC a partir da introdução.

<details>
<summary>Ver resolução</summary>

**1.** Exemplos: índice automático; Painel de Navegação; numeração automática dos capítulos; formatação consistente que se muda num só sítio; referências cruzadas; marcadores no PDF; acessibilidade.

**2.** Quebra de página: Ctrl + Enter. Atualizar campos: F9 (com Ctrl + A antes, para todos).

**3.** Para o parágrafo (normalmente um título) ficar sempre na mesma página que o parágrafo seguinte, evitando títulos sozinhos no fundo de uma página.

**4.** O índice não se atualiza automaticamente enquanto se escreve. Clica no índice → Atualizar Índice → Atualizar o índice inteiro. (Se os capítulos novos continuarem a não aparecer, é porque não têm o estilo Título 1.)

**5.** Coloca o cursor no fim da página 11 → Esquema → Quebras → Quebra de secção Página Seguinte. Faz o mesmo no fim da página 12. Coloca o cursor na página 12 → Esquema → Orientação → Horizontal. Como a página está numa secção própria, só ela muda. Verifica os cabeçalhos e a numeração das secções seguintes.

</details>

## Para ir mais longe

- O suporte da Microsoft tem guias em português sobre estilos, secções e índices.
- No LibreOffice Writer, os mesmos conceitos existem com nomes parecidos: **Estilos** (F11), **Inserir** → **Índices e Tabelas**, **Formatar** → **Colunas** / **Secções**.
