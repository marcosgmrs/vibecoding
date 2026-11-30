# 📚 Vibe Coding — briefing do projeto
> Contexto para continuar o projeto numa nova conversa (com o Claude ou outro agente). Leia antes de começar.

---

## 👤 Perfil

| Campo | Info |
|---|---|
| **Autor** | Marcos Guimarães · [marc.os.eti.br](https://marc.os.eti.br) |
| **GitHub** | github.com/marcosgmrs |
| **Nível** | Desenvolvedor full-stack: Angular 22 (signals, zoneless), NestJS, PostgreSQL, Python/FastAPI. Sistemas em produção no serviço público do RJ |
| **Formação de base** | HTML e CSS sólidos, design gráfico; estudando Angular a fundo |
| **Objetivo do projeto** | Material livre, em português, para aprender a criar apps com IA com método (descrever → gerar → revisar) |

---

## 🎯 O que é

Site educacional em Angular sobre **vibe coding**: criar software conversando com IA. Inspirado
nos temas do curso "Vibe Coding na Prática", mas com **conteúdo próprio, livre e expandido**.
Também é vitrine: o próprio site aplica o que ensina (Módulo 8) e reaproveita recursos dos outros
projetos do autor.

| Campo | Info |
|---|---|
| **Repositório** | github.com/marcosgmrs/vibecoding |
| **Produção** | https://vibecoding.os.eti.br (Vercel, deploy a cada push na `main`) |
| **Angular** | 22 · standalone · signals · zoneless · Vitest |

---

## 🧭 Recursos e de onde vieram

| Recurso | Origem |
|---|---|
| Tema claro/escuro sem piscar, menu de acessibilidade, CSP, CI, cartão no `curl` | portfólio marc.os |
| Prévia por página para redes sociais (middleware), sitemap/robots, busca na URL, versão para impressão | OPI-RJ |
| Testes como contrato dos dados, tarefa agendada no GitHub Actions | OPI API |
| Paleta de comandos Ctrl+K, título por rota, página 404, Angular 22 | Intranet SEDSODH |

Detalhes técnicos: [TECNICAS.md](TECNICAS.md) · Marca e cores: [IDENTIDADE.md](IDENTIDADE.md)

---

## 📚 Conteúdo (8 módulos, 75 aulas)

| # | Módulo | Projeto | Aulas |
|---|---|---|---|
| 01 | Comece por Aqui | — | 4 |
| 02 | Criação de Sites com IA / AI Studio | Landing Page | 10 |
| 03 | Colocando o Projeto Online | — | 10 |
| 04 | Banco de Dados, Autenticação e APIs | TubeAI | 12 |
| 05 | Construindo um CRM de Vendas | VibeCRM | 13 |
| 06 | Back-end Sem Código e Segurança | TubeAI Completo | 9 |
| 07 | Construindo um SaaS de Assinatura | TubeAI SaaS | 9 |
| 08 | Fluxo Profissional: IA com Rede de Segurança | Este site | 8 |

Conteúdo em `src/app/dados/curso.data.ts`. Glossário em `public/assets/glossario.json`.
Ferramentas em `src/app/dados/ferramentas.data.ts`.

---

## ✅ Feito

- [x] Estrutura Angular com lazy loading, signals e serviços
- [x] Páginas: início, módulos, módulo, aula, ferramentas, glossário, 404
- [x] Progresso das aulas salvo no navegador (com migração da chave antiga)
- [x] Atualização para Angular 22 e limpeza de ~25 arquivos duplicados
- [x] Identidade visual própria (`vibecoding_`), temas e acessibilidade (axe: zero violações)
- [x] Paleta de busca Ctrl+K, prompts com botão de copiar, impressão/PDF da aula
- [x] Middleware: prévias por aula, `curl`, sitemap
- [x] Testes de contrato do conteúdo + CI + verificação semanal de links
- [x] Módulos 4 e 5 completos; Módulo 8 novo; Módulo 1 atualizado

## 🗺️ Ideias para depois

- Exercícios práticos no fim de cada módulo (com gabarito em prompt)
- Capa Open Graph por aula, gerada na borda (como o `api/og` do OPI-RJ)
- Revisar os módulos 2, 3, 6 e 7 com exemplos reais dos projetos do autor
- PWA para ler offline

---

## 📌 Notas para o próximo agente

1. Siga o `.claude/CLAUDE.md` (regras de código e de conteúdo).
2. Ser didático: explicar o porquê de cada decisão, não só o que fazer.
3. Commits pequenos, em português, a cada avanço.
4. Depois de mexer no conteúdo, rode `npm test`: os testes de contrato dizem o que corrigir.
5. Mudanças visuais: conferir contraste AA nos dois temas (tabela em IDENTIDADE.md).
