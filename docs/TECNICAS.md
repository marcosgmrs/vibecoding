# Técnicas usadas no Vibe Coding

O que cada parte do código faz e **por quê**, para estudar depois. Angular 22, sem NgModules,
sem zone.js.

## 1. Estrutura

```
src/
  app/
    dados/        conteúdo puro (sem Angular): curso.data.ts, ferramentas.data.ts
    core/         serviços: curso, progresso, glossário, tema, título das abas
    layout/       peças da casca: paleta de busca (Ctrl+K), menu de acessibilidade
    components/   peças reaproveitadas: trilha (breadcrumb), prompt, aviso de concluído
    pages/        uma pasta por rota, carregada sob demanda (lazy loading)
  borda/          lógica do middleware da Vercel (prévias, curl, sitemap)
middleware.js     GERADO de src/borda por `npm run middleware` (não editar)
public/           arquivos servidos como estão: glossário, ícones, preferencias.js
```

**Por que `dados/` não importa nada do Angular?** Porque o mesmo arquivo é lido pelo site, pelo
middleware da Vercel e pelos testes. Uma fonte, três consumidores: a ideia de "contrato de dados
único" da OPI API.

## 2. Signals para todo o estado

- `signal()` guarda estado: aulas concluídas, busca digitada, paleta aberta.
- `computed()` deriva: percentual de progresso, próxima aula, termos filtrados.
- `linkedSignal()` (glossário): começa com o valor da URL (`?q=`) e depois segue o que a pessoa
  digita.
- `effect()` só para efeitos colaterais de verdade: aplicar o tema no `<html>`, abrir o `<dialog>`.

## 3. Rotas

- **Lazy loading** em todas as páginas (`loadComponent`): cada página é um arquivo JS separado.
- **`withComponentInputBinding()`**: o `:id` da rota e o `?q=` da URL chegam direto num `input()`.
- **Título por rota** com `title` e uma `TitleStrategy` própria (`core/titulo.strategy.ts`), que
  acrescenta " · Vibe Coding". Na aula, o título vem de um `ResolveFn` que consulta os dados.
- **Redirecionamento com função**: o endereço antigo `/modulo/modulo-1` vira `/modulos/1`, para
  links já compartilhados não quebrarem.
- **`withInMemoryScrolling`** (volta ao topo ao trocar de página) e **`withViewTransitions`**
  (transição suave, desligada para quem pede menos movimento).

## 4. Dados externos com `httpResource`

O glossário fica em `public/assets/glossario.json` (dá para editar sem recompilar) e é lido com
`httpResource`, que já entrega `value()`, `isLoading()` e `error()` como signals.

## 5. Conteúdo HTML das aulas

As aulas são HTML simples renderizado com `[innerHTML]`. O Angular **sanitiza** esse HTML
(remove scripts e atributos perigosos); não usamos `bypassSecurityTrustHtml`, porque não
precisamos. Os estilos ficam em `.prosa`, no CSS **global**: o HTML injetado não recebe o
encapsulamento do componente, então assim não precisamos de `::ng-deep`.

## 6. Acessibilidade (WCAG AA)

- Tema claro/escuro, tamanho do texto e alto contraste, aplicados **antes** do primeiro desenho
  por `public/preferencias.js` (sem "piscar") e mantidos pelo `TemaService`.
- "Pular para o conteúdo", foco visível, `aria-current` na navegação e na trilha.
- `<dialog>` nativo com `showModal()` na busca e no aviso de módulo concluído: o navegador cuida
  do foco, do Esc e de esconder o resto da página.
- A busca (Ctrl+K) segue o padrão combobox: `role="combobox"`, `role="listbox"`,
  `aria-activedescendant`, setas e Enter.
- Eventos de documento no `host` do componente, não em `@HostListener`.
- Auditado com **axe-core** (Playwright) nos dois temas: zero violações.

## 7. Middleware da Vercel (`src/borda/borda.ts` → `middleware.js`)

| Quem pede | O que recebe |
|---|---|
| Navegador | o site em Angular (o middleware não faz nada) |
| WhatsApp, LinkedIn, Slack... | HTML mínimo com título e descrição **da aula** (Open Graph) |
| `curl`, `wget`, PowerShell | a trilha em texto; em `/aula/1-1`, a aula inteira |
| qualquer um em `/sitemap.xml` | sitemap gerado dos dados |

Google e Bing ficam de fora da prévia: eles executam JavaScript e devem ver a página real.

**Lição aprendida em produção:** no runtime Node.js, a Vercel não empacota o middleware; ela só
tira os tipos do TypeScript. Um `import` de outro arquivo quebrou o site inteiro na primeira
publicação (erro 500 em `/`). Por isso o `middleware.js` é **gerado** com o esbuild, já com tudo
dentro, e o `package.json` tem `"type": "module"`. O CI confere se o arquivo gerado está em dia.

## 8. Testes como contrato

`npm test` roda o Vitest. Além dos serviços, os testes conferem o **conteúdo**
(`dados/conteudo.spec.ts`): ids únicos e em ordem, HTML só com tags permitidas e bem fechado,
prompts no formato certo, links HTTPS, glossário sem repetição. E o middleware
(`borda/borda.spec.ts`) é testado com `Request` de verdade.

## 9. Automação (GitHub Actions)

- `ci.yml`: build + testes a cada push e pull request.
- `links.yml`: toda segunda, `scripts/verificar-links.mjs` confere os links externos.

## 10. Segurança

Cabeçalhos em `vercel.json`: Content-Security-Policy sem script inline (por isso o tema vem de um
arquivo `.js`, não de um `<script>` no HTML), `X-Frame-Options`, `Referrer-Policy`,
`Permissions-Policy`.

A CSP sem script inline tem um efeito colateral: a otimização de "CSS crítico" do Angular
injeta um `<script>` inline para carregar o resto do CSS, e a CSP o bloqueia (o site ficaria
quase sem estilo). Por isso `angular.json` tem `"inlineCritical": false`, igual ao portfólio.
