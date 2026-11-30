// =====================================================================
//  Conteúdo do curso: módulos e aulas.
//
//  Arquivo de DADOS PUROS (sem imports do Angular) de propósito: além do
//  site, ele é lido pelo middleware da Vercel (src/borda) (prévia das aulas nas redes
//  sociais, `curl` no terminal e sitemap.xml). Os testes em curso.data.spec.ts
//  funcionam como o "contrato" deste arquivo, no estilo da OPI API.
//
//  O `conteudo` é HTML simples, renderizado com [innerHTML] (o Angular
//  sanitiza). Tags aceitas: h2, h3, p, ul, ol, li, strong, em, code, pre,
//  blockquote, span, br, a. Os estilos ficam em .prosa (src/styles.css).
// =====================================================================

export interface Aula {
  id: string;
  titulo: string;
  /** Prompt pronto para copiar e testar numa IA */
  aiTip?: string;
  conteudo: string;
}

export interface Modulo {
  id: string;
  titulo: string;
  descricao: string;
  projeto?: string;
  aulas: Aula[];
}

export const MODULOS: Modulo[] = [
  {
    id: '1',
    titulo: 'Comece por Aqui',
    descricao: 'Conceitos iniciais e configuração para começar no mundo do Vibe Coding.',
    aulas: [
      {
        id: '1-1',
        titulo: 'O que é Vibe Coding e por que está mudando o desenvolvimento',
        aiTip:
          'Peça à IA: "Explique o conceito de Vibe Coding e como ele se diferencia da programação tradicional, focando nos papéis de arquiteto e construtor."',
        conteudo: `
          <h2>A Revolução Silenciosa</h2>
          <p>Até poucos anos atrás, criar um aplicativo significava abrir um editor vazio e digitar cada linha, lidando com lógica pesada e detalhes minuciosos.</p>
          <p>O <strong>Vibe Coding</strong> altera a forma como o software é feito: é uma maneira de construir software onde você descreve o que quer em linguagem simples (plain language) e a IA escreve o código. Você guia a direção e a IA cuida da sintaxe minuciosa.</p>
          <p>O termo foi cunhado por <strong>Andrej Karpathy</strong> (ex-diretor de IA da Tesla e pesquisador da OpenAI) em fevereiro de 2025, e pegou instantaneamente porque descrevia exatamente o que os desenvolvedores já começavam a fazer empiricamente.</p>

          <h3 class="mt-lg">Os Três Sabores do Vibe Coding</h3>
          <p>Nem todo Vibe Coding é igual. As ferramentas se dividem em três grandes categorias, cada uma ideal para um tipo diferente de construtor:</p>
          <ul>
            <li><strong>AI Coding Agents (Agentes de Código):</strong> Ferramentas como Cursor, Claude Code e GitHub Copilot que vivem dentro do seu editor. Você escreve prompts, eles escrevem o código. Ideal para desenvolvedores ou "arquitetos de software" que querem a IA como um par de programação de alto nível.</li>
            <li><strong>AI App Builders (Construtores de App):</strong> Plataformas como Bolt.new, Lovable e Replit, onde você descreve um app inteiro e recebe um protótipo funcional em minutos através do navegador. Excelente para fundadores não-técnicos e prototipagem rápida.</li>
            <li><strong>AI Dev Workflows (Workflows de Desenvolvimento AI):</strong> <em>Playbooks</em> e roteiros estruturados para usar a IA em todo o ciclo de vida: desde a documentação de arquitetura passando por testes até o deploy seguro. É aqui que o Vibe Coding amadurece de um "hack" para um processo profissional e reprodutível.</li>
          </ul>
        `,
      },
      {
        id: '1-2',
        titulo: 'Ferramentas que você vai usar neste curso',
        aiTip:
          'Peça à IA: "Sou iniciante em vibe coding. Compare um agente de código (como Claude Code ou Antigravity) com um construtor de app (como Lovable ou Bolt) e me diga quando usar cada um, com um exemplo de projeto para cada."',
        conteudo: `
          <h2>Uma caixa de ferramentas, não uma ferramenta mágica</h2>
          <p>Nenhuma ferramenta faz tudo. O que muda o jogo é saber qual delas resolve cada parte do problema. Ao longo do curso você vai usar quatro tipos:</p>
          <ul>
          <li><strong>Agentes de código</strong> (Claude Code, Google Antigravity, Cursor, Copilot): trabalham dentro do seu projeto. Leem os arquivos, propõem mudanças, rodam comandos e testes.</li>
          <li><strong>Construtores de app</strong> (Google AI Studio, Lovable, Bolt): transformam uma descrição em protótipo no navegador. Ótimos para validar uma ideia em minutos.</li>
          <li><strong>Dados e back-end</strong> (Supabase): banco PostgreSQL, login e armazenamento sem montar servidor.</li>
          <li><strong>Versionar e publicar</strong> (GitHub e Vercel): o histórico do código e o site no ar, com domínio próprio.</li>
          </ul>
          <p>A página <a href="/ferramentas">Ferramentas</a> tem a lista completa, com links. Não precisa criar conta em tudo agora: cada módulo apresenta a sua quando chegar a hora.</p>
          <h3>Uma regra que vale para todas</h3>
          <p>A ferramenta muda a cada poucos meses; o método fica. Descrever bem, acompanhar o que a IA fez e revisar antes de publicar funciona em qualquer uma delas.</p>
        `,
      },
      {
        id: '1-3',
        titulo: 'Como usar IA para programar: prompts eficientes',
        aiTip:
          'Peça à IA: "Reescreva este pedido vago como um prompt completo, com papel, contexto, tarefa, restrições e formato de resposta: faça uma tela de login bonita."',
        conteudo: `
          <h2>O pedido é a especificação</h2>
          <p>“Faça um app como o Instagram” não é um prompt, é um desejo. A IA vai preencher as lacunas com suposições, e quase nunca são as suas. Um bom pedido tem cinco partes:</p>
          <ol>
          <li><strong>Papel:</strong> quem a IA deve ser (“desenvolvedor Angular sênior”).</li>
          <li><strong>Contexto:</strong> o projeto, a versão das ferramentas, o que já existe.</li>
          <li><strong>Tarefa:</strong> uma coisa por vez, bem delimitada.</li>
          <li><strong>Restrições:</strong> o que não pode acontecer (dependências novas, mudar outros arquivos).</li>
          <li><strong>Formato:</strong> como você quer a resposta.</li>
          </ol>
          <blockquote>Você é um desenvolvedor Angular 22 sênior. No meu projeto (componentes standalone, signals, CSS puro), crie um componente de carrinho de compras com lista de itens, quantidade e total. Não adicione bibliotecas. Responda com os arquivos .ts, .html e .css e explique em 3 linhas as decisões.</blockquote>
          <p>Repare no que esse pedido amarra: a versão do Angular, o estilo do projeto, o que é proibido e o formato da resposta. Quanto menos a IA precisa adivinhar, menos você precisa corrigir.</p>
          <h3>Peça o plano antes do código</h3>
          <p>Em tarefas maiores, comece com “antes de escrever código, me mostre o plano”. Corrigir um plano custa uma frase; corrigir dez arquivos custa uma tarde.</p>
        `,
      },
      {
        id: '1-4',
        titulo: 'Dicas de como usar IA no desenvolvimento (terminal e editores)',
        aiTip:
          'Peça à IA: "Explique a diferença entre autocompletar, chat e modo agente em ferramentas de IA para código, e quais cuidados devo ter ao permitir que um agente rode comandos no meu computador."',
        conteudo: `
          <h2>Três jeitos de trabalhar com IA no código</h2>
          <ul>
          <li><strong>Autocompletar:</strong> a IA sugere a próxima linha enquanto você digita (Copilot, Cursor). Bom para o que você já sabe fazer.</li>
          <li><strong>Chat:</strong> você pergunta e cola respostas. Útil para entender um erro ou um conceito.</li>
          <li><strong>Agente:</strong> você descreve a tarefa e ele age no projeto: lê arquivos, edita, roda o build e os testes, e mostra o que mudou. Claude Code, Antigravity e o modo agente do Cursor trabalham assim.</li>
          </ul>
          <h3>O ciclo do agente</h3>
          <p>Um agente bom segue sempre o mesmo ciclo: <span class="highlight">entender → planejar → editar → verificar</span>. Seu papel é acompanhar cada etapa: ler o plano, olhar a diferença (o <em>diff</em>) de cada arquivo e pedir explicação do que não entendeu.</p>
          <h3>Cuidados que valem ouro</h3>
          <ul>
          <li>Trabalhe com Git: faça um commit antes de pedir mudanças grandes. Se der errado, você volta.</li>
          <li>Leia as permissões: o agente pede autorização para rodar comandos. Não aprove no automático o que você não entendeu.</li>
          <li>Dê contexto fixo ao projeto num arquivo de instruções (<code>CLAUDE.md</code>, <code>AGENTS.md</code>). O Módulo 8 mostra como.</li>
          </ul>
        `,
      },
    ],
  },
  {
    id: '2',
    titulo: 'Criação de Sites com IA / AI Studio',
    descricao:
      'Aprenda a criar páginas usando ferramentas de Inteligência Artificial sem digitar código manualmente.',
    projeto: 'Landing Page',
    aulas: [
      {
        id: '2-1',
        titulo: 'O que é o Google AI Studio e como acessar',
        aiTip:
          'Peça à IA: "Explique o que é o Google AI Studio e como ele pode ser usado para gerar código HTML/CSS para uma landing page."',
        conteudo: `<h2>Google AI Studio</h2><p>O modelo Gemini possui uma das maiores janelas de contexto gratuitas. Vamos aprender a abrir seu workflow no AI Studio onde criaremos uma landing page em minutos.</p>`,
      },
      {
        id: '2-2',
        titulo: 'Planejando sua landing page com IA',
        aiTip:
          'Peça à IA: "Sugira uma estrutura de seções (Hero, Benefícios, CTA) para uma landing page de um produto SaaS, com foco em IA."',
        conteudo: `
          <h2>Arquitetura Antes do Código</h2>
          <p>Um erro comum no Vibe Coding é pedir o código visual imediatamente. O fluxo ideal começa pela <strong>Estrutura de Informação</strong>.</p>
          <p>Peça à IA para definir as seções: Hero, Benefícios, Prova Social (Depoimentos) e Call to Action (CTA). Uma vez que o texto e a ordem façam sentido, o código sairá muito mais limpo.</p>
        `,
      },
      {
        id: '2-3',
        titulo: 'Gerando HTML e CSS com prompts',
        aiTip:
          'Peça à IA: "Gere um bloco de código HTML semântico para uma seção Hero de uma landing page e, em seguida, um CSS para estilizá-la com dark mode e detalhes em âmbar."',
        conteudo: `
          <h2>A Técnica do "Esqueleto Primeiro"</h2>
          <p>Ao usar o Google AI Studio ou o Cursor, peça para a IA gerar o <strong>HTML Semântico</strong> primeiro. Tags como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code> e <code>&lt;footer&gt;</code> são cruciais para SEO.</p>
          <p>Em seguida, use um prompt de estilo: <span class="highlight">"Agora aplique um CSS moderno usando Flexbox, com um esquema de cores dark mode e detalhes em âmbar (#f59e0b)."</span></p>
        `,
      },
      {
        id: '2-4',
        titulo: 'Responsividade mobile com IA',
        aiTip:
          'Peça à IA: "Dado um código CSS com Flexbox, adicione media queries para adaptar o layout de 3 colunas para 1 coluna em telas menores que 768px."',
        conteudo: `
          <h2>Pensando Mobile-First</h2>
          <p>No Vibe Coding, você não precisa decorar Media Queries. Você precisa instruir a intenção.</p>
          <blockquote>
            "Ajuste o layout para que em telas menores que 768px a grade de benefícios passe de 3 colunas para uma lista vertical única."
          </blockquote>
          <p>A IA entende o contexto do seu código atual e aplica as mudanças necessárias no CSS.</p>
        `,
      },
      {
        id: '2-5',
        titulo: 'Personalizando cores, fontes e layout',
        aiTip:
          'Peça à IA: "Gere um CSS com variáveis para um esquema de cores dark mode e adicione a importação de fontes Google Fonts (Inter e Fira Code)."',
        conteudo: `
          <h2>Tipografia e Identidade</h2>
          <p>Para dar um ar profissional, integre o Google Fonts. Peça: <span class="highlight">"Adicione a fonte 'Inter' para o corpo e 'Fira Code' para elementos de destaque."</span></p>
          <p>Use variáveis CSS para manter a consistência. Instrua a IA a criar um arquivo <code>variables.css</code> ou uma seção <code>:root</code> no seu código.</p>
        `,
      },
      {
        id: '2-6',
        titulo: 'Integrando formulários de contato',
        aiTip:
          'Peça à IA: "Crie um formulário HTML básico com campos de Nome, Email e Mensagem, configurado para enviar dados para um endpoint do Formspree."',
        conteudo: `
          <h2>Funcionalidade sem Back-end</h2>
          <p>Uma landing page precisa converter. Como não queremos programar um servidor agora, usamos o <strong>Formspree</strong> ou <strong>Getform</strong>.</p>
          <p>Prompt: "Crie um formulário de contato com campos de Nome, Email e Mensagem que envie os dados para o endpoint do Formspree."</p>
        `,
      },
      {
        id: '2-7',
        titulo: 'Validação de dados no front-end',
        aiTip:
          'Peça à IA: "Adicione validação de email em um campo de input HTML, mostrando uma mensagem de erro e uma borda vermelha se o formato for inválido."',
        conteudo: `
          <h2>Prevenindo Erros do Usuário</h2>
          <p>Peça à IA para adicionar validações visuais: <span class="highlight">"Garanta que o campo de email seja obrigatório e mostre uma borda vermelha se o formato estiver inválido."</span></p>
          <p>Isso melhora a experiência do usuário sem que você precise escrever lógica de Regex complexa manualmente.</p>
        `,
      },
      {
        id: '2-8',
        titulo: 'Boas práticas de acessibilidade',
        aiTip:
          'Peça à IA: "Revise um trecho de código HTML/CSS e sugira melhorias de acessibilidade, como atributos ALT para imagens e contraste de cores WCAG."',
        conteudo: `
          <h2>Web para Todos</h2>
          <p>O Vibe Coding profissional exige acessibilidade. Peça para a IA revisar o código: "Verifique se todas as imagens têm atributos ALT descritivos e se o contraste das cores segue as normas WCAG."</p>
        `,
      },
      {
        id: '2-9',
        titulo: 'Testando em diferentes dispositivos',
        aiTip:
          'Peça à IA: "Explique como usar as ferramentas de desenvolvedor do navegador para simular diferentes dispositivos e testar a responsividade de uma página web."',
        conteudo: `
          <h2>Simulação via Browser</h2>
          <p>Use o Inspetor de Elementos (F12) no Chrome ou Safari. Selecione o modo dispositivo e verifique se o "Vibe" da página se mantém consistente no iPhone, Android e Desktop.</p>
        `,
      },
      {
        id: '2-10',
        titulo: 'Revisando e finalizando a landing page',
        aiTip:
          'Peça à IA: "Sugira um checklist de otimização de performance e limpeza de código para uma landing page antes do deploy."',
        conteudo: `
          <h2>O Toque Final</h2>
          <p>Remova códigos comentados e estilos não utilizados. Peça à IA: "Analise o código final, otimize o carregamento e garanta que não haja redundâncias no CSS."</p>
        `,
      },
    ],
  },
  {
    id: '3',
    titulo: 'Colocando o Projeto Online',
    descricao: 'Aprenda sobre deploy, hospedagem e como colocar seus projetos na internet.',
    aulas: [
      {
        id: '3-1',
        titulo: 'O que é hospedagem e como funciona',
        aiTip:
          'Peça à IA: "Explique o conceito de hospedagem estática e serverless, e por que são ideais para projetos Vibe Coding."',
        conteudo: `
          <h2>Sua Casa na Nuvem</h2>
          <p>Hospedagem é o serviço de alugar espaço em um servidor conectado 24h à internet. No Vibe Coding, evitamos servidores antigos (via FTP) e focamos em <strong>Hospedagem Estática e Serverless</strong>.</p>
        `,
      },
      {
        id: '3-2',
        titulo: 'Hospedagem gratuita com Vercel',
        aiTip:
          'Peça à IA: "Descreva o processo de deploy de um site Angular no Vercel, integrando com um repositório GitHub."',
        conteudo: `
          <h2>Vercel: O Padrão de Ouro</h2>
          <p>A Vercel permite hospedar sites Angular, React ou HTML puro de graça. O processo é simples: você conecta seu GitHub e, a cada "Save" (commit), o site se atualiza sozinho.</p>
        `,
      },
      {
        id: '3-3',
        titulo: 'Deploy automático com GitHub',
        aiTip:
          'Peça à IA: "Explique o conceito de CI/CD (Integração Contínua/Entrega Contínua) no contexto de um deploy automático via GitHub e Vercel."',
        conteudo: `
          <h2>Pipeline de CI/CD para Iniciantes</h2>
          <p>Não se assuste com o termo técnico. No nosso fluxo, o GitHub é o intermediário. Quando você envia seu código para o GitHub, a Vercel percebe a mudança e reconstrói o site. Isso garante que o que você vê no seu VS Code é o que o mundo vê no seu link.</p>
        `,
      },
      {
        id: '3-4',
        titulo: 'Configurando um domínio personalizado',
        aiTip:
          'Peça à IA: "Descreva os passos para configurar um domínio personalizado (ex: www.meusite.com) no Vercel, incluindo a configuração de registros DNS (A e CNAME)."',
        conteudo: `
          <h2>Sua Marca Profissional</h2>
          <p>Em vez de <code>meu-projeto.vercel.app</code>, você vai querer <code>www.seusite.com.br</code>. Veremos como configurar os registros DNS (tipo A e CNAME) para apontar seu domínio para os servidores da Vercel.</p>
        `,
      },
      {
        id: '3-5',
        titulo: 'Diferença entre domínio e hospedagem',
        aiTip:
          'Peça à IA: "Explique a diferença entre domínio e hospedagem usando uma analogia simples e exemplos práticos."',
        conteudo: `
          <h2>A Analogia do Endereço</h2>
          <p><strong>Domínio:</strong> É o endereço da casa (ex: Rua das Flores, 123).</p>
          <p><strong>Hospedagem:</strong> É o terreno e a estrutura física da casa.</p>
          <p>Você pode mudar de casa (hospedagem) mantendo o mesmo endereço (domínio).</p>
        `,
      },
      {
        id: '3-6',
        titulo: 'HTTPS e segurança básica',
        aiTip:
          'Peça à IA: "Explique a importância do HTTPS e como os certificados SSL são gerenciados automaticamente em plataformas como Vercel."',
        conteudo: `<p>HTTPS é a versão segura do HTTP. Ele criptografa a comunicação entre o navegador do usuário e o seu site, protegendo dados sensíveis. Plataformas como Vercel fornecem certificados SSL/TLS automaticamente e de forma gratuita, garantindo que seu site seja seguro por padrão.</p>`,
      },
      {
        id: '3-7',
        titulo: 'Hospedagem paga: quando vale a pena',
        aiTip:
          'Peça à IA: "Quais são os principais motivos para migrar de uma hospedagem gratuita para uma paga, considerando limites de tráfego, funções serverless e suporte?"',
        conteudo: `<p>Hospedagens gratuitas são ótimas para começar, mas têm limitações. Quando seu projeto cresce, você pode precisar de mais tráfego, funções serverless mais robustas, maior capacidade de armazenamento ou suporte prioritário. Nesses casos, uma hospedagem paga se torna essencial para escalar sua aplicação.</p>`,
      },
      {
        id: '3-8',
        titulo: 'Variáveis de ambiente e secrets',
        aiTip:
          'Peça à IA: "Explique o que são variáveis de ambiente e como usá-las de forma segura para armazenar chaves de API e outros segredos em um projeto web."',
        conteudo: `<p>Variáveis de ambiente são uma forma segura de armazenar informações sensíveis (como chaves de API, credenciais de banco de dados) fora do seu código-fonte. Elas são injetadas no ambiente de execução da sua aplicação, evitando que segredos sejam expostos em repositórios públicos. Plataformas como Vercel oferecem interfaces para gerenciar esses "secrets".</p>`,
      },
      {
        id: '3-9',
        titulo: 'Monitorando seu site após o deploy',
        aiTip:
          'Peça à IA: "Quais ferramentas e métricas são importantes para monitorar a saúde e o desempenho de um site após o deploy, como Vercel Analytics e logs de erro?"',
        conteudo: `<p>Após o deploy, é crucial monitorar o desempenho e a saúde do seu site. Ferramentas como Vercel Analytics fornecem insights sobre tráfego, tempo de carregamento e erros. Acompanhar os logs da sua aplicação ajuda a identificar e resolver problemas rapidamente, garantindo uma boa experiência para o usuário.</p>`,
      },
      {
        id: '3-10',
        titulo: 'Checklist de publicação profissional',
        aiTip:
          'Peça à IA: "Crie um checklist para a publicação profissional de um site, incluindo otimização de SEO (meta tags, favicon), compressão de imagens e validação de links."',
        conteudo: `<p>Antes de considerar seu site "pronto", siga um checklist de publicação profissional: configure um favicon, otimize meta tags para SEO e redes sociais, comprima imagens para carregamento rápido, verifique todos os links e formulários, e garanta que a acessibilidade esteja em dia. A IA pode gerar um checklist detalhado para você.</p>`,
      },
    ],
  },
  {
    id: '4',
    titulo: 'Banco de Dados, Autenticação e APIs',
    descricao:
      'Dê vida às suas aplicações conectando um back-end real e armazenando dados dos usuários.',
    projeto: 'TubeAI',
    aulas: [
      {
        id: '4-1',
        titulo: 'O que é um banco de dados e para que serve',
        aiTip:
          'Peça à IA: "Explique o conceito de banco de dados para um leigo, usando a analogia de uma planilha inteligente que a IA pode gerenciar."',
        conteudo: `
          <h2>A Memória do seu App</h2>
          <p>Imagine que seu app é uma pessoa. O HTML/CSS é a aparência, e o Banco de Dados é a memória de longo prazo.</p>
          <p>No Vibe Coding, não pensamos em bancos de dados como arquivos complexos, mas como <strong>planilhas inteligentes</strong> que a IA consegue ler e escrever para nós.</p>
        `,
      },
      {
        id: '4-2',
        titulo: 'Introdução ao Supabase',
        aiTip:
          'Peça à IA: "Descreva o Supabase como uma ferramenta de backend que simplifica tarefas complexas, ideal para o Vibe Coding."',
        conteudo: `
          <h2>Supabase: O Backend que fala sua língua</h2>
          <p>O Supabase é a ferramenta favorita do Vibe Coder porque ele transforma tarefas complexas (como configurar um servidor) em cliques visuais e comandos simples que o Claude ou ChatGPT adoram manipular.</p>
        `,
      },
      {
        id: '4-3',
        titulo: 'Criando tabelas e relacionamentos',
        aiTip:
          'Peça à IA: "Gere um prompt para criar uma estrutura de banco de dados PostgreSQL para um clone do YouTube, incluindo tabelas para usuários, módulos e aulas, e seus relacionamentos."',
        conteudo: `
          <h2>Modelagem via Prompt</h2>
          <p>Em vez de escrever comandos SQL, você dirá à IA:</p>
          <blockquote>
            "Crie uma estrutura de banco de dados para um clone do YouTube, onde uma 'Aula' pertence a um 'Módulo' e cada 'Usuário' pode marcar uma aula como concluída."
          </blockquote>
          <p>A IA gerará o SQL necessário para você colar no painel do Supabase.</p>
        `,
      },
      {
        id: '4-4',
        titulo: 'O que é autenticação e por que importa',
        aiTip:
          'Peça à IA: "Explique a diferença entre autenticação e autorização usando o exemplo de um prédio com portaria e chaves de cada apartamento."',
        conteudo: `
          <h2>Quem é você e o que você pode fazer</h2>
          <p>São duas perguntas diferentes, e confundir as duas é a origem de muitas falhas de segurança:</p>
          <ul>
          <li><strong>Autenticação:</strong> provar quem você é (e-mail e senha, login com Google, código no celular).</li>
          <li><strong>Autorização:</strong> decidir o que essa pessoa pode ver e fazer depois de entrar.</li>
          </ul>
          <p>Pense num prédio: a portaria confere seu documento (autenticação), mas é a sua chave que decide em qual apartamento você entra (autorização).</p>
          <h3>Por que não fazer o seu próprio login</h3>
          <p>Guardar senhas com segurança, recuperar conta, bloquear tentativas repetidas: tudo isso já está resolvido em serviços como o Supabase Auth. Peça à IA para usar o serviço, não para reinventar.</p>
        `,
      },
      {
        id: '4-5',
        titulo: 'Login com email e senha no Supabase',
        aiTip:
          'Peça à IA: "No meu app Angular com Supabase, crie um serviço de autenticação com cadastro, login, logout e um signal com o usuário atual. Mostre também como tratar o erro de senha errada com uma mensagem amigável."',
        conteudo: `
          <h2>Cadastro e login em poucas linhas</h2>
          <p>O SDK do Supabase entrega o fluxo pronto. Cadastro e login ficam assim:</p>
          <pre><code>await supabase.auth.signUp({ email, password })
await supabase.auth.signInWithPassword({ email, password })
await supabase.auth.signOut()</code></pre>
          <p>O Supabase guarda a sessão no navegador e renova o acesso sozinho. Seu app só precisa reagir quando o usuário entra ou sai, com <code>onAuthStateChange</code>.</p>
          <h3>O que revisar no código que a IA gerar</h3>
          <ul>
          <li>Mensagens de erro claras, sem revelar se o e-mail existe (“e-mail ou senha incorretos”).</li>
          <li>Confirmação de e-mail ligada no painel, para evitar contas falsas.</li>
          <li>Nenhuma chave secreta no front-end: só a chave pública (<em>anon</em>) vai para o navegador.</li>
          </ul>
        `,
      },
      {
        id: '4-6',
        titulo: 'OAuth: login com Google',
        aiTip:
          'Peça à IA: "Me guie passo a passo para ativar o login com Google no Supabase: o que configurar no Google Cloud, quais URLs de redirecionamento usar em desenvolvimento e em produção."',
        conteudo: `
          <h2>Entrar com a conta que a pessoa já tem</h2>
          <p>OAuth é o protocolo por trás do botão “Entrar com Google”. Seu app nunca vê a senha: o Google confirma quem é a pessoa e devolve um comprovante.</p>
          <pre><code>await supabase.auth.signInWithOAuth({ provider: 'google' })</code></pre>
          <p>A linha de código é a parte fácil. O trabalho está na configuração:</p>
          <ol>
          <li>Criar as credenciais OAuth no Google Cloud.</li>
          <li>Colar o ID e o segredo no painel do Supabase (o segredo fica lá, nunca no front-end).</li>
          <li>Cadastrar as URLs de retorno: a de desenvolvimento (<code>localhost</code>) e a do domínio publicado.</li>
          </ol>
          <p>Quando o login com Google “não volta para o site”, quase sempre é a URL de retorno faltando. Diga isso à IA junto com a mensagem de erro.</p>
        `,
      },
      {
        id: '4-7',
        titulo: 'Row Level Security (RLS) — protegendo dados',
        aiTip:
          'Peça à IA: "Explique o conceito de Row Level Security (RLS) no Supabase e como ele pode ser usado para garantir que um usuário só acesse seus próprios dados."',
        conteudo: `
          <h2>Segurança por Design</h2>
          <p>RLS é como dizer ao banco de dados: <span class="highlight">"Só deixe o Marcos ver os dados que pertencem ao Marcos"</span>.</p>
          <p>É a camada final de proteção que garante que um usuário não apague o progresso do outro por acidente.</p>
        `,
      },
      {
        id: '4-8',
        titulo: 'O que é uma API e como consumir',
        aiTip:
          'Peça à IA: "Explique o que é uma API REST usando a analogia de um garçom, e depois mostre como buscar dados de uma API pública no Angular com httpResource, tratando carregamento e erro."',
        conteudo: `
          <h2>O garçom entre dois sistemas</h2>
          <p>Uma API é um cardápio de pedidos que um sistema aceita. Você faz um pedido num endereço (a URL), com um verbo (GET para ler, POST para criar), e recebe a resposta, quase sempre em JSON.</p>
          <pre><code>GET https://api.exemplo.com/videos?busca=angular
→ [{ "id": 1, "titulo": "Signals na prática" }, ...]</code></pre>
          <h3>Ler a documentação antes de pedir à IA</h3>
          <p>Cole na conversa o trecho da documentação da API: endereço, parâmetros e um exemplo de resposta. Sem isso, a IA inventa campos que não existem.</p>
          <h3>Toda chamada tem três estados</h3>
          <p>Carregando, deu certo, deu erro. No Angular moderno, o <code>httpResource</code> já entrega os três como signals. Este site usa exatamente isso para carregar o glossário.</p>
        `,
      },
      {
        id: '4-9',
        titulo: 'E-mails transacionais com Resend',
        aiTip:
          'Peça à IA: "Crie uma função de servidor (Supabase Edge Function) que envia um e-mail de boas-vindas pelo Resend quando um usuário se cadastra. A chave da API deve vir de uma variável de ambiente."',
        conteudo: `
          <h2>O e-mail que o sistema manda sozinho</h2>
          <p>Transacional é o e-mail disparado por uma ação: boas-vindas, recibo, redefinição de senha. Não é newsletter. O Resend envia por API:</p>
          <pre><code>await resend.emails.send({
  from: 'TubeAI &lt;oi@seudominio.com.br&gt;',
  to: usuario.email,
  subject: 'Bem-vindo ao TubeAI',
  html: '&lt;p&gt;Sua conta está pronta.&lt;/p&gt;',
})</code></pre>
          <h3>Duas regras de ouro</h3>
          <ul>
          <li>O envio roda no <strong>servidor</strong> (uma função), nunca no navegador: a chave da API é secreta.</li>
          <li>Verifique o seu domínio no Resend (registros DNS). Sem isso, seus e-mails caem no spam.</li>
          </ul>
        `,
      },
      {
        id: '4-10',
        titulo: 'Conectando front-end ao Supabase',
        aiTip:
          'Peça à IA: "Gere um exemplo de código Angular usando o SDK do Supabase para buscar dados de uma tabela `aulas`."',
        conteudo: `
          <h2>O Aperto de Mãos</h2>
          <p>Usaremos o SDK do Supabase. A lógica é: você inicializa o cliente com sua URL e Chave Pública, e a IA escreve as funções de <code>select()</code> e <code>insert()</code> para você.</p>
          <pre><code>const { data, error } = await supabase.from('aulas').select('*')</code></pre>
        `,
      },
      {
        id: '4-11',
        titulo: 'Tratamento de erros e estados de carregamento',
        aiTip:
          'Peça à IA: "Revise este componente e liste todos os estados que ele não trata: carregando, vazio, erro de rede, sem permissão. Depois implemente cada um com uma mensagem útil para o usuário."',
        conteudo: `
          <h2>O caminho feliz é só um dos caminhos</h2>
          <p>A IA costuma escrever o código para quando tudo dá certo. Na vida real, a internet cai, a lista vem vazia e o login expira. Para cada tela, pergunte:</p>
          <ul>
          <li><strong>Carregando:</strong> o que a pessoa vê enquanto espera? Um esqueleto da tela é melhor que uma página em branco.</li>
          <li><strong>Vazio:</strong> “Você ainda não tem vídeos. Que tal adicionar o primeiro?” é melhor que nada.</li>
          <li><strong>Erro:</strong> diga o que aconteceu e o que fazer (“Sem conexão. Tentar de novo”).</li>
          </ul>
          <h3>Guardar o último resultado</h3>
          <p>Um truque usado no OPI-RJ: guardar a última resposta da API no navegador. Se o servidor estiver fora do ar, o site mostra os dados salvos com um aviso, em vez de uma tela de erro.</p>
        `,
      },
      {
        id: '4-12',
        titulo: 'Finalizando o TubeAI',
        aiTip:
          'Peça à IA: "Faça uma revisão final do meu projeto TubeAI como se fosse um revisor exigente: segurança (RLS, chaves expostas), estados de erro, acessibilidade e textos da interface. Liste os problemas por prioridade."',
        conteudo: `
          <h2>Checklist antes de chamar de pronto</h2>
          <ul>
          <li><strong>Segurança:</strong> RLS ligado em todas as tabelas; nenhuma chave secreta no front-end.</li>
          <li><strong>Login:</strong> cadastro, login, logout e recuperação de senha testados com uma conta nova.</li>
          <li><strong>Estados:</strong> carregando, vazio e erro em cada tela.</li>
          <li><strong>Celular:</strong> o fluxo principal funciona com uma mão, numa tela pequena.</li>
          <li><strong>Revisão:</strong> peça à IA uma revisão crítica do projeto inteiro e corrija o que for grave.</li>
          </ul>
          <p>Publicar algo imperfeito é normal. Publicar algo inseguro não é. Com este checklist você fecha o primeiro projeto completo: front-end, banco, login e API.</p>
        `,
      },
    ],
  },
  {
    id: '5',
    titulo: 'Construindo um CRM de Vendas',
    descricao:
      'Construa uma aplicação completa para gerenciar vendas, do banco de dados aos pagamentos.',
    projeto: 'VibeCRM',
    aulas: [
      {
        id: '5-1',
        titulo: 'O que é um CRM e para que serve',
        aiTip:
          'Peça à IA: "Liste as 5 funções essenciais de um CRM para uma pequena empresa de serviços e, para cada uma, a tela e a tabela de banco que ela exige."',
        conteudo: `
          <h2>A memória comercial da empresa</h2>
          <p>CRM (gestão do relacionamento com clientes) é o sistema que responde: quem são meus clientes, em que etapa da venda cada um está e o que preciso fazer hoje. Sem ele, isso vive em planilhas soltas e na cabeça de alguém.</p>
          <p>O <strong>VibeCRM</strong>, projeto deste módulo, terá o essencial:</p>
          <ul>
          <li>Cadastro de clientes e contatos.</li>
          <li>Oportunidades num funil (novo, em conversa, proposta, fechado).</li>
          <li>Busca e filtros.</li>
          <li>Automações (avisos e e-mails) e cobrança com Stripe.</li>
          <li>Um painel com os números que importam.</li>
          </ul>
          <p>Comece pequeno: um CRM que a equipe usa todo dia vale mais que um completo que ninguém abre.</p>
        `,
      },
      {
        id: '5-2',
        titulo: 'Planejando o banco de dados do CRM',
        aiTip:
          'Peça à IA: "Modele o banco de dados de um CRM simples no PostgreSQL (Supabase) com clientes, oportunidades e atividades. Explique cada relacionamento e gere o SQL com chaves estrangeiras e as políticas de RLS."',
        conteudo: `
          <h2>Tabelas antes de telas</h2>
          <p>O banco é a parte mais difícil de mudar depois. Vale gastar um tempo aqui. Três tabelas resolvem o começo:</p>
          <ul>
          <li><code>clientes</code>: nome, e-mail, telefone, empresa, dono (quem cuida do cliente).</li>
          <li><code>oportunidades</code>: cliente, título, valor, etapa do funil, data prevista.</li>
          <li><code>atividades</code>: o histórico (ligação, reunião, e-mail), ligado a um cliente.</li>
          </ul>
          <p>Um cliente tem várias oportunidades e várias atividades: é a relação “um para muitos”, feita com uma coluna <code>cliente_id</code> nas tabelas filhas.</p>
          <h3>Peça o diagrama</h3>
          <p>Antes de rodar o SQL, peça à IA um diagrama em texto das tabelas e relações. Ler o desenho é mais fácil que ler o código, e é ali que você percebe o que falta.</p>
        `,
      },
      {
        id: '5-3',
        titulo: 'CRUD completo: Create, Read, Update, Delete',
        aiTip:
          'Peça à IA: "Crie um serviço Angular para a tabela clientes do Supabase com as quatro operações do CRUD, usando signals para a lista e tratando erros de cada operação."',
        conteudo: `
          <h2>As quatro operações de qualquer sistema</h2>
          <p>Quase todo sistema de gestão é feito de CRUD: criar, ler, atualizar e apagar registros. Com o Supabase, cada uma é uma linha:</p>
          <pre><code>await supabase.from('clientes').insert({ nome, email })
await supabase.from('clientes').select('*').order('nome')
await supabase.from('clientes').update({ telefone }).eq('id', id)
await supabase.from('clientes').delete().eq('id', id)</code></pre>
          <p>Repare no <code>.eq('id', id)</code> do update e do delete: sem ele, a operação valeria para a tabela inteira. Esse é o tipo de detalhe que você precisa conferir no código gerado.</p>
          <h3>Apagar de verdade?</h3>
          <p>Em CRM, raramente. Prefira marcar como arquivado (uma coluna <code>arquivado_em</code>). Assim ninguém perde histórico por um clique errado.</p>
        `,
      },
      {
        id: '5-4',
        titulo: 'Interface de listagem de clientes',
        aiTip:
          'Peça à IA: "Crie a tela de lista de clientes do VibeCRM: tabela no computador, cartões no celular, com estado vazio, carregando e erro. Use HTML semântico e garanta navegação por teclado."',
        conteudo: `
          <h2>A tela que a equipe mais vai abrir</h2>
          <p>A lista de clientes é a porta de entrada do CRM. No computador, uma tabela com as colunas mais úteis. No celular, cartões, porque tabela larga não cabe numa tela pequena.</p>
          <ul>
          <li>Use <code>&lt;table&gt;</code> de verdade para dados tabulares: leitores de tela entendem linhas e colunas.</li>
          <li>Mostre o essencial (nome, empresa, etapa, última atividade) e deixe o resto para a página do cliente.</li>
          <li>Paginação ou rolagem infinita a partir de algumas centenas de registros.</li>
          </ul>
          <p>Peça à IA as duas versões (tabela e cartões) no mesmo componente, alternando por CSS conforme a largura da tela.</p>
        `,
      },
      {
        id: '5-5',
        titulo: 'Formulário de cadastro e edição',
        aiTip:
          'Peça à IA: "Crie um formulário reativo em Angular para cadastrar e editar clientes, reaproveitando o mesmo componente. Inclua validação de e-mail e telefone, mensagens de erro acessíveis e bloqueio de envio duplo."',
        conteudo: `
          <h2>Um formulário, dois usos</h2>
          <p>Cadastrar e editar são quase a mesma tela: a diferença é se o formulário começa vazio ou preenchido. Peça um componente só, que recebe o cliente opcionalmente.</p>
          <h3>O que separa um formulário bom de um ruim</h3>
          <ul>
          <li>Cada campo com <code>&lt;label&gt;</code> de verdade, não só placeholder.</li>
          <li>Erros ao lado do campo, em texto, ligados por <code>aria-describedby</code>.</li>
          <li>Botão desabilitado enquanto salva, para evitar cadastro duplicado.</li>
          <li>Validação no front para ajudar a pessoa e no banco para garantir (colunas obrigatórias, e-mail único).</li>
          </ul>
        `,
      },
      {
        id: '5-6',
        titulo: 'Filtros e busca',
        aiTip:
          'Peça à IA: "Adicione à lista de clientes uma busca por nome ou e-mail que ignora acentos, um filtro por etapa do funil, e guarde os filtros na URL para o link poder ser compartilhado."',
        conteudo: `
          <h2>Achar um cliente em dois segundos</h2>
          <p>Com poucos registros, filtre no navegador. Com milhares, filtre no banco (<code>.ilike('nome', '%termo%')</code> no Supabase) para não baixar tudo.</p>
          <h3>Dois detalhes que fazem diferença</h3>
          <ul>
          <li><strong>Ignorar acentos:</strong> quem procura “joao” precisa achar “João”. Este site faz isso no glossário e na busca (Ctrl+K).</li>
          <li><strong>Filtros na URL:</strong> <code>/clientes?etapa=proposta</code> vira um link que dá para mandar a um colega, e o botão voltar do navegador continua funcionando.</li>
          </ul>
        `,
      },
      {
        id: '5-7',
        titulo: 'O que é automação e para que serve',
        aiTip:
          'Peça à IA: "Liste 5 tarefas repetitivas de uma equipe de vendas que podem ser automatizadas num CRM, indicando o gatilho e a ação de cada uma."',
        conteudo: `
          <h2>Gatilho e ação</h2>
          <p>Toda automação tem a mesma forma: <span class="highlight">quando acontecer X, faça Y</span>.</p>
          <ul>
          <li>Quando uma oportunidade vira “proposta”, criar uma tarefa de follow-up para daqui a 3 dias.</li>
          <li>Quando um cliente novo é cadastrado, enviar um e-mail de boas-vindas.</li>
          <li>Toda segunda de manhã, mandar ao time o resumo do funil.</li>
          </ul>
          <p>O último exemplo é um gatilho de horário, não de evento. Os dois tipos existem e são úteis.</p>
          <p>Automação boa é aquela que alguém faria à mão, toda vez, do mesmo jeito. Se exige julgamento, deixe com a pessoa.</p>
        `,
      },
      {
        id: '5-8',
        titulo: 'Introdução ao Make',
        aiTip:
          'Peça à IA: "Explique como funciona um cenário no Make (gatilho, módulos, filtros) e desenhe em texto um cenário que recebe um webhook do meu CRM e envia uma mensagem para o Slack."',
        conteudo: `
          <h2>Automação de arrastar e soltar</h2>
          <p>O Make (antigo Integromat) liga serviços sem código. Você monta um <strong>cenário</strong>: um gatilho seguido de módulos, cada um fazendo uma ação em algum serviço.</p>
          <ul>
          <li><strong>Gatilho:</strong> um webhook do seu sistema, uma linha nova numa planilha, um horário.</li>
          <li><strong>Módulos:</strong> enviar e-mail, criar card, gravar no banco, chamar uma API.</li>
          <li><strong>Filtros:</strong> só seguir se a condição for verdadeira (valor acima de R$ 5 mil, por exemplo).</li>
          </ul>
          <p>Quando usar o Make e quando escrever código? Make para integrar serviços prontos rapidamente; código quando a regra é complexa ou o volume é alto.</p>
        `,
      },
      {
        id: '5-9',
        titulo: 'Criando automações com Make',
        aiTip:
          'Peça à IA: "Escreva o trecho de código Angular/Supabase que envia um webhook para o Make quando uma oportunidade muda de etapa, com os dados mínimos necessários e sem dados sensíveis."',
        conteudo: `
          <h2>Do evento no CRM à mensagem no celular</h2>
          <ol>
          <li>No Make, crie um cenário com o gatilho <strong>Webhook</strong>. Ele gera uma URL.</li>
          <li>No VibeCRM, quando uma oportunidade muda de etapa, envie um POST para essa URL com o essencial: cliente, etapa, valor.</li>
          <li>No Make, adicione o módulo de destino (e-mail, Slack, WhatsApp) e monte a mensagem com os campos recebidos.</li>
          </ol>
          <h3>Cuidado com o que você envia</h3>
          <p>Mande só o necessário. CPF, endereço e telefone não precisam passar por um serviço de automação para avisar que uma proposta foi enviada. Isso é LGPD na prática.</p>
        `,
      },
      {
        id: '5-10',
        titulo: 'O que é Stripe e como funciona pagamento online',
        aiTip:
          'Peça à IA: "Explique o fluxo de um pagamento com Stripe Checkout, do clique no botão até o meu sistema saber que o pagamento foi aprovado, destacando o papel do webhook."',
        conteudo: `
          <h2>Você nunca toca no cartão</h2>
          <p>O Stripe processa o pagamento e cuida da parte perigosa: os dados do cartão nunca passam pelo seu servidor. O fluxo mais simples é o <strong>Checkout</strong>:</p>
          <ol>
          <li>Seu servidor cria uma sessão de pagamento e recebe um link.</li>
          <li>A pessoa paga na página do Stripe.</li>
          <li>O Stripe avisa seu sistema por <strong>webhook</strong> que o pagamento foi aprovado.</li>
          </ol>
          <p>O passo 3 é o que vale. A página de “obrigado” pode ser aberta por qualquer um; o webhook assinado pelo Stripe, não. Libere o acesso só quando o webhook chegar.</p>
        `,
      },
      {
        id: '5-11',
        titulo: 'Integrando Stripe ao projeto',
        aiTip:
          'Peça à IA: "Crie uma Supabase Edge Function que recebe o webhook do Stripe, valida a assinatura com o segredo do webhook e marca a fatura como paga no banco. Explique como testar com a Stripe CLI."',
        conteudo: `
          <h2>Do botão ao banco</h2>
          <p>No VibeCRM, cada proposta aceita gera uma cobrança. A integração tem duas funções de servidor:</p>
          <ul>
          <li><strong>Criar o checkout:</strong> recebe o id da proposta, cria a sessão no Stripe e devolve o link.</li>
          <li><strong>Receber o webhook:</strong> confere a assinatura e atualiza o banco.</li>
          </ul>
          <pre><code>const evento = stripe.webhooks.constructEvent(corpo, assinatura, segredo)
if (evento.type === 'checkout.session.completed') {
  // marcar a proposta como paga
}</code></pre>
          <p>Use sempre o <strong>modo de teste</strong> do Stripe, com cartões de teste, até tudo funcionar. A Stripe CLI repassa webhooks para a sua máquina durante o desenvolvimento.</p>
        `,
      },
      {
        id: '5-12',
        titulo: 'Dashboard com métricas',
        aiTip:
          'Peça à IA: "Sugira os 4 indicadores mais úteis para o painel de um CRM pequeno, a consulta SQL de cada um e o tipo de gráfico mais adequado, justificando a escolha."',
        conteudo: `
          <h2>Poucos números, bem escolhidos</h2>
          <p>Um painel não é para impressionar; é para decidir. Quatro indicadores bastam para começar:</p>
          <ul>
          <li><strong>Funil:</strong> quantas oportunidades em cada etapa (barras horizontais).</li>
          <li><strong>Valor em negociação:</strong> soma das oportunidades abertas (um número grande).</li>
          <li><strong>Taxa de conversão:</strong> fechadas ÷ criadas no mês.</li>
          <li><strong>Atividades da semana:</strong> por pessoa da equipe.</li>
          </ul>
          <p>Calcule no banco (uma <em>view</em> ou função SQL) e não no navegador. E não dependa só de cor: escreva o valor ao lado de cada barra, para quem não distingue as cores.</p>
        `,
      },
      {
        id: '5-13',
        titulo: 'Finalizando o CRM',
        aiTip:
          'Peça à IA: "Escreva um roteiro de teste manual do VibeCRM, do cadastro de um cliente até o pagamento de uma proposta, com o resultado esperado em cada passo."',
        conteudo: `
          <h2>Teste o caminho inteiro, como um usuário</h2>
          <p>Antes de mostrar o VibeCRM a alguém, percorra o fluxo completo com uma conta nova:</p>
          <ol>
          <li>Cadastrar um cliente e uma oportunidade.</li>
          <li>Mover a oportunidade pelo funil e conferir a automação disparando.</li>
          <li>Gerar a cobrança, pagar com cartão de teste e ver o status mudar sozinho.</li>
          <li>Conferir o painel refletindo tudo isso.</li>
          </ol>
          <p>Peça à IA para transformar esse roteiro em testes automáticos aos poucos. O que hoje é teste manual vira, amanhã, a rede de segurança que roda a cada mudança.</p>
        `,
      },
    ],
  },
  {
    id: '6',
    titulo: 'Back-end Sem Código e Segurança',
    descricao: 'Técnicas avançadas de infraestrutura e automações backend visuais.',
    projeto: 'TubeAI Completo',
    aulas: [
      {
        id: '6-1',
        titulo: 'O que é um Back-end visual e quando usar',
        conteudo: `
          <h2>Backend sem Código: Poder e Agilidade</h2>
          <p>Back-end visual (ou No-Code Backend) refere-se a plataformas que permitem construir a lógica de servidor, APIs e integrações sem escrever código. Ferramentas como Supabase (com suas funções e RLS) e Make (para automações) se encaixam aqui.</p>
          <p>Use quando precisar de agilidade, prototipagem rápida ou quando sua equipe não tem especialistas em backend tradicional. A IA pode te ajudar a escolher a ferramenta certa e a modelar a arquitetura.</p>
        `,
      },
      {
        id: '6-2',
        titulo: 'Configurando o ambiente local',
        conteudo: `
          <h2>Desenvolvimento Local com No-Code</h2>
          <p>Mesmo com backends sem código, é importante ter um ambiente de desenvolvimento local. O Supabase, por exemplo, oferece uma CLI para rodar um ambiente local idêntico ao da nuvem.</p>
          <p>Peça à IA para te guiar na configuração:</p>
          <blockquote>
            "Me ajude a configurar o ambiente local do Supabase para meu projeto Angular, incluindo a inicialização do banco de dados e a autenticação."
          </blockquote>
        `,
      },
      {
        id: '6-3',
        titulo: 'Integração com repositório',
        conteudo: `
          <h2>Controle de Versão para o Backend</h2>
          <p>Mesmo sem código, a configuração do seu backend visual deve ser versionada. O Supabase permite integrar seu projeto com um repositório GitHub, aplicando migrações de banco de dados automaticamente.</p>
          <p>A IA pode te auxiliar a configurar essa integração e a criar um fluxo de CI/CD para o backend.</p>
        `,
      },
      {
        id: '6-4',
        titulo: 'O que são Edge Functions',
        conteudo: `
          <h2>Lógica Próxima ao Usuário</h2>
          <p>Edge Functions (ou Serverless Functions na Edge) são funções de código que rodam em servidores distribuídos globalmente, próximos aos usuários. Isso reduz a latência e melhora a performance. O Supabase e a Vercel oferecem suporte a Edge Functions.</p>
          <p>Use a IA para gerar a lógica dessas funções:</p>
          <blockquote>
            "Crie uma Edge Function no Supabase que valide um webhook de pagamento do Stripe antes de processar a transação."
          </blockquote>
        `,
      },
      {
        id: '6-5',
        titulo: 'Protegendo webhooks',
        conteudo: `
          <h2>Segurança em Integrações</h2>
          <p>Webhooks são chamadas HTTP automáticas entre sistemas. É crucial protegê-los para evitar acessos não autorizados. A IA pode te ajudar a implementar validação de assinaturas e segredos.</p>
          <blockquote>
            "Como posso validar a assinatura de um webhook do Stripe em uma Edge Function do Supabase para garantir que a requisição é legítima?"
          </blockquote>
        `,
      },
      {
        id: '6-6',
        titulo: 'Variáveis de ambiente seguras',
        conteudo: `
          <h2>Protegendo Suas Chaves</h2>
          <p>Variáveis de ambiente são usadas para armazenar informações sensíveis (chaves de API, segredos de banco de dados) fora do código-fonte. Plataformas como Supabase e Vercel oferecem gerenciamento seguro dessas variáveis.</p>
          <p>A IA pode te lembrar de quais variáveis configurar e como acessá-las no seu código ou nas suas funções serverless.</p>
        `,
      },
      {
        id: '6-7',
        titulo: 'Logs e monitoramento',
        conteudo: `
          <h2>Observando Sua Aplicação</h2>
          <p>Logs e monitoramento são essenciais para entender o comportamento da sua aplicação, identificar erros e gargalos. As plataformas de backend visual oferecem dashboards e ferramentas para isso.</p>
          <p>Peça à IA para te ajudar a interpretar logs ou a configurar alertas:</p>
          <blockquote>
            "Analise os logs da minha Edge Function no Supabase e me diga se há algum erro recorrente ou pico de requisições."
          </blockquote>
        `,
      },
      {
        id: '6-8',
        titulo: 'Testando automações localmente',
        conteudo: `
          <h2>Garantindo a Qualidade</h2>
          <p>Testar automações e funções serverless localmente é fundamental antes de fazer o deploy. O Supabase CLI permite invocar funções localmente, e o Make oferece ferramentas para testar cenários.</p>
          <p>A IA pode te guiar na criação de testes unitários ou de integração para suas funções backend.</p>
        `,
      },
      {
        id: '6-9',
        titulo: 'Deploy de infraestrutura backend',
        conteudo: `
          <h2>Colocando o Backend em Produção</h2>
          <p>O deploy de infraestrutura backend visual geralmente é automatizado. Com o Supabase, por exemplo, as migrações de banco de dados são aplicadas automaticamente a partir do seu repositório Git.</p>
          <p>A IA pode te ajudar a revisar o processo de deploy e a garantir que tudo está configurado corretamente para produção.</p>
        `,
      },
    ],
  },
  {
    id: '7',
    titulo: 'Construindo um SaaS de Assinatura',
    descricao: 'O processo passo-a-passo para montar seu produto digital com receita recorrente.',
    projeto: 'TubeAI SaaS',
    aulas: [
      {
        id: '7-1',
        titulo: 'O que é SaaS e modelos de negócio',
        conteudo: `
          <h2>Software as a Service: O Modelo do Futuro</h2>
          <p>SaaS (Software as a Service) é um modelo de negócio onde o software é licenciado por assinatura e hospedado centralizadamente. É o modelo por trás de ferramentas como Netflix, Spotify e, claro, o próprio Supabase e Vercel.</p>
          <p>No Vibe Coding, você aprenderá a construir seu próprio SaaS, focando na lógica de negócio e deixando a IA cuidar dos detalhes de implementação.</p>
        `,
      },
      {
        id: '7-2',
        titulo: 'Plano freemium vs pago',
        conteudo: `
          <h2>Estratégias de Monetização</h2>
          <p>Decidir entre um plano freemium (versão gratuita com funcionalidades limitadas) ou pago (todas as funcionalidades desde o início) é crucial. A IA pode te ajudar a modelar o banco de dados para suportar diferentes planos e a lógica de acesso.</p>
          <blockquote>
            "Como devo estruturar meu banco de dados para suportar planos 'free' e 'premium', e como a IA pode me ajudar a aplicar restrições de funcionalidade com base no plano do usuário?"
          </blockquote>
        `,
      },
      {
        id: '7-3',
        titulo: 'Pagamento recorrente',
        conteudo: `
          <h2>IA + Stripe Checkout: A Combina\xE7\xE3o Vencedora</h2>
          <p>Em vez de criar formul\xE1rios de cart\xE3o complexos, instrua a IA a implementar o <strong>Stripe Checkout Hosted</strong>. Isso delega a seguran\xE7a PCI para o Stripe e simplifica seu c\xF3digo para um simples redirecionamento.</p>
          <blockquote>
            "Crie uma Edge Function no Supabase que gere uma sess\xE3o de Checkout do Stripe para uma assinatura mensal de R$ 49,90 e retorne a URL para o meu front-end Angular."
          </blockquote>
        `,
      },
      {
        id: '7-4',
        titulo: 'Portal de assinaturas',
        conteudo: `
          <h2>Stripe Customer Portal</h2>
          <p>N\xE3o peça para a IA programar uma p\xE1gina de "cancelar assinatura" ou "trocar cart\xE3o". Peça para ela integrar o <strong>Billing Portal</strong> do Stripe.</p>
          <blockquote>
            "Gere um link para o Customer Portal do Stripe usando o ID do cliente salvo no Supabase, permitindo que o usu\xE1rio gerencie o plano de forma self-service."
          </blockquote>
        `,
      },
      {
        id: '7-5',
        titulo: 'Controle de acesso por plano',
        conteudo: `
          <h2>Funcionalidades Premium</h2>
          <p>Para diferenciar os planos, você precisa controlar o acesso a funcionalidades específicas. Use RLS no Supabase e lógica no front-end.</p>
          <blockquote>
            "Como posso usar RLS no Supabase e lógica condicional no Angular para restringir o acesso a funcionalidades premium apenas para usuários com assinatura ativa?"
          </blockquote>
        `,
      },
      {
        id: '7-6',
        titulo: 'E-mails de cobrança e notificação',
        conteudo: `
          <h2>Comunicação com Assinantes</h2>
          <p>E-mails automáticos para cobranças, renovações, cancelamentos e notificações são essenciais. O Stripe pode enviar alguns, mas você pode personalizar com a IA e serviços de email transacional.</p>
          <blockquote>
            "Gere prompts para criar templates de email transacionais para renovação de assinatura e falha de pagamento, usando um serviço como Resend."
          </blockquote>
        `,
      },
      {
        id: '7-7',
        titulo: 'Painel administrativo',
        conteudo: `
          <h2>Gerenciando Seu SaaS</h2>
          <p>Um painel administrativo permite que você gerencie usuários, assinaturas, pagamentos e métricas. A IA pode te ajudar a construir esse painel com interfaces CRUD e dashboards.</p>
          <blockquote>
            "Crie um painel administrativo Angular que liste todos os usuários, suas assinaturas e permita alterar o status da assinatura."
          </blockquote>
        `,
      },
      {
        id: '7-8',
        titulo: 'Métricas de negócio (MRR, Churn)',
        conteudo: `
          <h2>Entendendo o Crescimento</h2>
          <p>Métricas como MRR (Monthly Recurring Revenue) e Churn (taxa de cancelamento) são vitais para um SaaS. A IA pode te ajudar a calcular e visualizar essas métricas.</p>
          <blockquote>
            "Como posso calcular o MRR e o Churn do meu SaaS usando os dados do Supabase e exibi-los em um dashboard Angular?"
          </blockquote>
        `,
      },
      {
        id: '7-9',
        titulo: 'Lançamento e divulgação',
        conteudo: `
          <h2>Colocando Seu SaaS no Mundo</h2>
          <p>O lançamento e a divulgação são tão importantes quanto o desenvolvimento. A IA pode te ajudar a criar estratégias de marketing, textos para landing pages e até mesmo ideias para campanhas.</p>
          <blockquote>
            "Gere ideias para uma estratégia de lançamento de um SaaS de edição de vídeo com IA, incluindo canais de marketing e mensagens-chave."
          </blockquote>
        `,
      },
    ],
  },
  {
    id: '8',
    titulo: 'Fluxo Profissional: IA com Rede de Segurança',
    descricao:
      'Como trabalhar com agentes em projetos reais: contexto, revisão, testes, CI, segurança, acessibilidade e publicação. Tudo aplicado neste próprio site.',
    projeto: 'Este site',
    aulas: [
      {
        id: '8-1',
        titulo: 'Contexto do projeto: CLAUDE.md e AGENTS.md',
        aiTip:
          'Peça à IA: "Leia este projeto e escreva um CLAUDE.md curto com: o que o projeto é, comandos para rodar e testar, convenções de código que você observou e o que nunca deve ser feito. Máximo de 40 linhas."',
        conteudo: `
          <h2>Pare de repetir as mesmas instruções</h2>
          <p>Toda conversa nova com um agente começa do zero. Se você precisa dizer “use signals”, “não instale bibliotecas” e “os textos são em português” toda vez, coloque isso num arquivo de instruções na raiz do projeto:</p>
          <ul>
          <li><code>CLAUDE.md</code>: lido automaticamente pelo Claude Code.</li>
          <li><code>AGENTS.md</code>: convenção aberta, lida por vários agentes (Codex, Cursor, Antigravity e outros).</li>
          </ul>
          <h3>O que colocar</h3>
          <pre><code># Vibe Coding
Site educacional em Angular 22 (standalone, signals, sem zone.js).

## Comandos
npm start · npm test · npx ng build

## Regras
- Textos da interface em português do Brasil.
- Conteúdo das aulas fica em src/app/dados/curso.data.ts.
- Não adicionar dependências sem perguntar.
- Toda mudança visual precisa passar no contraste AA.</code></pre>
          <p>Curto e específico vence longo e genérico. Quando o agente errar algo duas vezes, a correção vira uma linha nesse arquivo. Este site tem o seu em <code>.claude/CLAUDE.md</code>.</p>
        `,
      },
      {
        id: '8-2',
        titulo: 'MCP: dando ferramentas novas para a IA',
        aiTip:
          'Peça à IA: "Explique o que é o Model Context Protocol (MCP) com uma analogia simples e me mostre como configurar o servidor MCP do Angular CLI no VS Code e no Claude Code."',
        conteudo: `
          <h2>Uma porta USB para agentes</h2>
          <p>O <strong>MCP</strong> (Model Context Protocol) é um padrão aberto para conectar a IA a outros sistemas: documentação oficial, banco de dados, GitHub, o navegador. Cada conexão é um “servidor MCP” que oferece ferramentas ao agente.</p>
          <p>Exemplo real deste projeto: o Angular CLI tem um servidor MCP que dá ao agente acesso à documentação e às boas práticas da versão instalada. A configuração fica em <code>.vscode/mcp.json</code>:</p>
          <pre><code>{
  "servers": {
    "angular-cli": { "command": "npx", "args": ["-y", "@angular/cli", "mcp"] }
  }
}</code></pre>
          <p>Resultado: em vez de responder com o Angular que viu no treinamento (às vezes de anos atrás), o agente consulta o Angular que você está usando.</p>
          <h3>Cuidado com o que você conecta</h3>
          <p>Um servidor MCP pode ler e escrever coisas em seu nome. Instale só de fontes confiáveis e dê o mínimo de permissão.</p>
        `,
      },
      {
        id: '8-3',
        titulo: 'Revisar antes de aceitar: diffs, commits e branches',
        aiTip:
          'Peça à IA: "Explique este diff linha por linha, apontando qualquer mudança que não tenha relação com o que eu pedi."',
        conteudo: `
          <h2>O diff é onde você trabalha</h2>
          <p>Quando o agente termina, a pergunta não é “funcionou?”, é “o que mudou?”. O <em>diff</em> mostra cada linha adicionada e removida. Leia antes de aceitar.</p>
          <h3>Hábitos que salvam projetos</h3>
          <ul>
          <li><strong>Branch por tarefa:</strong> experimente fora da <code>main</code>. Se não prestar, descarte.</li>
          <li><strong>Commits pequenos:</strong> um assunto por commit, com mensagem que diz o porquê. Fica fácil desfazer só a parte errada.</li>
          <li><strong>Desconfie do que você não pediu:</strong> arquivos alterados “de brinde”, dependências novas, testes apagados.</li>
          <li><strong>Pergunte:</strong> “por que você mudou esta linha?” é um ótimo prompt.</li>
          </ul>
          <p>A IA acelera a escrita. A responsabilidade pelo que vai para produção continua sendo sua.</p>
        `,
      },
      {
        id: '8-4',
        titulo: 'Testes como contrato',
        aiTip:
          'Peça à IA: "Escreva testes que funcionem como contrato dos meus dados: ids únicos, campos obrigatórios preenchidos e links válidos. Os testes devem falhar com uma mensagem que diga exatamente o que corrigir."',
        conteudo: `
          <h2>Uma rede de segurança que roda sozinha</h2>
          <p>Na OPI API, que serve dados públicos para outro site, os testes não verificam só o código: verificam o <strong>contrato</strong>, ou seja, o formato que quem consome os dados espera. Se alguém quebrar o contrato, o teste falha antes de chegar em produção.</p>
          <p>Este site faz o mesmo com o próprio conteúdo. O arquivo <code>curso.data.spec.ts</code> confere, a cada mudança:</p>
          <ul>
          <li>Que não há duas aulas com o mesmo id.</li>
          <li>Que o id da aula combina com o módulo (a aula 4-2 está no módulo 4).</li>
          <li>Que o HTML das aulas só usa as tags permitidas.</li>
          <li>Que todo link de ferramenta usa HTTPS.</li>
          </ul>
          <p>Com testes assim, você pode pedir à IA “adicione três aulas” sem medo: se ela errar o formato, o teste avisa.</p>
        `,
      },
      {
        id: '8-5',
        titulo: 'CI e tarefas agendadas no GitHub Actions',
        aiTip:
          'Peça à IA: "Crie um workflow do GitHub Actions que roda build e testes a cada push e pull request de um projeto Angular, usando cache do npm. Explique cada linha."',
        conteudo: `
          <h2>O robô que confere tudo a cada push</h2>
          <p>CI (integração contínua) é rodar build e testes automaticamente a cada mudança. No GitHub, isso é um arquivo em <code>.github/workflows/</code>:</p>
          <pre><code>on:
  push:
    branches: [main]
  pull_request:
jobs:
  build-e-testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v5
      - uses: actions/setup-node@v5
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npx ng build
      - run: npx ng test --watch=false</code></pre>
          <h3>Também dá para agendar</h3>
          <p>Com <code>schedule</code> e uma expressão cron, o Actions vira um servidor grátis que acorda sozinho. A OPI API coleta dados públicos toda semana assim. Este site usa a mesma ideia para conferir, toda segunda, se os links da página de ferramentas ainda funcionam.</p>
        `,
      },
      {
        id: '8-6',
        titulo: 'Segurança no front-end: CSP, cabeçalhos e segredos',
        aiTip:
          'Peça à IA: "Revise a segurança do meu site estático: cabeçalhos HTTP que faltam, chaves expostas no código do navegador e riscos de colocar HTML de terceiros na página. Sugira uma Content-Security-Policy compatível com Google Fonts."',
        conteudo: `
          <h2>O navegador pode te proteger, se você pedir</h2>
          <p>Cabeçalhos de segurança são instruções que o servidor manda junto com a página. O mais importante é a <strong>Content-Security-Policy</strong> (CSP): a lista de onde scripts, estilos e fontes podem vir. Um script injetado de outro lugar simplesmente não roda.</p>
          <pre><code>default-src 'self'; script-src 'self';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com; frame-ancestors 'none'</code></pre>
          <p>Na Vercel, isso vai no <code>vercel.json</code>. Uma consequência: com <code>script-src 'self'</code>, nada de script inline no HTML. Por isso o tema deste site é aplicado por um arquivo (<code>preferencias.js</code>), não por um trecho dentro do <code>index.html</code>.</p>
          <h3>Segredos</h3>
          <p>Tudo o que vai para o navegador é público, mesmo “escondido” no código. Chaves secretas ficam em variáveis de ambiente do servidor. E cuidado com <em>prompt injection</em>: texto de terceiros (um e-mail, uma página) pode conter instruções disfarçadas para o agente. Trate como dado, nunca como ordem.</p>
        `,
      },
      {
        id: '8-7',
        titulo: 'Acessibilidade não é opcional',
        aiTip:
          'Peça à IA: "Audite esta página segundo a WCAG 2.1 nível AA: contraste, navegação só por teclado, foco visível, textos alternativos e rótulos de formulário. Liste o problema, onde está e como corrigir."',
        conteudo: `
          <h2>Feito para todo mundo usar</h2>
          <p>A IA gera interfaces bonitas que muitas vezes falham no básico: texto cinza claro demais, botão que não funciona pelo teclado, campo sem rótulo. Peça a auditoria explicitamente, toda vez.</p>
          <h3>O mínimo que todo projeto deve ter</h3>
          <ul>
          <li><strong>Contraste AA:</strong> 4,5:1 para texto normal. Este site documenta o contraste de cada cor em <code>docs/IDENTIDADE.md</code>.</li>
          <li><strong>Teclado:</strong> tudo funciona com Tab, Enter e Esc, com foco visível.</li>
          <li><strong>Link “pular para o conteúdo”</strong> no topo, para quem navega por teclado ou leitor de tela.</li>
          <li><strong>Movimento reduzido:</strong> quem pede menos animação no sistema não recebe animação.</li>
          <li><strong>Preferências:</strong> tema claro e escuro, tamanho do texto e alto contraste (o botão de acessibilidade no topo deste site veio da intranet e do OPI-RJ).</li>
          </ul>
          <p>Use elementos nativos sempre que possível: <code>&lt;button&gt;</code>, <code>&lt;dialog&gt;</code>, <code>&lt;label&gt;</code>. Eles já vêm acessíveis de fábrica.</p>
        `,
      },
      {
        id: '8-8',
        titulo: 'Publicando com cuidado: domínio, prévias e middleware',
        aiTip:
          'Peça à IA: "Crie um middleware da Vercel que detecta robôs de redes sociais pelo User-Agent e devolve um HTML com as meta tags Open Graph da página pedida, deixando as pessoas seguirem para o site normalmente."',
        conteudo: `
          <h2>O site no ar, do jeito certo</h2>
          <p>Publicar é mais que “subir os arquivos”. Algumas coisas que este site faz e você pode copiar:</p>
          <ul>
          <li><strong>Domínio próprio:</strong> um subdomínio para cada projeto (<code>vibecoding.os.eti.br</code>), apontado por DNS para a Vercel.</li>
          <li><strong>Prévia nas redes:</strong> as meta tags Open Graph definem título, descrição e imagem do card no WhatsApp e no LinkedIn.</li>
          <li><strong>Prévia por página:</strong> robôs de redes sociais não executam o Angular. Um middleware na Vercel (técnica trazida do OPI-RJ) entrega a eles o título e a descrição de cada aula.</li>
          <li><strong>Para o terminal:</strong> o mesmo middleware responde ao <code>curl</code> com a trilha do curso em texto.</li>
          </ul>
          <pre><code>curl vibecoding.os.eti.br</code></pre>
          <p>Depois de publicar, confira: abra o link no celular, compartilhe numa conversa e rode o Lighthouse. Publicar é o começo do cuidado, não o fim.</p>
        `,
      },
    ],
  },
];
