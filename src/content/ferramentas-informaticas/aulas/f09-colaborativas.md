# Ferramentas colaborativas, importação e exportação

## Trabalhar na nuvem

As ferramentas colaborativas guardam os ficheiros num servidor (a **nuvem**) e permitem que várias pessoas os editem ao mesmo tempo:

- **Microsoft 365**: OneDrive, Word/Excel/PowerPoint online, Teams. Muitos politécnicos dão licença aos alunos com o e-mail institucional.
- **Google Workspace**: Drive, Docs, Sheets, Slides, Meet.
- Alternativas livres: **Nextcloud**, **LibreOffice Online**.

## Edição partilhada

**Partilhar** um ficheiro ou pasta, escolhendo a permissão:

| Permissão | Pode… |
|---|---|
| **Ver** (leitor) | Abrir e ler |
| **Comentar** | Ler e deixar comentários |
| **Editar** | Alterar o conteúdo |

Podes partilhar com pessoas concretas (por e-mail) ou criar uma **ligação** (qualquer pessoa com a ligação, ou só pessoas da organização). Partilha sempre com o mínimo de permissões necessário.

Funcionalidades:

- **Coedição em tempo real**: vês o cursor dos colegas.
- **Comentários e menções** (`@nome`) para atribuir tarefas.
- **Histórico de versões**: ver e restaurar versões anteriores. Ninguém "estraga" o ficheiro de vez.
- **Sugestões**: o equivalente ao registo de alterações.
- **Sincronização**: a pasta da nuvem aparece no computador e sincroniza sozinha; podes trabalhar sem ligação e sincronizar depois.

Vantagens: uma única versão do ficheiro (acabou o `relatorio_final_v3_AGORA_SIM.docx`), acesso em qualquer lado, cópia de segurança. Cuidados: depende da ligação à internet, e os dados ficam num servidor de terceiros (atenção a dados pessoais e confidenciais).

## Importação e exportação de dados

Os dados passam muitas vezes de uma aplicação para outra:

**CSV** (*comma-separated values*) é o formato universal de tabelas: texto simples, uma linha por registo e os campos separados por um delimitador. Em Portugal o Excel usa muitas vezes o **ponto e vírgula**, porque a vírgula é o separador decimal:

```
numero;nome;nota
12345;Ana Silva;15,5
12346;Rui Costa;12
```

Ao **importar** um CSV (*Dados → De Texto/CSV*) indica-se:

- a **codificação** (UTF-8, para os acentos aparecerem bem);
- o **delimitador** (vírgula, ponto e vírgula, tabulação);
- o **tipo** de cada coluna (texto, número, data). Códigos postais e números de telefone devem ser **texto**, para não perderem zeros à esquerda.

Outros caminhos:

| De → Para | Como |
|---|---|
| Folha de cálculo → documento de texto | Colar como tabela ou como objeto ligado (atualiza) |
| Folha de cálculo → impressão em série | Como origem de dados |
| Qualquer documento → PDF | *Exportar* ou *Guardar como PDF* |
| Word ↔ Writer, Excel ↔ Calc | Abrir e guardar no outro formato (`.docx` ↔ `.odt`) |
| Folha de cálculo → base de dados | Exportar CSV e importar no SGBD (vais usar isto em Bases de Dados) |

**Colar especial** permite escolher colar só os valores (sem fórmulas), só a formatação, ou transpor linhas em colunas.

## Exercícios

1. Queres que um colega possa deixar notas no teu relatório mas não mudar o texto. Que permissão dás?
2. Importaste um CSV e os códigos postais `0123` aparecem como `123`. O que correu mal?
3. Porque é que muitos CSV portugueses usam `;` em vez de `,`?

<details>
<summary>Ver resolução</summary>

**1.** Comentar.

**2.** A coluna foi importada como número; devia ser texto.

**3.** Porque a vírgula é o separador decimal em português.

</details>
