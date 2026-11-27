# Design: Plataforma CTeSP Informática (estudo pessoal)

## Contexto

- **Modo principal**: Operar (painel, plano, pauta, provas) e Ler (aulas).
- **Cena de uso**: um estudante sozinho, à secretária ao fim do dia ou no portátil/telemóvel em trânsito, em sessões longas de leitura e provas cronometradas. Luz variável → tema claro e escuro seguem o sistema.
- **Identidade**: nova (uso pessoal, sem marca da escola).

## Direção

- **Tese**: a plataforma é a secretaria académica de bolso: fichas, sebentas e pauta. Recusa o "curso online" genérico de cards com barras de progresso coloridas e medalhas.
- **Mundo**: a própria ficha ECTS (grelha de rótulo/valor, códigos de UC), a pauta afixada no corredor (colunas de valores 0–20 em algarismos tabulares), a sebenta (texto corrido, medida confortável), o horário semestral, o boletim de inscrição.
- **Primeira tela (Painel)**: à esquerda a navegação académica fixa; no corpo, a linha "onde estou" (UC e aula seguintes, com ação direta "Continuar aula"), depois o semestre corrente em formato de pauta: uma linha por UC com ECTS, progresso das aulas em fração e as notas das componentes.
- **Momento memorável**: ao entregar uma prova, a nota é "lançada": aparece em grande, em algarismos tabulares, com a classificação (aprovado ≥ 9,5 / mínimo 7) e a linha correspondente da pauta fica realçada por instantes.

## Fundação

| Camada | Decisão | Onde vive no código |
|---|---|---|
| Cor | Contida: neutros frios + um acento verde-garrafa (`--acento`). Estados: aprovado (verde), abaixo do mínimo (vermelho), em curso (âmbar). OKLCH, claro e escuro. | `src/styles.css` `:root` |
| Tipografia | Fonte do sistema para UI e leitura; `ui-monospace` só para código e códigos de UC. Escala 1.2 em rem. Algarismos tabulares em todas as notas. | `src/styles.css` |
| Espaçamento | Escala 4px (`--e1`…`--e8`). | `src/styles.css` |
| Raio e elevação | Raio 6px (controlos), 8px (painéis). Elevação só por borda de 1px; sem sombras exceto no diálogo. | `src/styles.css` |
| Movimento | 160ms ease-out para estados; realce de linha da pauta 1.2s; desligado com `prefers-reduced-motion`. | `src/styles.css` |
| Ícones | Nenhum: rótulos de texto. | — |

## Regras do projeto

- Toda a copy em português de Portugal (ficheiro, ecrã, utilizador, palavra-passe, valores).
- Escala de notas 0–20; aprovação com 9,5; mínimo de 7 por componente, como nas fichas.

## Em aberto

- Conteúdos das aulas gerados a partir das ementas: rever com o material oficial quando as aulas começarem.
