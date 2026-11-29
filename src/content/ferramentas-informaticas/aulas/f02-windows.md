# O sistema operativo Windows

O sistema operativo é o primeiro programa a arrancar e o último a desligar. No Windows vais passar muito tempo no **Explorador de Ficheiros** e nas **Definições**.

## Ficheiros e pastas

- Um **ficheiro** guarda dados: um documento, uma imagem, um programa. Tem um nome e uma **extensão** que indica o tipo: `relatorio.docx`, `foto.jpg`, `dados.xlsx`, `setup.exe`.
- Uma **pasta** agrupa ficheiros e outras pastas, formando uma árvore.
- O **caminho** indica onde está o ficheiro: `C:\Users\Ana\Documentos\EsACT\relatorio.docx`.

Extensões comuns:

| Tipo | Extensões |
|---|---|
| Texto | `.txt`, `.docx`, `.odt`, `.pdf` |
| Folha de cálculo | `.xlsx`, `.ods`, `.csv` |
| Imagem | `.jpg`, `.png`, `.gif`, `.svg` |
| Áudio e vídeo | `.mp3`, `.wav`, `.mp4` |
| Compactados | `.zip`, `.7z`, `.rar` |
| Executáveis | `.exe`, `.msi` |

Nos nomes não podes usar `\ / : * ? " < > |`.

## Operações essenciais

| Ação | Atalho |
|---|---|
| Copiar / cortar / colar | `Ctrl+C` / `Ctrl+X` / `Ctrl+V` |
| Desfazer | `Ctrl+Z` |
| Mudar o nome | `F2` |
| Selecionar vários seguidos | clicar no primeiro, `Shift`+clicar no último |
| Selecionar vários soltos | `Ctrl`+clicar |
| Abrir o Explorador | `Windows+E` |
| Eliminar sem passar pela Reciclagem | `Shift+Delete` |

Arrastar um ficheiro para outra pasta **na mesma unidade** move-o; para **outra unidade** (por exemplo uma pen) copia-o. Ao eliminar, o ficheiro vai para a **Reciclagem**, de onde pode ser restaurado.

**Pesquisa**: a caixa de pesquisa do Explorador aceita o nome, parte do nome ou filtros como `*.pdf` (o asterisco representa qualquer sequência de caracteres).

## Compactação

**Compactar** junta e reduz ficheiros num único arquivo, normalmente `.zip`. Serve para enviar vários ficheiros por e-mail ou poupar espaço. No Windows: botão direito → *Comprimir para ficheiro ZIP*. Para **extrair**: botão direito → *Extrair tudo*.

Texto e documentos compactam muito; fotografias JPG e vídeos MP4 quase nada, porque já estão comprimidos.

## Personalização e configurações

Em **Definições** (`Windows+I`):

- **Personalização**: fundo, cores, tema claro/escuro, barra de tarefas.
- **Sistema**: ecrã, som, notificações, armazenamento.
- **Aplicações**: instalar, desinstalar, aplicações predefinidas (que programa abre os PDF).
- **Contas**: utilizadores, palavra-passe, início de sessão.
- **Windows Update**: atualizações de segurança. Devem estar sempre em dia.
- **Hora e idioma**, **Acessibilidade**, **Privacidade e segurança**.

O **Gestor de Tarefas** (`Ctrl+Shift+Esc`) mostra os programas em execução e permite terminar um programa que deixou de responder.

## Exercícios

1. Escreve o caminho de um ficheiro `notas.xlsx` numa pasta `ECO` dentro de `Documentos` da utilizadora `ana`.
2. Arrastas um ficheiro do Ambiente de Trabalho para uma pen USB. Moveste-o ou copiaste-o?
3. Porque é que um ZIP com 200 fotografias JPG fica quase do mesmo tamanho?

<details>
<summary>Ver resolução</summary>

**1.** `C:\Users\ana\Documents\ECO\notas.xlsx` (o Windows em português mostra "Documentos", mas a pasta interna chama-se `Documents`).

**2.** Copiaste: é outra unidade.

**3.** Porque o formato JPG já é comprimido; não há muito mais a ganhar.

</details>
