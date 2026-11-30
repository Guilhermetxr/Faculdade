# O sistema operativo Windows

> **No fim desta aula consegues:**
> - explicar as funções de um sistema operativo;
> - navegar no Explorador de Ficheiros e entender caminhos, unidades e extensões;
> - organizar ficheiros e pastas de forma lógica e com bons nomes;
> - copiar, mover, renomear, eliminar e recuperar ficheiros com o rato e com atalhos de teclado;
> - comprimir e extrair ficheiros ZIP e explicar a diferença entre compressão com e sem perdas;
> - configurar o sistema (ecrã, contas, aplicações predefinidas, atualizações, segurança, cópias de segurança).

## O que faz um sistema operativo

O **sistema operativo** (SO) é o *software* que **gere os recursos do computador e serve de intermediário entre o utilizador, as aplicações e o *hardware***. Sem ele, cada programa teria de saber falar diretamente com cada modelo de disco, de placa gráfica e de teclado.

As suas funções principais:

| Função | O que faz |
|---|---|
| **Gestão de processos** | Decide que programa usa o processador em cada momento, dando a ilusão de que tudo corre ao mesmo tempo |
| **Gestão de memória** | Distribui a RAM pelos programas e impede que uns estraguem os dados dos outros |
| **Gestão de ficheiros** | Organiza os dados no disco em ficheiros e pastas |
| **Gestão de dispositivos** | Comunica com os periféricos através dos *drivers* |
| **Interface com o utilizador** | Gráfica (janelas, ícones) ou de linha de comandos |
| **Segurança** | Contas de utilizador, permissões, proteção contra *malware* |

Os sistemas operativos mais usados: **Windows** (Microsoft, a maioria dos computadores pessoais e das empresas), **macOS** (Apple), **Linux** (servidores, e muitos programadores; há várias "distribuições", como Ubuntu, Fedora ou Arch), **Android** e **iOS** (telemóveis). Nesta cadeira o foco é o Windows, porque é o que vais encontrar na maioria dos postos de trabalho e, provavelmente, no exame prático. Os conceitos (ficheiros, pastas, caminhos, compressão) são iguais em todos.

## Ficheiros e pastas

### Ficheiros

Um **ficheiro** é um conjunto de dados guardado com um **nome**. O nome tem normalmente duas partes, separadas por um ponto: `Relatorio_Final.docx`. A parte depois do último ponto é a **extensão**, que indica o **tipo** de ficheiro e o programa que o abre:

| Extensão | Tipo | Abre com |
|---|---|---|
| `.docx` | Documento de texto | Word, LibreOffice Writer |
| `.xlsx` | Folha de cálculo | Excel, LibreOffice Calc |
| `.pptx` | Apresentação | PowerPoint, LibreOffice Impress |
| `.pdf` | Documento portátil | Qualquer leitor de PDF, o *browser* |
| `.txt` | Texto simples | Bloco de Notas, qualquer editor |
| `.jpg`, `.png` | Imagem | Visualizador de fotografias |
| `.mp3`, `.mp4` | Áudio, vídeo | Leitor multimédia |
| `.zip` | Arquivo comprimido | Explorador do Windows, 7-Zip |
| `.exe` | Programa executável | (é executado diretamente) |

Por omissão, o Windows **esconde as extensões**. É uma má ideia: um ficheiro malicioso chamado `fatura.pdf.exe` aparece como `fatura.pdf` e parece inofensivo. **Ativa a visualização das extensões**: no Explorador de Ficheiros, **Ver → Mostrar → Extensões de nome de ficheiro**.

### Pastas, unidades e caminhos

Uma **pasta** (ou diretório) agrupa ficheiros e outras pastas, formando uma **árvore**. No topo de cada árvore está uma **unidade**, identificada por uma letra: `C:` é normalmente o disco principal; uma *pen* aparece como `D:`, `E:`…

O **caminho** (*path*) é o "endereço" completo de um ficheiro:

```
C:\Users\Ana\Documents\CTeSP\Algoritmia\trabalho1.c
```

Lê-se: na unidade `C:`, pasta `Users`, subpasta `Ana`, subpasta `Documents`… até ao ficheiro `trabalho1.c`. No Windows, as pastas separam-se com a barra invertida `\`; no Linux, no macOS e nos endereços *web* usa-se a barra normal `/`.

Pastas importantes do Windows:

| Pasta | Conteúdo |
|---|---|
| `C:\Users\<nome>` | A tua pasta pessoal: Documentos, Transferências, Ambiente de Trabalho, Imagens |
| `C:\Program Files` | Os programas instalados |
| `C:\Windows` | O próprio sistema operativo (não mexer!) |

### Organizar bem

Uma boa organização poupa horas ao longo do curso. Um exemplo de estrutura:

```
Documentos\
└── CTeSP\
    ├── 1-1 Algoritmia e Programacao\
    │   ├── Aulas\
    │   ├── Exercicios\
    │   └── Trabalho Pratico\
    ├── 1-1 Ferramentas Informaticas\
    └── 1-1 Tecnicas de Expressao\
```

Regras para nomes de ficheiros:

- **Descritivos**: `TP1_Algoritmia_AnaSilva.pdf`, nunca `doc1.pdf` ou `final_final_agora_sim.docx`.
- **Datas no formato ano-mês-dia** se precisares de versões: `2027-03-15_Relatorio.docx`. Assim ficam ordenados cronologicamente quando ordenas por nome.
- **Evita caracteres especiais**: o Windows proíbe `\ / : * ? " < > |`; acentos, `ç` e espaços são permitidos, mas podem dar problemas ao enviar por *email*, ao usar a linha de comandos ou ao programar. Em pastas de projetos de programação, usa só letras sem acentos, números, `-` e `_`.

## Operações essenciais

### O Explorador de Ficheiros

Abre-se com **Windows + E**. Tem: a barra de endereço (mostra o caminho; clica nela para o copiar), o painel de navegação à esquerda (Acesso rápido, OneDrive, Este PC), a área principal e a caixa de pesquisa.

Os modos de visualização (**Ver**) incluem ícones e **Detalhes**, que mostra o tamanho, o tipo e a data de modificação, e permite **ordenar** clicando no cabeçalho de cada coluna.

### Selecionar

| Ação | Como |
|---|---|
| Um ficheiro | Clique |
| Vários, um a um | **Ctrl** + clique em cada um |
| Um intervalo seguido | Clique no primeiro, **Shift** + clique no último |
| Todos | **Ctrl + A** |

### Copiar, mover, renomear, eliminar

| Operação | Atalho | Notas |
|---|---|---|
| **Copiar** | Ctrl + C, depois Ctrl + V | Fica o original e uma cópia |
| **Cortar** (para mover) | Ctrl + X, depois Ctrl + V | O original desaparece da origem |
| **Renomear** | **F2** | Cuidado para não alterar a extensão |
| **Eliminar** | **Delete** | Vai para a **Reciclagem** |
| **Eliminar definitivamente** | **Shift + Delete** | Não passa pela Reciclagem |
| **Anular** | **Ctrl + Z** | Desfaz a última operação (até renomear e eliminar) |
| **Nova pasta** | Ctrl + Shift + N | |
| **Propriedades** | Alt + Enter | Tamanho, localização, datas, atributos |

**Arrastar com o rato**: se arrastares um ficheiro para outra pasta **na mesma unidade**, ele é **movido**; se for para **outra unidade** (por exemplo, para uma *pen*), é **copiado**. Para forçar: **Ctrl** enquanto arrastas = copiar; **Shift** = mover. Arrastar com o botão direito mostra um menu a perguntar o que queres fazer, a forma mais segura.

### A Reciclagem

Os ficheiros eliminados do disco interno vão para a **Reciclagem**, de onde podem ser **restaurados** (botão direito → Restaurar) até a esvaziares. Atenção: ficheiros eliminados de uma *pen* ou de uma pasta de rede **não** passam pela Reciclagem.

### Atalhos (ficheiros de atalho)

Um **atalho** é um pequeno ficheiro que **aponta** para outro ficheiro, pasta ou programa (aparece com uma seta no ícone). Eliminar o atalho não elimina o original. Cria-se com botão direito → Mostrar mais opções → Criar atalho, ou arrastando com Alt.

### Pesquisar

A caixa de pesquisa do Explorador procura na pasta atual e nas subpastas. Podes usar filtros: `*.pdf` (todos os PDF), `tipo:imagem`, `modificado:esta semana`, `tamanho:grande`.

### Atalhos de teclado do Windows que vale a pena saber

| Atalho | Faz |
|---|---|
| **Windows** | Abre o menu Iniciar (e começa logo a pesquisar se escreveres) |
| **Windows + E** | Explorador de Ficheiros |
| **Windows + D** | Mostra o ambiente de trabalho |
| **Windows + L** | Bloqueia o computador (faz sempre isto quando te levantas!) |
| **Alt + Tab** | Alterna entre janelas abertas |
| **Windows + ← / →** | Encaixa a janela na metade do ecrã |
| **Windows + Shift + S** | Captura de ecrã de uma área |
| **Windows + V** | Histórico da área de transferência |
| **Ctrl + Shift + Esc** | Gestor de Tarefas |
| **Alt + F4** | Fecha a janela ativa |

## Compactação de ficheiros

**Comprimir** (ou compactar) é reduzir o tamanho de um ficheiro codificando a informação de forma mais eficiente. Serve para **enviar** ficheiros (por *email*, que tem limites de tamanho, normalmente 20–25 MB), **juntar** muitos ficheiros num só e **poupar** espaço.

### Com e sem perdas

| | Sem perdas (*lossless*) | Com perdas (*lossy*) |
|---|---|---|
| **Ideia** | Codifica de forma mais compacta; ao descomprimir, o ficheiro fica **exatamente igual** | Descarta informação que o ser humano dificilmente nota |
| **Formatos** | ZIP, 7z, RAR, PNG, FLAC | JPEG, MP3, MP4 (H.264) |
| **Usar para** | Documentos, programas, código, tudo o que não pode mudar um bit | Fotografias, música, vídeo |

Uma ideia simples de compressão sem perdas: em vez de guardar `AAAAAAAABBBB` (12 caracteres), guardar `8A4B` (4 caracteres). Os algoritmos reais (como o do ZIP) são mais sofisticados, mas a ideia é esta: **aproveitar as repetições**.

Consequência prática: um documento de texto ou uma folha de cálculo comprime-se muito (têm muita repetição), mas **um ficheiro que já está comprimido quase não diminui**: comprimir fotografias JPEG ou vídeos MP4 num ZIP poupa muito pouco. Curiosidade: os ficheiros `.docx`, `.xlsx` e `.pptx` são, por dentro, arquivos ZIP com ficheiros XML; experimenta mudar a extensão de uma cópia para `.zip` e abri-la.

### No Windows

- **Comprimir**: seleciona os ficheiros ou a pasta → botão direito → **Comprimir para ficheiro ZIP**. É criado um `.zip` na mesma pasta.
- **Extrair**: botão direito no `.zip` → **Extrair tudo…** → escolher a pasta de destino.

Abrir um ficheiro diretamente dentro do ZIP (com duplo clique) funciona para ver, mas **as alterações podem perder-se**: extrai sempre antes de trabalhar.

Para formatos como `.7z` ou `.rar`, ou para proteger um arquivo com palavra-passe, usa o **7-Zip** (gratuito e *open source*).

### Exemplo resolvido: taxa de compressão

Uma pasta com relatórios ocupa 18 MB; o ZIP resultante tem 4,5 MB.

- **Taxa de compressão** = tamanho original ÷ tamanho comprimido = 18 ÷ 4,5 = **4:1**.
- **Redução** = (18 − 4,5) ÷ 18 = 0,75 = **75 %**.

## Personalização e configurações

O Windows tem duas áreas de configuração: as **Definições** (Windows + I), modernas, onde está quase tudo, e o antigo **Painel de Controlo**, que ainda existe para algumas opções avançadas.

| Área (Definições) | O que se configura |
|---|---|
| **Sistema → Ecrã** | Resolução, escala (tamanho do texto), vários monitores, luz noturna |
| **Sistema → Som** | Dispositivos de saída e entrada |
| **Sistema → Armazenamento** | Espaço ocupado; limpeza automática de ficheiros temporários |
| **Personalização** | Fundo, cores, tema claro/escuro, ecrã de bloqueio, barra de tarefas |
| **Aplicações → Aplicações predefinidas** | Que programa abre cada tipo de ficheiro (ex.: os PDF abrem no Acrobat ou no *browser*?) |
| **Aplicações → Arranque** | Que programas arrancam com o Windows (desativar os desnecessários acelera o arranque) |
| **Contas** | Contas de utilizador, palavra-passe, PIN, Windows Hello |
| **Hora e idioma** | Fuso horário, idioma, **esquema de teclado** (português de Portugal vs Brasil: o "ç" e os acentos mudam de lugar!) |
| **Windows Update** | Atualizações (instalar sempre as de segurança) |
| **Privacidade e segurança** | Segurança do Windows (antivírus), permissões das aplicações (câmara, microfone, localização) |

### Contas de utilizador

Há contas de **administrador** (podem instalar programas e mudar configurações do sistema) e **padrão** (usam o computador, mas não alteram o sistema). Uma boa prática de segurança é trabalhar no dia a dia com uma conta padrão: se apanhares *malware*, ele tem menos poder.

### Cópias de segurança

A regra mais usada é a **3-2-1**: ter **3** cópias dos dados importantes, em **2** suportes diferentes, com **1** delas fora de casa (por exemplo, na nuvem). Formas simples no Windows: sincronizar a pasta Documentos com o **OneDrive**; ou o **Histórico de Ficheiros** para um disco externo. Para trabalhos do curso, uma perda de dados na véspera de uma entrega não é desculpa aceite por nenhum professor.

### O Gestor de Tarefas

**Ctrl + Shift + Esc**. Mostra os programas e processos em execução e quanto CPU, memória e disco usam. Serve para **terminar** um programa que bloqueou (selecionar → Terminar tarefa) e para perceber porque é que o computador está lento.

## Exercício guiado

Faz no teu computador (se usares Linux ou macOS, os passos são equivalentes no gestor de ficheiros):

1. Ativa as extensões de ficheiros.
2. Em Documentos, cria a estrutura `CTeSP\1-1 Ferramentas Informaticas\Aula 02`.
3. Dentro de `Aula 02`, cria três ficheiros de texto (botão direito → Novo → Documento de texto): `notas.txt`, `exercicio1.txt`, `exercicio2.txt`. Escreve algumas linhas em cada um.
4. Cria uma subpasta `Exercicios` e move para lá os dois ficheiros de exercícios, selecionando-os com Ctrl + clique e usando Ctrl + X / Ctrl + V.
5. Renomeia `notas.txt` para `2027-02-10_notas.txt` com F2.
6. Comprime a pasta `Aula 02` num ZIP. Compara o tamanho da pasta (Propriedades) com o do ZIP.
7. Elimina o ZIP, vai à Reciclagem e restaura-o.
8. Extrai o ZIP para o Ambiente de Trabalho e verifica que os ficheiros estão iguais.

## Erros comuns

- Trabalhar com as **extensões escondidas** e alterá-las sem querer ao renomear.
- Guardar tudo no Ambiente de Trabalho ou em Transferências, sem estrutura.
- Abrir e editar ficheiros **dentro do ZIP** sem os extrair.
- Confundir **atalho** com o ficheiro original (copiar o atalho para a *pen* e ficar sem o trabalho).
- Usar **Shift + Delete** e perder ficheiros sem Reciclagem.
- Não ter **cópias de segurança**.

## Resumo

- O **sistema operativo** gere processos, memória, ficheiros, dispositivos, interface e segurança.
- **Ficheiros** têm nome e **extensão** (tipo); **pastas** formam uma árvore; o **caminho** é o endereço completo (`C:\…`).
- Seleção com **Ctrl** (vários) e **Shift** (intervalo); **Ctrl + C / X / V / Z**, **F2**, **Delete** (Reciclagem), **Shift + Delete** (definitivo).
- **Compressão sem perdas** (ZIP) para documentos e programas; **com perdas** (JPEG, MP3) para multimédia; ficheiros já comprimidos quase não diminuem.
- Configura nas **Definições** (Windows + I): ecrã, aplicações predefinidas, contas, teclado, atualizações, segurança; faz **cópias de segurança** (3-2-1).

## Exercícios

### Aquecer

1. Qual é a extensão e o tipo de cada ficheiro: `orcamento.xlsx`, `foto.png`, `instalador.exe`, `livro.pdf`?
2. Num caminho `C:\Users\Ana\Documents\cv.docx`, qual é a unidade, a pasta onde está o ficheiro e o nome do ficheiro?
3. Qual é a diferença entre copiar e mover? Que atalhos usas para cada um?

### Treinar

4. Arrastas um ficheiro do Ambiente de Trabalho para uma *pen* USB. O ficheiro é copiado ou movido? E se o arrastares para a pasta Documentos?
5. Uma pasta de 40 MB comprime para 32 MB. Calcula a taxa de compressão e a redução percentual. Que tipo de ficheiros terá, provavelmente, a pasta?
6. Faz o exercício guiado desta aula.

### Desafio

7. Propõe uma estrutura de pastas completa para os teus dois anos de curso (as 16 UCs), com as regras de nomes que vais seguir, e um plano de cópias de segurança 3-2-1 concreto (que suportes, com que frequência).

<details>
<summary>Ver resolução</summary>

**1.** `.xlsx` folha de cálculo; `.png` imagem (sem perdas); `.exe` programa executável; `.pdf` documento portátil.

**2.** Unidade: `C:`. Pasta: `C:\Users\Ana\Documents`. Ficheiro: `cv.docx`.

**3.** Copiar deixa o original e cria uma cópia (Ctrl + C, Ctrl + V); mover tira o ficheiro da origem e põe-no no destino (Ctrl + X, Ctrl + V).

**4.** Para a *pen* (outra unidade): **copiado**. Para Documentos (mesma unidade): **movido**.

**5.** Taxa: 40 ÷ 32 = 1,25:1. Redução: 8 ÷ 40 = 20 %. Pouca compressão: provavelmente ficheiros já comprimidos (fotografias JPEG, vídeos, PDF com imagens).

</details>

## Para ir mais longe

- Barriviera, R.; Oliveira, E. *Introdução à Informática*: capítulo sobre sistemas operativos.
- A página de suporte da Microsoft "Atalhos de teclado no Windows" tem a lista completa.
