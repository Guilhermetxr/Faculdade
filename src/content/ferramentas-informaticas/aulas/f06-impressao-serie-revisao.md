# Impressão em série, revisão e exportação

> **No fim desta aula consegues:**
> - explicar os três elementos da impressão em série (documento principal, origem de dados, campos);
> - preparar uma origem de dados no Excel corretamente;
> - criar cartas, *emails*, envelopes e etiquetas personalizados com a impressão em série, incluindo regras condicionais;
> - rever documentos em equipa com o controlo de alterações, comentários e comparação;
> - usar a verificação ortográfica no idioma certo, o localizar e substituir avançado e a contagem de palavras;
> - proteger, inspecionar, imprimir e exportar documentos para PDF.

## Impressão em série

### O problema

A escola tem de enviar uma carta a 200 alunos a informar a data e a sala do exame de cada um. Escrever 200 cartas à mão é impensável; copiar e colar 200 vezes, mudando nome, data e sala, é lento e vai ter erros.

A **impressão em série** (*mail merge*, em inglês; no LibreOffice, "impressão em série" ou "assistente de mala direta") **junta um documento modelo com uma lista de dados para produzir automaticamente um documento personalizado por cada linha da lista**.

### Os três elementos

| Elemento | O que é | Exemplo |
|---|---|---|
| **Documento principal** | O texto comum a todos, com "espaços" para os dados variáveis | A carta: "Caro(a) ___, o seu exame é no dia ___ na sala ___." |
| **Origem de dados** | A lista com os dados de cada destinatário: uma linha por destinatário, uma coluna por campo | Uma folha de Excel com Nome, Data, Sala |
| **Campos de impressão em série** | Os marcadores no documento principal que dizem onde entra cada coluna | «Nome», «Data», «Sala» |

<figure>
<svg viewBox="0 0 540 200" role="img" aria-label="Impressão em série: um documento principal com campos e uma tabela de dados com três linhas juntam-se e produzem três cartas personalizadas">
<defs><marker id="seta-f06" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<rect class="f" x="10" y="15" width="170" height="80" rx="6"/><text x="95" y="36" text-anchor="middle" font-size="13">Documento principal</text>
<text x="22" y="58" class="r">Caro(a) «Nome»,</text><text x="22" y="76" class="r">exame a «Data», sala «Sala»</text>
<rect class="f" x="10" y="110" width="170" height="80" rx="6"/><text x="95" y="130" text-anchor="middle" font-size="13">Origem de dados</text>
<text x="22" y="150" class="r">Ana · 12/06 · B1.04</text><text x="22" y="166" class="r">Rui · 13/06 · A2.01</text><text x="22" y="182" class="r">Inês · 12/06 · B1.04</text>
<line class="l" x1="180" y1="55" x2="248" y2="95" marker-end="url(#seta-f06)"/><line class="l" x1="180" y1="150" x2="248" y2="110" marker-end="url(#seta-f06)"/>
<rect class="d" x="250" y="80" width="90" height="40" rx="20"/><text x="295" y="105" text-anchor="middle" font-size="13">Unir</text>
<line class="l" x1="340" y1="100" x2="378" y2="100" marker-end="url(#seta-f06)"/>
<g class="r"><rect class="f" x="380" y="40" width="150" height="34" rx="4"/><text x="392" y="62">Caro(a) Ana, … B1.04</text>
<rect class="f" x="390" y="83" width="140" height="34" rx="4"/><text x="400" y="105">Caro(a) Rui, … A2.01</text>
<rect class="f" x="400" y="126" width="130" height="34" rx="4"/><text x="408" y="148">Caro(a) Inês, …</text></g>
</svg>
<figcaption>Um documento + uma lista = um documento por linha.</figcaption>
</figure>

Usos: cartas, convites, certificados (um por formando), *emails* personalizados, envelopes, etiquetas de morada, cartões de identificação, recibos.

### Preparar a origem de dados

A maior parte dos problemas da impressão em série vem de uma **origem de dados mal feita**. No Excel:

- **A primeira linha tem os cabeçalhos** (nomes das colunas): `Nome`, `Apelido`, `Email`, `Morada`, `CodPostal`, `Localidade`.
- **Uma linha por destinatário**, sem linhas vazias nem linhas de totais.
- **Um dado por coluna**: separa nome e apelido, código postal e localidade (permite usar cada um à parte e ordenar).
- Sem células unidas, sem títulos por cima da tabela.
- Os **códigos postais** (`5370-326`) e os telemóveis guardados como **texto**, para não perderem zeros nem formatos.

### Os passos (Word, separador **Mailings** / **Correspondência**)

1. **Iniciar Impressão em Série** → escolher o tipo: Cartas, Mensagens de Correio Eletrónico, Envelopes, Etiquetas ou Diretório (uma lista com todos os registos no mesmo documento).
2. **Selecionar Destinatários** → **Utilizar uma Lista Existente** → escolher o ficheiro Excel e a folha.
3. **Editar Lista de Destinatários** (opcional): desmarcar registos, **ordenar** (por apelido, por localidade) e **filtrar** (por exemplo, só os alunos com exame no dia 12).
4. Escrever o documento principal e **Inserir Campo de Impressão em Série** onde entram os dados. Também há atalhos prontos: **Bloco de Endereço** e **Linha de Saudação**.
5. **Pré-visualizar Resultados**: ver cada documento com os dados reais, usando as setas para passar de registo em registo. **Verifica alguns antes de continuar.**
6. **Concluir e Unir**:
   - **Editar Documentos Individuais**: cria um documento novo com todas as cartas (podes rever e guardar);
   - **Imprimir Documentos**;
   - **Enviar Mensagens de Correio Eletrónico**: envia um *email* a cada destinatário, usando a coluna do *email* e um assunto à escolha (requer o Outlook configurado).

### Regras (texto condicional)

Às vezes o texto muda conforme os dados. Em **Regras** → **Se…Então…Senão**:

> Se `Genero` for igual a `F`, inserir "Cara"; senão, inserir "Caro".

> Se `Media` for maior ou igual a `9,5`, inserir "Parabéns, foi aprovado(a)."; senão, inserir "Pode inscrever-se na época de recurso."

Outras regras úteis: **Ignorar Registo Se** (não gerar documento para certos registos) e **Pedir** (perguntar um valor ao unir).

### Formatar números e datas que vêm do Excel

Um problema clássico: no Excel a média é `14,5`, mas na carta aparece `14,500000000001`, ou uma data aparece no formato americano. Soluções:

- No Excel, criar uma coluna de texto já formatada (função `TEXTO`, aula 7): `=TEXTO(C2;"0,0")`.
- No Word, editar o código do campo (Alt + F9) e acrescentar um formato: `{ MERGEFIELD Media \# "0,0" }` ou `{ MERGEFIELD Data \@ "dd/MM/yyyy" }`. Alt + F9 de novo para voltar.

### Envelopes e etiquetas

- **Envelopes**: escolhe o tamanho (DL é o mais comum para cartas), insere o Bloco de Endereço na zona do destinatário.
- **Etiquetas**: escolhe o fabricante e a referência das folhas de etiquetas que tens (estão impressas na caixa); insere os campos na primeira etiqueta e clica em **Atualizar Etiquetas** para replicar o esquema em todas.

## Revisão de documentos

### Verificação ortográfica e gramatical

O Word sublinha os erros ortográficos (vermelho) e gramaticais (azul). **F7** abre o painel de revisão.

Um pormenor que te interessa especialmente: o **idioma de revisão**. Se o documento estiver marcado como **Português (Brasil)**, o Word vai aceitar "facto" como erro e sugerir "fato", e "receção" como erro e sugerir "recepção". Para trabalhos em Portugal, seleciona todo o texto (Ctrl + A) → **Rever** → **Idioma** → **Definir Idioma de Revisão** → **Português (Portugal)**. Muda também o idioma predefinido do Office para que os documentos novos já comecem certos. (As diferenças de ortografia entre as duas variantes são o tema de uma aula de Técnicas de Expressão e Comunicação.)

Lembra-te: o corretor não apanha tudo. "Vou à sessão" e "Vou à secção" estão ambas bem escritas, mas só uma faz sentido. Lê sempre.

Outras ferramentas em **Rever**: **Dicionário de Sinónimos** (Shift + F7) e **Contar Palavras**, que dá o número de palavras, caracteres (com e sem espaços), parágrafos e páginas. Muitos trabalhos têm limites ("máximo 2000 palavras") e convém saber se os índices e a bibliografia contam.

### Localizar e substituir

**Ctrl + H** abre o Localizar e Substituir. Em **Mais >>** há opções poderosas:

- **Só palavras inteiras**: substituir "ano" sem mexer em "Janeiro" ou "humano";
- **Maiúsculas/minúsculas**;
- **Formatação**: procurar todo o texto a negrito e substituí-lo por um estilo, por exemplo;
- **Especial**: procurar marcas de parágrafo (`^p`), tabulações (`^t`), quebras de página manuais (`^m`). Exemplo: substituir `^p^p` por `^p` elimina os parágrafos vazios duplicados;
- **Utilizar carateres universais** (*wildcards*): padrões como `[0-9]{4}` (quatro algarismos seguidos).

### Controlar alterações

Quando várias pessoas trabalham num documento (um trabalho de grupo, um professor que revê o teu relatório), é preciso **ver o que cada um mudou**. **Rever** → **Controlar Alterações** (Ctrl + Shift + E): a partir daí, tudo o que for inserido aparece **sublinhado e a cor**, o que for eliminado aparece **riscado** (ou em balões na margem), e cada alteração fica associada ao autor e à data.

Depois, quem tem a última palavra percorre as alterações com **Seguinte** / **Anterior** e decide: **Aceitar** ou **Rejeitar** cada uma, ou todas de uma vez.

Na lista **Marcação Simples / Toda a Marcação / Sem Marcação / Original** escolhes como ver o documento. Atenção: escolher "Sem Marcação" só **esconde** as alterações, não as aceita. Um documento entregue com alterações por aceitar pode mostrar coisas que não querias (incluindo comentários internos).

### Comentários

**Rever** → **Novo Comentário** (Ctrl + Alt + M): uma nota na margem, associada a um pedaço de texto, sem alterar o documento. É a forma educada de sugerir ("Este parágrafo não estaria melhor no capítulo 2?") e de discutir (responder ao comentário, **Resolver** quando estiver tratado). Podes mencionar colegas com @nome nos documentos partilhados (aula 9).

### Comparar e combinar

Se recebeste de volta uma versão alterada **sem** controlo de alterações, **Rever** → **Comparar** → **Comparar…** escolhe o documento original e o revisto, e o Word cria um terceiro documento com as diferenças marcadas como alterações controladas. **Combinar** junta as revisões de várias pessoas num só documento.

### Proteger e inspecionar

- **Rever** → **Restringir Edição**: permitir só comentários, só alterações controladas, ou só preencher formulários; com palavra-passe opcional.
- **Ficheiro** → **Informações** → **Proteger Documento**: cifrar com palavra-passe (sem ela, não se abre; **não a esqueças**, não há recuperação), ou **Marcar como Final**.
- **Ficheiro** → **Informações** → **Verificar a Existência de Problemas** → **Inspecionar Documento**: encontra e remove **metadados** e informação escondida: nome do autor, comentários, alterações controladas por aceitar, texto oculto. Faz isto antes de enviar um documento para fora da organização.
- **Verificar Acessibilidade**: deteta imagens sem texto alternativo, tabelas sem cabeçalhos, contraste insuficiente.

## Imprimir e exportar

### Imprimir

**Ficheiro** → **Imprimir** (Ctrl + P) mostra a pré-visualização e as opções:

| Opção | Exemplos |
|---|---|
| **Páginas** | `1-3, 7, 10-12` imprime só essas; "Imprimir Página Atual"; "Imprimir Seleção" |
| **Lados** | Uma face; frente e verso automático (se a impressora suportar) ou manual |
| **Agrupar** | Com várias cópias: 1,2,3 1,2,3 (agrupado) ou 1,1 2,2 3,3 |
| **Orientação e tamanho** | Vertical/horizontal; A4 |
| **Páginas por folha** | 2 ou 4 páginas reduzidas numa folha, para rever ou poupar papel |

### Exportar para PDF

**Ficheiro** → **Exportar** → **Criar Documento PDF/XPS** (ou **Guardar Como** → tipo PDF). Opções a conhecer:

- **Otimizar**: Padrão (qualidade de impressão) ou Tamanho mínimo (para enviar por *email*);
- **Opções** → **Criar marcadores com Títulos**: o PDF fica com o índice navegável na barra lateral (só se usaste estilos!);
- **Compatível com ISO 19005-1 (PDF/A)**: formato para **arquivo a longo prazo**, exigido por alguns serviços públicos e repositórios académicos.

Entrega sempre os trabalhos em **PDF**, a menos que o professor peça o ficheiro editável: o aspeto fica igual em qualquer computador, e ninguém altera o documento sem querer.

## Exercício guiado

1. No Excel, cria `alunos.xlsx` com os cabeçalhos `Nome`, `Apelido`, `Genero`, `Email`, `UC`, `Nota` e cinco linhas inventadas (notas entre 6 e 18).
2. No Word, **Iniciar Impressão em Série** → Cartas; seleciona `alunos.xlsx`.
3. Escreve uma carta: "Caro(a) «Nome» «Apelido», informamos que obteve a classificação de «Nota» valores na UC de «UC»."
4. Substitui "Caro(a)" por uma regra Se…Então…Senão com a coluna `Genero`.
5. Acrescenta uma regra que escreve "Parabéns pela aprovação!" se a nota for ≥ 9,5, e "Pode inscrever-se na época de recurso." caso contrário.
6. Pré-visualiza os cinco registos; filtra para mostrar só os aprovados.
7. Conclui com **Editar Documentos Individuais** e guarda o resultado.
8. Ativa o Controlar Alterações, faz três alterações a uma das cartas e um comentário; depois aceita duas e rejeita uma.
9. Inspeciona o documento, verifica o idioma de revisão e exporta para PDF com marcadores.

## Erros comuns

- Origem de dados com títulos por cima, linhas vazias ou dados misturados na mesma coluna.
- Escrever os dados à mão em vez de inserir os campos.
- Não pré-visualizar e enviar 200 *emails* com um erro.
- Números e datas do Excel com formato errado na carta.
- Idioma de revisão em **Português (Brasil)** num trabalho para Portugal.
- Entregar um documento com **alterações controladas ou comentários** por resolver.
- Esquecer a palavra-passe de um documento cifrado.

## Resumo

- **Impressão em série** = **documento principal** + **origem de dados** + **campos** → um documento por registo; para cartas, *emails*, envelopes, etiquetas.
- Origem de dados: cabeçalhos na 1.ª linha, uma linha por destinatário, um dado por coluna.
- **Regras** (Se…Então…Senão) para texto condicional; formatos de campo (`\#`, `\@`) para números e datas.
- **Revisão**: F7 e **idioma de revisão** certo; **Ctrl + H** com opções especiais; **Controlar Alterações** (aceitar/rejeitar); **comentários**; **Comparar**.
- **Proteger** (restringir edição, cifrar), **inspecionar** (metadados) e verificar a acessibilidade.
- **Imprimir** com intervalos de páginas; **exportar para PDF** com marcadores (e PDF/A para arquivo).

## Exercícios

### Aquecer

1. Quais são os três elementos da impressão em série?
2. Que tipo de impressão em série escolhes para produzir uma única lista com todos os registos?
3. Qual é a diferença entre esconder a marcação ("Sem Marcação") e aceitar as alterações?

### Treinar

4. Identifica três problemas nesta origem de dados: a primeira linha diz "Lista de alunos 2027", a segunda tem os cabeçalhos, a coluna "Nome completo" tem nome e apelido juntos, e há uma linha vazia a meio.
5. Escreve as instruções para imprimir só as páginas 2, 5 e 8 a 10, frente e verso, em 2 cópias agrupadas.
6. Faz o exercício guiado desta aula.

### Desafio

7. Cria certificados de participação num *workshop* para 10 formandos, em formato horizontal, com o nome em destaque, o número de horas e a data, e uma frase diferente para quem teve 100 % de assiduidade. Gera também as etiquetas para os envelopes e envia (para ti próprio, para testar) um *email* personalizado com o certificado mencionado no texto.

<details>
<summary>Ver resolução</summary>

**1.** Documento principal, origem de dados e campos de impressão em série.

**2.** Diretório.

**3.** "Sem Marcação" só muda a visualização: as alterações continuam no documento, por aceitar, e voltam a aparecer noutra vista ou noutro computador. Aceitar incorpora-as definitivamente.

**4.** A linha de título por cima dos cabeçalhos (a primeira linha tem de ser a dos cabeçalhos); nome e apelido na mesma coluna (impede usar "Caro Nome" sem o apelido, ou ordenar por apelido); a linha vazia (gera um documento vazio ou interrompe a lista).

**5.** Ctrl + P → Páginas: `2,5,8-10` → Imprimir em Ambos os Lados → Cópias: 2 → Agrupado (1,2,3 1,2,3).

</details>

## Para ir mais longe

- O suporte da Microsoft tem um tutorial passo a passo de "Impressão em série com uma folha de cálculo do Excel".
- No LibreOffice Writer: **Ferramentas** → **Assistente de Impressão em Série**, e **Editar** → **Controlar Alterações**.
