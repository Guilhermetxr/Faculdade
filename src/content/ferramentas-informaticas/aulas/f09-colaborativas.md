# Ferramentas colaborativas, importação e exportação de dados

> **No fim desta aula consegues:**
> - explicar o que é a computação na nuvem e distinguir sincronização de cópia de segurança;
> - partilhar ficheiros e pastas com as permissões certas e de forma segura;
> - editar documentos em simultâneo com outras pessoas, usar comentários, menções e o histórico de versões;
> - organizar um trabalho de grupo com ferramentas colaborativas;
> - importar dados de ficheiros CSV e de texto para uma folha de cálculo sem estragar acentos, datas e números;
> - exportar dados nos formatos adequados (CSV, PDF, formatos abertos) e conhecer o JSON e o XML.

## Trabalhar na nuvem

A **computação na nuvem** (*cloud computing*) é o **uso de recursos informáticos (armazenamento, programas, capacidade de processamento) fornecidos por servidores remotos através da internet**, em vez de estarem no teu computador. "A nuvem" não é nada de mágico: são centros de dados enormes, de empresas como a Microsoft, a Google ou a Amazon, cheios de servidores.

Há três grandes modelos de serviço, que vais estudar a fundo em Administração de Sistemas:

| Modelo | O que te dão | Exemplos |
|---|---|---|
| **SaaS** (*Software as a Service*) | A aplicação pronta a usar, normalmente no *browser* | Microsoft 365, Google Docs, Gmail |
| **PaaS** (*Platform as a Service*) | Uma plataforma para correres as tuas aplicações | Serviços para alojar aplicações *web* |
| **IaaS** (*Infrastructure as a Service*) | Servidores virtuais, redes, armazenamento | Máquinas virtuais na Azure, AWS ou Google Cloud |

Nesta aula interessam-nos os serviços SaaS de **armazenamento** e de **produtividade**.

### Armazenamento na nuvem

**OneDrive** (Microsoft; incluído no Microsoft 365 da tua conta de estudante), **Google Drive** e **Dropbox** guardam os teus ficheiros em servidores e permitem aceder-lhes de qualquer dispositivo.

Funcionam com uma pasta no teu computador que está **sincronizada**: o que lá pões é enviado para a nuvem, e o que muda na nuvem (ou noutro dispositivo) aparece no teu computador. Os ficheiros podem estar disponíveis só *online* (ocupam pouco espaço, mas precisas de internet para os abrir) ou "Manter sempre neste dispositivo".

### Sincronização não é cópia de segurança

Esta distinção é muito importante e pouca gente a conhece:

- **Sincronizar** mantém **a mesma versão** em todo o lado. Se apagares um ficheiro, ou se ele for cifrado por *ransomware*, a alteração **também é sincronizada** para a nuvem e para os outros dispositivos.
- Uma **cópia de segurança** é uma cópia **independente**, de um momento no tempo, que não muda quando o original muda.

Os serviços de nuvem amortecem o problema com a **reciclagem** (os ficheiros apagados ficam lá umas semanas) e o **histórico de versões** (podes voltar a versões anteriores de um ficheiro). Mas para dados importantes, a regra 3-2-1 da aula 2 continua a valer.

### Vantagens e riscos

| Vantagens | Riscos e limitações |
|---|---|
| Acesso de qualquer lugar e dispositivo | Dependência da ligação à internet |
| Colaboração em tempo real | Os dados ficam em servidores de terceiros (privacidade, RGPD) |
| Não se perde tudo se o computador avariar | Se a conta for comprometida, tudo fica exposto (usa **2FA**!) |
| Sem instalar nem atualizar programas | Custos de subscrição; dependência do fornecedor |

## Partilhar

Partilhar um ficheiro ou pasta na nuvem é dar acesso a outras pessoas **sem enviar cópias**: todos trabalham sobre **o mesmo ficheiro**. Acaba-se o "relatorio_v3_final_Rui_corrigido.docx" a circular por *email*.

### Permissões

| Permissão | A pessoa pode… |
|---|---|
| **Ver** (leitor) | Abrir e ler; descarregar (se não o bloqueares) |
| **Comentar** (comentador) | Ler e deixar comentários, sem alterar |
| **Editar** (editor) | Alterar o conteúdo e, por vezes, partilhar com outros |
| **Proprietário** | Tudo, incluindo apagar e transferir a propriedade |

### Tipos de ligação

| Tipo | Quem acede | Usar quando |
|---|---|---|
| **Pessoas específicas** | Só os endereços que indicares (têm de iniciar sessão) | Trabalhos de grupo, documentos com dados pessoais |
| **Pessoas da organização** | Qualquer pessoa da tua instituição com a ligação | Documentos internos |
| **Qualquer pessoa com a ligação** | Quem tiver a ligação, sem iniciar sessão | Material público; **nunca** dados pessoais ou confidenciais |

Boas práticas: dá a **permissão mínima** necessária (quem só tem de ler não precisa de editar); usa **datas de expiração** nas ligações temporárias; revê de vez em quando "Partilhado por mim" e retira acessos que já não fazem sentido. Partilhar uma folha com dados pessoais de terceiros (nomes, contactos, notas) através de uma ligação pública é uma violação do RGPD.

## Edição partilhada (coautoria)

Nos documentos na nuvem (Word, Excel e PowerPoint *online* ou nas aplicações com o ficheiro no OneDrive; Google Docs, Sheets e Slides), **várias pessoas podem editar ao mesmo tempo**. Vês os cursores dos outros com os nomes deles, e as alterações aparecem em segundos. O ficheiro é **guardado automaticamente** (o **Salvamento Automático** no canto superior esquerdo do Office).

### Comentários, menções e tarefas

- **Comentários** (Ctrl + Alt + M no Word; **Inserir** → **Comentário** nos outros): discutir uma parte do documento sem a alterar. Podes **responder** e **resolver** quando o assunto estiver tratado.
- **Menções**: escrever **@** seguido do nome de um colega num comentário envia-lhe uma notificação por *email*: "@Rui consegues rever este parágrafo?".
- **Atribuir tarefas**: no Office e no Google, uma menção pode ser transformada em tarefa atribuída a alguém, que aparece com a caixa de verificação para marcar como feita.

### Histórico de versões

**Ficheiro** → **Informações** → **Histórico de Versões** (Office) ou **Ficheiro** → **Histórico de versões** (Google) mostra as versões anteriores do documento, quem alterou o quê e quando, e permite **restaurar** uma versão antiga ou copiar texto dela. Se um colega apagar meio relatório por engano, não há drama.

### Modo de sugestão

O equivalente ao **Controlar Alterações** da aula 6: no Google Docs, o modo **Sugestão**; no Word *online*, **Rever** → **Controlar Alterações**. Útil quando alguém revê o texto de outro: o autor aceita ou rejeita.

### Comunicação

Ferramentas como o **Microsoft Teams**, o **Slack** ou o **Google Chat** juntam conversas, videochamadas e ficheiros partilhados por equipa ou canal. Na escola, é provável que o Teams ou o Moodle sejam usados para as UCs. As reuniões *online* (Teams, Zoom, Google Meet) permitem **partilhar o ecrã** e gravar.

## Organizar um trabalho de grupo

As ferramentas não organizam o grupo sozinhas. Um método simples que funciona:

1. **Uma pasta partilhada** para o trabalho, criada por uma pessoa e partilhada com todos como **editores**, com subpastas: `01 Enunciado`, `02 Pesquisa`, `03 Documento`, `04 Apresentação`, `05 Entregue`.
2. **Um único documento principal**, editado por todos, com os estilos e a estrutura definidos **no início** (aula 5): cada pessoa escreve nos seus capítulos, com os estilos certos, e no fim o índice gera-se sozinho.
3. **Uma lista de tarefas** com responsável e prazo (um quadro Kanban no Planner ou no Trello, ou uma tabela simples no próprio documento): A fazer → Em curso → Feito.
4. **Convenções combinadas**: idioma de revisão (Português de Portugal!), formato das referências, nomes dos ficheiros (aula 2).
5. **Revisão cruzada**: cada um revê o capítulo de outro, com comentários e sugestões.
6. **Uma pessoa responsável pela versão final**: aceita as alterações, resolve os comentários, atualiza o índice, inspeciona o documento e exporta o PDF.

E um conselho que os professores agradecem: o histórico de versões mostra **quem escreveu o quê**. Em trabalhos de grupo, a contribuição de cada um é cada vez mais fácil de verificar.

## Importar dados

Muitas vezes os dados não nascem no Excel: vêm de um sistema, de uma base de dados, de um *site*, de um equipamento. O formato de troca mais comum é o **CSV**.

### O formato CSV

Um ficheiro **CSV** (*Comma-Separated Values*) é um **ficheiro de texto simples** em que cada linha é um registo e os campos são separados por um carácter:

```
numero;nome;curso;media
1001;Ana Silva;Informática;15,4
1002;Rui Costa;Informática;12,0
1003;Inês Gonçalves;Gestão;16,8
```

Já o usaste em Algoritmia, para guardar a turma num ficheiro. As suas vantagens: qualquer programa o lê e escreve, é legível, é leve. As limitações: só tem dados (sem fórmulas, formatação, gráficos nem várias folhas).

### Os três problemas clássicos

**1. O separador.** Apesar do nome, em Portugal e noutros países onde a vírgula é o separador decimal, os CSV usam muitas vezes o **ponto e vírgula**. Se abrires um CSV com o separador "errado", todos os dados aparecem na **coluna A**.

**2. A codificação de caracteres.** Um ficheiro de texto guarda os caracteres como números, segundo uma **codificação**. A moderna e universal é a **UTF-8**; os sistemas antigos usam muitas vezes a **Windows-1252** (ou ISO-8859-1). Se o Excel ler com a codificação errada, os acentos aparecem estragados: "InformÃ¡tica" em vez de "Informática", "Gonﾃｧalves"… Quando vires isto, é a codificação.

**3. Os números e datas.** "15.4" com ponto pode ser lido como texto (num Excel português), ou "03/04/2027" como 4 de março (formato americano). E códigos com zeros à esquerda (códigos postais, números de telemóvel, códigos de produto como `00123`) perdem os zeros se forem lidos como números.

### Importar da forma certa

Em vez de abrires o CSV com duplo clique (o Excel adivinha tudo, muitas vezes mal), usa a importação:

1. **Dados** → **Obter Dados** → **De Ficheiro** → **De Texto/CSV**.
2. Escolhe o ficheiro. Na pré-visualização, verifica e ajusta:
   - **Origem do Ficheiro** (codificação): **65001: Unicode (UTF-8)** se os acentos aparecerem estragados;
   - **Delimitador**: ponto e vírgula, vírgula, tabulação;
   - **Deteção de tipo de dados**.
3. Se precisares de mais controlo (definir que uma coluna é texto, mudar o formato das datas), clica em **Transformar Dados**: abre o **Power Query**, onde podes mudar o tipo de cada coluna, remover colunas, filtrar, dividir colunas, e o Excel memoriza os passos.
4. **Carregar**: os dados entram como uma **Tabela** ligada ao ficheiro. Se o CSV for atualizado, **Dados** → **Atualizar Tudo** volta a importá-lo, aplicando os mesmos passos.

Em versões antigas do Excel e no LibreOffice Calc, a abertura de um CSV mostra um **assistente de importação de texto** com as mesmas escolhas: conjunto de caracteres, separador, e o tipo de cada coluna (escolhe **Texto** para códigos com zeros à esquerda).

### Texto para Colunas

Se os dados já estão no Excel, mas todos numa coluna ("Silva;Ana;Mirandela"), **Dados** → **Texto para Colunas** divide-os pelo separador. Serve também para separar "Ana Silva" pelo espaço, ou para converter números guardados como texto.

### Outras origens

**Obter Dados** importa também de outras folhas e livros, de **páginas *web*** (tabelas de um *site*), de **bases de dados** (SQL Server, Access) e de ficheiros **JSON** e **XML**. Quando estudares bases de dados, vais perceber que uma ligação destas pode trazer milhares de registos atualizados automaticamente.

## Exportar dados

| Precisas de… | Formato | Como |
|---|---|---|
| Enviar para outro sistema ou programa | **CSV** | **Guardar Como** → "CSV UTF-8 (delimitado por vírgulas)". Só a **folha ativa** é guardada; as fórmulas viram valores; a formatação perde-se |
| Enviar para ler ou imprimir, sem alterações | **PDF** | **Exportar** → PDF (verifica a área de impressão e o ajuste à página da aula 8) |
| Usar noutro programa de escritório livre | **ODF** (`.odt`, `.ods`, `.odp`) | **Guardar Como** → OpenDocument; é a norma aberta usada pelo LibreOffice e aceite por muitas administrações públicas |
| Partilhar para colaborar | O próprio ficheiro na nuvem | Partilhar com ligação, em vez de anexar |

### Formatos abertos e fechados

Os formatos do Office atual (`.docx`, `.xlsx`, `.pptx`, chamados **OOXML**) e os do LibreOffice (`.odt`, `.ods`, chamados **ODF**) são ambos normas internacionais, e os dois programas abrem os dois. A conversão funciona bem para documentos simples; em documentos complexos (macros, gráficos elaborados, formatações avançadas) podem aparecer diferenças. Se trabalhares com alguém que usa outro programa, combina o formato à partida e envia a versão final em PDF.

### JSON e XML

Dois formatos de texto estruturado muito usados entre sistemas informáticos (vais encontrá-los em Desenvolvimento Web e nas aplicações móveis):

```json
{ "numero": 1001, "nome": "Ana Silva", "media": 15.4 }
```

```xml
<aluno><numero>1001</numero><nome>Ana Silva</nome><media>15.4</media></aluno>
```

Ao contrário do CSV, permitem dados **hierárquicos** (um aluno com uma lista de UCs, cada uma com notas). Repara que usam o **ponto** como separador decimal, seja qual for o país.

## Exercício guiado

1. No OneDrive (com a conta da escola) ou no Google Drive, cria a pasta `Trabalho de grupo FI` com as subpastas sugeridas nesta aula.
2. Partilha a pasta com um colega (ou com outro endereço teu) como **editor**, e um ficheiro só como **leitor**. Cria também uma ligação "qualquer pessoa" com data de expiração e depois remove-a.
3. Cria um documento Word *online* na pasta, escreve duas secções com estilos de título e deixa um comentário com uma **@menção**.
4. Abre o documento noutro *browser* ou dispositivo e edita ao mesmo tempo. Depois, no histórico de versões, restaura uma versão anterior.
5. No Bloco de Notas, escreve o CSV de exemplo desta aula (com acentos) e guarda-o como `alunos.csv` com a codificação **UTF-8**.
6. Abre-o com duplo clique no Excel e observa o resultado. Depois importa-o com **Dados** → **De Texto/CSV**, ajustando o delimitador e a codificação. Compara.
7. Acrescenta uma coluna de situação com `SE`, e exporta a folha para CSV UTF-8 e para PDF.

## Erros comuns

- Confundir **sincronização** com **cópia de segurança**.
- Partilhar com **"qualquer pessoa com a ligação"** documentos com dados pessoais.
- Dar permissão de edição a quem só precisa de ver.
- Trabalhar em grupo a enviar versões por *email* em vez de um ficheiro partilhado.
- Abrir CSV com duplo clique e não perceber porque está tudo na coluna A ou com acentos estragados.
- Perder os zeros à esquerda de códigos por os importar como números.
- Achar que um CSV guarda as fórmulas, as várias folhas e a formatação.

## Resumo

- **Nuvem**: recursos em servidores remotos (SaaS, PaaS, IaaS); **sincronizar ≠ fazer cópia de segurança**.
- **Partilhar** com a permissão mínima (ver, comentar, editar) e o tipo de ligação certo; cuidado com os dados pessoais.
- **Coautoria** em tempo real, **comentários** com **@menções**, **histórico de versões**, modo de sugestão.
- Trabalho de grupo: pasta partilhada, **um** documento principal com estilos, tarefas com responsável, convenções, uma pessoa para a versão final.
- **CSV**: texto com campos separados (em PT, muitas vezes `;`); problemas de **separador**, **codificação** (UTF-8) e **tipos**; importa com **Dados → De Texto/CSV** (Power Query); **Texto para Colunas**.
- **Exportar**: CSV UTF-8 (só a folha ativa, só valores), PDF, ODF; **JSON** e **XML** para trocas entre sistemas.

## Exercícios

### Aquecer

1. Qual é a diferença entre sincronizar uma pasta com a nuvem e fazer uma cópia de segurança?
2. Que permissão dás a um professor que vai rever o teu trabalho e deixar sugestões, sem alterar diretamente?
3. Abres um CSV e aparece "PortuguÃªs" em vez de "Português". Qual é o problema e como o resolves?

### Treinar

4. Ao abrir um CSV, todas as colunas aparecem juntas na coluna A, separadas por `;`. Indica duas formas de resolver.
5. Um ficheiro de clientes tem códigos postais (`5370-326`) e números de cliente (`000457`). O que tens de fazer na importação para não perderes informação?
6. Faz o exercício guiado desta aula.

### Desafio

7. Organiza, com dois colegas (ou simulando sozinho com contas diferentes), um mini-trabalho de grupo completo: pasta partilhada, documento com estilos e índice, quadro de tarefas, revisão cruzada com sugestões e comentários, e uma versão final em PDF. No fim, usa o histórico de versões para escrever um parágrafo sobre a contribuição de cada um.

<details>
<summary>Ver resolução</summary>

**1.** A sincronização mantém a mesma versão em todo o lado: apagar ou estragar o ficheiro propaga-se. A cópia de segurança é uma cópia independente, de um momento no tempo, que não é afetada pelo que acontece ao original.

**2.** **Comentador** (ou editor com o modo de sugestão / controlo de alterações ativado).

**3.** Problema de **codificação**: o ficheiro está em UTF-8 e foi lido como Windows-1252 (ou o contrário). Resolve-se importando com **Dados** → **De Texto/CSV** e escolhendo **Origem do Ficheiro: 65001 Unicode (UTF-8)**.

**4.** Importar com **Dados** → **De Texto/CSV** e escolher o delimitador **ponto e vírgula**; ou, com os dados já na coluna A, **Dados** → **Texto para Colunas** → Delimitado → ponto e vírgula.

**5.** No Power Query (Transformar Dados) ou no assistente de importação, definir essas colunas como **Texto**. Assim os zeros à esquerda e o hífen mantêm-se.

</details>

## Para ir mais longe

- O suporte da Microsoft tem guias em português sobre "Colaborar em documentos do Word com a criação conjunta em tempo real" e sobre "Importar ou exportar ficheiros de texto (.txt ou .csv)".
- Com esta aula terminas Ferramentas Informáticas. A avaliação é um **exame prático**: o melhor estudo é fazer os exercícios guiados de todas as aulas no computador, sem olhar para as instruções na segunda vez.
