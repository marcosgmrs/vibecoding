# 📚 Vibe Coding na Prática — Site Educacional
> Briefing completo para continuidade do projeto. Leia antes de responder qualquer coisa.

---

## 👤 Perfil do aluno

| Campo | Info |
|---|---|
| **Nome** | Marcos Henriques Guimarães |
| **Cidade** | São Gonçalo, RJ |
| **GitHub** | github.com/marcosgmrs |
| **Nível atual** | Angular 18+ com guards, interceptors, lazy loading, resolvers, testes |
| **Computador** | MacBook Air (Apple Silicon) |
| **Objetivo do projeto** | Site educacional sobre Vibe Coding — criar apps com IA sem programar |

---

## 🎯 O que é esse projeto

Um site educacional em Angular, em português, sobre **Vibe Coding** — a prática de criar aplicações usando IA como ferramenta principal, sem necessariamente saber programar profundamente.

Inspirado no curso "Vibe Coding na Prática" (vibecodingnapratica.com.br), mas como material **livre, gratuito e expandido** — com mais contexto, imagens de domínio aberto, links externos e dicas práticas.

**Não é uma cópia do curso** — é um material de estudo independente sobre os mesmos temas, com conteúdo próprio.

---

## 🗂️ Repositório e deploy

| Campo | Info |
|---|---|
| **Pasta local** | ~/Angular/vibecoding |
| **Repositório** | github.com/marcosgmrs/vibecoding |
| **Deploy** | vibecoding.vercel.app |
| **Angular** | v18+ standalone |
| **Servidor** | ng serve → http://localhost:4200 |

---

## 🎨 Identidade visual

- **Tema:** Dark mode com laranja/âmbar
- **Fonte principal:** Inter
- **Fonte código:** Fira Code
- **Cor primária:** #f59e0b (âmbar/laranja)
- **Fundo:** #0a0a0a
- **Referência visual:** similar ao aprenda-angular mas com identidade própria

---

## 📁 Estrutura de páginas

```
/                    → Home — apresentação do conceito de Vibe Coding
/modulos             → lista de todos os módulos
/modulo/:id          → detalhe de um módulo com lista de aulas
/aula/:id            → conteúdo de uma aula
/ferramentas         → ferramentas usadas no Vibe Coding
/glossario           → glossário de termos técnicos
```

---

## 📦 Estrutura Angular a criar

```
src/app/
├── app.ts / app.html / app.css
├── app.routes.ts              ← lazy loading em todas as rotas
├── app.config.ts
│
├── pages/
│   ├── home/
│   ├── modulos/
│   ├── modulo-detalhe/
│   ├── aula/
│   ├── ferramentas/
│   └── glossario/
│
├── components/
│   ├── navbar/
│   ├── modulo-card/
│   └── aula-card/
│
└── services/
    ├── curso.ts
    └── glossario.ts
```

---

## 📚 Módulos do curso (conteúdo planejado)

### Módulo 1 — Comece por Aqui (4 aulas)
- O que é Vibe Coding e por que está mudando o desenvolvimento
- Ferramentas que você vai usar neste curso
- Como usar IA para programar: prompts eficientes
- Dicas de como usar Claude no desenvolvimento (terminal e VS Code)

### Módulo 2 — Criação de Sites com IA / Google AI Studio (10 aulas)
Projeto: Landing Page
- O que é o Google AI Studio e como acessar
- Planejando sua landing page com IA
- Gerando HTML e CSS com prompts
- Responsividade mobile com IA
- Personalizando cores, fontes e layout
- Integrando formulários de contato
- Validação de dados no front-end
- Boas práticas de acessibilidade
- Testando em diferentes dispositivos
- Revisando e finalizando a landing page

### Módulo 3 — Colocando o Projeto Online (10 aulas)
Deploy, Hospedagem, Domínio
- O que é hospedagem e como funciona
- Hospedagem gratuita com Vercel
- Deploy automático com GitHub
- Configurando um domínio personalizado
- Diferença entre domínio e hospedagem
- HTTPS e segurança básica
- Hospedagem paga: quando vale a pena
- Variáveis de ambiente e secrets
- Monitorando seu site após o deploy
- Checklist de publicação profissional

### Módulo 4 — Banco de Dados, Autenticação e APIs (12 aulas)
Projeto: TubeAI
- O que é um banco de dados e para que serve
- Introdução ao Supabase
- Criando tabelas e relacionamentos
- O que é autenticação e por que importa
- Login com email e senha no Supabase
- OAuth — login com Google
- Row Level Security (RLS) — protegendo dados
- O que é uma API e como consumir
- E-mails transacionais com Resend
- Conectando front-end ao Supabase
- Tratamento de erros e estados de carregamento
- Finalizando o TubeAI

### Módulo 5 — Construindo um CRM de Vendas (13 aulas)
Projeto: VibeCRM
- O que é um CRM e para que serve
- Planejando o banco de dados do CRM
- CRUD completo — Create, Read, Update, Delete
- Interface de listagem de clientes
- Formulário de cadastro e edição
- Filtros e busca
- O que é automação e para que serve
- Introdução ao Make (Integromat)
- Criando automações com Make
- O que é Stripe e como funciona pagamento online
- Integrando Stripe ao projeto
- Dashboard com métricas
- Finalizando o VibeCRM

### Módulo 6 — Antigravity e Segurança (9 aulas)
Projeto: TubeAI com Antigravity
- O que é o Antigravity e quando usar
- Configurando o ambiente local
- Integrando com GitHub
- O que são Edge Functions
- Protegendo webhooks
- Variáveis de ambiente seguras
- Logs e monitoramento
- Testando automações localmente
- Deploy do backend com Antigravity

### Módulo 7 — Construindo um SaaS de Assinatura
Projeto: TubeAI SaaS
- O que é SaaS e modelos de negócio
- Plano freemium vs pago
- Pagamento recorrente com Stripe
- Portal de assinaturas
- Controle de acesso por plano
- E-mails de cobrança e notificação
- Painel administrativo
- Métricas de negócio (MRR, Churn)
- Lançamento e divulgação

---

## 🛠️ Ferramentas cobertas

| Ferramenta | Descrição |
|---|---|
| Google AI Studio | Geração de código com IA do Google |
| Cursor | Editor de código com IA integrada |
| Antigravity | Plataforma de backend sem código |
| Supabase | Banco de dados PostgreSQL + Auth + Storage |
| Vercel | Deploy e hospedagem de front-end |
| Make (Integromat) | Automações entre sistemas |
| Stripe | Pagamentos online |
| GitHub | Controle de versão e CI/CD |
| Claude Code | IA no terminal e VS Code |

---

## 📖 Glossário planejado

SaaS, CRM, API, Auth, OAuth, JWT, RLS, CRUD, Deploy, Webhook, Edge Function, Banco de dados relacional, ORM, Frontend, Backend, Full Stack, Hospedagem, Domínio, DNS, HTTPS, SSL, Variável de ambiente, Make/Integromat, Stripe, Supabase, Freemium, MRR, Churn, Landing Page, Responsividade, Prompt Engineering

---

## ✅ Checklist do projeto

- [x] Pasta criada em ~/Angular/vibecoding
- [x] PROGRESSO.md criado
- [ ] ng new vibecoding (dentro da pasta existente, usar --directory .)
- [x] Repositório GitHub criado e conectado
- [x] Componentes e páginas gerados com ng generate
- [ ] app.routes.ts com lazy loading
- [ ] styles.css com identidade visual âmbar
- [ ] Navbar component
- [ ] services/curso.ts com todos os dados
- [x] services/glossario.ts com todos os termos
- [x] Página Home
- [x] Página Módulos
- [x] Página Modulo Detalhe
- [x] Página Aula
- [x] Documentação técnica (DOCS_angular_tecnicas.md)
- [x] Página Ferramentas
- [x] Página Glossário
- [x] Deploy no Vercel

---

## 📌 Notas para o próximo agente

1. Angular v18+ standalone — usar @if, @for, signal(), styleUrl (sem s). Nunca *ngIf, *ngFor
2. Lazy loading em todas as rotas — usar loadComponent em vez de component
3. Não usar standalone: true — é o padrão, não precisa declarar
4. Commits a cada avanço — o aluno gosta e é parte da rotina
5. Ser didático — explicar o porquê de cada decisão, não só o que fazer
6. Dark mode com âmbar (#f59e0b) — diferente do laranja (#ff6b35) do estudos-angular
7. O aluno lê o código depois — não pressionar memorização durante a aula
8. Referência de projeto similar: github.com/marcosgmrs/aprenda-angular
9. O aluno já tem experiência sólida — pode avançar mais rápido que no início

---

## 🗺️ Próximo passo imediato

A pasta ~/Angular/vibecoding já existe mas está vazia.
Criar o projeto Angular com:

cd ~/Angular/vibecoding
ng new vibecoding --directory . --skip-git

Depois conectar ao GitHub:
git init
git remote add origin https://github.com/marcosgmrs/vibecoding.git
git branch -M main
git push -u origin main

Em seguida gerar todos os componentes e serviços listados na estrutura acima.
