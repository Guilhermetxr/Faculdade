# Folha de cálculo: gráficos, séries e filtros

## Séries e preenchimento automático

A **alça de preenchimento** (o quadrado no canto inferior direito da célula selecionada) prolonga padrões:

- `jan` → fev, mar, abr…; `segunda` → terça, quarta…
- `1` e `2` selecionados → 3, 4, 5… (o programa deteta o incremento)
- `Aula 1` → Aula 2, Aula 3…
- Uma fórmula → copia a fórmula, ajustando as referências relativas.

Duplo clique na alça preenche até ao fim dos dados da coluna ao lado. Em *Base → Preencher → Série* defines o incremento e o limite (por exemplo, de 5 em 5 até 100).

## Ordenar e filtrar

Os dados devem estar numa **tabela bem feita**: uma linha de cabeçalho, uma coluna por campo, uma linha por registo, sem linhas vazias.

- **Ordenar**: por uma ou várias colunas (primeiro por turma, depois por nome), crescente ou decrescente.
- **Filtro automático** (`Ctrl+Shift+L` no Excel): setas no cabeçalho para mostrar só as linhas que interessam: alunos de uma turma, notas maiores que 14, nomes que começam por "A". As outras linhas ficam escondidas, não são apagadas.
- **Formatar como tabela** (`Ctrl+T`): aplica filtros, linhas alternadas e expande as fórmulas automaticamente.
- **Formatação condicional**: pintar de vermelho as notas abaixo de 9,5, barras de dados, escalas de cor.
- **Fixar painéis**: manter o cabeçalho visível quando desces.

## Gráficos

Escolhe o gráfico pela pergunta que queres responder:

| Pergunta | Gráfico |
|---|---|
| Comparar valores entre categorias | **Colunas** ou **barras** |
| Ver a evolução ao longo do tempo | **Linhas** |
| Mostrar partes de um todo (poucas partes) | **Circular** (setores) |
| Relação entre duas variáveis | **Dispersão** (XY) |

Passos: selecionar os dados **com os cabeçalhos** → *Inserir → Gráfico* → escolher o tipo. Depois ajustar:

- **Título** que diga a conclusão ("Vendas subiram 20% no 2.º semestre").
- **Títulos dos eixos** com unidades (€, horas).
- **Legenda** só se houver mais de uma série.
- **Rótulos de dados** quando os valores exatos importam.

Erros a evitar: gráficos circulares com dez fatias, efeitos 3D que distorcem os valores, eixos que não começam em zero nas colunas, demasiadas cores.

Um gráfico fica **ligado aos dados**: se mudares um valor na tabela, o gráfico atualiza.

## Imprimir uma folha

Definir a **área de impressão**, ajustar à largura de uma página, repetir a linha de cabeçalho em cada página, e verificar na pré-visualização.

## Exercícios

1. Que gráfico usarias para mostrar a evolução mensal do número de visitantes de um site?
2. Escreves `Módulo 1` numa célula e arrastas a alça para baixo. O que aparece?
3. Queres ver só os alunos da turma B com nota acima de 14 sem apagar os outros. Que ferramenta usas?

<details>
<summary>Ver resolução</summary>

**1.** Gráfico de linhas.

**2.** Módulo 2, Módulo 3, Módulo 4…

**3.** O filtro automático, com dois critérios (turma = B e nota > 14).

</details>
