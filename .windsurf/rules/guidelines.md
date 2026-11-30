<!-- Cópia de .claude/CLAUDE.md para o Gemini/Antigravity e o Windsurf. Edite lá e copie para cá. -->

# Vibe Coding · instruções para agentes

Site educacional em português sobre criar apps com IA. Angular 22 (standalone, signals, zoneless),
publicado na Vercel em https://vibecoding.os.eti.br. Contexto completo em `docs/PROGRESSO.md`;
técnicas em `docs/TECNICAS.md`; marca e cores em `docs/IDENTIDADE.md`.

## Comandos

- `npm start`: servidor local em http://localhost:4200
- `npm test`: Vitest (serviços, middleware e o contrato do conteúdo)
- `npx ng build`: build de produção em `dist/`
- `node scripts/verificar-links.mjs`: confere links externos (precisa de internet aberta)

## Onde as coisas ficam

- Conteúdo das aulas: `src/app/dados/curso.data.ts` (dados puros, sem imports do Angular; o
  middleware também lê este arquivo)
- Ferramentas: `src/app/dados/ferramentas.data.ts`
- Glossário: `public/assets/glossario.json`
- Middleware da Vercel: lógica em `src/borda/borda.ts`; o `middleware.js` da raiz é GERADO
  com `npm run middleware` (nunca edite à mão; o CI confere se está em dia)
- Tokens de cor e o estilo `.prosa` das aulas: `src/styles.css`

## Regras de conteúdo

- Português do Brasil, tom direto e didático. Sem emojis como ícones.
- HTML das aulas só com: h2, h3, p, ul, ol, li, strong, em, code, pre, blockquote, span, br, a.
- Ids das aulas seguem `módulo-posição` (4-1, 4-2...). `aiTip` no formato `Peça à IA: "..."`.
- Depois de mexer em conteúdo, rode `npm test`: os testes dizem o que corrigir.

## TypeScript e Angular

- Tipagem estrita; evite `any` (use `unknown`).
- Componentes standalone; NÃO declarar `standalone: true` (é o padrão).
- OnPush é o padrão no Angular 22: não precisa declarar `changeDetection`.
- Estado com `signal()`, derivados com `computed()`; nunca `mutate`, use `set`/`update`.
- `input()`/`output()` em vez de decorators; `inject()` em vez de construtor.
- Eventos de host no objeto `host` do decorator, nunca `@HostListener`/`@HostBinding`.
- Controle de fluxo nativo (`@if`, `@for`, `@switch`); bindings de `class`/`style`, nunca `ngClass`/`ngStyle`.
- Rotas sempre com `loadComponent` (lazy loading) e `title`.
- Serviços com `providedIn: 'root'` e uma responsabilidade só.

## Acessibilidade (obrigatório)

- Passar no axe e na WCAG AA: contraste (ver tabela em `docs/IDENTIDADE.md`), foco visível,
  tudo funcionando por teclado, rótulos em campos, `aria-*` corretos.
- Preferir elementos nativos (`<button>`, `<dialog>`, `<label>`, `<dl>`).
- Testar nos dois temas e com alto contraste.

## Segurança

- A CSP do `vercel.json` proíbe script inline: nada de `<script>` no `index.html` além de arquivos.
- Nenhum segredo no código do front-end.
