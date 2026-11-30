# Identidade visual · vibecoding_

<img src="marca/simbolo.svg" width="72" alt="Símbolo v_">

## Conceito

Vibe coding é escrever software conversando com uma IA, e toda conversa começa num **cursor
piscando**. A marca nasce dele.

- O **cursor `_` âmbar** é a assinatura: fica na linha de base, logo depois do texto, como num
  terminal esperando o próximo comando. No site, ele pisca quando o mouse passa sobre o logo.
- O **símbolo `v_`** é a versão compacta: a inicial com o cursor, para favicon e ícone de app.
- O **wordmark `vibecoding_`** aparece no topo do site, nos cards e no `curl`.

### Parentesco com o marc·os

O site faz parte da família `*.os.eti.br` e repete a construção do portfólio
[marc.os.eti.br](https://marc.os.eti.br): mesmo quadrado escuro de cantos arredondados, mesma
letra desenhada com traços e um sinal de cor apoiado na linha de base. No `m·` o sinal é um ponto
dourado; no `v_`, um cursor âmbar. Mesma família, personalidade própria.

## Símbolo

Arquivo: [`marca/simbolo.svg`](marca/simbolo.svg) (igual a `public/favicon.svg`).

Construção, numa grade de 32 × 32:

| Elemento | Medida |
|---|---|
| Quadrado | 32 × 32, cantos com raio 7, preenchido `#0a0a0a` |
| "v" | traço de (5,6; 10,5) a (11,2; 22,5) a (16,8; 10,5), espessura 2,6, pontas arredondadas, `#e2e2e2` |
| Cursor | retângulo 7,6 × 3 em (19,2; 20,3), cantos com raio 1,2, `#f59e0b` |

**Regras de uso**
- Margem livre de pelo menos ¼ da largura do símbolo em volta.
- Não troque a cor do cursor, não gire, não aplique sombra nem contorno.
- Tamanho mínimo: 16 px (aba do navegador).

## Wordmark

`vibecoding` em **Inter Semibold**, espaçamento −0,02 em, seguido do cursor: um retângulo de
0,55 em × 0,14 em na linha de base, com 0,06 em de respiro (no código: `.cursor` em `src/app/app.css`).

## Cores

Os nomes são os das variáveis CSS em `src/styles.css`. Contrastes pela WCAG 2.1
(texto normal precisa de pelo menos 4,5:1).

### Tema escuro (padrão)

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo | `--cor-fundo` | `#0a0a0a` | — |
| Cartões | `--cor-fundo-card` | `#111111` | — |
| Texto | `--cor-texto` | `#ededed` | 16,9:1 |
| Texto secundário | `--cor-texto-secundario` | `#8a8a8a` | 5,7:1 |
| Destaque (âmbar) | `--cor-destaque` | `#f59e0b` | 9,2:1 |
| Concluído | `--cor-sucesso` | `#4ade80` | 11,4:1 |
| Bordas | `--cor-borda` | `#232323` | — |

### Tema claro

| Uso | Variável | Cor | Contraste com o fundo |
|---|---|---|---|
| Fundo (papel) | `--cor-fundo` | `#f7f6f2` | — |
| Cartões | `--cor-fundo-card` | `#ffffff` | — |
| Texto | `--cor-texto` | `#1a1a1a` | 16,1:1 |
| Texto secundário | `--cor-texto-secundario` | `#5c5b55` | 6,3:1 |
| Destaque em texto (âmbar escuro) | `--cor-destaque` | `#9a5500` | 5,3:1 |
| Concluído | `--cor-sucesso` | `#15803d` | 4,6:1 |

O âmbar `#f59e0b` só teria 2,0:1 sobre o papel, por isso **texto e links** usam `#9a5500` no tema
claro. **Superfícies preenchidas** (botão principal, cursor) continuam `#f59e0b`, sempre com texto
`#0a0a0a` por cima (9,2:1). Essa separação é feita por duas variáveis: `--cor-destaque` (texto) e
`--cor-destaque-fundo` (preenchimento).

### Alto contraste

| Tema | Fundo | Texto | Destaque |
|---|---|---|---|
| Escuro | `#000000` | `#ffffff` | `#ffc233` (13,0:1) |
| Claro | `#ffffff` | `#000000` | `#5a3200` (11,1:1) |

## Tipografia

- **Inter** para textos e títulos: 600 nos títulos e no wordmark, 400 no corpo.
- **JetBrains Mono** para tudo que é "de máquina": rótulos `// assim`, números de módulo,
  código, prompts, a busca e o terminal.

## Linguagem visual

- **Rótulos de comentário** (`// módulo 04`) acima dos títulos, em mono e âmbar.
- **Prompts como linha de comando:** citações nas aulas viram blocos com `>` na frente; o prompt
  de cada aula tem botão de copiar.
- **Números em duas casas** (`01`, `02`), como num editor.
- Sem emojis como ícones: ícones em SVG de traço, herdando a cor do texto.

## Arquivos

| Arquivo | Para quê |
|---|---|
| `public/favicon.svg` | Favicon em navegadores modernos |
| `public/favicon.ico` | Favicon de reserva (16, 32 e 48 px) |
| `public/apple-touch-icon.png` | Ícone ao salvar o site na tela inicial do celular (180 px) |
| `public/og-cover.png` | Card de compartilhamento (LinkedIn, WhatsApp), 1200 × 630 |
| `docs/marca/banner-escuro.png` · `banner-claro.png` | Banner do README do GitHub |
| `docs/marca/simbolo.svg` | Símbolo para avatar e outros usos |

Os PNGs foram gerados a partir do SVG e de um layout HTML renderizado no Chromium (Playwright),
com as mesmas medidas do portfólio. Para mudar o texto do card, refaça o layout e gere de novo.
