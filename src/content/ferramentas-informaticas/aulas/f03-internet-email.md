# Internet, pesquisa e correio eletrónico

## Internet e web

A **Internet** é a rede mundial de redes. A **World Wide Web** é um dos serviços que funcionam sobre ela (o e-mail é outro). As páginas web são vistas num **browser**: Chrome, Firefox, Edge, Safari.

Um **URL** indica o endereço de um recurso:

```
https://www.ipb.pt/esact/cursos?ano=2026
└─┬─┘   └────┬───┘└────┬─────┘└───┬───┘
protocolo  domínio   caminho  parâmetros
```

- **HTTPS** (com cadeado) cifra a comunicação; nunca escrevas palavras-passe num site só com HTTP.
- O domínio termina num **TLD**: `.pt` (Portugal), `.com`, `.org`, `.eu`, `.gov`.

Funcionalidades do browser: separadores, marcadores (favoritos), histórico (`Ctrl+H`), transferências, navegação privada (não guarda histórico local, mas **não** te torna anónimo na rede). As **cookies** são pequenos ficheiros que os sites guardam para lembrar sessões e preferências; podes apagá-las nas definições.

## Pesquisar bem

Os motores de pesquisa (Google, Bing, DuckDuckGo) aceitam operadores:

| Operador | Efeito | Exemplo |
|---|---|---|
| `"..."` | Frase exata | `"ficha da unidade curricular"` |
| `-` | Excluir palavra | `jaguar -carro` |
| `OR` | Uma ou outra | `ECDL OR ICDL` |
| `site:` | Só num site | `calendário site:ipb.pt` |
| `filetype:` | Só um tipo de ficheiro | `regulamento filetype:pdf` |

**Avaliar a credibilidade**: quem é o autor? Qual a data? O site é oficial? Há fontes citadas? Outras fontes confirmam? Desconfia de títulos sensacionalistas.

**Direitos de autor**: o que está na internet não é automaticamente de uso livre. Cita sempre as fontes nos trabalhos.

## Correio eletrónico

Um endereço tem a forma `utilizador@dominio`, por exemplo `a12345@alunos.ipb.pt`.

| Campo | Para quê |
|---|---|
| **Para** | Destinatários principais |
| **Cc** | Com conhecimento: recebem uma cópia, todos veem |
| **Bcc / Cco** | Cópia oculta: os outros não sabem que receberam |
| **Assunto** | Resumo claro do conteúdo |
| **Anexo** | Ficheiros enviados com a mensagem |

- **Responder** vai só para o remetente; **Responder a todos** vai para o remetente e todos os destinatários (usa com cuidado).
- **Reencaminhar** envia a mensagem a outra pessoa.
- Para enviar a muita gente que não se conhece entre si, usa **Bcc**: protege os endereços (e é uma exigência do RGPD).

**Webmail** é o e-mail usado no browser (Gmail, Outlook.com, o webmail da escola). Um **cliente de e-mail** é um programa instalado (Outlook, Thunderbird). Os protocolos são o **SMTP** (enviar) e o **IMAP** ou **POP3** (receber; o IMAP mantém tudo sincronizado no servidor).

## Segurança

- **Phishing**: mensagens que imitam bancos ou serviços para roubar dados. Sinais: urgência, erros, remetente estranho, links que não correspondem ao site real (passa o rato por cima antes de clicar).
- Não abras anexos inesperados, sobretudo `.exe`, `.zip` ou documentos que pedem para "ativar macros".
- Usa palavras-passe longas e diferentes em cada serviço, e ativa a autenticação em dois passos.

## Exercícios

1. Escreve uma pesquisa para encontrar PDFs sobre "Acordo Ortográfico" só em sites `.gov.pt`.
2. Vais enviar uma convocatória para 40 encarregados de educação. Em que campo pões os endereços?
3. Identifica as partes do URL `https://pt.wikipedia.org/wiki/Bit`.

<details>
<summary>Ver resolução</summary>

**1.** `"Acordo Ortográfico" filetype:pdf site:gov.pt`

**2.** Em Bcc (Cco), e o teu próprio endereço em Para.

**3.** Protocolo `https`; domínio `pt.wikipedia.org`; caminho `/wiki/Bit`.

</details>
