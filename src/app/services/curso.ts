import { Injectable } from '@angular/core';

export interface AulaInfo {
  id: string;
  titulo: string;
  concluida?: boolean;
  conteudo?: string;
}

export interface ModuloInfo {
  id: string;
  titulo: string;
  descricao: string;
  projeto?: string;
  aulas: AulaInfo[];
}

@Injectable({
  providedIn: 'root'
})
export class CursoService {
  modulos: ModuloInfo[] = [
    {
      id: 'modulo-1',
      titulo: 'Módulo 1 — Comece por Aqui',
      descricao: 'Conceitos iniciais e configuração para começar no mundo do Vibe Coding.',
      aulas: [
        { 
          id: '1-1', 
          titulo: 'O que é Vibe Coding e por que está mudando o desenvolvimento',
          conteudo: `
            <h3>A Revolução Silenciosa</h3>
            <p>Até poucos anos atrás, criar um aplicativo significava abrir um editor vazio e digitar cada linha, lidando com lógica pesada e detalhes minuciosos.</p>
            <p>O <strong>Vibe Coding</strong> altera a forma como o software é feito: é uma maneira de construir software onde você descreve o que quer em linguagem simples (plain language) e a IA escreve o código. Você guia a direção e a IA cuida da sintaxe minuciosa.</p>
            <p>O termo foi cunhado por <strong>Andrej Karpathy</strong> (ex-diretor de IA da Tesla e pesquisador da OpenAI) em fevereiro de 2025, e pegou instantaneamente porque descrevia exatamente o que os desenvolvedores já começavam a fazer empiricamente.</p>
            
            <h4 class="mt-lg">Os Três Sabores do Vibe Coding</h4>
            <p>Nem todo Vibe Coding é igual. As ferramentas se dividem em três grandes categorias, cada uma ideal para um tipo diferente de construtor:</p>
            <ul>
              <li><strong>AI Coding Agents (Agentes de Código):</strong> Ferramentas como Cursor, Claude Code e GitHub Copilot que vivem dentro do seu editor. Você escreve prompts, eles escrevem o código. Ideal para desenvolvedores ou "arquitetos de software" que querem a IA como um par de programação de alto nível.</li>
              <li><strong>AI App Builders (Construtores de App):</strong> Plataformas como Bolt.new, Lovable e Replit, onde você descreve um app inteiro e recebe um protótipo funcional em minutos através do navegador. Excelente para fundadores não-técnicos e prototipagem rápida.</li>
              <li><strong>AI Dev Workflows (Workflows de Desenvolvimento AI):</strong> <em>Playbooks</em> e roteiros estruturados para usar a IA em todo o ciclo de vida: desde a documentação de arquitetura passando por testes até o deploy seguro. É aqui que o Vibe Coding amadurece de um "hack" para um processo profissional e reprodutível.</li>
            </ul>
          `
        },
        { 
          id: '1-2', 
          titulo: 'Ferramentas que você vai usar neste curso',
          conteudo: `
            <h3>Seu Cinturão de Utilidades</h3>
            <p>O ecossistema que utilizaremos já se tornou padrão na indústria moderna de desenvolvimento assistido por IA. Abaixo as principais categorias que exploraremos nas próximas aulas:</p>
            <ol>
              <li>Ferramentas de orquestração de texto: <strong>Google AI Studio</strong>.</li>
              <li>Editores focados em IA: <strong>Cursor IDE</strong>.</li>
              <li>Banco de dados em tempo real: <strong>Supabase</strong>.</li>
              <li>Publicação: <strong>Vercel</strong>.</li>
            </ol>
            <p>Não se preocupe em criar contas agora. Aprenderemos as peculiaridades de cada ambiente passo a passo.</p>
          `
        },
        { 
          id: '1-3', 
          titulo: 'Como usar IA para programar: prompts eficientes',
          conteudo: `
            <h3>Engenharia de Prompt Mínima</h3>
            <p>Um prompt ruim para código é aquele que pede "Faça um app como o Instagram". O modelo vai se perder. Boas práticas incluem o conceito de <span class="highlight">Persona + Contexto + Tarefa + Formato</span>.</p>
            <blockquote>
              "Você é um engenheiro sênior Angular v18. Eu preciso de um componente Standalone isolado para um carrinho de compras. Retorne em um único bloco de código com .ts, .html e o css básico com as cores dark-theme já integradas."
            </blockquote>
            <br>
            <p>Note como amarramos estritamente as amarras de contexto tecnológico (Angular v18, Standalone) e como queremos a resposta final.</p>
          `
        },
        { 
          id: '1-4', 
          titulo: 'Dicas de como usar IA no desenvolvimento (terminal e editores)',
          conteudo: `
            <h3>Integrando IA na Veia</h3>
            <p>Com o crescimento absurdo desse paradigma, já não usamos mais apenas chats em janelas abertas separadas no navegador. Hoje você utiliza:</p>
            <ul>
              <li><strong>Command K no Cursor:</strong> Que te possibilita alterar linhas específicas direto de um atalho baseado na IA dele.</li>
              <li><strong>Composers e Agentes:</strong> Módulos (como o Claude Code via Terminal) que executam os arquivos sozinhos, criam arquivos para você, testam, lêem e analisam, e rodam comandos se você permitir.</li>
            </ul>
            <p>Isto transforma um teclado em uma varinha mágica.</p>
          `
        }
      ]
    },
    {
      id: 'modulo-2',
      titulo: 'Módulo 2 — Criação de Sites com IA / AI Studio',
      descricao: 'Aprenda a criar páginas usando ferramentas de Inteligência Artificial sem digitar código manualmente.',
      projeto: 'Landing Page',
      aulas: [
        { 
          id: '2-1', 
          titulo: 'O que é o Google AI Studio e como acessar',
          conteudo: `<h3>Google AI Studio</h3><p>O modelo Gemini possui uma das maiores janelas de contexto gratuitas. Vamos aprender a abrir seu workflow no AI Studio onde criaremos uma landing page em minutos.</p>`
        },
        { 
          id: '2-2', 
          titulo: 'Planejando sua landing page com IA', 
          conteudo: `
            <h3>Arquitetura Antes do Código</h3>
            <p>Um erro comum no Vibe Coding é pedir o código visual imediatamente. O fluxo ideal começa pela <strong>Estrutura de Informação</strong>.</p>
            <p>Peça à IA para definir as seções: Hero, Benefícios, Prova Social (Depoimentos) e Call to Action (CTA). Uma vez que o texto e a ordem façam sentido, o código sairá muito mais limpo.</p>
          ` 
        },
        { 
          id: '2-3', 
          titulo: 'Gerando HTML e CSS com prompts', 
          conteudo: `
            <h3>A Técnica do "Esqueleto Primeiro"</h3>
            <p>Ao usar o Google AI Studio ou o Cursor, peça para a IA gerar o <strong>HTML Semântico</strong> primeiro. Tags como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code> e <code>&lt;footer&gt;</code> são cruciais para SEO.</p>
            <p>Em seguida, use um prompt de estilo: <span class="highlight">"Agora aplique um CSS moderno usando Flexbox, com um esquema de cores dark mode e detalhes em âmbar (#f59e0b)."</span></p>
          ` 
        },
        { 
          id: '2-4', 
          titulo: 'Responsividade mobile com IA', 
          conteudo: `
            <h3>Pensando Mobile-First</h3>
            <p>No Vibe Coding, você não precisa decorar Media Queries. Você precisa instruir a intenção.</p>
            <blockquote>
              "Ajuste o layout para que em telas menores que 768px a grade de benefícios passe de 3 colunas para uma lista vertical única."
            </blockquote>
            <p>A IA entende o contexto do seu código atual e aplica as mudanças necessárias no CSS.</p>
          ` 
        },
        { 
          id: '2-5', 
          titulo: 'Personalizando cores, fontes e layout', 
          conteudo: `
            <h3>Tipografia e Identidade</h3>
            <p>Para dar um ar profissional, integre o Google Fonts. Peça: <span class="highlight">"Adicione a fonte 'Inter' para o corpo e 'Fira Code' para elementos de destaque."</span></p>
            <p>Use variáveis CSS para manter a consistência. Instrua a IA a criar um arquivo <code>variables.css</code> ou uma seção <code>:root</code> no seu código.</p>
          ` 
        },
        { 
          id: '2-6', 
          titulo: 'Integrando formulários de contato', 
          conteudo: `
            <h3>Funcionalidade sem Back-end</h3>
            <p>Uma landing page precisa converter. Como não queremos programar um servidor agora, usamos o <strong>Formspree</strong> ou <strong>Getform</strong>.</p>
            <p>Prompt: "Crie um formulário de contato com campos de Nome, Email e Mensagem que envie os dados para o endpoint do Formspree."</p>
          ` 
        },
        { 
          id: '2-7', 
          titulo: 'Validação de dados no front-end', 
          conteudo: `
            <h3>Prevenindo Erros do Usuário</h3>
            <p>Peça à IA para adicionar validações visuais: <span class="highlight">"Garanta que o campo de email seja obrigatório e mostre uma borda vermelha se o formato estiver inválido."</span></p>
            <p>Isso melhora a experiência do usuário sem que você precise escrever lógica de Regex complexa manualmente.</p>
          ` 
        },
        { 
          id: '2-8', 
          titulo: 'Boas práticas de acessibilidade', 
          conteudo: `
            <h3>Web para Todos</h3>
            <p>O Vibe Coding profissional exige acessibilidade. Peça para a IA revisar o código: "Verifique se todas as imagens têm atributos ALT descritivos e se o contraste das cores segue as normas WCAG."</p>
          ` 
        },
        { 
          id: '2-9', 
          titulo: 'Testando em diferentes dispositivos', 
          conteudo: `
            <h3>Simulação via Browser</h3>
            <p>Use o Inspetor de Elementos (F12) no Chrome ou Safari. Selecione o modo dispositivo e verifique se o "Vibe" da página se mantém consistente no iPhone, Android e Desktop.</p>
          ` 
        },
        { 
          id: '2-10', 
          titulo: 'Revisando e finalizando a landing page', 
          conteudo: `
            <h3>O Toque Final</h3>
            <p>Remova códigos comentados e estilos não utilizados. Peça à IA: "Analise o código final, otimize o carregamento e garanta que não haja redundâncias no CSS."</p>
          ` 
        }
      ]
    },
    {
      id: 'modulo-3',
      titulo: 'Módulo 3 — Colocando o Projeto Online',
      descricao: 'Aprenda sobre deploy, hospedagem e como colocar seus projetos na internet.',
      aulas: [
        { 
          id: '3-1', 
          titulo: 'O que é hospedagem e como funciona', 
          conteudo: `
            <h3>Sua Casa na Nuvem</h3>
            <p>Hospedagem é o serviço de alugar espaço em um servidor conectado 24h à internet. No Vibe Coding, evitamos servidores antigos (via FTP) e focamos em <strong>Hospedagem Estática e Serverless</strong>.</p>
          ` 
        },
        { 
          id: '3-2', 
          titulo: 'Hospedagem gratuita com Vercel', 
          conteudo: `
            <h3>Vercel: O Padrão de Ouro</h3>
            <p>A Vercel permite hospedar sites Angular, React ou HTML puro de graça. O processo é simples: você conecta seu GitHub e, a cada "Save" (commit), o site se atualiza sozinho.</p>
          ` 
        },
        { 
          id: '3-3', 
          titulo: 'Deploy automático com GitHub', 
          conteudo: `
            <h3>Pipeline de CI/CD para Iniciantes</h3>
            <p>Não se assuste com o termo técnico. No nosso fluxo, o GitHub é o intermediário. Quando você envia seu código para o GitHub, a Vercel percebe a mudança e reconstrói o site. Isso garante que o que você vê no seu VS Code é o que o mundo vê no seu link.</p>
          ` 
        },
        { 
          id: '3-4', 
          titulo: 'Configurando um domínio personalizado', 
          conteudo: `
            <h3>Sua Marca Profissional</h3>
            <p>Em vez de <code>meu-projeto.vercel.app</code>, você vai querer <code>www.seusite.com.br</code>. Veremos como configurar os registros DNS (tipo A e CNAME) para apontar seu domínio para os servidores da Vercel.</p>
          ` 
        },
        { 
          id: '3-5', 
          titulo: 'Diferença entre domínio e hospedagem', 
          conteudo: `
            <h3>A Analogia do Endereço</h3>
            <p><strong>Domínio:</strong> É o endereço da casa (ex: Rua das Flores, 123).</p>
            <p><strong>Hospedagem:</strong> É o terreno e a estrutura física da casa.</p>
            <p>Você pode mudar de casa (hospedagem) mantendo o mesmo endereço (domínio).</p>
          ` 
        },
        { id: '3-6', titulo: 'HTTPS e segurança básica', conteudo: `<p>Conteúdo pendente: Foco em Certificados SSL automáticos.</p>` },
        { id: '3-7', titulo: 'Hospedagem paga: quando vale a pena', conteudo: `<p>Conteúdo pendente: Limites de tráfego e funções serverless.</p>` },
        { id: '3-8', titulo: 'Variáveis de ambiente e secrets', conteudo: `<p>Conteúdo pendente: Como esconder chaves de API.</p>` },
        { id: '3-9', titulo: 'Monitorando seu site após o deploy', conteudo: `<p>Conteúdo pendente: Vercel Analytics e Logs.</p>` },
        { id: '3-10', titulo: 'Checklist de publicação profissional', conteudo: `<p>Conteúdo pendente: Favicon, Meta tags sociais e compressão de imagens.</p>` }
      ]
    },
    {
      id: 'modulo-4',
      titulo: 'Módulo 4 — Banco de Dados, Autenticação e APIs',
      descricao: 'Dê vida às suas aplicações conectando um back-end real e armazenando dados dos usuários.',
      projeto: 'TubeAI',
      aulas: [
        { id: '4-1', titulo: 'O que é um banco de dados e para que serve', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-2', titulo: 'Introdução ao Supabase', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-3', titulo: 'Criando tabelas e relacionamentos', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-4', titulo: 'O que é autenticação e por que importa', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-5', titulo: 'Login com email e senha no Supabase', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-6', titulo: 'OAuth — login com provedores externos', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-7', titulo: 'Row Level Security (RLS) — protegendo dados', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-8', titulo: 'O que é uma API e como consumir', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-9', titulo: 'E-mails transacionais', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-10', titulo: 'Conectando front-end ao Supabase', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-11', titulo: 'Tratamento de erros e estados de carregamento', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '4-12', titulo: 'Finalizando a aplicação', conteudo: `<p>Conteúdo pendente de inserção.</p>` }
      ]
    },
    {
      id: 'modulo-5',
      titulo: 'Módulo 5 — Construindo um CRM de Vendas',
      descricao: 'Construa uma aplicação completa para gerenciar vendas, do banco de dados aos pagamentos.',
      projeto: 'VibeCRM',
      aulas: [
        { id: '5-1', titulo: 'O que é um CRM e para que serve', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-2', titulo: 'Planejando o banco de dados do CRM', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-3', titulo: 'CRUD completo — Create, Read, Update, Delete', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-4', titulo: 'Interface de listagem de clientes', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-5', titulo: 'Formulário de cadastro e edição', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-6', titulo: 'Filtros e busca', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-7', titulo: 'O que é automação e para que serve', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-8', titulo: 'Introdução ao Make (Integromat)', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-9', titulo: 'Criando automações com Make', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-10', titulo: 'O que é Stripe e como funciona pagamento online', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-11', titulo: 'Integrando Stripe ao projeto', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-12', titulo: 'Dashboard com métricas', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '5-13', titulo: 'Finalizando o CRM', conteudo: `<p>Conteúdo pendente de inserção.</p>` }
      ]
    },
    {
      id: 'modulo-6',
      titulo: 'Módulo 6 — Back-end Sem Código e Segurança',
      descricao: 'Técnicas avançadas de infraestrutura e automações backend visuais.',
      projeto: 'TubeAI Completo',
      aulas: [
        { id: '6-1', titulo: 'O que é um Back-end visual e quando usar', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-2', titulo: 'Configurando o ambiente local', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-3', titulo: 'Integração com repositório', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-4', titulo: 'O que são Edge Functions', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-5', titulo: 'Protegendo webhooks', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-6', titulo: 'Variáveis de ambiente seguras', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-7', titulo: 'Logs e monitoramento', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-8', titulo: 'Testando automações localmente', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '6-9', titulo: 'Deploy de infraestrutura backend', conteudo: `<p>Conteúdo pendente de inserção.</p>` }
      ]
    },
    {
      id: 'modulo-7',
      titulo: 'Módulo 7 — Construindo um SaaS de Assinatura',
      descricao: 'O processo passo-a-passo para montar seu produto digital com receita recorrente.',
      projeto: 'TubeAI SaaS',
      aulas: [
        { id: '7-1', titulo: 'O que é SaaS e modelos de negócio', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-2', titulo: 'Plano freemium vs pago', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-3', titulo: 'Pagamento recorrente', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-4', titulo: 'Portal de assinaturas', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-5', titulo: 'Controle de acesso por plano', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-6', titulo: 'E-mails de cobrança e notificação', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-7', titulo: 'Painel administrativo', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-8', titulo: 'Métricas de negócio (MRR, Churn)', conteudo: `<p>Conteúdo pendente de inserção.</p>` },
        { id: '7-9', titulo: 'Lançamento e divulgação', conteudo: `<p>Conteúdo pendente de inserção.</p>` }
      ]
    }
  ];

  constructor() {}

  getModulos(): ModuloInfo[] {
    return this.modulos;
  }

  getModulo(id: string): ModuloInfo | undefined {
    return this.modulos.find(m => m.id === id);
  }

  getAula(idAula: string): AulaInfo | undefined {
    for (const modulo of this.modulos) {
      const aula = modulo.aulas.find(a => a.id === idAula);
      if (aula) {
        return aula;
      }
    }
    return undefined;
  }

  getFlatAulas(): AulaInfo[] {
    return this.modulos.flatMap(m => m.aulas);
  }

  getProximaAula(currentId: string): string | null {
    const aulas = this.getFlatAulas();
    const idx = aulas.findIndex(a => a.id === currentId);
    if (idx >= 0 && idx < aulas.length - 1) {
      return aulas[idx + 1].id;
    }
    return null;
  }

  getAulaAnterior(currentId: string): string | null {
    const aulas = this.getFlatAulas();
    const idx = aulas.findIndex(a => a.id === currentId);
    if (idx > 0) {
      return aulas[idx - 1].id;
    }
    return null;
  }
}
