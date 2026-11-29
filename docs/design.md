# Design: Plataforma CTeSP Informática (estudo pessoal)

## Contexto

- **Modo principal**: Operar (painel, plano, pauta, provas) e Ler (aulas).
- **Cena de uso**: um estudante sozinho, à secretária ao fim do dia ou no portátil/telemóvel em trânsito, em sessões longas de leitura e provas cronometradas. Estuda sobretudo à noite → tema escuro fixo.
- **Identidade**: nova (uso pessoal, sem marca da escola).

## Direção (revista a 2026-11-27, a pedido do utilizador)

A primeira versão (claro, neutra, em formato de pauta) foi considerada difícil de ler: "muita informação junta", "difícil achar o que fazer", "tudo branco e igual". O utilizador escolheu **escuro com cores por UC**.

- **Tese**: cada ecrã responde primeiro a "o que faço agora?". O cartão *Próximo passo* é o elemento mais forte de cada página; o resto é secundário.
- **Mundo**: capas de cadernos de cores diferentes por disciplina, separadores de dossier, ecrã de leitura noturna.
- **Primeira tela (Painel)**: saudação curta → cartão grande "Próximo passo" com a cor da UC → grelha de cartões das UCs do semestre (cor, progresso, o que vem a seguir) → totais do percurso.
- **Momento memorável**: a nota "lançada" em grande depois de uma prova; a videoaula com diapositivos que entram em sincronia com a narração.

## Fundação

| Camada | Decisão | Onde vive no código |
|---|---|---|
| Cor | Tema escuro fixo (neutros azulados). Cada UC tem um matiz OKLCH (`uc.matiz` em `src/data/curso.js`) que alimenta `--uc`, `--uc-forte`, `--uc-fundo`. Estados: verde/âmbar/vermelho. | `src/styles.css` |
| Tipografia | Fonte do sistema; corpo 17px, leitura 18px; mono só para código e siglas. | `src/styles.css` |
| Espaçamento | Escala 4px (`--e1`…`--e8`). | `src/styles.css` |
| Raio e elevação | 8 / 12 / 16px. Cartões com borda; só o "Próximo passo" e o lançamento de nota têm sombra. | `src/styles.css` |
| Movimento | 160ms ease-out em estados; entrada de diapositivo 450ms; desligado com `prefers-reduced-motion`. | `src/styles.css` |
| Ícones | Nenhum: rótulos de texto e pontos de cor. | — |

## Videoaulas

Diapositivos em HTML sincronizados com narração (voz sintética Piper `pt_PT-tugao-medium`; Inglês Técnico em `en_US-lessac-medium`, mais lenta, com tradução em português por baixo), legendas frase a frase com os tempos reais de cada frase. Roteiros em `src/content/<uc>/roteiros/`, áudio gerado em `public/videos/` por `scripts/gerar-narracao.py`.

## Regras do projeto

- Toda a copy em português de Portugal (ficheiro, ecrã, utilizador, palavra-passe, valores).
- Escala de notas 0–20; aprovação com 9,5; mínimo de 7 por componente, como nas fichas.

## Em aberto

- Conteúdos das aulas gerados a partir das ementas: rever com o material oficial quando as aulas começarem.
