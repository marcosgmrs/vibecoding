// =====================================================================
//  Ferramentas do ecossistema, agrupadas pelo papel que cumprem.
//  Os links são conferidos toda semana pelo GitHub Actions
//  (.github/workflows/links.yml → scripts/verificar-links.mjs).
// =====================================================================

export type Categoria =
  | 'agentes'
  | 'construtores'
  | 'dados'
  | 'publicacao'
  | 'integracoes'
  | 'qualidade';

export interface Ferramenta {
  nome: string;
  descricao: string;
  link: string;
  categoria: Categoria;
  /** Usada para construir e manter este próprio site */
  nesteSite?: boolean;
}

export const CATEGORIAS: { id: Categoria; titulo: string; descricao: string }[] = [
  {
    id: 'agentes',
    titulo: 'Agentes de código',
    descricao:
      'Trabalham no seu projeto: leem os arquivos, propõem mudanças, rodam comandos e testes.',
  },
  {
    id: 'construtores',
    titulo: 'Construtores de app',
    descricao: 'Do texto ao protótipo no navegador. Ótimos para validar uma ideia em minutos.',
  },
  {
    id: 'dados',
    titulo: 'Dados e back-end',
    descricao: 'Banco, autenticação e APIs sem precisar montar servidor.',
  },
  {
    id: 'publicacao',
    titulo: 'Versionar e publicar',
    descricao: 'Histórico do código, automação e o site no ar com domínio próprio.',
  },
  {
    id: 'integracoes',
    titulo: 'Integrações',
    descricao: 'Pagamentos, e-mails, formulários e automações entre serviços.',
  },
  {
    id: 'qualidade',
    titulo: 'Qualidade',
    descricao:
      'Para conferir o que a IA entregou: testes no navegador, desempenho e acessibilidade.',
  },
];

export const FERRAMENTAS: Ferramenta[] = [
  // Agentes de código
  {
    nome: 'Claude Code',
    descricao:
      'Agente da Anthropic no terminal, no editor ou na nuvem. Lê o CLAUDE.md do projeto, edita, testa e faz commits.',
    link: 'https://claude.com/product/claude-code',
    categoria: 'agentes',
    nesteSite: true,
  },
  {
    nome: 'Google Antigravity',
    descricao:
      'IDE do Google pensada para agentes: eles planejam, editam e testam no editor, no terminal e no navegador.',
    link: 'https://antigravity.google/',
    categoria: 'agentes',
  },
  {
    nome: 'Cursor',
    descricao:
      'Editor baseado no VS Code com IA em tudo: edição por atalho, chat com o projeto e modo agente.',
    link: 'https://cursor.com/',
    categoria: 'agentes',
  },
  {
    nome: 'GitHub Copilot',
    descricao: 'Sugestões dentro do editor e um agente que abre pull requests a partir de issues.',
    link: 'https://github.com/features/copilot',
    categoria: 'agentes',
  },
  {
    nome: 'OpenAI Codex',
    descricao:
      'Agente da OpenAI para terminal, editor e nuvem, que trabalha em tarefas em paralelo.',
    link: 'https://openai.com/codex/',
    categoria: 'agentes',
  },
  {
    nome: 'Gemini CLI',
    descricao: 'Agente de código aberto do Google para o terminal, com o Gemini por trás.',
    link: 'https://github.com/google-gemini/gemini-cli',
    categoria: 'agentes',
  },

  // Construtores de app
  {
    nome: 'Google AI Studio',
    descricao:
      'Laboratório do Gemini: teste prompts e gere apps web inteiros a partir de uma descrição.',
    link: 'https://aistudio.google.com/',
    categoria: 'construtores',
  },
  {
    nome: 'Lovable',
    descricao:
      'Descreva o app e receba front-end, banco (Supabase) e publicação, editando por conversa.',
    link: 'https://lovable.dev/',
    categoria: 'construtores',
  },
  {
    nome: 'Bolt.new',
    descricao: 'Ambiente completo no navegador: a IA cria, instala dependências, roda e publica.',
    link: 'https://bolt.new/',
    categoria: 'construtores',
  },
  {
    nome: 'v0',
    descricao:
      'Da Vercel: gera interfaces em React a partir de texto ou de uma imagem, prontas para publicar.',
    link: 'https://v0.app/',
    categoria: 'construtores',
  },
  {
    nome: 'Replit',
    descricao: 'IDE na nuvem com agente que constrói, hospeda e mantém o app no ar.',
    link: 'https://replit.com/',
    categoria: 'construtores',
  },

  // Dados e back-end
  {
    nome: 'Supabase',
    descricao:
      'PostgreSQL com autenticação, armazenamento, RLS e funções. Camada gratuita generosa.',
    link: 'https://supabase.com/',
    categoria: 'dados',
  },
  {
    nome: 'Render',
    descricao:
      'Hospeda APIs e serviços (Python, Node) com deploy a partir do GitHub. O plano grátis hiberna.',
    link: 'https://render.com/',
    categoria: 'dados',
  },

  // Versionar e publicar
  {
    nome: 'GitHub',
    descricao: 'Onde o código mora: histórico, branches, pull requests e portfólio público.',
    link: 'https://github.com/',
    categoria: 'publicacao',
    nesteSite: true,
  },
  {
    nome: 'GitHub Actions',
    descricao: 'Automação no próprio repositório: testes a cada push e tarefas agendadas.',
    link: 'https://github.com/features/actions',
    categoria: 'publicacao',
    nesteSite: true,
  },
  {
    nome: 'Vercel',
    descricao:
      'Publica a cada push, com HTTPS, domínio próprio, cabeçalhos de segurança e middleware.',
    link: 'https://vercel.com/',
    categoria: 'publicacao',
    nesteSite: true,
  },

  // Integrações
  {
    nome: 'Stripe',
    descricao: 'Pagamentos e assinaturas, com webhooks para avisar seu sistema.',
    link: 'https://stripe.com/',
    categoria: 'integracoes',
  },
  {
    nome: 'Resend',
    descricao: 'E-mails transacionais (boas-vindas, recibos, senhas) por API.',
    link: 'https://resend.com/',
    categoria: 'integracoes',
  },
  {
    nome: 'Make',
    descricao: 'Automações visuais que ligam serviços e APIs sem código.',
    link: 'https://www.make.com/',
    categoria: 'integracoes',
  },
  {
    nome: 'Formspree',
    descricao: 'Formulários funcionando em sites estáticos, sem back-end próprio.',
    link: 'https://formspree.io/',
    categoria: 'integracoes',
  },

  // Qualidade
  {
    nome: 'Playwright',
    descricao:
      'Abre o site num navegador de verdade, clica, preenche e tira screenshots. Bom para conferir a IA.',
    link: 'https://playwright.dev/',
    categoria: 'qualidade',
    nesteSite: true,
  },
  {
    nome: 'Lighthouse',
    descricao:
      'Auditoria do Chrome: desempenho, acessibilidade, SEO e boas práticas, com nota e dicas.',
    link: 'https://developer.chrome.com/docs/lighthouse',
    categoria: 'qualidade',
  },
];
