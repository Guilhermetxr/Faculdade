# Processamento de texto: estilos, campos e índices

O **Word**, o **LibreOffice Writer** e o **Google Docs** fazem muito mais do que escrever. A diferença entre um documento amador e um profissional está quase toda nos **estilos**.

## Estilos

Um **estilo** é um conjunto de formatações com um nome: *Título 1*, *Título 2*, *Normal*, *Citação*. Em vez de pôr cada título a negrito, 16 pt e azul à mão, aplicas o estilo *Título 1*.

Vantagens:

- **Consistência**: todos os títulos iguais.
- **Rapidez**: mudas o estilo uma vez e todo o documento atualiza.
- **Estrutura**: o programa passa a saber o que é título, e isso permite o **índice automático**, o **painel de navegação** e a exportação para PDF com marcadores.

Para alterar um estilo: botão direito sobre ele na galeria → *Modificar*. Podes criar estilos próprios, por exemplo *Código* com letra monoespaçada.

**Estilos de parágrafo** afetam o parágrafo inteiro (alinhamento, espaçamento, avanços); **estilos de carácter** afetam só o texto selecionado.

Outras ferramentas de formatação de um documento longo:

- **Quebra de página** (`Ctrl+Enter`) em vez de vários Enter.
- **Quebra de secção**: permite orientação, margens ou cabeçalhos diferentes numa parte do documento (por exemplo, um anexo em paisagem).
- **Cabeçalho e rodapé**, com a opção "primeira página diferente" para a capa.

## Campos automáticos

Um **campo** é um texto que o programa calcula e atualiza sozinho:

| Campo | Exemplo |
|---|---|
| Número de página | "Página 3 de 12" |
| Data e hora | Atualiza ao abrir ou fica fixa |
| Nome do ficheiro, autor | Propriedades do documento |
| Legendas | "Figura 1", "Tabela 2", numeradas automaticamente |
| Referências cruzadas | "ver Figura 3", atualiza se a figura mudar de número |

Para atualizar todos os campos: selecionar tudo (`Ctrl+A`) e `F9` no Word.

## Índices

**Índice (sumário).** Gerado a partir dos estilos de título: *Referências → Índice* (Word) ou *Inserir → Índice e sumário* (Writer). Se mudares os títulos ou as páginas, basta **atualizar o índice**. Nunca escrevas o índice à mão.

**Índice de figuras/tabelas.** Gerado a partir das **legendas**.

**Índice remissivo.** Lista alfabética de termos com as páginas onde aparecem, no fim do documento. Marca-se cada entrada e gera-se o índice.

**Notas de rodapé** (`Alt+Ctrl+F` no Word) e **bibliografia** também são automáticas.

## Estrutura recomendada para um relatório

1. Capa (sem número de página)
2. Índice
3. Introdução
4. Capítulos (estilo *Título 1*, secções em *Título 2*)
5. Conclusão
6. Bibliografia
7. Anexos

## Exercícios

1. Num relatório de 30 páginas mudaste o tipo de letra de todos os títulos à mão e esqueceste-te de dois. O que devias ter feito?
2. Acrescentaste uma figura no início do capítulo 2. O que acontece às legendas e referências cruzadas seguintes?
3. Como pôr só o anexo em orientação paisagem?

<details>
<summary>Ver resolução</summary>

**1.** Usar o estilo *Título 1* em todos os títulos e modificar o estilo uma única vez.

**2.** São campos: a numeração atualiza (pode ser preciso `F9` para as referências cruzadas).

**3.** Inserir uma quebra de secção antes e depois do anexo e mudar a orientação só dessa secção.

</details>
