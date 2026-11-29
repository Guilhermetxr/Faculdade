# Folha de cálculo: fórmulas, funções e referências

O **Excel**, o **LibreOffice Calc** e o **Google Sheets** organizam dados em **células**, identificadas pela coluna (letra) e pela linha (número): `B3` é a coluna B, linha 3. Um conjunto de células é um **intervalo**: `A1:C10`.

## Fórmulas

Uma fórmula começa sempre por `=`:

| Fórmula | Resultado |
|---|---|
| `=B2+C2` | Soma de duas células |
| `=B2*1,23` | Valor com IVA a 23% |
| `=(B2+C2+D2)/3` | Média de três notas |
| `=B2^2` | B2 ao quadrado |

Prioridade dos operadores: parênteses, potência, multiplicação e divisão, soma e subtração. `=2+3*4` dá 14; `=(2+3)*4` dá 20.

Na versão portuguesa o separador decimal é a vírgula e o separador de argumentos é o **ponto e vírgula**: `=SE(A1>=9,5;"Aprovado";"Reprovado")`.

## Funções essenciais (nomes em português)

| Função | Faz | Exemplo |
|---|---|---|
| `SOMA` | Soma | `=SOMA(B2:B30)` |
| `MÉDIA` | Média | `=MÉDIA(B2:D2)` |
| `MÁXIMO` / `MÍNIMO` | Maior / menor | `=MÁXIMO(E2:E30)` |
| `CONTAR` | Conta células com números | `=CONTAR(B2:B30)` |
| `CONTAR.VAL` | Conta células não vazias | `=CONTAR.VAL(A2:A30)` |
| `CONTAR.SE` | Conta as que cumprem uma condição | `=CONTAR.SE(E2:E30;">=9,5")` |
| `SOMA.SE` | Soma as que cumprem uma condição | `=SOMA.SE(C2:C30;"Bragança";D2:D30)` |
| `SE` | Decide | `=SE(E2>=9,5;"Aprovado";"Reprovado")` |
| `ARRED` | Arredonda | `=ARRED(E2;0)` |
| `PROCV` | Procura numa tabela | `=PROCV(A2;Alunos!A:C;2;FALSO)` |
| `HOJE` | Data de hoje | `=HOJE()` |

Em inglês: SUM, AVERAGE, MAX, MIN, COUNT, COUNTA, COUNTIF, SUMIF, IF, ROUND, VLOOKUP, TODAY. O LibreOffice usa nomes ligeiramente diferentes em alguns casos.

`SE` pode encadear-se: `=SE(E2<9,5;"Reprovado";SE(E2<14;"Bom";"Muito bom"))`.

## Referências relativas e absolutas

Quando copias uma fórmula, as referências **relativas** ajustam-se: `=B2*C2` copiada uma linha para baixo passa a `=B3*C3`. É quase sempre o que queres.

Às vezes uma célula tem de ficar **fixa**, por exemplo a taxa de IVA em `F1`. Usa-se uma referência **absoluta**, com cifrões: `=B2*$F$1`. Ao copiar, `B2` muda e `$F$1` não.

| Referência | Ao copiar |
|---|---|
| `A1` | Muda a coluna e a linha |
| `$A$1` | Não muda |
| `$A1` | Fixa a coluna, muda a linha |
| `A$1` | Fixa a linha, muda a coluna |

A tecla **F4** alterna entre os quatro tipos enquanto editas a fórmula.

## Erros comuns

| Erro | Causa |
|---|---|
| `#DIV/0!` | Divisão por zero |
| `#NOME?` | Nome de função mal escrito |
| `#VALOR!` | Tipo de dados errado (somar texto) |
| `#REF!` | Referência a uma célula eliminada |
| `#N/D` | `PROCV` não encontrou o valor |
| `####` | A coluna é estreita demais para o número |

## Exercícios

1. Em `E2` está a média de um aluno. Escreve a fórmula que mostra "Aprovado" ou "Reprovado".
2. A taxa de câmbio está em `H1`. Que fórmula em `C2` converte o valor de `B2` e pode ser copiada para baixo?
3. Quantos alunos têm média de pelo menos 9,5 no intervalo `E2:E40`?

<details>
<summary>Ver resolução</summary>

**1.** `=SE(E2>=9,5;"Aprovado";"Reprovado")`

**2.** `=B2*$H$1`

**3.** `=CONTAR.SE(E2:E40;">=9,5")`

</details>
