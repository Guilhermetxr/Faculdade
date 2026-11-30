# Sistemas informáticos

> **No fim desta aula consegues:**
> - descrever os componentes principais de um computador e a função de cada um;
> - distinguir memória principal de armazenamento e explicar porque é que um SSD torna o computador mais rápido;
> - classificar periféricos de entrada, saída e entrada/saída, e reconhecer as portas mais comuns;
> - distinguir software de sistema, de aplicação e utilitários, e os principais tipos de licença;
> - converter entre unidades de informação (bit, byte, KB, MB, GB, TB) e de velocidade (Mbps vs MB/s);
> - ler a ficha técnica de um computador e escolher um portátil adequado ao curso.

## O que é um sistema informático

Um **sistema informático** é um conjunto de componentes que **recebe dados, processa-os, armazena-os e produz informação**. Tem duas partes inseparáveis:

- o ***hardware***: a parte **física**, tudo o que se pode tocar (processador, memória, disco, teclado, ecrã);
- o ***software***: a parte **lógica**, os programas e os dados, que dizem ao *hardware* o que fazer.

Uma analogia útil: o *hardware* é o piano, o *software* é a partitura. Um sem o outro não faz música.

Todos os computadores, do telemóvel ao servidor, seguem o mesmo modelo básico, proposto por John von Neumann nos anos 40: uma **unidade de processamento** que executa instruções, uma **memória** que guarda as instruções e os dados, e **dispositivos de entrada e saída** que comunicam com o exterior, tudo ligado por **barramentos** (*buses*).

<figure>
<svg viewBox="0 0 540 230" role="img" aria-label="Modelo de computador: entrada envia dados para o processador, que comunica com a memória RAM e com o armazenamento, e envia resultados para a saída">
<defs><marker id="seta-f01" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill: var(--texto-3)"/></marker></defs>
<g font-size="13" text-anchor="middle">
<rect class="f" x="10" y="80" width="110" height="60" rx="8"/><text x="65" y="106">Entrada</text><text x="65" y="124" class="r">teclado, rato</text>
<rect class="d" x="200" y="70" width="140" height="80" rx="10"/><text x="270" y="102">Processador</text><text x="270" y="122" class="r">CPU</text>
<rect class="f" x="420" y="80" width="110" height="60" rx="8"/><text x="475" y="106">Saída</text><text x="475" y="124" class="r">ecrã, colunas</text>
<rect class="f" x="140" y="175" width="120" height="48" rx="8"/><text x="200" y="196">Memória RAM</text><text x="200" y="213" class="r">volátil, rápida</text>
<rect class="f" x="280" y="175" width="120" height="48" rx="8"/><text x="340" y="196">Armazenamento</text><text x="340" y="213" class="r">SSD/HDD, permanente</text>
</g>
<line class="l" x1="120" y1="110" x2="198" y2="110" marker-end="url(#seta-f01)"/>
<line class="l" x1="340" y1="110" x2="418" y2="110" marker-end="url(#seta-f01)"/>
<line class="l" x1="235" y1="150" x2="205" y2="173" marker-end="url(#seta-f01)"/>
<line class="l" x1="305" y1="150" x2="335" y2="173" marker-end="url(#seta-f01)"/>
<text x="270" y="30" text-anchor="middle" class="r">tudo ligado pela placa principal (motherboard)</text>
</svg>
<figcaption>Os blocos básicos de qualquer computador.</figcaption>
</figure>

## *Hardware*: os componentes principais

### O processador (CPU)

A **unidade central de processamento** (*Central Processing Unit*) é o "cérebro": executa as instruções dos programas, uma após outra, a uma velocidade enorme. Características que aparecem nas fichas técnicas:

| Característica | O que significa | Exemplo |
|---|---|---|
| **Frequência** (*clock*) | Quantos ciclos por segundo, em gigahertz (GHz) | 3,5 GHz = 3500 milhões de ciclos por segundo |
| **Núcleos** (*cores*) | Processadores independentes dentro do mesmo chip; permitem fazer várias coisas em simultâneo | 8 núcleos |
| ***Threads*** | Tarefas que o processador consegue gerir em paralelo (muitas vezes 2 por núcleo) | 16 *threads* |
| **Cache** | Memória muito rápida dentro do processador, para os dados usados com mais frequência | 16 MB |
| **Geração / modelo** | Processadores mais recentes fazem mais por ciclo | Uma geração nova a 3 GHz pode bater uma antiga a 4 GHz |

Os principais fabricantes de processadores para computadores pessoais são a **Intel** (Core i3/i5/i7/i9, Core Ultra) e a **AMD** (Ryzen 3/5/7/9); a **Apple** usa os seus próprios chips (série M) e os telemóveis usam quase todos processadores com arquitetura **ARM**. Repara: comparar só os GHz de processadores de gerações ou marcas diferentes engana. Para comparar, usam-se testes de desempenho (*benchmarks*).

### A memória principal (RAM)

A **RAM** (*Random Access Memory*) guarda os programas **que estão a ser usados** e os seus dados. É muito rápida, mas **volátil**: perde tudo quando se desliga o computador. Quando abres um documento, ele é copiado do disco para a RAM; enquanto trabalhas, as alterações estão na RAM; quando guardas, voltam a ser escritas no disco. É por isso que um corte de energia faz perder o que não foi guardado.

- Mede-se em **GB**: 8 GB é o mínimo razoável hoje; **16 GB** é o recomendado para um curso de informática (programar, ter várias aplicações abertas, máquinas virtuais).
- Se a RAM não chega, o sistema operativo usa parte do disco como memória "de recurso" (memória virtual), o que torna tudo muito mais lento.

Existe também a **ROM** (*Read-Only Memory*), não volátil, onde fica o *firmware* que arranca o computador (a **BIOS** ou, nos computadores atuais, a **UEFI**).

### O armazenamento

Guarda os dados de forma **permanente** (não volátil): o sistema operativo, os programas, os teus ficheiros.

| Tipo | Como funciona | Velocidade típica de leitura | Vantagens / desvantagens |
|---|---|---|---|
| **HDD** (disco rígido) | Pratos magnéticos a girar e uma cabeça de leitura | ~150 MB/s | Barato por GB; lento; frágil a pancadas; ruidoso |
| **SSD SATA** | Memória *flash*, sem peças móveis | ~550 MB/s | Rápido, silencioso, resistente |
| **SSD NVMe** | Memória *flash* ligada diretamente ao barramento PCIe | 3000–7000 MB/s | Muitíssimo rápido |

Trocar um HDD por um SSD é, de longe, a melhoria que mais acelera um computador antigo: o sistema arranca em segundos em vez de minutos, e os programas abrem quase instantaneamente. A razão é que o disco é quase sempre o componente mais lento, o "gargalo".

Outros meios de armazenamento: *pens* USB, cartões de memória (SD), discos externos e o **armazenamento na nuvem** (OneDrive, Google Drive), que é armazenamento num servidor remoto, acedido pela internet (aula 9).

### A hierarquia de memória

Os componentes de memória formam uma hierarquia: **quanto mais rápido, mais caro e mais pequeno**.

| Nível | Tamanho típico | Velocidade | Volátil? |
|---|---|---|---|
| Registos do processador | bytes | a mais rápida | sim |
| Cache | MB | muito rápida | sim |
| RAM | GB | rápida | sim |
| SSD / HDD | centenas de GB a TB | lenta (comparada com a RAM) | não |
| Nuvem / *backup* | ilimitada | a mais lenta (depende da rede) | não |

### Outros componentes

- **Placa principal** (*motherboard*): a placa onde tudo se liga; determina que processadores, quanta memória e que portas o computador pode ter.
- **Placa gráfica** (GPU): processa as imagens. Pode ser **integrada** no processador (suficiente para o trabalho de escritório e programação) ou **dedicada** (necessária para jogos, edição de vídeo, inteligência artificial).
- **Fonte de alimentação**: converte a corrente da tomada para as tensões que os componentes usam.
- **Placa de rede**: com fios (Ethernet) e sem fios (Wi-Fi), e Bluetooth.

## Periféricos e portas

Os **periféricos** são os dispositivos que ligam o computador ao exterior:

| Tipo | Exemplos |
|---|---|
| **Entrada** (enviam dados para o computador) | Teclado, rato, *scanner*, microfone, câmara, leitor de código de barras |
| **Saída** (recebem dados do computador) | Monitor, impressora, colunas, projetor |
| **Entrada e saída** | Ecrã tátil, *headset* com microfone, impressora multifunções, disco externo, *pen* USB |

### As portas mais comuns

| Porta | Para quê |
|---|---|
| **USB-A** | A clássica, retangular: ratos, teclados, *pens* |
| **USB-C** | Pequena e reversível: carregamento, dados, ecrãs. Atenção: nem todas as portas USB-C suportam todas as funções; ver a ficha técnica (ex.: "Thunderbolt" ou "DisplayPort") |
| **HDMI** | Ligar a monitores, televisões, projetores |
| **Ethernet (RJ-45)** | Rede com fios, mais estável que o Wi-Fi |
| **Áudio (3,5 mm)** | Auscultadores e microfone |

## *Software*

### Tipos de *software*

| Tipo | Função | Exemplos |
|---|---|---|
| ***Software* de sistema** | Gere o *hardware* e serve de base aos outros programas | **Sistemas operativos** (Windows, macOS, Linux, Android, iOS), ***drivers*** (controladores de dispositivos), *firmware* |
| ***Software* de aplicação** | Faz tarefas úteis para o utilizador | Processador de texto, folha de cálculo, *browser*, jogos, *software* de faturação |
| **Utilitários** | Manutenção e proteção do sistema | Antivírus, compressão de ficheiros, cópias de segurança, limpeza de disco |
| ***Software* de programação** | Criar outros programas | Compiladores (o GCC de Algoritmia), editores (VS Code), IDE |

O **sistema operativo** é o *software* mais importante: gere a memória, o processador, os ficheiros e os periféricos, e oferece a interface com que trabalhas. É o tema da próxima aula. Os ***drivers*** são pequenos programas que ensinam o sistema operativo a comunicar com um dispositivo específico (uma impressora, uma placa gráfica); quando um dispositivo "não funciona", muitas vezes falta o *driver* certo.

### Licenças de *software*

Quando "compras" *software*, normalmente compras uma **licença de utilização**, não o *software*. Os tipos principais:

| Licença | Pode usar sem pagar? | Pode ver e alterar o código? | Exemplos |
|---|---|---|---|
| **Proprietário (comercial)** | Não | Não | Microsoft Office, Windows, Photoshop |
| **Subscrição / SaaS** (*Software as a Service*) | Paga-se mensal ou anualmente; corre muitas vezes no *browser* | Não | Microsoft 365, Adobe Creative Cloud |
| ***Freeware*** | Sim | Não | Muitos leitores de PDF |
| ***Shareware* / *trial*** | Durante um período, ou com funções limitadas | Não | Versões de experiência de 30 dias |
| ***Open source*** (código aberto) | Sim (normalmente) | **Sim** | Linux, LibreOffice, Firefox, VS Code (base), GIMP |
| **Domínio público** | Sim | Sim, sem restrições | Raro |

**Software livre** (*free software*) refere-se à **liberdade** (usar, estudar, modificar e partilhar), não ao preço. O LibreOffice é uma alternativa livre e gratuita ao Microsoft Office, que vais encontrar em muitas escolas e organismos públicos; os ficheiros são compatíveis, com algumas diferenças de formatação.

Como estudante do ensino superior, tens normalmente acesso gratuito ao **Microsoft 365** através da conta institucional. Usar *software* pirateado, além de ilegal, é um dos principais meios de infeção com *malware*.

## Unidades de informação

Os computadores representam tudo (números, texto, imagens, som) com apenas dois estados: ligado e desligado, 1 e 0. É o sistema **binário**.

- **Bit** (*binary digit*): a unidade mínima; vale 0 ou 1. Símbolo: **b** (minúsculo).
- **Byte**: um conjunto de **8 bits**. Símbolo: **B** (maiúsculo). Um byte representa 2⁸ = 256 valores diferentes, o suficiente para um carácter de texto simples (lembra-te da tabela ASCII de Algoritmia).

### Os múltiplos

| Unidade | Símbolo | Valor (decimal, SI) | Equivale a (ordem de grandeza) |
|---|---|---|---|
| Kilobyte | KB | 1000 bytes | Uma página de texto simples |
| Megabyte | MB | 1000 KB | Uma fotografia de telemóvel (2–5 MB); um minuto de música MP3 (~1 MB) |
| Gigabyte | GB | 1000 MB | Um filme em qualidade média (1–4 GB) |
| Terabyte | TB | 1000 GB | Um disco externo típico |
| Petabyte | PB | 1000 TB | Centros de dados |

### 1000 ou 1024?

Historicamente, em informática usou-se o **1024** (2¹⁰) em vez de 1000, porque os computadores trabalham em potências de 2. Para acabar com a confusão, criaram-se prefixos próprios para os múltiplos binários:

| Decimal (SI) | Binário (IEC) |
|---|---|
| 1 KB = 1000 B | 1 **KiB** (kibibyte) = 1024 B |
| 1 MB = 1000 KB | 1 **MiB** = 1024 KiB |
| 1 GB = 1000 MB | 1 **GiB** = 1024 MiB |
| 1 TB = 1000 GB | 1 **TiB** = 1024 GiB |

Na prática, os fabricantes de discos usam a base 1000, e o Windows mostra os tamanhos em base 1024 mas com os símbolos "GB". É por isso que um disco de **1 TB** aparece no Windows com cerca de **931 GB**: 1 000 000 000 000 bytes ÷ 1024³ ≈ 931 GiB. Ninguém te roubou espaço; é só a unidade.

Nos exercícios e exames, segue a convenção que o professor indicar. Na dúvida, diz qual usaste.

### Velocidades: Mbps não é MB/s

As velocidades de **rede** medem-se em **bits por segundo** (b/s, com **b** minúsculo): Mbps, Gbps. Os tamanhos de **ficheiros** e as velocidades de **disco**, em **bytes** (B maiúsculo). Para converter, **divide-se por 8**:

> Uma ligação de **100 Mbps** transfere, no máximo, 100 ÷ 8 = **12,5 MB/s**.

### Exemplos resolvidos

**1. Quantas fotografias de 4 MB cabem numa *pen* de 64 GB?**
64 GB = 64 × 1000 = 64 000 MB. 64 000 ÷ 4 = **16 000 fotografias** (em base decimal; na prática um pouco menos, por causa do espaço usado pelo sistema de ficheiros).

**2. Quanto tempo demora a descarregar um jogo de 50 GB numa ligação de 200 Mbps?**
200 Mbps ÷ 8 = 25 MB/s. 50 GB = 50 000 MB. 50 000 ÷ 25 = 2000 segundos ≈ **33 minutos** (no melhor caso; as velocidades reais costumam ser inferiores às anunciadas).

**3. Um ficheiro tem 3 500 000 bytes. Quantos MB e quantos MiB?**
3 500 000 ÷ 1 000 000 = **3,5 MB**. 3 500 000 ÷ 1 048 576 ≈ **3,34 MiB**.

**4. Quantos bits tem 1 KB?**
1 KB = 1000 bytes × 8 = **8000 bits**.

## Escolher um portátil para o curso

Juntando tudo, eis o que procurar numa ficha técnica para um curso de informática (valores de referência, a ajustar ao orçamento):

| Componente | Recomendado | Porquê |
|---|---|---|
| Processador | Intel Core i5 / Ultra 5 ou AMD Ryzen 5 de geração recente (ou Apple M) | Suficiente para programar e virtualizar |
| RAM | **16 GB** (mínimo 8 GB) | Várias aplicações abertas, máquinas virtuais em Administração de Sistemas |
| Armazenamento | **SSD** de 512 GB (mínimo 256 GB) | Velocidade; espaço para máquinas virtuais |
| Ecrã | 14–15,6", resolução Full HD (1920 × 1080) | Conforto para muitas horas |
| Bateria | 8 h ou mais (nas especificações reais, conta com menos) | Aulas sem tomada |
| Portas | USB-A, USB-C, HDMI | Ligar a projetores e periféricos sem adaptadores |

Uma placa gráfica dedicada não é necessária para este curso.

## Erros comuns

- Confundir **RAM** (memória de trabalho, volátil) com **armazenamento** (disco, permanente). "O meu computador tem 512 GB de memória" quase sempre quer dizer armazenamento.
- Confundir **bit** (b) com **byte** (B), e Mbps com MB/s.
- Achar que mais GHz é sempre melhor, comparando processadores de gerações diferentes.
- Achar que *open source* é sinónimo de "sem regras": as licenças livres também têm condições.
- Classificar o ecrã tátil só como saída (é entrada **e** saída).

## Resumo

- Um sistema informático tem ***hardware*** (físico) e ***software*** (lógico).
- **CPU** executa as instruções (núcleos, GHz, cache); **RAM** guarda o que está em uso (volátil); **armazenamento** (HDD, SSD, NVMe) guarda tudo de forma permanente.
- Periféricos de **entrada**, **saída** e **entrada/saída**; portas USB-A, USB-C, HDMI, Ethernet.
- *Software* de **sistema** (SO, *drivers*), de **aplicação**, **utilitários**; licenças **proprietárias**, **subscrição**, ***freeware***, ***open source***.
- **1 byte = 8 bits**; KB, MB, GB, TB em base 1000 (ou KiB, MiB… em base 1024); **Mbps ÷ 8 = MB/s**.

## Exercícios

### Aquecer

1. Classifica como *hardware* ou *software*: (a) o Windows; (b) a memória RAM; (c) o *driver* da impressora; (d) o teclado; (e) o Excel.
2. Classifica como entrada, saída ou entrada/saída: microfone, impressora, ecrã tátil, *scanner*, colunas, disco externo.
3. Quantos bytes tem 2 KB (em base decimal)? E quantos bits?

### Treinar

4. Ordena do mais rápido para o mais lento: SSD NVMe, RAM, HDD, cache do processador, SSD SATA.
5. Um vídeo tem 1,2 GB. Quanto tempo demora a enviar numa ligação com velocidade de envio de 20 Mbps?
6. Um disco de 2 TB aparece no Windows com cerca de 1,82 "TB". Explica porquê, com os cálculos.
7. Classifica a licença: (a) o LibreOffice; (b) o Microsoft 365; (c) um jogo grátis com código fechado; (d) uma versão de experiência de 30 dias.

### Desafio

8. Procura numa loja *online* dois portáteis de preço semelhante e compara-os componente a componente, usando a tabela desta aula. Qual escolherias para o curso, e porquê?

<details>
<summary>Ver resolução</summary>

**1.** *Software*: (a), (c), (e). *Hardware*: (b), (d).

**2.** Entrada: microfone, *scanner*. Saída: impressora, colunas. Entrada/saída: ecrã tátil, disco externo.

**3.** 2 × 1000 = 2000 bytes = 16 000 bits.

**4.** Cache → RAM → SSD NVMe → SSD SATA → HDD.

**5.** 20 Mbps ÷ 8 = 2,5 MB/s. 1,2 GB = 1200 MB. 1200 ÷ 2,5 = 480 s = **8 minutos**.

**6.** 2 TB = 2 × 10¹² bytes. Em base binária: 2 × 10¹² ÷ 1024⁴ ≈ 1,82 TiB. O Windows usa base 1024 mas escreve "TB".

**7.** (a) *Open source* (e gratuito); (b) subscrição (SaaS); (c) *freeware*; (d) *shareware*/*trial*.

</details>

## Para ir mais longe

- Barriviera, R.; Oliveira, E. *Introdução à Informática*: capítulos sobre *hardware* e *software*.
- No teu computador, abre o Gestor de Tarefas (Windows: Ctrl + Shift + Esc, separador "Desempenho") e identifica o processador, a quantidade de RAM e o tipo de disco. Observa o que acontece à utilização de memória quando abres várias aplicações.
