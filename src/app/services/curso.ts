import { Injectable, resource, signal, computed } from '@angular/core';

export interface AulaInfo {
  id: string;
  titulo: string;
  concluida?: boolean;
  aiTip?: string; // Nova propriedade para a dica da IA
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
  private completedIds = signal<Set<string>>(new Set(this.getStoredProgress()));

  private modulosData: ModuloInfo[] = [
    {
      id: 'modulo-1',
      titulo: 'Módulo 1 — Comece por Aqui',
      descricao: 'Conceitos iniciais e configuração para começar no mundo do Vibe Coding.',
      aulas: [
        { 
          id: '1-1', 
          titulo: 'O que é Vibe Coding e por que está mudando o desenvolvimento',
          aiTip: 'Peça à IA: "Explique o conceito de Vibe Coding e como ele se diferencia da programação tradicional, focando nos papéis de arquiteto e construtor."',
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
          aiTip: 'Peça à IA: "Liste as principais ferramentas de Vibe Coding (Google AI Studio, Cursor, Supabase, Vercel) e descreva brevemente a função de cada uma."',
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
          aiTip: 'Peça à IA: "Crie um prompt eficiente para gerar um componente Angular Standalone, incluindo Persona, Contexto, Tarefa e Formato de saída."',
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
          aiTip: 'Peça à IA: "Descreva como usar o Command K no Cursor e o Claude Code via Terminal para otimizar o desenvolvimento de software."',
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
          aiTip: 'Peça à IA: "Explique o que é o Google AI Studio e como ele pode ser usado para gerar código HTML/CSS para uma landing page."',
          conteudo: `<h3>Google AI Studio</h3><p>O modelo Gemini possui uma das maiores janelas de contexto gratuitas. Vamos aprender a abrir seu workflow no AI Studio onde criaremos uma landing page em minutos.</p>`
        },
        { 
          id: '2-2',
          titulo: 'Planejando sua landing page com IA', 
          aiTip: 'Peça à IA: "Sugira uma estrutura de seções (Hero, Benefícios, CTA) para uma landing page de um produto SaaS, com foco em IA."',
          conteudo: `
            <h3>Arquitetura Antes do Código</h3>
            <p>Um erro comum no Vibe Coding é pedir o código visual imediatamente. O fluxo ideal começa pela <strong>Estrutura de Informação</strong>.</p>
            <p>Peça à IA para definir as seções: Hero, Benefícios, Prova Social (Depoimentos) e Call to Action (CTA). Uma vez que o texto e a ordem façam sentido, o código sairá muito mais limpo.</p>
          ` 
        },
        { 
          id: '2-3',
          titulo: 'Gerando HTML e CSS com prompts', 
          aiTip: 'Peça à IA: "Gere um bloco de código HTML semântico para uma seção Hero de uma landing page e, em seguida, um CSS para estilizá-la com dark mode e detalhes em âmbar."',
          conteudo: `
            <h3>A Técnica do "Esqueleto Primeiro"</h3>
            <p>Ao usar o Google AI Studio ou o Cursor, peça para a IA gerar o <strong>HTML Semântico</strong> primeiro. Tags como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code> e <code>&lt;footer&gt;</code> são cruciais para SEO.</p>
            <p>Em seguida, use um prompt de estilo: <span class="highlight">"Agora aplique um CSS moderno usando Flexbox, com um esquema de cores dark mode e detalhes em âmbar (#f59e0b)."</span></p>
          ` 
        },
        { 
          id: '2-4',
          titulo: 'Responsividade mobile com IA', 
          aiTip: 'Peça à IA: "Dado um código CSS com Flexbox, adicione media queries para adaptar o layout de 3 colunas para 1 coluna em telas menores que 768px."',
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
          aiTip: 'Peça à IA: "Gere um CSS com variáveis para um esquema de cores dark mode e adicione a importação de fontes Google Fonts (Inter e Fira Code)."',
          conteudo: `
            <h3>Tipografia e Identidade</h3>
            <p>Para dar um ar profissional, integre o Google Fonts. Peça: <span class="highlight">"Adicione a fonte 'Inter' para o corpo e 'Fira Code' para elementos de destaque."</span></p>
            <p>Use variáveis CSS para manter a consistência. Instrua a IA a criar um arquivo <code>variables.css</code> ou uma seção <code>:root</code> no seu código.</p>
          ` 
        },
        { 
          id: '2-6',
          titulo: 'Integrando formulários de contato', 
          aiTip: 'Peça à IA: "Crie um formulário HTML básico com campos de Nome, Email e Mensagem, configurado para enviar dados para um endpoint do Formspree."',
          conteudo: `
            <h3>Funcionalidade sem Back-end</h3>
            <p>Uma landing page precisa converter. Como não queremos programar um servidor agora, usamos o <strong>Formspree</strong> ou <strong>Getform</strong>.</p>
            <p>Prompt: "Crie um formulário de contato com campos de Nome, Email e Mensagem que envie os dados para o endpoint do Formspree."</p>
          ` 
        },
        { 
          id: '2-7',
          titulo: 'Validação de dados no front-end', 
          aiTip: 'Peça à IA: "Adicione validação de email em um campo de input HTML, mostrando uma mensagem de erro e uma borda vermelha se o formato for inválido."',
          conteudo: `
            <h3>Prevenindo Erros do Usuário</h3>
            <p>Peça à IA para adicionar validações visuais: <span class="highlight">"Garanta que o campo de email seja obrigatório e mostre uma borda vermelha se o formato estiver inválido."</span></p>
            <p>Isso melhora a experiência do usuário sem que você precise escrever lógica de Regex complexa manualmente.</p>
          ` 
        },
        { 
          id: '2-8',
          titulo: 'Boas práticas de acessibilidade', 
          aiTip: 'Peça à IA: "Revise um trecho de código HTML/CSS e sugira melhorias de acessibilidade, como atributos ALT para imagens e contraste de cores WCAG."',
          conteudo: `
            <h3>Web para Todos</h3>
            <p>O Vibe Coding profissional exige acessibilidade. Peça para a IA revisar o código: "Verifique se todas as imagens têm atributos ALT descritivos e se o contraste das cores segue as normas WCAG."</p>
          ` 
        },
        { 
          id: '2-9', 
          titulo: 'Testando em diferentes dispositivos',
          aiTip: 'Peça à IA: "Explique como usar as ferramentas de desenvolvedor do navegador para simular diferentes dispositivos e testar a responsividade de uma página web."',
          conteudo: `
            <h3>Simulação via Browser</h3>
            <p>Use o Inspetor de Elementos (F12) no Chrome ou Safari. Selecione o modo dispositivo e verifique se o "Vibe" da página se mantém consistente no iPhone, Android e Desktop.</p>
          ` 
        },
        { 
          id: '2-10', 
          titulo: 'Revisando e finalizando a landing page',
          aiTip: 'Peça à IA: "Sugira um checklist de otimização de performance e limpeza de código para uma landing page antes do deploy."',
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
          aiTip: 'Peça à IA: "Explique o conceito de hospedagem estática e serverless, e por que são ideais para projetos Vibe Coding."',
          conteudo: `
            <h3>Sua Casa na Nuvem</h3>
            <p>Hospedagem é o serviço de alugar espaço em um servidor conectado 24h à internet. No Vibe Coding, evitamos servidores antigos (via FTP) e focamos em <strong>Hospedagem Estática e Serverless</strong>.</p>
          ` 
        },
        { 
          id: '3-2',
          titulo: 'Hospedagem gratuita com Vercel',
          aiTip: 'Peça à IA: "Descreva o processo de deploy de um site Angular no Vercel, integrando com um repositório GitHub."',
          conteudo: `
            <h3>Vercel: O Padrão de Ouro</h3>
            <p>A Vercel permite hospedar sites Angular, React ou HTML puro de graça. O processo é simples: você conecta seu GitHub e, a cada "Save" (commit), o site se atualiza sozinho.</p>
          ` 
        },
        { 
          id: '3-3', 
          titulo: 'Deploy automático com GitHub',
          aiTip: 'Peça à IA: "Explique o conceito de CI/CD (Integração Contínua/Entrega Contínua) no contexto de um deploy automático via GitHub e Vercel."',
          conteudo: `
            <h3>Pipeline de CI/CD para Iniciantes</h3>
            <p>Não se assuste com o termo técnico. No nosso fluxo, o GitHub é o intermediário. Quando você envia seu código para o GitHub, a Vercel percebe a mudança e reconstrói o site. Isso garante que o que você vê no seu VS Code é o que o mundo vê no seu link.</p>
          ` 
        },
        { 
          id: '3-4', 
          titulo: 'Configurando um domínio personalizado',
          aiTip: 'Peça à IA: "Descreva os passos para configurar um domínio personalizado (ex: www.meusite.com) no Vercel, incluindo a configuração de registros DNS (A e CNAME)."',
          conteudo: `
            <h3>Sua Marca Profissional</h3>
            <p>Em vez de <code>meu-projeto.vercel.app</code>, você vai querer <code>www.seusite.com.br</code>. Veremos como configurar os registros DNS (tipo A e CNAME) para apontar seu domínio para os servidores da Vercel.</p>
          ` 
        },
        { 
          id: '3-5', 
          titulo: 'Diferença entre domínio e hospedagem',
          aiTip: 'Peça à IA: "Explique a diferença entre domínio e hospedagem usando uma analogia simples e exemplos práticos."',
          conteudo: `
            <h3>A Analogia do Endereço</h3>
            <p><strong>Domínio:</strong> É o endereço da casa (ex: Rua das Flores, 123).</p>
            <p><strong>Hospedagem:</strong> É o terreno e a estrutura física da casa.</p>
            <p>Você pode mudar de casa (hospedagem) mantendo o mesmo endereço (domínio).</p>
          ` 
        },
        { 
          id: '3-6', 
          titulo: 'HTTPS e segurança básica', 
          aiTip: 'Peça à IA: "Explique a importância do HTTPS e como os certificados SSL são gerenciados automaticamente em plataformas como Vercel."',
          conteudo: `<p>HTTPS é a versão segura do HTTP. Ele criptografa a comunicação entre o navegador do usuário e o seu site, protegendo dados sensíveis. Plataformas como Vercel fornecem certificados SSL/TLS automaticamente e de forma gratuita, garantindo que seu site seja seguro por padrão.</p>` 
        },
        { 
          id: '3-7', 
          titulo: 'Hospedagem paga: quando vale a pena', 
          aiTip: 'Peça à IA: "Quais são os principais motivos para migrar de uma hospedagem gratuita para uma paga, considerando limites de tráfego, funções serverless e suporte?"',
          conteudo: `<p>Hospedagens gratuitas são ótimas para começar, mas têm limitações. Quando seu projeto cresce, você pode precisar de mais tráfego, funções serverless mais robustas, maior capacidade de armazenamento ou suporte prioritário. Nesses casos, uma hospedagem paga se torna essencial para escalar sua aplicação.</p>` 
        },
        { 
          id: '3-8', 
          titulo: 'Variáveis de ambiente e secrets', 
          aiTip: 'Peça à IA: "Explique o que são variáveis de ambiente e como usá-las de forma segura para armazenar chaves de API e outros segredos em um projeto web."',
          conteudo: `<p>Variáveis de ambiente são uma forma segura de armazenar informações sensíveis (como chaves de API, credenciais de banco de dados) fora do seu código-fonte. Elas são injetadas no ambiente de execução da sua aplicação, evitando que segredos sejam expostos em repositórios públicos. Plataformas como Vercel oferecem interfaces para gerenciar esses "secrets".</p>` 
        },
        { 
          id: '3-9', 
          titulo: 'Monitorando seu site após o deploy', 
          aiTip: 'Peça à IA: "Quais ferramentas e métricas são importantes para monitorar a saúde e o desempenho de um site após o deploy, como Vercel Analytics e logs de erro?"',
          conteudo: `<p>Após o deploy, é crucial monitorar o desempenho e a saúde do seu site. Ferramentas como Vercel Analytics fornecem insights sobre tráfego, tempo de carregamento e erros. Acompanhar os logs da sua aplicação ajuda a identificar e resolver problemas rapidamente, garantindo uma boa experiência para o usuário.</p>` 
        },
        { 
          id: '3-10', 
          titulo: 'Checklist de publicação profissional', 
          aiTip: 'Peça à IA: "Crie um checklist para a publicação profissional de um site, incluindo otimização de SEO (meta tags, favicon), compressão de imagens e validação de links."',
          conteudo: `<p>Antes de considerar seu site "pronto", siga um checklist de publicação profissional: configure um favicon, otimize meta tags para SEO e redes sociais, comprima imagens para carregamento rápido, verifique todos os links e formulários, e garanta que a acessibilidade esteja em dia. A IA pode gerar um checklist detalhado para você.</p>` 
        }
      ]
    },
    {
      id: 'modulo-4',
      titulo: 'Módulo 4 — Banco de Dados, Autenticação e APIs',
      descricao: 'Dê vida às suas aplicações conectando um back-end real e armazenando dados dos usuários.',
      projeto: 'TubeAI',
      aulas: [
        { 
          id: '4-1', 
          titulo: 'O que é um banco de dados e para que serve', 
          aiTip: 'Peça à IA: "Explique o conceito de banco de dados para um leigo, usando a analogia de uma planilha inteligente que a IA pode gerenciar."',
          conteudo: ` 
            <h3>A Memória do seu App</h3>
            <p>Imagine que seu app é uma pessoa. O HTML/CSS é a aparência, e o Banco de Dados é a memória de longo prazo.</p>
            <p>No Vibe Coding, não pensamos em bancos de dados como arquivos complexos, mas como <strong>planilhas inteligentes</strong> que a IA consegue ler e escrever para nós.</p>
          ` 
        },
        { 
          id: '4-2', 
          titulo: 'Introdução ao Supabase', 
          aiTip: 'Peça à IA: "Descreva o Supabase como uma ferramenta de backend que simplifica tarefas complexas, ideal para o Vibe Coding."',
          conteudo: ` 
            <h3>Supabase: O Backend que fala sua língua</h3>
            <p>O Supabase é a ferramenta favorita do Vibe Coder porque ele transforma tarefas complexas (como configurar um servidor) em cliques visuais e comandos simples que o Claude ou ChatGPT adoram manipular.</p>
          ` 
        },
        { 
          id: '4-3', 
          titulo: 'Criando tabelas e relacionamentos', 
          aiTip: 'Peça à IA: "Gere um prompt para criar uma estrutura de banco de dados PostgreSQL para um clone do YouTube, incluindo tabelas para usuários, módulos e aulas, e seus relacionamentos."',
          conteudo: ` 
            <h3>Modelagem via Prompt</h3>
            <p>Em vez de escrever comandos SQL, você dirá à IA:</p>
            <blockquote>
              "Crie uma estrutura de banco de dados para um clone do YouTube, onde uma 'Aula' pertence a um 'Módulo' e cada 'Usuário' pode marcar uma aula como concluída."
            </blockquote>
            <p>A IA gerará o SQL necessário para você colar no painel do Supabase.</p>
          ` 
        },
        { 
          id: '4-7',
          titulo: 'Row Level Security (RLS) — protegendo dados', 
          aiTip: 'Peça à IA: "Explique o conceito de Row Level Security (RLS) no Supabase e como ele pode ser usado para garantir que um usuário só acesse seus próprios dados."',
          conteudo: `
            <h3>Segurança por Design</h3>
            <p>RLS é como dizer ao banco de dados: <span class="highlight">"Só deixe o Marcos ver os dados que pertencem ao Marcos"</span>.</p>
            <p>É a camada final de proteção que garante que um usuário não apague o progresso do outro por acidente.</p>
          ` 
        },
        { 
          id: '4-10',
          titulo: 'Conectando front-end ao Supabase', 
          aiTip: 'Peça à IA: "Gere um exemplo de código Angular usando o SDK do Supabase para buscar dados de uma tabela `aulas`."',
          conteudo: `
            <h3>O Aperto de Mãos</h3>
            <p>Usaremos o SDK do Supabase. A lógica é: você inicializa o cliente com sua URL e Chave Pública, e a IA escreve as funções de <code>select()</code> e <code>insert()</code> para você.</p>
            <pre><code>const { data, error } = await supabase.from('aulas').select('*')</code></pre>
          ` 
        }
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
        { 
          id: '6-1', 
          titulo: 'O que é um Back-end visual e quando usar', 
          conteudo: `
            <h3>Backend sem Código: Poder e Agilidade</h3>
            <p>Back-end visual (ou No-Code Backend) refere-se a plataformas que permitem construir a lógica de servidor, APIs e integrações sem escrever código. Ferramentas como Supabase (com suas funções e RLS) e Make (para automações) se encaixam aqui.</p>
            <p>Use quando precisar de agilidade, prototipagem rápida ou quando sua equipe não tem especialistas em backend tradicional. A IA pode te ajudar a escolher a ferramenta certa e a modelar a arquitetura.</p>
          ` 
        },
        { 
          id: '6-2', 
          titulo: 'Configurando o ambiente local', 
          conteudo: `
            <h3>Desenvolvimento Local com No-Code</h3>
            <p>Mesmo com backends sem código, é importante ter um ambiente de desenvolvimento local. O Supabase, por exemplo, oferece uma CLI para rodar um ambiente local idêntico ao da nuvem.</p>
            <p>Peça à IA para te guiar na configuração:</p>
            <blockquote>
              "Me ajude a configurar o ambiente local do Supabase para meu projeto Angular, incluindo a inicialização do banco de dados e a autenticação."
            </blockquote>
          ` 
        },
        { 
          id: '6-3', 
          titulo: 'Integração com repositório', 
          conteudo: `
            <h3>Controle de Versão para o Backend</h3>
            <p>Mesmo sem código, a configuração do seu backend visual deve ser versionada. O Supabase permite integrar seu projeto com um repositório GitHub, aplicando migrações de banco de dados automaticamente.</p>
            <p>A IA pode te auxiliar a configurar essa integração e a criar um fluxo de CI/CD para o backend.</p>
          ` 
        },
        { 
          id: '6-4', 
          titulo: 'O que são Edge Functions', 
          conteudo: `
            <h3>Lógica Próxima ao Usuário</h3>
            <p>Edge Functions (ou Serverless Functions na Edge) são funções de código que rodam em servidores distribuídos globalmente, próximos aos usuários. Isso reduz a latência e melhora a performance. O Supabase e a Vercel oferecem suporte a Edge Functions.</p>
            <p>Use a IA para gerar a lógica dessas funções:</p>
            <blockquote>
              "Crie uma Edge Function no Supabase que valide um webhook de pagamento do Stripe antes de processar a transação."
            </blockquote>
          ` 
        },
        { 
          id: '6-5', 
          titulo: 'Protegendo webhooks', 
          conteudo: `
            <h3>Segurança em Integrações</h3>
            <p>Webhooks são chamadas HTTP automáticas entre sistemas. É crucial protegê-los para evitar acessos não autorizados. A IA pode te ajudar a implementar validação de assinaturas e segredos.</p>
            <blockquote>
              "Como posso validar a assinatura de um webhook do Stripe em uma Edge Function do Supabase para garantir que a requisição é legítima?"
            </blockquote>
          ` 
        },
        { 
          id: '6-6', 
          titulo: 'Variáveis de ambiente seguras', 
          conteudo: `
            <h3>Protegendo Suas Chaves</h3>
            <p>Variáveis de ambiente são usadas para armazenar informações sensíveis (chaves de API, segredos de banco de dados) fora do código-fonte. Plataformas como Supabase e Vercel oferecem gerenciamento seguro dessas variáveis.</p>
            <p>A IA pode te lembrar de quais variáveis configurar e como acessá-las no seu código ou nas suas funções serverless.</p>
          ` 
        },
        { 
          id: '6-7', 
          titulo: 'Logs e monitoramento', 
          conteudo: `
            <h3>Observando Sua Aplicação</h3>
            <p>Logs e monitoramento são essenciais para entender o comportamento da sua aplicação, identificar erros e gargalos. As plataformas de backend visual oferecem dashboards e ferramentas para isso.</p>
            <p>Peça à IA para te ajudar a interpretar logs ou a configurar alertas:</p>
            <blockquote>
              "Analise os logs da minha Edge Function no Supabase e me diga se há algum erro recorrente ou pico de requisições."
            </blockquote>
          ` 
        },
        { 
          id: '6-8', 
          titulo: 'Testando automações localmente', 
          conteudo: `
            <h3>Garantindo a Qualidade</h3>
            <p>Testar automações e funções serverless localmente é fundamental antes de fazer o deploy. O Supabase CLI permite invocar funções localmente, e o Make oferece ferramentas para testar cenários.</p>
            <p>A IA pode te guiar na criação de testes unitários ou de integração para suas funções backend.</p>
          ` 
        },
        { 
          id: '6-9', 
          titulo: 'Deploy de infraestrutura backend', 
          conteudo: `
            <h3>Colocando o Backend em Produção</h3>
            <p>O deploy de infraestrutura backend visual geralmente é automatizado. Com o Supabase, por exemplo, as migrações de banco de dados são aplicadas automaticamente a partir do seu repositório Git.</p>
            <p>A IA pode te ajudar a revisar o processo de deploy e a garantir que tudo está configurado corretamente para produção.</p>
          ` 
        }
      ]
    },
    {
      id: 'modulo-7',
      titulo: 'Módulo 7 — Construindo um SaaS de Assinatura',
      descricao: 'O processo passo-a-passo para montar seu produto digital com receita recorrente.',
      projeto: 'TubeAI SaaS',
      aulas: [
        { 
          id: '7-1', 
          titulo: 'O que é SaaS e modelos de negócio', 
          conteudo: `
            <h3>Software as a Service: O Modelo do Futuro</h3>
            <p>SaaS (Software as a Service) é um modelo de negócio onde o software é licenciado por assinatura e hospedado centralizadamente. É o modelo por trás de ferramentas como Netflix, Spotify e, claro, o próprio Supabase e Vercel.</p>
            <p>No Vibe Coding, você aprenderá a construir seu próprio SaaS, focando na lógica de negócio e deixando a IA cuidar dos detalhes de implementação.</p>
          ` 
        },
        { 
          id: '7-2', 
          titulo: 'Plano freemium vs pago', 
          conteudo: `
            <h3>Estratégias de Monetização</h3>
            <p>Decidir entre um plano freemium (versão gratuita com funcionalidades limitadas) ou pago (todas as funcionalidades desde o início) é crucial. A IA pode te ajudar a modelar o banco de dados para suportar diferentes planos e a lógica de acesso.</p>
            <blockquote>
              "Como devo estruturar meu banco de dados para suportar planos 'free' e 'premium', e como a IA pode me ajudar a aplicar restrições de funcionalidade com base no plano do usuário?"
            </blockquote>
          ` 
        },
        { 
          id: '7-3', 
          titulo: 'Pagamento recorrente', 
          conteudo: `
            <h3>IA + Stripe Checkout: A Combina\xE7\xE3o Vencedora</h3>
            <p>Em vez de criar formul\xE1rios de cart\xE3o complexos, instrua a IA a implementar o <strong>Stripe Checkout Hosted</strong>. Isso delega a seguran\xE7a PCI para o Stripe e simplifica seu c\xF3digo para um simples redirecionamento.</p>
            <blockquote>
              "Crie uma Edge Function no Supabase que gere uma sess\xE3o de Checkout do Stripe para uma assinatura mensal de R$ 49,90 e retorne a URL para o meu front-end Angular."
            </blockquote>
          ` 
        },
        { 
          id: '7-4', 
          titulo: 'Portal de assinaturas', 
          conteudo: `
            <h3>Stripe Customer Portal</h3>
            <p>N\xE3o peça para a IA programar uma p\xE1gina de "cancelar assinatura" ou "trocar cart\xE3o". Peça para ela integrar o <strong>Billing Portal</strong> do Stripe.</p>
            <blockquote>
              "Gere um link para o Customer Portal do Stripe usando o ID do cliente salvo no Supabase, permitindo que o usu\xE1rio gerencie o plano de forma self-service."
            </blockquote>
          ` 
        },
        { 
          id: '7-5', 
          titulo: 'Controle de acesso por plano', 
          conteudo: `
            <h3>Funcionalidades Premium</h3>
            <p>Para diferenciar os planos, você precisa controlar o acesso a funcionalidades específicas. Use RLS no Supabase e lógica no front-end.</p>
            <blockquote>
              "Como posso usar RLS no Supabase e lógica condicional no Angular para restringir o acesso a funcionalidades premium apenas para usuários com assinatura ativa?"
            </blockquote>
          ` 
        },
        { 
          id: '7-6', 
          titulo: 'E-mails de cobrança e notificação', 
          conteudo: `
            <h3>Comunicação com Assinantes</h3>
            <p>E-mails automáticos para cobranças, renovações, cancelamentos e notificações são essenciais. O Stripe pode enviar alguns, mas você pode personalizar com a IA e serviços de email transacional.</p>
            <blockquote>
              "Gere prompts para criar templates de email transacionais para renovação de assinatura e falha de pagamento, usando um serviço como Resend."
            </blockquote>
          ` 
        },
        { 
          id: '7-7', 
          titulo: 'Painel administrativo', 
          conteudo: `
            <h3>Gerenciando Seu SaaS</h3>
            <p>Um painel administrativo permite que você gerencie usuários, assinaturas, pagamentos e métricas. A IA pode te ajudar a construir esse painel com interfaces CRUD e dashboards.</p>
            <blockquote>
              "Crie um painel administrativo Angular que liste todos os usuários, suas assinaturas e permita alterar o status da assinatura."
            </blockquote>
          ` 
        },
        { 
          id: '7-8', 
          titulo: 'Métricas de negócio (MRR, Churn)', 
          conteudo: `
            <h3>Entendendo o Crescimento</h3>
            <p>Métricas como MRR (Monthly Recurring Revenue) e Churn (taxa de cancelamento) são vitais para um SaaS. A IA pode te ajudar a calcular e visualizar essas métricas.</p>
            <blockquote>
              "Como posso calcular o MRR e o Churn do meu SaaS usando os dados do Supabase e exibi-los em um dashboard Angular?"
            </blockquote>
          ` 
        },
        { 
          id: '7-9', 
          titulo: 'Lançamento e divulgação', 
          conteudo: `
            <h3>Colocando Seu SaaS no Mundo</h3>
            <p>O lançamento e a divulgação são tão importantes quanto o desenvolvimento. A IA pode te ajudar a criar estratégias de marketing, textos para landing pages e até mesmo ideias para campanhas.</p>
            <blockquote>
              "Gere ideias para uma estratégia de lançamento de um SaaS de edição de vídeo com IA, incluindo canais de marketing e mensagens-chave."
            </blockquote>
          ` 
        }
      ]
    }
  ];

  modulosResource = resource({
    loader: async () => {
      // Simulando delay de rede
      await new Promise(resolve => setTimeout(resolve, 600));
      return this.modulosData;
    }
  });

  constructor() {}

  private getStoredProgress(): string[] {
    if (typeof window === 'undefined') return [];
    const data = localStorage.getItem('vibe-coding-progress');
    try {
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  toggleLessonCompletion(id: string) {
    const current = new Set(this.completedIds());
    if (current.has(id)) current.delete(id);
    else current.add(id);
    
    this.completedIds.set(current);
    localStorage.setItem('vibe-coding-progress', JSON.stringify(Array.from(current)));
  }

  isCompleted(id: string) {
    return computed(() => this.completedIds().has(id));
  }

  getTotalLessons(): number {
    return this.modulosResource.value()?.flatMap(m => m.aulas).length ?? 0;
  }

  getModulos(): ModuloInfo[] {
    return this.modulosData;
  }

  getModulo(id: string): ModuloInfo | undefined {
    return this.modulosData.find(m => m.id === id);
  }

  getAula(idAula: string): AulaInfo | undefined {
    for (const modulo of this.modulosData) {
      const aula = modulo.aulas.find(a => a.id === idAula);
      if (aula) {
        return aula;
      }
    }
    return undefined;
  }

  getFlatAulas(): AulaInfo[] {
    return this.modulosData.flatMap(m => m.aulas);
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
