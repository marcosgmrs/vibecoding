<div align="center">

<a href="https://vibecoding.os.eti.br">
  <picture>
    <source media="(prefers-color-scheme: light)" srcset="docs/marca/banner-claro.png">
    <img src="docs/marca/banner-escuro.png" alt="vibecoding_ — Você descreve. A IA escreve. Você revisa." width="100%">
  </picture>
</a>

<br><br>

<a href="https://vibecoding.os.eti.br"><img src="https://img.shields.io/badge/vibecoding.os.eti.br-0a0a0a?style=for-the-badge&logo=googlechrome&logoColor=f59e0b" alt="Site"/></a>
<a href="https://github.com/marcosgmrs/vibecoding/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/marcosgmrs/vibecoding/ci.yml?style=for-the-badge&label=CI&labelColor=0a0a0a&color=f59e0b" alt="CI"/></a>
<a href="https://marc.os.eti.br"><img src="https://img.shields.io/badge/feito_por-marc.os-0a0a0a?style=for-the-badge&labelColor=0a0a0a&color=c8b560" alt="marc.os"/></a>

</div>

## O que é

Material **livre, em português**, para aprender a criar aplicações conversando com uma IA, com
método: **descrever, gerar e revisar**. São 8 módulos e 75 aulas, do primeiro prompt a um SaaS
com assinatura, mais uma página de ferramentas e um glossário.

O site também é um caso de estudo: ele é construído com as mesmas práticas que ensina (Módulo 8)
e reaproveita recursos dos meus outros projetos.

```bash
curl vibecoding.os.eti.br            # a trilha do curso, no terminal
curl vibecoding.os.eti.br/aula/1-1   # uma aula inteira em texto
```

## Recursos

| Recurso | De onde veio |
|---|---|
| Tema claro e escuro sem "piscar", tamanho do texto e alto contraste | portfólio marc.os, Intranet SEDSODH, OPI-RJ |
| Busca rápida em tudo com <kbd>Ctrl</kbd> <kbd>K</kbd> (ou <kbd>/</kbd>) | Intranet SEDSODH |
| Progresso das aulas salvo no navegador, "continuar de onde parei" | — |
| Prompt de cada aula com botão de copiar; aula para imprimir ou salvar em PDF | OPI-RJ (ficha A4) |
| Busca do glossário no endereço (`/glossario?q=api`), link compartilhável | OPI-RJ |
| Prévia de cada aula no WhatsApp e LinkedIn, via middleware na Vercel | OPI-RJ |
| Cartão no terminal (`curl`) e `sitemap.xml` gerados dos dados | portfólio marc.os |
| Testes que funcionam como contrato do conteúdo | OPI API |
| CI a cada push e verificação semanal de links no GitHub Actions | OPI API, portfólio |
| Content-Security-Policy e cabeçalhos de segurança | portfólio (painel de suporte) |
| Identidade visual própria, da família marc·os | [`docs/IDENTIDADE.md`](docs/IDENTIDADE.md) |

## Stack

**Angular 22** (standalone, signals, `httpResource`, sem zone.js) · CSS puro com variáveis ·
**Vitest** · **Vercel** (hospedagem e middleware) · **GitHub Actions**. Sem bibliotecas de UI.

Como cada parte funciona, para estudar: [`docs/TECNICAS.md`](docs/TECNICAS.md).

## Rodando

```bash
npm install
npm start                 # http://localhost:4200
npm test                  # testes (Vitest)
npx ng build              # build de produção em dist/
```

## Onde editar

| Quero mudar... | Arquivo |
|---|---|
| Aulas e módulos | `src/app/dados/curso.data.ts` |
| Ferramentas | `src/app/dados/ferramentas.data.ts` |
| Glossário | `public/assets/glossario.json` |
| Cores e tipografia | `src/styles.css` (tokens no topo) |

Depois de mexer no conteúdo, rode `npm test`: os testes avisam se um id repetiu, se o HTML ficou
quebrado ou se um link não usa HTTPS.

Contexto para continuar o projeto com um agente: [`docs/PROGRESSO.md`](docs/PROGRESSO.md) e
[`.claude/CLAUDE.md`](.claude/CLAUDE.md).
