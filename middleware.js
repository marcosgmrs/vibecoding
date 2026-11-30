// ARQUIVO GERADO por scripts/gerar-middleware.mjs a partir de src/borda/borda.ts.
// Não edite aqui: mude o .ts e rode `npm run middleware`.
//
// Middleware da Vercel: prévia das aulas para redes sociais, cartão no `curl` e sitemap.xml.

// runtime Node.js: o "edge" foi descontinuado pela Vercel (mesma correção do portfólio)
export const config = {
  matcher: ['/', '/aula/:id', '/modulos/:id', '/sitemap.xml'],
  runtime: 'nodejs',
};

// src/app/dados/curso.data.ts
var MODULOS = [
  {
    id: "1",
    titulo: "Comece por Aqui",
    descricao: "Conceitos iniciais e configura\xE7\xE3o para come\xE7ar no mundo do Vibe Coding.",
    aulas: [
      {
        id: "1-1",
        titulo: "O que \xE9 Vibe Coding e por que est\xE1 mudando o desenvolvimento",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o conceito de Vibe Coding e como ele se diferencia da programa\xE7\xE3o tradicional, focando nos pap\xE9is de arquiteto e construtor."',
        conteudo: `
          <h2>A Revolu\xE7\xE3o Silenciosa</h2>
          <p>At\xE9 poucos anos atr\xE1s, criar um aplicativo significava abrir um editor vazio e digitar cada linha, lidando com l\xF3gica pesada e detalhes minuciosos.</p>
          <p>O <strong>Vibe Coding</strong> altera a forma como o software \xE9 feito: \xE9 uma maneira de construir software onde voc\xEA descreve o que quer em linguagem simples (plain language) e a IA escreve o c\xF3digo. Voc\xEA guia a dire\xE7\xE3o e a IA cuida da sintaxe minuciosa.</p>
          <p>O termo foi cunhado por <strong>Andrej Karpathy</strong> (ex-diretor de IA da Tesla e pesquisador da OpenAI) em fevereiro de 2025, e pegou instantaneamente porque descrevia exatamente o que os desenvolvedores j\xE1 come\xE7avam a fazer empiricamente.</p>

          <h3 class="mt-lg">Os Tr\xEAs Sabores do Vibe Coding</h3>
          <p>Nem todo Vibe Coding \xE9 igual. As ferramentas se dividem em tr\xEAs grandes categorias, cada uma ideal para um tipo diferente de construtor:</p>
          <ul>
            <li><strong>AI Coding Agents (Agentes de C\xF3digo):</strong> Ferramentas como Cursor, Claude Code e GitHub Copilot que vivem dentro do seu editor. Voc\xEA escreve prompts, eles escrevem o c\xF3digo. Ideal para desenvolvedores ou "arquitetos de software" que querem a IA como um par de programa\xE7\xE3o de alto n\xEDvel.</li>
            <li><strong>AI App Builders (Construtores de App):</strong> Plataformas como Bolt.new, Lovable e Replit, onde voc\xEA descreve um app inteiro e recebe um prot\xF3tipo funcional em minutos atrav\xE9s do navegador. Excelente para fundadores n\xE3o-t\xE9cnicos e prototipagem r\xE1pida.</li>
            <li><strong>AI Dev Workflows (Workflows de Desenvolvimento AI):</strong> <em>Playbooks</em> e roteiros estruturados para usar a IA em todo o ciclo de vida: desde a documenta\xE7\xE3o de arquitetura passando por testes at\xE9 o deploy seguro. \xC9 aqui que o Vibe Coding amadurece de um "hack" para um processo profissional e reprodut\xEDvel.</li>
          </ul>
        `
      },
      {
        id: "1-2",
        titulo: "Ferramentas que voc\xEA vai usar neste curso",
        aiTip: 'Pe\xE7a \xE0 IA: "Sou iniciante em vibe coding. Compare um agente de c\xF3digo (como Claude Code ou Antigravity) com um construtor de app (como Lovable ou Bolt) e me diga quando usar cada um, com um exemplo de projeto para cada."',
        conteudo: `
          <h2>Uma caixa de ferramentas, n\xE3o uma ferramenta m\xE1gica</h2>
          <p>Nenhuma ferramenta faz tudo. O que muda o jogo \xE9 saber qual delas resolve cada parte do problema. Ao longo do curso voc\xEA vai usar quatro tipos:</p>
          <ul>
          <li><strong>Agentes de c\xF3digo</strong> (Claude Code, Google Antigravity, Cursor, Copilot): trabalham dentro do seu projeto. Leem os arquivos, prop\xF5em mudan\xE7as, rodam comandos e testes.</li>
          <li><strong>Construtores de app</strong> (Google AI Studio, Lovable, Bolt): transformam uma descri\xE7\xE3o em prot\xF3tipo no navegador. \xD3timos para validar uma ideia em minutos.</li>
          <li><strong>Dados e back-end</strong> (Supabase): banco PostgreSQL, login e armazenamento sem montar servidor.</li>
          <li><strong>Versionar e publicar</strong> (GitHub e Vercel): o hist\xF3rico do c\xF3digo e o site no ar, com dom\xEDnio pr\xF3prio.</li>
          </ul>
          <p>A p\xE1gina <a href="/ferramentas">Ferramentas</a> tem a lista completa, com links. N\xE3o precisa criar conta em tudo agora: cada m\xF3dulo apresenta a sua quando chegar a hora.</p>
          <h3>Uma regra que vale para todas</h3>
          <p>A ferramenta muda a cada poucos meses; o m\xE9todo fica. Descrever bem, acompanhar o que a IA fez e revisar antes de publicar funciona em qualquer uma delas.</p>
        `
      },
      {
        id: "1-3",
        titulo: "Como usar IA para programar: prompts eficientes",
        aiTip: 'Pe\xE7a \xE0 IA: "Reescreva este pedido vago como um prompt completo, com papel, contexto, tarefa, restri\xE7\xF5es e formato de resposta: fa\xE7a uma tela de login bonita."',
        conteudo: `
          <h2>O pedido \xE9 a especifica\xE7\xE3o</h2>
          <p>\u201CFa\xE7a um app como o Instagram\u201D n\xE3o \xE9 um prompt, \xE9 um desejo. A IA vai preencher as lacunas com suposi\xE7\xF5es, e quase nunca s\xE3o as suas. Um bom pedido tem cinco partes:</p>
          <ol>
          <li><strong>Papel:</strong> quem a IA deve ser (\u201Cdesenvolvedor Angular s\xEAnior\u201D).</li>
          <li><strong>Contexto:</strong> o projeto, a vers\xE3o das ferramentas, o que j\xE1 existe.</li>
          <li><strong>Tarefa:</strong> uma coisa por vez, bem delimitada.</li>
          <li><strong>Restri\xE7\xF5es:</strong> o que n\xE3o pode acontecer (depend\xEAncias novas, mudar outros arquivos).</li>
          <li><strong>Formato:</strong> como voc\xEA quer a resposta.</li>
          </ol>
          <blockquote>Voc\xEA \xE9 um desenvolvedor Angular 22 s\xEAnior. No meu projeto (componentes standalone, signals, CSS puro), crie um componente de carrinho de compras com lista de itens, quantidade e total. N\xE3o adicione bibliotecas. Responda com os arquivos .ts, .html e .css e explique em 3 linhas as decis\xF5es.</blockquote>
          <p>Repare no que esse pedido amarra: a vers\xE3o do Angular, o estilo do projeto, o que \xE9 proibido e o formato da resposta. Quanto menos a IA precisa adivinhar, menos voc\xEA precisa corrigir.</p>
          <h3>Pe\xE7a o plano antes do c\xF3digo</h3>
          <p>Em tarefas maiores, comece com \u201Cantes de escrever c\xF3digo, me mostre o plano\u201D. Corrigir um plano custa uma frase; corrigir dez arquivos custa uma tarde.</p>
        `
      },
      {
        id: "1-4",
        titulo: "Dicas de como usar IA no desenvolvimento (terminal e editores)",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a diferen\xE7a entre autocompletar, chat e modo agente em ferramentas de IA para c\xF3digo, e quais cuidados devo ter ao permitir que um agente rode comandos no meu computador."',
        conteudo: `
          <h2>Tr\xEAs jeitos de trabalhar com IA no c\xF3digo</h2>
          <ul>
          <li><strong>Autocompletar:</strong> a IA sugere a pr\xF3xima linha enquanto voc\xEA digita (Copilot, Cursor). Bom para o que voc\xEA j\xE1 sabe fazer.</li>
          <li><strong>Chat:</strong> voc\xEA pergunta e cola respostas. \xDAtil para entender um erro ou um conceito.</li>
          <li><strong>Agente:</strong> voc\xEA descreve a tarefa e ele age no projeto: l\xEA arquivos, edita, roda o build e os testes, e mostra o que mudou. Claude Code, Antigravity e o modo agente do Cursor trabalham assim.</li>
          </ul>
          <h3>O ciclo do agente</h3>
          <p>Um agente bom segue sempre o mesmo ciclo: <span class="highlight">entender \u2192 planejar \u2192 editar \u2192 verificar</span>. Seu papel \xE9 acompanhar cada etapa: ler o plano, olhar a diferen\xE7a (o <em>diff</em>) de cada arquivo e pedir explica\xE7\xE3o do que n\xE3o entendeu.</p>
          <h3>Cuidados que valem ouro</h3>
          <ul>
          <li>Trabalhe com Git: fa\xE7a um commit antes de pedir mudan\xE7as grandes. Se der errado, voc\xEA volta.</li>
          <li>Leia as permiss\xF5es: o agente pede autoriza\xE7\xE3o para rodar comandos. N\xE3o aprove no autom\xE1tico o que voc\xEA n\xE3o entendeu.</li>
          <li>D\xEA contexto fixo ao projeto num arquivo de instru\xE7\xF5es (<code>CLAUDE.md</code>, <code>AGENTS.md</code>). O M\xF3dulo 8 mostra como.</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "2",
    titulo: "Cria\xE7\xE3o de Sites com IA / AI Studio",
    descricao: "Aprenda a criar p\xE1ginas usando ferramentas de Intelig\xEAncia Artificial sem digitar c\xF3digo manualmente.",
    projeto: "Landing Page",
    aulas: [
      {
        id: "2-1",
        titulo: "O que \xE9 o Google AI Studio e como acessar",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o que \xE9 o Google AI Studio e como ele pode ser usado para gerar c\xF3digo HTML/CSS para uma landing page."',
        conteudo: `<h2>Google AI Studio</h2><p>O modelo Gemini possui uma das maiores janelas de contexto gratuitas. Vamos aprender a abrir seu workflow no AI Studio onde criaremos uma landing page em minutos.</p>`
      },
      {
        id: "2-2",
        titulo: "Planejando sua landing page com IA",
        aiTip: 'Pe\xE7a \xE0 IA: "Sugira uma estrutura de se\xE7\xF5es (Hero, Benef\xEDcios, CTA) para uma landing page de um produto SaaS, com foco em IA."',
        conteudo: `
          <h2>Arquitetura Antes do C\xF3digo</h2>
          <p>Um erro comum no Vibe Coding \xE9 pedir o c\xF3digo visual imediatamente. O fluxo ideal come\xE7a pela <strong>Estrutura de Informa\xE7\xE3o</strong>.</p>
          <p>Pe\xE7a \xE0 IA para definir as se\xE7\xF5es: Hero, Benef\xEDcios, Prova Social (Depoimentos) e Call to Action (CTA). Uma vez que o texto e a ordem fa\xE7am sentido, o c\xF3digo sair\xE1 muito mais limpo.</p>
        `
      },
      {
        id: "2-3",
        titulo: "Gerando HTML e CSS com prompts",
        aiTip: 'Pe\xE7a \xE0 IA: "Gere um bloco de c\xF3digo HTML sem\xE2ntico para uma se\xE7\xE3o Hero de uma landing page e, em seguida, um CSS para estiliz\xE1-la com dark mode e detalhes em \xE2mbar."',
        conteudo: `
          <h2>A T\xE9cnica do "Esqueleto Primeiro"</h2>
          <p>Ao usar o Google AI Studio ou o Cursor, pe\xE7a para a IA gerar o <strong>HTML Sem\xE2ntico</strong> primeiro. Tags como <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;section&gt;</code> e <code>&lt;footer&gt;</code> s\xE3o cruciais para SEO.</p>
          <p>Em seguida, use um prompt de estilo: <span class="highlight">"Agora aplique um CSS moderno usando Flexbox, com um esquema de cores dark mode e detalhes em \xE2mbar (#f59e0b)."</span></p>
        `
      },
      {
        id: "2-4",
        titulo: "Responsividade mobile com IA",
        aiTip: 'Pe\xE7a \xE0 IA: "Dado um c\xF3digo CSS com Flexbox, adicione media queries para adaptar o layout de 3 colunas para 1 coluna em telas menores que 768px."',
        conteudo: `
          <h2>Pensando Mobile-First</h2>
          <p>No Vibe Coding, voc\xEA n\xE3o precisa decorar Media Queries. Voc\xEA precisa instruir a inten\xE7\xE3o.</p>
          <blockquote>
            "Ajuste o layout para que em telas menores que 768px a grade de benef\xEDcios passe de 3 colunas para uma lista vertical \xFAnica."
          </blockquote>
          <p>A IA entende o contexto do seu c\xF3digo atual e aplica as mudan\xE7as necess\xE1rias no CSS.</p>
        `
      },
      {
        id: "2-5",
        titulo: "Personalizando cores, fontes e layout",
        aiTip: 'Pe\xE7a \xE0 IA: "Gere um CSS com vari\xE1veis para um esquema de cores dark mode e adicione a importa\xE7\xE3o de fontes Google Fonts (Inter e Fira Code)."',
        conteudo: `
          <h2>Tipografia e Identidade</h2>
          <p>Para dar um ar profissional, integre o Google Fonts. Pe\xE7a: <span class="highlight">"Adicione a fonte 'Inter' para o corpo e 'Fira Code' para elementos de destaque."</span></p>
          <p>Use vari\xE1veis CSS para manter a consist\xEAncia. Instrua a IA a criar um arquivo <code>variables.css</code> ou uma se\xE7\xE3o <code>:root</code> no seu c\xF3digo.</p>
        `
      },
      {
        id: "2-6",
        titulo: "Integrando formul\xE1rios de contato",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um formul\xE1rio HTML b\xE1sico com campos de Nome, Email e Mensagem, configurado para enviar dados para um endpoint do Formspree."',
        conteudo: `
          <h2>Funcionalidade sem Back-end</h2>
          <p>Uma landing page precisa converter. Como n\xE3o queremos programar um servidor agora, usamos o <strong>Formspree</strong> ou <strong>Getform</strong>.</p>
          <p>Prompt: "Crie um formul\xE1rio de contato com campos de Nome, Email e Mensagem que envie os dados para o endpoint do Formspree."</p>
        `
      },
      {
        id: "2-7",
        titulo: "Valida\xE7\xE3o de dados no front-end",
        aiTip: 'Pe\xE7a \xE0 IA: "Adicione valida\xE7\xE3o de email em um campo de input HTML, mostrando uma mensagem de erro e uma borda vermelha se o formato for inv\xE1lido."',
        conteudo: `
          <h2>Prevenindo Erros do Usu\xE1rio</h2>
          <p>Pe\xE7a \xE0 IA para adicionar valida\xE7\xF5es visuais: <span class="highlight">"Garanta que o campo de email seja obrigat\xF3rio e mostre uma borda vermelha se o formato estiver inv\xE1lido."</span></p>
          <p>Isso melhora a experi\xEAncia do usu\xE1rio sem que voc\xEA precise escrever l\xF3gica de Regex complexa manualmente.</p>
        `
      },
      {
        id: "2-8",
        titulo: "Boas pr\xE1ticas de acessibilidade",
        aiTip: 'Pe\xE7a \xE0 IA: "Revise um trecho de c\xF3digo HTML/CSS e sugira melhorias de acessibilidade, como atributos ALT para imagens e contraste de cores WCAG."',
        conteudo: `
          <h2>Web para Todos</h2>
          <p>O Vibe Coding profissional exige acessibilidade. Pe\xE7a para a IA revisar o c\xF3digo: "Verifique se todas as imagens t\xEAm atributos ALT descritivos e se o contraste das cores segue as normas WCAG."</p>
        `
      },
      {
        id: "2-9",
        titulo: "Testando em diferentes dispositivos",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique como usar as ferramentas de desenvolvedor do navegador para simular diferentes dispositivos e testar a responsividade de uma p\xE1gina web."',
        conteudo: `
          <h2>Simula\xE7\xE3o via Browser</h2>
          <p>Use o Inspetor de Elementos (F12) no Chrome ou Safari. Selecione o modo dispositivo e verifique se o "Vibe" da p\xE1gina se mant\xE9m consistente no iPhone, Android e Desktop.</p>
        `
      },
      {
        id: "2-10",
        titulo: "Revisando e finalizando a landing page",
        aiTip: 'Pe\xE7a \xE0 IA: "Sugira um checklist de otimiza\xE7\xE3o de performance e limpeza de c\xF3digo para uma landing page antes do deploy."',
        conteudo: `
          <h2>O Toque Final</h2>
          <p>Remova c\xF3digos comentados e estilos n\xE3o utilizados. Pe\xE7a \xE0 IA: "Analise o c\xF3digo final, otimize o carregamento e garanta que n\xE3o haja redund\xE2ncias no CSS."</p>
        `
      }
    ]
  },
  {
    id: "3",
    titulo: "Colocando o Projeto Online",
    descricao: "Aprenda sobre deploy, hospedagem e como colocar seus projetos na internet.",
    aulas: [
      {
        id: "3-1",
        titulo: "O que \xE9 hospedagem e como funciona",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o conceito de hospedagem est\xE1tica e serverless, e por que s\xE3o ideais para projetos Vibe Coding."',
        conteudo: `
          <h2>Sua Casa na Nuvem</h2>
          <p>Hospedagem \xE9 o servi\xE7o de alugar espa\xE7o em um servidor conectado 24h \xE0 internet. No Vibe Coding, evitamos servidores antigos (via FTP) e focamos em <strong>Hospedagem Est\xE1tica e Serverless</strong>.</p>
        `
      },
      {
        id: "3-2",
        titulo: "Hospedagem gratuita com Vercel",
        aiTip: 'Pe\xE7a \xE0 IA: "Descreva o processo de deploy de um site Angular no Vercel, integrando com um reposit\xF3rio GitHub."',
        conteudo: `
          <h2>Vercel: O Padr\xE3o de Ouro</h2>
          <p>A Vercel permite hospedar sites Angular, React ou HTML puro de gra\xE7a. O processo \xE9 simples: voc\xEA conecta seu GitHub e, a cada "Save" (commit), o site se atualiza sozinho.</p>
        `
      },
      {
        id: "3-3",
        titulo: "Deploy autom\xE1tico com GitHub",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o conceito de CI/CD (Integra\xE7\xE3o Cont\xEDnua/Entrega Cont\xEDnua) no contexto de um deploy autom\xE1tico via GitHub e Vercel."',
        conteudo: `
          <h2>Pipeline de CI/CD para Iniciantes</h2>
          <p>N\xE3o se assuste com o termo t\xE9cnico. No nosso fluxo, o GitHub \xE9 o intermedi\xE1rio. Quando voc\xEA envia seu c\xF3digo para o GitHub, a Vercel percebe a mudan\xE7a e reconstr\xF3i o site. Isso garante que o que voc\xEA v\xEA no seu VS Code \xE9 o que o mundo v\xEA no seu link.</p>
        `
      },
      {
        id: "3-4",
        titulo: "Configurando um dom\xEDnio personalizado",
        aiTip: 'Pe\xE7a \xE0 IA: "Descreva os passos para configurar um dom\xEDnio personalizado (ex: www.meusite.com) no Vercel, incluindo a configura\xE7\xE3o de registros DNS (A e CNAME)."',
        conteudo: `
          <h2>Sua Marca Profissional</h2>
          <p>Em vez de <code>meu-projeto.vercel.app</code>, voc\xEA vai querer <code>www.seusite.com.br</code>. Veremos como configurar os registros DNS (tipo A e CNAME) para apontar seu dom\xEDnio para os servidores da Vercel.</p>
        `
      },
      {
        id: "3-5",
        titulo: "Diferen\xE7a entre dom\xEDnio e hospedagem",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a diferen\xE7a entre dom\xEDnio e hospedagem usando uma analogia simples e exemplos pr\xE1ticos."',
        conteudo: `
          <h2>A Analogia do Endere\xE7o</h2>
          <p><strong>Dom\xEDnio:</strong> \xC9 o endere\xE7o da casa (ex: Rua das Flores, 123).</p>
          <p><strong>Hospedagem:</strong> \xC9 o terreno e a estrutura f\xEDsica da casa.</p>
          <p>Voc\xEA pode mudar de casa (hospedagem) mantendo o mesmo endere\xE7o (dom\xEDnio).</p>
        `
      },
      {
        id: "3-6",
        titulo: "HTTPS e seguran\xE7a b\xE1sica",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a import\xE2ncia do HTTPS e como os certificados SSL s\xE3o gerenciados automaticamente em plataformas como Vercel."',
        conteudo: `<p>HTTPS \xE9 a vers\xE3o segura do HTTP. Ele criptografa a comunica\xE7\xE3o entre o navegador do usu\xE1rio e o seu site, protegendo dados sens\xEDveis. Plataformas como Vercel fornecem certificados SSL/TLS automaticamente e de forma gratuita, garantindo que seu site seja seguro por padr\xE3o.</p>`
      },
      {
        id: "3-7",
        titulo: "Hospedagem paga: quando vale a pena",
        aiTip: 'Pe\xE7a \xE0 IA: "Quais s\xE3o os principais motivos para migrar de uma hospedagem gratuita para uma paga, considerando limites de tr\xE1fego, fun\xE7\xF5es serverless e suporte?"',
        conteudo: `<p>Hospedagens gratuitas s\xE3o \xF3timas para come\xE7ar, mas t\xEAm limita\xE7\xF5es. Quando seu projeto cresce, voc\xEA pode precisar de mais tr\xE1fego, fun\xE7\xF5es serverless mais robustas, maior capacidade de armazenamento ou suporte priorit\xE1rio. Nesses casos, uma hospedagem paga se torna essencial para escalar sua aplica\xE7\xE3o.</p>`
      },
      {
        id: "3-8",
        titulo: "Vari\xE1veis de ambiente e secrets",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o que s\xE3o vari\xE1veis de ambiente e como us\xE1-las de forma segura para armazenar chaves de API e outros segredos em um projeto web."',
        conteudo: `<p>Vari\xE1veis de ambiente s\xE3o uma forma segura de armazenar informa\xE7\xF5es sens\xEDveis (como chaves de API, credenciais de banco de dados) fora do seu c\xF3digo-fonte. Elas s\xE3o injetadas no ambiente de execu\xE7\xE3o da sua aplica\xE7\xE3o, evitando que segredos sejam expostos em reposit\xF3rios p\xFAblicos. Plataformas como Vercel oferecem interfaces para gerenciar esses "secrets".</p>`
      },
      {
        id: "3-9",
        titulo: "Monitorando seu site ap\xF3s o deploy",
        aiTip: 'Pe\xE7a \xE0 IA: "Quais ferramentas e m\xE9tricas s\xE3o importantes para monitorar a sa\xFAde e o desempenho de um site ap\xF3s o deploy, como Vercel Analytics e logs de erro?"',
        conteudo: `<p>Ap\xF3s o deploy, \xE9 crucial monitorar o desempenho e a sa\xFAde do seu site. Ferramentas como Vercel Analytics fornecem insights sobre tr\xE1fego, tempo de carregamento e erros. Acompanhar os logs da sua aplica\xE7\xE3o ajuda a identificar e resolver problemas rapidamente, garantindo uma boa experi\xEAncia para o usu\xE1rio.</p>`
      },
      {
        id: "3-10",
        titulo: "Checklist de publica\xE7\xE3o profissional",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um checklist para a publica\xE7\xE3o profissional de um site, incluindo otimiza\xE7\xE3o de SEO (meta tags, favicon), compress\xE3o de imagens e valida\xE7\xE3o de links."',
        conteudo: `<p>Antes de considerar seu site "pronto", siga um checklist de publica\xE7\xE3o profissional: configure um favicon, otimize meta tags para SEO e redes sociais, comprima imagens para carregamento r\xE1pido, verifique todos os links e formul\xE1rios, e garanta que a acessibilidade esteja em dia. A IA pode gerar um checklist detalhado para voc\xEA.</p>`
      }
    ]
  },
  {
    id: "4",
    titulo: "Banco de Dados, Autentica\xE7\xE3o e APIs",
    descricao: "D\xEA vida \xE0s suas aplica\xE7\xF5es conectando um back-end real e armazenando dados dos usu\xE1rios.",
    projeto: "TubeAI",
    aulas: [
      {
        id: "4-1",
        titulo: "O que \xE9 um banco de dados e para que serve",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o conceito de banco de dados para um leigo, usando a analogia de uma planilha inteligente que a IA pode gerenciar."',
        conteudo: `
          <h2>A Mem\xF3ria do seu App</h2>
          <p>Imagine que seu app \xE9 uma pessoa. O HTML/CSS \xE9 a apar\xEAncia, e o Banco de Dados \xE9 a mem\xF3ria de longo prazo.</p>
          <p>No Vibe Coding, n\xE3o pensamos em bancos de dados como arquivos complexos, mas como <strong>planilhas inteligentes</strong> que a IA consegue ler e escrever para n\xF3s.</p>
        `
      },
      {
        id: "4-2",
        titulo: "Introdu\xE7\xE3o ao Supabase",
        aiTip: 'Pe\xE7a \xE0 IA: "Descreva o Supabase como uma ferramenta de backend que simplifica tarefas complexas, ideal para o Vibe Coding."',
        conteudo: `
          <h2>Supabase: O Backend que fala sua l\xEDngua</h2>
          <p>O Supabase \xE9 a ferramenta favorita do Vibe Coder porque ele transforma tarefas complexas (como configurar um servidor) em cliques visuais e comandos simples que o Claude ou ChatGPT adoram manipular.</p>
        `
      },
      {
        id: "4-3",
        titulo: "Criando tabelas e relacionamentos",
        aiTip: 'Pe\xE7a \xE0 IA: "Gere um prompt para criar uma estrutura de banco de dados PostgreSQL para um clone do YouTube, incluindo tabelas para usu\xE1rios, m\xF3dulos e aulas, e seus relacionamentos."',
        conteudo: `
          <h2>Modelagem via Prompt</h2>
          <p>Em vez de escrever comandos SQL, voc\xEA dir\xE1 \xE0 IA:</p>
          <blockquote>
            "Crie uma estrutura de banco de dados para um clone do YouTube, onde uma 'Aula' pertence a um 'M\xF3dulo' e cada 'Usu\xE1rio' pode marcar uma aula como conclu\xEDda."
          </blockquote>
          <p>A IA gerar\xE1 o SQL necess\xE1rio para voc\xEA colar no painel do Supabase.</p>
        `
      },
      {
        id: "4-4",
        titulo: "O que \xE9 autentica\xE7\xE3o e por que importa",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique a diferen\xE7a entre autentica\xE7\xE3o e autoriza\xE7\xE3o usando o exemplo de um pr\xE9dio com portaria e chaves de cada apartamento."',
        conteudo: `
          <h2>Quem \xE9 voc\xEA e o que voc\xEA pode fazer</h2>
          <p>S\xE3o duas perguntas diferentes, e confundir as duas \xE9 a origem de muitas falhas de seguran\xE7a:</p>
          <ul>
          <li><strong>Autentica\xE7\xE3o:</strong> provar quem voc\xEA \xE9 (e-mail e senha, login com Google, c\xF3digo no celular).</li>
          <li><strong>Autoriza\xE7\xE3o:</strong> decidir o que essa pessoa pode ver e fazer depois de entrar.</li>
          </ul>
          <p>Pense num pr\xE9dio: a portaria confere seu documento (autentica\xE7\xE3o), mas \xE9 a sua chave que decide em qual apartamento voc\xEA entra (autoriza\xE7\xE3o).</p>
          <h3>Por que n\xE3o fazer o seu pr\xF3prio login</h3>
          <p>Guardar senhas com seguran\xE7a, recuperar conta, bloquear tentativas repetidas: tudo isso j\xE1 est\xE1 resolvido em servi\xE7os como o Supabase Auth. Pe\xE7a \xE0 IA para usar o servi\xE7o, n\xE3o para reinventar.</p>
        `
      },
      {
        id: "4-5",
        titulo: "Login com email e senha no Supabase",
        aiTip: 'Pe\xE7a \xE0 IA: "No meu app Angular com Supabase, crie um servi\xE7o de autentica\xE7\xE3o com cadastro, login, logout e um signal com o usu\xE1rio atual. Mostre tamb\xE9m como tratar o erro de senha errada com uma mensagem amig\xE1vel."',
        conteudo: `
          <h2>Cadastro e login em poucas linhas</h2>
          <p>O SDK do Supabase entrega o fluxo pronto. Cadastro e login ficam assim:</p>
          <pre><code>await supabase.auth.signUp({ email, password })
await supabase.auth.signInWithPassword({ email, password })
await supabase.auth.signOut()</code></pre>
          <p>O Supabase guarda a sess\xE3o no navegador e renova o acesso sozinho. Seu app s\xF3 precisa reagir quando o usu\xE1rio entra ou sai, com <code>onAuthStateChange</code>.</p>
          <h3>O que revisar no c\xF3digo que a IA gerar</h3>
          <ul>
          <li>Mensagens de erro claras, sem revelar se o e-mail existe (\u201Ce-mail ou senha incorretos\u201D).</li>
          <li>Confirma\xE7\xE3o de e-mail ligada no painel, para evitar contas falsas.</li>
          <li>Nenhuma chave secreta no front-end: s\xF3 a chave p\xFAblica (<em>anon</em>) vai para o navegador.</li>
          </ul>
        `
      },
      {
        id: "4-6",
        titulo: "OAuth: login com Google",
        aiTip: 'Pe\xE7a \xE0 IA: "Me guie passo a passo para ativar o login com Google no Supabase: o que configurar no Google Cloud, quais URLs de redirecionamento usar em desenvolvimento e em produ\xE7\xE3o."',
        conteudo: `
          <h2>Entrar com a conta que a pessoa j\xE1 tem</h2>
          <p>OAuth \xE9 o protocolo por tr\xE1s do bot\xE3o \u201CEntrar com Google\u201D. Seu app nunca v\xEA a senha: o Google confirma quem \xE9 a pessoa e devolve um comprovante.</p>
          <pre><code>await supabase.auth.signInWithOAuth({ provider: 'google' })</code></pre>
          <p>A linha de c\xF3digo \xE9 a parte f\xE1cil. O trabalho est\xE1 na configura\xE7\xE3o:</p>
          <ol>
          <li>Criar as credenciais OAuth no Google Cloud.</li>
          <li>Colar o ID e o segredo no painel do Supabase (o segredo fica l\xE1, nunca no front-end).</li>
          <li>Cadastrar as URLs de retorno: a de desenvolvimento (<code>localhost</code>) e a do dom\xEDnio publicado.</li>
          </ol>
          <p>Quando o login com Google \u201Cn\xE3o volta para o site\u201D, quase sempre \xE9 a URL de retorno faltando. Diga isso \xE0 IA junto com a mensagem de erro.</p>
        `
      },
      {
        id: "4-7",
        titulo: "Row Level Security (RLS) \u2014 protegendo dados",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o conceito de Row Level Security (RLS) no Supabase e como ele pode ser usado para garantir que um usu\xE1rio s\xF3 acesse seus pr\xF3prios dados."',
        conteudo: `
          <h2>Seguran\xE7a por Design</h2>
          <p>RLS \xE9 como dizer ao banco de dados: <span class="highlight">"S\xF3 deixe o Marcos ver os dados que pertencem ao Marcos"</span>.</p>
          <p>\xC9 a camada final de prote\xE7\xE3o que garante que um usu\xE1rio n\xE3o apague o progresso do outro por acidente.</p>
        `
      },
      {
        id: "4-8",
        titulo: "O que \xE9 uma API e como consumir",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o que \xE9 uma API REST usando a analogia de um gar\xE7om, e depois mostre como buscar dados de uma API p\xFAblica no Angular com httpResource, tratando carregamento e erro."',
        conteudo: `
          <h2>O gar\xE7om entre dois sistemas</h2>
          <p>Uma API \xE9 um card\xE1pio de pedidos que um sistema aceita. Voc\xEA faz um pedido num endere\xE7o (a URL), com um verbo (GET para ler, POST para criar), e recebe a resposta, quase sempre em JSON.</p>
          <pre><code>GET https://api.exemplo.com/videos?busca=angular
\u2192 [{ "id": 1, "titulo": "Signals na pr\xE1tica" }, ...]</code></pre>
          <h3>Ler a documenta\xE7\xE3o antes de pedir \xE0 IA</h3>
          <p>Cole na conversa o trecho da documenta\xE7\xE3o da API: endere\xE7o, par\xE2metros e um exemplo de resposta. Sem isso, a IA inventa campos que n\xE3o existem.</p>
          <h3>Toda chamada tem tr\xEAs estados</h3>
          <p>Carregando, deu certo, deu erro. No Angular moderno, o <code>httpResource</code> j\xE1 entrega os tr\xEAs como signals. Este site usa exatamente isso para carregar o gloss\xE1rio.</p>
        `
      },
      {
        id: "4-9",
        titulo: "E-mails transacionais com Resend",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie uma fun\xE7\xE3o de servidor (Supabase Edge Function) que envia um e-mail de boas-vindas pelo Resend quando um usu\xE1rio se cadastra. A chave da API deve vir de uma vari\xE1vel de ambiente."',
        conteudo: `
          <h2>O e-mail que o sistema manda sozinho</h2>
          <p>Transacional \xE9 o e-mail disparado por uma a\xE7\xE3o: boas-vindas, recibo, redefini\xE7\xE3o de senha. N\xE3o \xE9 newsletter. O Resend envia por API:</p>
          <pre><code>await resend.emails.send({
  from: 'TubeAI &lt;oi@seudominio.com.br&gt;',
  to: usuario.email,
  subject: 'Bem-vindo ao TubeAI',
  html: '&lt;p&gt;Sua conta est\xE1 pronta.&lt;/p&gt;',
})</code></pre>
          <h3>Duas regras de ouro</h3>
          <ul>
          <li>O envio roda no <strong>servidor</strong> (uma fun\xE7\xE3o), nunca no navegador: a chave da API \xE9 secreta.</li>
          <li>Verifique o seu dom\xEDnio no Resend (registros DNS). Sem isso, seus e-mails caem no spam.</li>
          </ul>
        `
      },
      {
        id: "4-10",
        titulo: "Conectando front-end ao Supabase",
        aiTip: 'Pe\xE7a \xE0 IA: "Gere um exemplo de c\xF3digo Angular usando o SDK do Supabase para buscar dados de uma tabela `aulas`."',
        conteudo: `
          <h2>O Aperto de M\xE3os</h2>
          <p>Usaremos o SDK do Supabase. A l\xF3gica \xE9: voc\xEA inicializa o cliente com sua URL e Chave P\xFAblica, e a IA escreve as fun\xE7\xF5es de <code>select()</code> e <code>insert()</code> para voc\xEA.</p>
          <pre><code>const { data, error } = await supabase.from('aulas').select('*')</code></pre>
        `
      },
      {
        id: "4-11",
        titulo: "Tratamento de erros e estados de carregamento",
        aiTip: 'Pe\xE7a \xE0 IA: "Revise este componente e liste todos os estados que ele n\xE3o trata: carregando, vazio, erro de rede, sem permiss\xE3o. Depois implemente cada um com uma mensagem \xFAtil para o usu\xE1rio."',
        conteudo: `
          <h2>O caminho feliz \xE9 s\xF3 um dos caminhos</h2>
          <p>A IA costuma escrever o c\xF3digo para quando tudo d\xE1 certo. Na vida real, a internet cai, a lista vem vazia e o login expira. Para cada tela, pergunte:</p>
          <ul>
          <li><strong>Carregando:</strong> o que a pessoa v\xEA enquanto espera? Um esqueleto da tela \xE9 melhor que uma p\xE1gina em branco.</li>
          <li><strong>Vazio:</strong> \u201CVoc\xEA ainda n\xE3o tem v\xEDdeos. Que tal adicionar o primeiro?\u201D \xE9 melhor que nada.</li>
          <li><strong>Erro:</strong> diga o que aconteceu e o que fazer (\u201CSem conex\xE3o. Tentar de novo\u201D).</li>
          </ul>
          <h3>Guardar o \xFAltimo resultado</h3>
          <p>Um truque usado no OPI-RJ: guardar a \xFAltima resposta da API no navegador. Se o servidor estiver fora do ar, o site mostra os dados salvos com um aviso, em vez de uma tela de erro.</p>
        `
      },
      {
        id: "4-12",
        titulo: "Finalizando o TubeAI",
        aiTip: 'Pe\xE7a \xE0 IA: "Fa\xE7a uma revis\xE3o final do meu projeto TubeAI como se fosse um revisor exigente: seguran\xE7a (RLS, chaves expostas), estados de erro, acessibilidade e textos da interface. Liste os problemas por prioridade."',
        conteudo: `
          <h2>Checklist antes de chamar de pronto</h2>
          <ul>
          <li><strong>Seguran\xE7a:</strong> RLS ligado em todas as tabelas; nenhuma chave secreta no front-end.</li>
          <li><strong>Login:</strong> cadastro, login, logout e recupera\xE7\xE3o de senha testados com uma conta nova.</li>
          <li><strong>Estados:</strong> carregando, vazio e erro em cada tela.</li>
          <li><strong>Celular:</strong> o fluxo principal funciona com uma m\xE3o, numa tela pequena.</li>
          <li><strong>Revis\xE3o:</strong> pe\xE7a \xE0 IA uma revis\xE3o cr\xEDtica do projeto inteiro e corrija o que for grave.</li>
          </ul>
          <p>Publicar algo imperfeito \xE9 normal. Publicar algo inseguro n\xE3o \xE9. Com este checklist voc\xEA fecha o primeiro projeto completo: front-end, banco, login e API.</p>
        `
      }
    ]
  },
  {
    id: "5",
    titulo: "Construindo um CRM de Vendas",
    descricao: "Construa uma aplica\xE7\xE3o completa para gerenciar vendas, do banco de dados aos pagamentos.",
    projeto: "VibeCRM",
    aulas: [
      {
        id: "5-1",
        titulo: "O que \xE9 um CRM e para que serve",
        aiTip: 'Pe\xE7a \xE0 IA: "Liste as 5 fun\xE7\xF5es essenciais de um CRM para uma pequena empresa de servi\xE7os e, para cada uma, a tela e a tabela de banco que ela exige."',
        conteudo: `
          <h2>A mem\xF3ria comercial da empresa</h2>
          <p>CRM (gest\xE3o do relacionamento com clientes) \xE9 o sistema que responde: quem s\xE3o meus clientes, em que etapa da venda cada um est\xE1 e o que preciso fazer hoje. Sem ele, isso vive em planilhas soltas e na cabe\xE7a de algu\xE9m.</p>
          <p>O <strong>VibeCRM</strong>, projeto deste m\xF3dulo, ter\xE1 o essencial:</p>
          <ul>
          <li>Cadastro de clientes e contatos.</li>
          <li>Oportunidades num funil (novo, em conversa, proposta, fechado).</li>
          <li>Busca e filtros.</li>
          <li>Automa\xE7\xF5es (avisos e e-mails) e cobran\xE7a com Stripe.</li>
          <li>Um painel com os n\xFAmeros que importam.</li>
          </ul>
          <p>Comece pequeno: um CRM que a equipe usa todo dia vale mais que um completo que ningu\xE9m abre.</p>
        `
      },
      {
        id: "5-2",
        titulo: "Planejando o banco de dados do CRM",
        aiTip: 'Pe\xE7a \xE0 IA: "Modele o banco de dados de um CRM simples no PostgreSQL (Supabase) com clientes, oportunidades e atividades. Explique cada relacionamento e gere o SQL com chaves estrangeiras e as pol\xEDticas de RLS."',
        conteudo: `
          <h2>Tabelas antes de telas</h2>
          <p>O banco \xE9 a parte mais dif\xEDcil de mudar depois. Vale gastar um tempo aqui. Tr\xEAs tabelas resolvem o come\xE7o:</p>
          <ul>
          <li><code>clientes</code>: nome, e-mail, telefone, empresa, dono (quem cuida do cliente).</li>
          <li><code>oportunidades</code>: cliente, t\xEDtulo, valor, etapa do funil, data prevista.</li>
          <li><code>atividades</code>: o hist\xF3rico (liga\xE7\xE3o, reuni\xE3o, e-mail), ligado a um cliente.</li>
          </ul>
          <p>Um cliente tem v\xE1rias oportunidades e v\xE1rias atividades: \xE9 a rela\xE7\xE3o \u201Cum para muitos\u201D, feita com uma coluna <code>cliente_id</code> nas tabelas filhas.</p>
          <h3>Pe\xE7a o diagrama</h3>
          <p>Antes de rodar o SQL, pe\xE7a \xE0 IA um diagrama em texto das tabelas e rela\xE7\xF5es. Ler o desenho \xE9 mais f\xE1cil que ler o c\xF3digo, e \xE9 ali que voc\xEA percebe o que falta.</p>
        `
      },
      {
        id: "5-3",
        titulo: "CRUD completo: Create, Read, Update, Delete",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um servi\xE7o Angular para a tabela clientes do Supabase com as quatro opera\xE7\xF5es do CRUD, usando signals para a lista e tratando erros de cada opera\xE7\xE3o."',
        conteudo: `
          <h2>As quatro opera\xE7\xF5es de qualquer sistema</h2>
          <p>Quase todo sistema de gest\xE3o \xE9 feito de CRUD: criar, ler, atualizar e apagar registros. Com o Supabase, cada uma \xE9 uma linha:</p>
          <pre><code>await supabase.from('clientes').insert({ nome, email })
await supabase.from('clientes').select('*').order('nome')
await supabase.from('clientes').update({ telefone }).eq('id', id)
await supabase.from('clientes').delete().eq('id', id)</code></pre>
          <p>Repare no <code>.eq('id', id)</code> do update e do delete: sem ele, a opera\xE7\xE3o valeria para a tabela inteira. Esse \xE9 o tipo de detalhe que voc\xEA precisa conferir no c\xF3digo gerado.</p>
          <h3>Apagar de verdade?</h3>
          <p>Em CRM, raramente. Prefira marcar como arquivado (uma coluna <code>arquivado_em</code>). Assim ningu\xE9m perde hist\xF3rico por um clique errado.</p>
        `
      },
      {
        id: "5-4",
        titulo: "Interface de listagem de clientes",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie a tela de lista de clientes do VibeCRM: tabela no computador, cart\xF5es no celular, com estado vazio, carregando e erro. Use HTML sem\xE2ntico e garanta navega\xE7\xE3o por teclado."',
        conteudo: `
          <h2>A tela que a equipe mais vai abrir</h2>
          <p>A lista de clientes \xE9 a porta de entrada do CRM. No computador, uma tabela com as colunas mais \xFAteis. No celular, cart\xF5es, porque tabela larga n\xE3o cabe numa tela pequena.</p>
          <ul>
          <li>Use <code>&lt;table&gt;</code> de verdade para dados tabulares: leitores de tela entendem linhas e colunas.</li>
          <li>Mostre o essencial (nome, empresa, etapa, \xFAltima atividade) e deixe o resto para a p\xE1gina do cliente.</li>
          <li>Pagina\xE7\xE3o ou rolagem infinita a partir de algumas centenas de registros.</li>
          </ul>
          <p>Pe\xE7a \xE0 IA as duas vers\xF5es (tabela e cart\xF5es) no mesmo componente, alternando por CSS conforme a largura da tela.</p>
        `
      },
      {
        id: "5-5",
        titulo: "Formul\xE1rio de cadastro e edi\xE7\xE3o",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um formul\xE1rio reativo em Angular para cadastrar e editar clientes, reaproveitando o mesmo componente. Inclua valida\xE7\xE3o de e-mail e telefone, mensagens de erro acess\xEDveis e bloqueio de envio duplo."',
        conteudo: `
          <h2>Um formul\xE1rio, dois usos</h2>
          <p>Cadastrar e editar s\xE3o quase a mesma tela: a diferen\xE7a \xE9 se o formul\xE1rio come\xE7a vazio ou preenchido. Pe\xE7a um componente s\xF3, que recebe o cliente opcionalmente.</p>
          <h3>O que separa um formul\xE1rio bom de um ruim</h3>
          <ul>
          <li>Cada campo com <code>&lt;label&gt;</code> de verdade, n\xE3o s\xF3 placeholder.</li>
          <li>Erros ao lado do campo, em texto, ligados por <code>aria-describedby</code>.</li>
          <li>Bot\xE3o desabilitado enquanto salva, para evitar cadastro duplicado.</li>
          <li>Valida\xE7\xE3o no front para ajudar a pessoa e no banco para garantir (colunas obrigat\xF3rias, e-mail \xFAnico).</li>
          </ul>
        `
      },
      {
        id: "5-6",
        titulo: "Filtros e busca",
        aiTip: 'Pe\xE7a \xE0 IA: "Adicione \xE0 lista de clientes uma busca por nome ou e-mail que ignora acentos, um filtro por etapa do funil, e guarde os filtros na URL para o link poder ser compartilhado."',
        conteudo: `
          <h2>Achar um cliente em dois segundos</h2>
          <p>Com poucos registros, filtre no navegador. Com milhares, filtre no banco (<code>.ilike('nome', '%termo%')</code> no Supabase) para n\xE3o baixar tudo.</p>
          <h3>Dois detalhes que fazem diferen\xE7a</h3>
          <ul>
          <li><strong>Ignorar acentos:</strong> quem procura \u201Cjoao\u201D precisa achar \u201CJo\xE3o\u201D. Este site faz isso no gloss\xE1rio e na busca (Ctrl+K).</li>
          <li><strong>Filtros na URL:</strong> <code>/clientes?etapa=proposta</code> vira um link que d\xE1 para mandar a um colega, e o bot\xE3o voltar do navegador continua funcionando.</li>
          </ul>
        `
      },
      {
        id: "5-7",
        titulo: "O que \xE9 automa\xE7\xE3o e para que serve",
        aiTip: 'Pe\xE7a \xE0 IA: "Liste 5 tarefas repetitivas de uma equipe de vendas que podem ser automatizadas num CRM, indicando o gatilho e a a\xE7\xE3o de cada uma."',
        conteudo: `
          <h2>Gatilho e a\xE7\xE3o</h2>
          <p>Toda automa\xE7\xE3o tem a mesma forma: <span class="highlight">quando acontecer X, fa\xE7a Y</span>.</p>
          <ul>
          <li>Quando uma oportunidade vira \u201Cproposta\u201D, criar uma tarefa de follow-up para daqui a 3 dias.</li>
          <li>Quando um cliente novo \xE9 cadastrado, enviar um e-mail de boas-vindas.</li>
          <li>Toda segunda de manh\xE3, mandar ao time o resumo do funil.</li>
          </ul>
          <p>O \xFAltimo exemplo \xE9 um gatilho de hor\xE1rio, n\xE3o de evento. Os dois tipos existem e s\xE3o \xFAteis.</p>
          <p>Automa\xE7\xE3o boa \xE9 aquela que algu\xE9m faria \xE0 m\xE3o, toda vez, do mesmo jeito. Se exige julgamento, deixe com a pessoa.</p>
        `
      },
      {
        id: "5-8",
        titulo: "Introdu\xE7\xE3o ao Make",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique como funciona um cen\xE1rio no Make (gatilho, m\xF3dulos, filtros) e desenhe em texto um cen\xE1rio que recebe um webhook do meu CRM e envia uma mensagem para o Slack."',
        conteudo: `
          <h2>Automa\xE7\xE3o de arrastar e soltar</h2>
          <p>O Make (antigo Integromat) liga servi\xE7os sem c\xF3digo. Voc\xEA monta um <strong>cen\xE1rio</strong>: um gatilho seguido de m\xF3dulos, cada um fazendo uma a\xE7\xE3o em algum servi\xE7o.</p>
          <ul>
          <li><strong>Gatilho:</strong> um webhook do seu sistema, uma linha nova numa planilha, um hor\xE1rio.</li>
          <li><strong>M\xF3dulos:</strong> enviar e-mail, criar card, gravar no banco, chamar uma API.</li>
          <li><strong>Filtros:</strong> s\xF3 seguir se a condi\xE7\xE3o for verdadeira (valor acima de R$ 5 mil, por exemplo).</li>
          </ul>
          <p>Quando usar o Make e quando escrever c\xF3digo? Make para integrar servi\xE7os prontos rapidamente; c\xF3digo quando a regra \xE9 complexa ou o volume \xE9 alto.</p>
        `
      },
      {
        id: "5-9",
        titulo: "Criando automa\xE7\xF5es com Make",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva o trecho de c\xF3digo Angular/Supabase que envia um webhook para o Make quando uma oportunidade muda de etapa, com os dados m\xEDnimos necess\xE1rios e sem dados sens\xEDveis."',
        conteudo: `
          <h2>Do evento no CRM \xE0 mensagem no celular</h2>
          <ol>
          <li>No Make, crie um cen\xE1rio com o gatilho <strong>Webhook</strong>. Ele gera uma URL.</li>
          <li>No VibeCRM, quando uma oportunidade muda de etapa, envie um POST para essa URL com o essencial: cliente, etapa, valor.</li>
          <li>No Make, adicione o m\xF3dulo de destino (e-mail, Slack, WhatsApp) e monte a mensagem com os campos recebidos.</li>
          </ol>
          <h3>Cuidado com o que voc\xEA envia</h3>
          <p>Mande s\xF3 o necess\xE1rio. CPF, endere\xE7o e telefone n\xE3o precisam passar por um servi\xE7o de automa\xE7\xE3o para avisar que uma proposta foi enviada. Isso \xE9 LGPD na pr\xE1tica.</p>
        `
      },
      {
        id: "5-10",
        titulo: "O que \xE9 Stripe e como funciona pagamento online",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o fluxo de um pagamento com Stripe Checkout, do clique no bot\xE3o at\xE9 o meu sistema saber que o pagamento foi aprovado, destacando o papel do webhook."',
        conteudo: `
          <h2>Voc\xEA nunca toca no cart\xE3o</h2>
          <p>O Stripe processa o pagamento e cuida da parte perigosa: os dados do cart\xE3o nunca passam pelo seu servidor. O fluxo mais simples \xE9 o <strong>Checkout</strong>:</p>
          <ol>
          <li>Seu servidor cria uma sess\xE3o de pagamento e recebe um link.</li>
          <li>A pessoa paga na p\xE1gina do Stripe.</li>
          <li>O Stripe avisa seu sistema por <strong>webhook</strong> que o pagamento foi aprovado.</li>
          </ol>
          <p>O passo 3 \xE9 o que vale. A p\xE1gina de \u201Cobrigado\u201D pode ser aberta por qualquer um; o webhook assinado pelo Stripe, n\xE3o. Libere o acesso s\xF3 quando o webhook chegar.</p>
        `
      },
      {
        id: "5-11",
        titulo: "Integrando Stripe ao projeto",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie uma Supabase Edge Function que recebe o webhook do Stripe, valida a assinatura com o segredo do webhook e marca a fatura como paga no banco. Explique como testar com a Stripe CLI."',
        conteudo: `
          <h2>Do bot\xE3o ao banco</h2>
          <p>No VibeCRM, cada proposta aceita gera uma cobran\xE7a. A integra\xE7\xE3o tem duas fun\xE7\xF5es de servidor:</p>
          <ul>
          <li><strong>Criar o checkout:</strong> recebe o id da proposta, cria a sess\xE3o no Stripe e devolve o link.</li>
          <li><strong>Receber o webhook:</strong> confere a assinatura e atualiza o banco.</li>
          </ul>
          <pre><code>const evento = stripe.webhooks.constructEvent(corpo, assinatura, segredo)
if (evento.type === 'checkout.session.completed') {
  // marcar a proposta como paga
}</code></pre>
          <p>Use sempre o <strong>modo de teste</strong> do Stripe, com cart\xF5es de teste, at\xE9 tudo funcionar. A Stripe CLI repassa webhooks para a sua m\xE1quina durante o desenvolvimento.</p>
        `
      },
      {
        id: "5-12",
        titulo: "Dashboard com m\xE9tricas",
        aiTip: 'Pe\xE7a \xE0 IA: "Sugira os 4 indicadores mais \xFAteis para o painel de um CRM pequeno, a consulta SQL de cada um e o tipo de gr\xE1fico mais adequado, justificando a escolha."',
        conteudo: `
          <h2>Poucos n\xFAmeros, bem escolhidos</h2>
          <p>Um painel n\xE3o \xE9 para impressionar; \xE9 para decidir. Quatro indicadores bastam para come\xE7ar:</p>
          <ul>
          <li><strong>Funil:</strong> quantas oportunidades em cada etapa (barras horizontais).</li>
          <li><strong>Valor em negocia\xE7\xE3o:</strong> soma das oportunidades abertas (um n\xFAmero grande).</li>
          <li><strong>Taxa de convers\xE3o:</strong> fechadas \xF7 criadas no m\xEAs.</li>
          <li><strong>Atividades da semana:</strong> por pessoa da equipe.</li>
          </ul>
          <p>Calcule no banco (uma <em>view</em> ou fun\xE7\xE3o SQL) e n\xE3o no navegador. E n\xE3o dependa s\xF3 de cor: escreva o valor ao lado de cada barra, para quem n\xE3o distingue as cores.</p>
        `
      },
      {
        id: "5-13",
        titulo: "Finalizando o CRM",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva um roteiro de teste manual do VibeCRM, do cadastro de um cliente at\xE9 o pagamento de uma proposta, com o resultado esperado em cada passo."',
        conteudo: `
          <h2>Teste o caminho inteiro, como um usu\xE1rio</h2>
          <p>Antes de mostrar o VibeCRM a algu\xE9m, percorra o fluxo completo com uma conta nova:</p>
          <ol>
          <li>Cadastrar um cliente e uma oportunidade.</li>
          <li>Mover a oportunidade pelo funil e conferir a automa\xE7\xE3o disparando.</li>
          <li>Gerar a cobran\xE7a, pagar com cart\xE3o de teste e ver o status mudar sozinho.</li>
          <li>Conferir o painel refletindo tudo isso.</li>
          </ol>
          <p>Pe\xE7a \xE0 IA para transformar esse roteiro em testes autom\xE1ticos aos poucos. O que hoje \xE9 teste manual vira, amanh\xE3, a rede de seguran\xE7a que roda a cada mudan\xE7a.</p>
        `
      }
    ]
  },
  {
    id: "6",
    titulo: "Back-end Sem C\xF3digo e Seguran\xE7a",
    descricao: "T\xE9cnicas avan\xE7adas de infraestrutura e automa\xE7\xF5es backend visuais.",
    projeto: "TubeAI Completo",
    aulas: [
      {
        id: "6-1",
        titulo: "O que \xE9 um Back-end visual e quando usar",
        conteudo: `
          <h2>Backend sem C\xF3digo: Poder e Agilidade</h2>
          <p>Back-end visual (ou No-Code Backend) refere-se a plataformas que permitem construir a l\xF3gica de servidor, APIs e integra\xE7\xF5es sem escrever c\xF3digo. Ferramentas como Supabase (com suas fun\xE7\xF5es e RLS) e Make (para automa\xE7\xF5es) se encaixam aqui.</p>
          <p>Use quando precisar de agilidade, prototipagem r\xE1pida ou quando sua equipe n\xE3o tem especialistas em backend tradicional. A IA pode te ajudar a escolher a ferramenta certa e a modelar a arquitetura.</p>
        `
      },
      {
        id: "6-2",
        titulo: "Configurando o ambiente local",
        conteudo: `
          <h2>Desenvolvimento Local com No-Code</h2>
          <p>Mesmo com backends sem c\xF3digo, \xE9 importante ter um ambiente de desenvolvimento local. O Supabase, por exemplo, oferece uma CLI para rodar um ambiente local id\xEAntico ao da nuvem.</p>
          <p>Pe\xE7a \xE0 IA para te guiar na configura\xE7\xE3o:</p>
          <blockquote>
            "Me ajude a configurar o ambiente local do Supabase para meu projeto Angular, incluindo a inicializa\xE7\xE3o do banco de dados e a autentica\xE7\xE3o."
          </blockquote>
        `
      },
      {
        id: "6-3",
        titulo: "Integra\xE7\xE3o com reposit\xF3rio",
        conteudo: `
          <h2>Controle de Vers\xE3o para o Backend</h2>
          <p>Mesmo sem c\xF3digo, a configura\xE7\xE3o do seu backend visual deve ser versionada. O Supabase permite integrar seu projeto com um reposit\xF3rio GitHub, aplicando migra\xE7\xF5es de banco de dados automaticamente.</p>
          <p>A IA pode te auxiliar a configurar essa integra\xE7\xE3o e a criar um fluxo de CI/CD para o backend.</p>
        `
      },
      {
        id: "6-4",
        titulo: "O que s\xE3o Edge Functions",
        conteudo: `
          <h2>L\xF3gica Pr\xF3xima ao Usu\xE1rio</h2>
          <p>Edge Functions (ou Serverless Functions na Edge) s\xE3o fun\xE7\xF5es de c\xF3digo que rodam em servidores distribu\xEDdos globalmente, pr\xF3ximos aos usu\xE1rios. Isso reduz a lat\xEAncia e melhora a performance. O Supabase e a Vercel oferecem suporte a Edge Functions.</p>
          <p>Use a IA para gerar a l\xF3gica dessas fun\xE7\xF5es:</p>
          <blockquote>
            "Crie uma Edge Function no Supabase que valide um webhook de pagamento do Stripe antes de processar a transa\xE7\xE3o."
          </blockquote>
        `
      },
      {
        id: "6-5",
        titulo: "Protegendo webhooks",
        conteudo: `
          <h2>Seguran\xE7a em Integra\xE7\xF5es</h2>
          <p>Webhooks s\xE3o chamadas HTTP autom\xE1ticas entre sistemas. \xC9 crucial proteg\xEA-los para evitar acessos n\xE3o autorizados. A IA pode te ajudar a implementar valida\xE7\xE3o de assinaturas e segredos.</p>
          <blockquote>
            "Como posso validar a assinatura de um webhook do Stripe em uma Edge Function do Supabase para garantir que a requisi\xE7\xE3o \xE9 leg\xEDtima?"
          </blockquote>
        `
      },
      {
        id: "6-6",
        titulo: "Vari\xE1veis de ambiente seguras",
        conteudo: `
          <h2>Protegendo Suas Chaves</h2>
          <p>Vari\xE1veis de ambiente s\xE3o usadas para armazenar informa\xE7\xF5es sens\xEDveis (chaves de API, segredos de banco de dados) fora do c\xF3digo-fonte. Plataformas como Supabase e Vercel oferecem gerenciamento seguro dessas vari\xE1veis.</p>
          <p>A IA pode te lembrar de quais vari\xE1veis configurar e como acess\xE1-las no seu c\xF3digo ou nas suas fun\xE7\xF5es serverless.</p>
        `
      },
      {
        id: "6-7",
        titulo: "Logs e monitoramento",
        conteudo: `
          <h2>Observando Sua Aplica\xE7\xE3o</h2>
          <p>Logs e monitoramento s\xE3o essenciais para entender o comportamento da sua aplica\xE7\xE3o, identificar erros e gargalos. As plataformas de backend visual oferecem dashboards e ferramentas para isso.</p>
          <p>Pe\xE7a \xE0 IA para te ajudar a interpretar logs ou a configurar alertas:</p>
          <blockquote>
            "Analise os logs da minha Edge Function no Supabase e me diga se h\xE1 algum erro recorrente ou pico de requisi\xE7\xF5es."
          </blockquote>
        `
      },
      {
        id: "6-8",
        titulo: "Testando automa\xE7\xF5es localmente",
        conteudo: `
          <h2>Garantindo a Qualidade</h2>
          <p>Testar automa\xE7\xF5es e fun\xE7\xF5es serverless localmente \xE9 fundamental antes de fazer o deploy. O Supabase CLI permite invocar fun\xE7\xF5es localmente, e o Make oferece ferramentas para testar cen\xE1rios.</p>
          <p>A IA pode te guiar na cria\xE7\xE3o de testes unit\xE1rios ou de integra\xE7\xE3o para suas fun\xE7\xF5es backend.</p>
        `
      },
      {
        id: "6-9",
        titulo: "Deploy de infraestrutura backend",
        conteudo: `
          <h2>Colocando o Backend em Produ\xE7\xE3o</h2>
          <p>O deploy de infraestrutura backend visual geralmente \xE9 automatizado. Com o Supabase, por exemplo, as migra\xE7\xF5es de banco de dados s\xE3o aplicadas automaticamente a partir do seu reposit\xF3rio Git.</p>
          <p>A IA pode te ajudar a revisar o processo de deploy e a garantir que tudo est\xE1 configurado corretamente para produ\xE7\xE3o.</p>
        `
      }
    ]
  },
  {
    id: "7",
    titulo: "Construindo um SaaS de Assinatura",
    descricao: "O processo passo-a-passo para montar seu produto digital com receita recorrente.",
    projeto: "TubeAI SaaS",
    aulas: [
      {
        id: "7-1",
        titulo: "O que \xE9 SaaS e modelos de neg\xF3cio",
        conteudo: `
          <h2>Software as a Service: O Modelo do Futuro</h2>
          <p>SaaS (Software as a Service) \xE9 um modelo de neg\xF3cio onde o software \xE9 licenciado por assinatura e hospedado centralizadamente. \xC9 o modelo por tr\xE1s de ferramentas como Netflix, Spotify e, claro, o pr\xF3prio Supabase e Vercel.</p>
          <p>No Vibe Coding, voc\xEA aprender\xE1 a construir seu pr\xF3prio SaaS, focando na l\xF3gica de neg\xF3cio e deixando a IA cuidar dos detalhes de implementa\xE7\xE3o.</p>
        `
      },
      {
        id: "7-2",
        titulo: "Plano freemium vs pago",
        conteudo: `
          <h2>Estrat\xE9gias de Monetiza\xE7\xE3o</h2>
          <p>Decidir entre um plano freemium (vers\xE3o gratuita com funcionalidades limitadas) ou pago (todas as funcionalidades desde o in\xEDcio) \xE9 crucial. A IA pode te ajudar a modelar o banco de dados para suportar diferentes planos e a l\xF3gica de acesso.</p>
          <blockquote>
            "Como devo estruturar meu banco de dados para suportar planos 'free' e 'premium', e como a IA pode me ajudar a aplicar restri\xE7\xF5es de funcionalidade com base no plano do usu\xE1rio?"
          </blockquote>
        `
      },
      {
        id: "7-3",
        titulo: "Pagamento recorrente",
        conteudo: `
          <h2>IA + Stripe Checkout: A Combina\xE7\xE3o Vencedora</h2>
          <p>Em vez de criar formul\xE1rios de cart\xE3o complexos, instrua a IA a implementar o <strong>Stripe Checkout Hosted</strong>. Isso delega a seguran\xE7a PCI para o Stripe e simplifica seu c\xF3digo para um simples redirecionamento.</p>
          <blockquote>
            "Crie uma Edge Function no Supabase que gere uma sess\xE3o de Checkout do Stripe para uma assinatura mensal de R$ 49,90 e retorne a URL para o meu front-end Angular."
          </blockquote>
        `
      },
      {
        id: "7-4",
        titulo: "Portal de assinaturas",
        conteudo: `
          <h2>Stripe Customer Portal</h2>
          <p>N\xE3o pe\xE7a para a IA programar uma p\xE1gina de "cancelar assinatura" ou "trocar cart\xE3o". Pe\xE7a para ela integrar o <strong>Billing Portal</strong> do Stripe.</p>
          <blockquote>
            "Gere um link para o Customer Portal do Stripe usando o ID do cliente salvo no Supabase, permitindo que o usu\xE1rio gerencie o plano de forma self-service."
          </blockquote>
        `
      },
      {
        id: "7-5",
        titulo: "Controle de acesso por plano",
        conteudo: `
          <h2>Funcionalidades Premium</h2>
          <p>Para diferenciar os planos, voc\xEA precisa controlar o acesso a funcionalidades espec\xEDficas. Use RLS no Supabase e l\xF3gica no front-end.</p>
          <blockquote>
            "Como posso usar RLS no Supabase e l\xF3gica condicional no Angular para restringir o acesso a funcionalidades premium apenas para usu\xE1rios com assinatura ativa?"
          </blockquote>
        `
      },
      {
        id: "7-6",
        titulo: "E-mails de cobran\xE7a e notifica\xE7\xE3o",
        conteudo: `
          <h2>Comunica\xE7\xE3o com Assinantes</h2>
          <p>E-mails autom\xE1ticos para cobran\xE7as, renova\xE7\xF5es, cancelamentos e notifica\xE7\xF5es s\xE3o essenciais. O Stripe pode enviar alguns, mas voc\xEA pode personalizar com a IA e servi\xE7os de email transacional.</p>
          <blockquote>
            "Gere prompts para criar templates de email transacionais para renova\xE7\xE3o de assinatura e falha de pagamento, usando um servi\xE7o como Resend."
          </blockquote>
        `
      },
      {
        id: "7-7",
        titulo: "Painel administrativo",
        conteudo: `
          <h2>Gerenciando Seu SaaS</h2>
          <p>Um painel administrativo permite que voc\xEA gerencie usu\xE1rios, assinaturas, pagamentos e m\xE9tricas. A IA pode te ajudar a construir esse painel com interfaces CRUD e dashboards.</p>
          <blockquote>
            "Crie um painel administrativo Angular que liste todos os usu\xE1rios, suas assinaturas e permita alterar o status da assinatura."
          </blockquote>
        `
      },
      {
        id: "7-8",
        titulo: "M\xE9tricas de neg\xF3cio (MRR, Churn)",
        conteudo: `
          <h2>Entendendo o Crescimento</h2>
          <p>M\xE9tricas como MRR (Monthly Recurring Revenue) e Churn (taxa de cancelamento) s\xE3o vitais para um SaaS. A IA pode te ajudar a calcular e visualizar essas m\xE9tricas.</p>
          <blockquote>
            "Como posso calcular o MRR e o Churn do meu SaaS usando os dados do Supabase e exibi-los em um dashboard Angular?"
          </blockquote>
        `
      },
      {
        id: "7-9",
        titulo: "Lan\xE7amento e divulga\xE7\xE3o",
        conteudo: `
          <h2>Colocando Seu SaaS no Mundo</h2>
          <p>O lan\xE7amento e a divulga\xE7\xE3o s\xE3o t\xE3o importantes quanto o desenvolvimento. A IA pode te ajudar a criar estrat\xE9gias de marketing, textos para landing pages e at\xE9 mesmo ideias para campanhas.</p>
          <blockquote>
            "Gere ideias para uma estrat\xE9gia de lan\xE7amento de um SaaS de edi\xE7\xE3o de v\xEDdeo com IA, incluindo canais de marketing e mensagens-chave."
          </blockquote>
        `
      }
    ]
  },
  {
    id: "8",
    titulo: "Fluxo Profissional: IA com Rede de Seguran\xE7a",
    descricao: "Como trabalhar com agentes em projetos reais: contexto, revis\xE3o, testes, CI, seguran\xE7a, acessibilidade e publica\xE7\xE3o. Tudo aplicado neste pr\xF3prio site.",
    projeto: "Este site",
    aulas: [
      {
        id: "8-1",
        titulo: "Contexto do projeto: CLAUDE.md e AGENTS.md",
        aiTip: 'Pe\xE7a \xE0 IA: "Leia este projeto e escreva um CLAUDE.md curto com: o que o projeto \xE9, comandos para rodar e testar, conven\xE7\xF5es de c\xF3digo que voc\xEA observou e o que nunca deve ser feito. M\xE1ximo de 40 linhas."',
        conteudo: `
          <h2>Pare de repetir as mesmas instru\xE7\xF5es</h2>
          <p>Toda conversa nova com um agente come\xE7a do zero. Se voc\xEA precisa dizer \u201Cuse signals\u201D, \u201Cn\xE3o instale bibliotecas\u201D e \u201Cos textos s\xE3o em portugu\xEAs\u201D toda vez, coloque isso num arquivo de instru\xE7\xF5es na raiz do projeto:</p>
          <ul>
          <li><code>CLAUDE.md</code>: lido automaticamente pelo Claude Code.</li>
          <li><code>AGENTS.md</code>: conven\xE7\xE3o aberta, lida por v\xE1rios agentes (Codex, Cursor, Antigravity e outros).</li>
          </ul>
          <h3>O que colocar</h3>
          <pre><code># Vibe Coding
Site educacional em Angular 22 (standalone, signals, sem zone.js).

## Comandos
npm start \xB7 npm test \xB7 npx ng build

## Regras
- Textos da interface em portugu\xEAs do Brasil.
- Conte\xFAdo das aulas fica em src/app/dados/curso.data.ts.
- N\xE3o adicionar depend\xEAncias sem perguntar.
- Toda mudan\xE7a visual precisa passar no contraste AA.</code></pre>
          <p>Curto e espec\xEDfico vence longo e gen\xE9rico. Quando o agente errar algo duas vezes, a corre\xE7\xE3o vira uma linha nesse arquivo. Este site tem o seu em <code>.claude/CLAUDE.md</code>.</p>
        `
      },
      {
        id: "8-2",
        titulo: "MCP: dando ferramentas novas para a IA",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique o que \xE9 o Model Context Protocol (MCP) com uma analogia simples e me mostre como configurar o servidor MCP do Angular CLI no VS Code e no Claude Code."',
        conteudo: `
          <h2>Uma porta USB para agentes</h2>
          <p>O <strong>MCP</strong> (Model Context Protocol) \xE9 um padr\xE3o aberto para conectar a IA a outros sistemas: documenta\xE7\xE3o oficial, banco de dados, GitHub, o navegador. Cada conex\xE3o \xE9 um \u201Cservidor MCP\u201D que oferece ferramentas ao agente.</p>
          <p>Exemplo real deste projeto: o Angular CLI tem um servidor MCP que d\xE1 ao agente acesso \xE0 documenta\xE7\xE3o e \xE0s boas pr\xE1ticas da vers\xE3o instalada. A configura\xE7\xE3o fica em <code>.vscode/mcp.json</code>:</p>
          <pre><code>{
  "servers": {
    "angular-cli": { "command": "npx", "args": ["-y", "@angular/cli", "mcp"] }
  }
}</code></pre>
          <p>Resultado: em vez de responder com o Angular que viu no treinamento (\xE0s vezes de anos atr\xE1s), o agente consulta o Angular que voc\xEA est\xE1 usando.</p>
          <h3>Cuidado com o que voc\xEA conecta</h3>
          <p>Um servidor MCP pode ler e escrever coisas em seu nome. Instale s\xF3 de fontes confi\xE1veis e d\xEA o m\xEDnimo de permiss\xE3o.</p>
        `
      },
      {
        id: "8-3",
        titulo: "Revisar antes de aceitar: diffs, commits e branches",
        aiTip: 'Pe\xE7a \xE0 IA: "Explique este diff linha por linha, apontando qualquer mudan\xE7a que n\xE3o tenha rela\xE7\xE3o com o que eu pedi."',
        conteudo: `
          <h2>O diff \xE9 onde voc\xEA trabalha</h2>
          <p>Quando o agente termina, a pergunta n\xE3o \xE9 \u201Cfuncionou?\u201D, \xE9 \u201Co que mudou?\u201D. O <em>diff</em> mostra cada linha adicionada e removida. Leia antes de aceitar.</p>
          <h3>H\xE1bitos que salvam projetos</h3>
          <ul>
          <li><strong>Branch por tarefa:</strong> experimente fora da <code>main</code>. Se n\xE3o prestar, descarte.</li>
          <li><strong>Commits pequenos:</strong> um assunto por commit, com mensagem que diz o porqu\xEA. Fica f\xE1cil desfazer s\xF3 a parte errada.</li>
          <li><strong>Desconfie do que voc\xEA n\xE3o pediu:</strong> arquivos alterados \u201Cde brinde\u201D, depend\xEAncias novas, testes apagados.</li>
          <li><strong>Pergunte:</strong> \u201Cpor que voc\xEA mudou esta linha?\u201D \xE9 um \xF3timo prompt.</li>
          </ul>
          <p>A IA acelera a escrita. A responsabilidade pelo que vai para produ\xE7\xE3o continua sendo sua.</p>
        `
      },
      {
        id: "8-4",
        titulo: "Testes como contrato",
        aiTip: 'Pe\xE7a \xE0 IA: "Escreva testes que funcionem como contrato dos meus dados: ids \xFAnicos, campos obrigat\xF3rios preenchidos e links v\xE1lidos. Os testes devem falhar com uma mensagem que diga exatamente o que corrigir."',
        conteudo: `
          <h2>Uma rede de seguran\xE7a que roda sozinha</h2>
          <p>Na OPI API, que serve dados p\xFAblicos para outro site, os testes n\xE3o verificam s\xF3 o c\xF3digo: verificam o <strong>contrato</strong>, ou seja, o formato que quem consome os dados espera. Se algu\xE9m quebrar o contrato, o teste falha antes de chegar em produ\xE7\xE3o.</p>
          <p>Este site faz o mesmo com o pr\xF3prio conte\xFAdo. O arquivo <code>curso.data.spec.ts</code> confere, a cada mudan\xE7a:</p>
          <ul>
          <li>Que n\xE3o h\xE1 duas aulas com o mesmo id.</li>
          <li>Que o id da aula combina com o m\xF3dulo (a aula 4-2 est\xE1 no m\xF3dulo 4).</li>
          <li>Que o HTML das aulas s\xF3 usa as tags permitidas.</li>
          <li>Que todo link de ferramenta usa HTTPS.</li>
          </ul>
          <p>Com testes assim, voc\xEA pode pedir \xE0 IA \u201Cadicione tr\xEAs aulas\u201D sem medo: se ela errar o formato, o teste avisa.</p>
        `
      },
      {
        id: "8-5",
        titulo: "CI e tarefas agendadas no GitHub Actions",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um workflow do GitHub Actions que roda build e testes a cada push e pull request de um projeto Angular, usando cache do npm. Explique cada linha."',
        conteudo: `
          <h2>O rob\xF4 que confere tudo a cada push</h2>
          <p>CI (integra\xE7\xE3o cont\xEDnua) \xE9 rodar build e testes automaticamente a cada mudan\xE7a. No GitHub, isso \xE9 um arquivo em <code>.github/workflows/</code>:</p>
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
          <h3>Tamb\xE9m d\xE1 para agendar</h3>
          <p>Com <code>schedule</code> e uma express\xE3o cron, o Actions vira um servidor gr\xE1tis que acorda sozinho. A OPI API coleta dados p\xFAblicos toda semana assim. Este site usa a mesma ideia para conferir, toda segunda, se os links da p\xE1gina de ferramentas ainda funcionam.</p>
        `
      },
      {
        id: "8-6",
        titulo: "Seguran\xE7a no front-end: CSP, cabe\xE7alhos e segredos",
        aiTip: 'Pe\xE7a \xE0 IA: "Revise a seguran\xE7a do meu site est\xE1tico: cabe\xE7alhos HTTP que faltam, chaves expostas no c\xF3digo do navegador e riscos de colocar HTML de terceiros na p\xE1gina. Sugira uma Content-Security-Policy compat\xEDvel com Google Fonts."',
        conteudo: `
          <h2>O navegador pode te proteger, se voc\xEA pedir</h2>
          <p>Cabe\xE7alhos de seguran\xE7a s\xE3o instru\xE7\xF5es que o servidor manda junto com a p\xE1gina. O mais importante \xE9 a <strong>Content-Security-Policy</strong> (CSP): a lista de onde scripts, estilos e fontes podem vir. Um script injetado de outro lugar simplesmente n\xE3o roda.</p>
          <pre><code>default-src 'self'; script-src 'self';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
font-src 'self' https://fonts.gstatic.com; frame-ancestors 'none'</code></pre>
          <p>Na Vercel, isso vai no <code>vercel.json</code>. Uma consequ\xEAncia: com <code>script-src 'self'</code>, nada de script inline no HTML. Por isso o tema deste site \xE9 aplicado por um arquivo (<code>preferencias.js</code>), n\xE3o por um trecho dentro do <code>index.html</code>.</p>
          <h3>Segredos</h3>
          <p>Tudo o que vai para o navegador \xE9 p\xFAblico, mesmo \u201Cescondido\u201D no c\xF3digo. Chaves secretas ficam em vari\xE1veis de ambiente do servidor. E cuidado com <em>prompt injection</em>: texto de terceiros (um e-mail, uma p\xE1gina) pode conter instru\xE7\xF5es disfar\xE7adas para o agente. Trate como dado, nunca como ordem.</p>
        `
      },
      {
        id: "8-7",
        titulo: "Acessibilidade n\xE3o \xE9 opcional",
        aiTip: 'Pe\xE7a \xE0 IA: "Audite esta p\xE1gina segundo a WCAG 2.1 n\xEDvel AA: contraste, navega\xE7\xE3o s\xF3 por teclado, foco vis\xEDvel, textos alternativos e r\xF3tulos de formul\xE1rio. Liste o problema, onde est\xE1 e como corrigir."',
        conteudo: `
          <h2>Feito para todo mundo usar</h2>
          <p>A IA gera interfaces bonitas que muitas vezes falham no b\xE1sico: texto cinza claro demais, bot\xE3o que n\xE3o funciona pelo teclado, campo sem r\xF3tulo. Pe\xE7a a auditoria explicitamente, toda vez.</p>
          <h3>O m\xEDnimo que todo projeto deve ter</h3>
          <ul>
          <li><strong>Contraste AA:</strong> 4,5:1 para texto normal. Este site documenta o contraste de cada cor em <code>docs/IDENTIDADE.md</code>.</li>
          <li><strong>Teclado:</strong> tudo funciona com Tab, Enter e Esc, com foco vis\xEDvel.</li>
          <li><strong>Link \u201Cpular para o conte\xFAdo\u201D</strong> no topo, para quem navega por teclado ou leitor de tela.</li>
          <li><strong>Movimento reduzido:</strong> quem pede menos anima\xE7\xE3o no sistema n\xE3o recebe anima\xE7\xE3o.</li>
          <li><strong>Prefer\xEAncias:</strong> tema claro e escuro, tamanho do texto e alto contraste (o bot\xE3o de acessibilidade no topo deste site veio da intranet e do OPI-RJ).</li>
          </ul>
          <p>Use elementos nativos sempre que poss\xEDvel: <code>&lt;button&gt;</code>, <code>&lt;dialog&gt;</code>, <code>&lt;label&gt;</code>. Eles j\xE1 v\xEAm acess\xEDveis de f\xE1brica.</p>
        `
      },
      {
        id: "8-8",
        titulo: "Publicando com cuidado: dom\xEDnio, pr\xE9vias e middleware",
        aiTip: 'Pe\xE7a \xE0 IA: "Crie um middleware da Vercel que detecta rob\xF4s de redes sociais pelo User-Agent e devolve um HTML com as meta tags Open Graph da p\xE1gina pedida, deixando as pessoas seguirem para o site normalmente."',
        conteudo: `
          <h2>O site no ar, do jeito certo</h2>
          <p>Publicar \xE9 mais que \u201Csubir os arquivos\u201D. Algumas coisas que este site faz e voc\xEA pode copiar:</p>
          <ul>
          <li><strong>Dom\xEDnio pr\xF3prio:</strong> um subdom\xEDnio para cada projeto (<code>vibecoding.os.eti.br</code>), apontado por DNS para a Vercel.</li>
          <li><strong>Pr\xE9via nas redes:</strong> as meta tags Open Graph definem t\xEDtulo, descri\xE7\xE3o e imagem do card no WhatsApp e no LinkedIn.</li>
          <li><strong>Pr\xE9via por p\xE1gina:</strong> rob\xF4s de redes sociais n\xE3o executam o Angular. Um middleware na Vercel (t\xE9cnica trazida do OPI-RJ) entrega a eles o t\xEDtulo e a descri\xE7\xE3o de cada aula.</li>
          <li><strong>Para o terminal:</strong> o mesmo middleware responde ao <code>curl</code> com a trilha do curso em texto.</li>
          </ul>
          <pre><code>curl vibecoding.os.eti.br</code></pre>
          <p>Depois de publicar, confira: abra o link no celular, compartilhe numa conversa e rode o Lighthouse. Publicar \xE9 o come\xE7o do cuidado, n\xE3o o fim.</p>
        `
      }
    ]
  }
];

// src/borda/borda.ts
var SITE = "https://vibecoding.os.eti.br";
var CAPA = `${SITE}/og-cover.png`;
var ROBO = /(facebookexternalhit|facebookcatalog|whatsapp|telegrambot|slackbot|twitterbot|discordbot|linkedinbot|embedly|pinterest|redditbot|skypeuripreview|vkshare|quora link preview)/i;
var TERMINAL = /^(curl|wget|httpie|xh)\//i;
var POWERSHELL = /PowerShell\//i;
var TRILHA = MODULOS.flatMap(
  (m) => m.aulas.map((a, i) => ({ modulo: m, aula: a, numero: i + 1 }))
);
var dois = (n) => String(n).padStart(2, "0");
var ENTIDADES = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"' };
var semTags = (html) => html.replace(/<[^>]+>/g, "").replace(/&(lt|gt|amp|quot);/g, (e) => ENTIDADES[e]);
function prosa(html) {
  return semTags(
    html.replace(/<li>/g, "\n  \u2022 ").replace(/<blockquote>\s*/g, "\n  > ").replace(/<\/(p|h2|h3|ul|ol|blockquote)>/g, "\n").replace(/<(h2|h3)>/g, "\n## ")
  ).split("\n").map((l) => l.trim().replace(/^•/, "  \u2022").replace(/^>/, "  >")).join("\n");
}
function textoPuro(html) {
  return html.split(/(<pre>[\s\S]*?<\/pre>)/).map(
    (parte) => parte.startsWith("<pre>") ? "\n" + semTags(parte).split("\n").map((l) => `    ${l}`).join("\n") + "\n" : prosa(parte)
  ).join("").replace(/\n{3,}/g, "\n\n").trim();
}
function resumo(aula) {
  const p = aula.conteudo.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? aula.titulo;
  const limpo = textoPuro(p).replace(/\s+/g, " ");
  return limpo.length > 160 ? `${limpo.slice(0, 157).trimEnd()}\u2026` : limpo;
}
var esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
function htmlDaPrevia({ titulo, descricao, url }) {
  const t = esc(titulo);
  const d = esc(descricao);
  const u = esc(url);
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8">
<title>${t}</title>
<meta name="description" content="${d}">
<link rel="canonical" href="${u}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Vibe Coding">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="${t}">
<meta property="og:description" content="${d}">
<meta property="og:url" content="${u}">
<meta property="og:image" content="${CAPA}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t}">
<meta name="twitter:description" content="${d}">
<meta name="twitter:image" content="${CAPA}">
</head><body><h1>${t}</h1><p>${d}</p><a href="${u}">Abrir no Vibe Coding</a></body></html>`;
}
function previaDe(caminho) {
  const [, tipo, id] = caminho.split("/");
  if (tipo === "aula") {
    const item = TRILHA.find((t) => t.aula.id === id);
    if (!item) return void 0;
    return {
      titulo: `${item.aula.titulo} \xB7 Vibe Coding`,
      descricao: resumo(item.aula),
      url: `${SITE}/aula/${item.aula.id}`
    };
  }
  if (tipo === "modulos") {
    const m = MODULOS.find((x) => x.id === id);
    if (!m) return void 0;
    return {
      titulo: `M\xF3dulo ${m.id}: ${m.titulo} \xB7 Vibe Coding`,
      descricao: `${m.descricao} ${m.aulas.length} aulas.`,
      url: `${SITE}/modulos/${m.id}`
    };
  }
  return void 0;
}
function pintor(cores) {
  const c = (codigo, t) => cores ? `\x1B[${codigo}m${t}\x1B[0m` : t;
  return {
    ambar: (t) => c("38;2;245;158;11", t),
    forte: (t) => c("1", t),
    fraco: (t) => c("2", t)
  };
}
function cartao(cores) {
  const { ambar, forte, fraco } = pintor(cores);
  const total = TRILHA.length;
  const linhas = MODULOS.map(
    (m) => `   ${ambar(dois(m.id))}  ${m.titulo.padEnd(46)}${fraco(`${m.aulas.length} aulas`)}`
  );
  return [
    "",
    `   ${forte("vibecoding")}${ambar("_")}   ${forte("Vibe Coding")}`,
    `                 Voc\xEA descreve. A IA escreve. ${ambar("Voc\xEA revisa.")}`,
    `                 ${fraco(`${MODULOS.length} m\xF3dulos \xB7 ${total} aulas \xB7 material livre, em portugu\xEAs`)}`,
    "",
    ...linhas,
    "",
    `   ${fraco("site".padEnd(10))}${ambar(SITE)}`,
    `   ${fraco("ler aula".padEnd(10))}curl ${SITE.replace("https://", "")}/aula/1-1`,
    `   ${fraco("c\xF3digo".padEnd(10))}https://github.com/marcosgmrs/vibecoding`,
    "",
    ""
  ].join("\n");
}
function aulaNoTerminal(id, cores) {
  const i = TRILHA.findIndex((t) => t.aula.id === id);
  if (i < 0) return void 0;
  const { modulo, aula, numero } = TRILHA[i];
  const proxima = TRILHA[i + 1]?.aula;
  const { ambar, forte, fraco } = pintor(cores);
  const corpo = textoPuro(aula.conteudo).split("\n").map((l) => l.startsWith("## ") ? forte(l.slice(3)) : l).map((l) => `   ${l}`).join("\n");
  return [
    "",
    `   ${ambar(`// m\xF3dulo ${dois(modulo.id)} \xB7 aula ${numero} de ${modulo.aulas.length}`)}`,
    `   ${forte(aula.titulo)}`,
    "",
    corpo,
    "",
    ...aula.aiTip ? [`   ${ambar("prompt para testar")}`, `   ${aula.aiTip}`, ""] : [],
    `   ${fraco("no navegador")}  ${SITE}/aula/${aula.id}`,
    ...proxima ? [`   ${fraco("pr\xF3xima")}       curl ${SITE.replace("https://", "")}/aula/${proxima.id}`] : [],
    "",
    ""
  ].join("\n");
}
function sitemap() {
  const urls = [
    "/",
    "/modulos",
    "/ferramentas",
    "/glossario",
    ...MODULOS.map((m) => `/modulos/${m.id}`),
    ...TRILHA.map((t) => `/aula/${t.aula.id}`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u === "/" ? "/" : u}</loc></url>`).join("\n")}
</urlset>
`;
}
function responder(request) {
  const url = new URL(request.url);
  const ua = request.headers.get("user-agent") || "";
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemap(), {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600"
      }
    });
  }
  const terminal = TERMINAL.test(ua);
  if (terminal || POWERSHELL.test(ua)) {
    const id = url.pathname.startsWith("/aula/") ? url.pathname.split("/")[2] : void 0;
    const texto = id ? aulaNoTerminal(id, terminal) : cartao(terminal);
    if (texto) {
      return new Response(texto, {
        headers: {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
          Vary: "User-Agent"
        }
      });
    }
    return;
  }
  if (ROBO.test(ua)) {
    const previa = previaDe(url.pathname);
    if (previa) {
      return new Response(htmlDaPrevia(previa), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          Vary: "User-Agent"
        }
      });
    }
  }
  return;
}

export default function middleware(request) {
  return responder(request);
}
