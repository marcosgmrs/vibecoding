import { Injectable } from '@angular/core';

export interface TermoGlossario {
  termo: string;
  definicao: string;
}

@Injectable({
  providedIn: 'root'
})
export class GlossarioService {
  termos: TermoGlossario[] = [
    { termo: 'API', definicao: 'Application Programming Interface. Uma forma de sistemas e aplicações diferentes conversarem entre si e trocarem dados.' },
    { termo: 'Auth', definicao: 'Abreviação para Authentication (Autenticação) ou Authorization (Autorização). Sistemas que verificam quem é o usuário e o que ele pode acessar.' },
    { termo: 'Banco de dados relacional', definicao: 'Estrutura que guarda dados em tabelas interconectadas, semelhante a planilhas eletrônicas vinculadas.' },
    { termo: 'Backend', definicao: 'A parte do software que roda no servidor, responsável pela regra de negócios, segurança e banco de dados.' },
    { termo: 'CRUD', definicao: 'Acrônimo para Create, Read, Update, Delete. As quatro operações básicas para gerenciar dados em qualquer sistema.' },
    { termo: 'CRM', definicao: 'Customer Relationship Management. Sistema utilizado para gerenciar o relacionamento e vendas com clientes.' },
    { termo: 'Churn', definicao: 'Métrica que mede a taxa de cancelamento de clientes em um serviço de assinatura em um determinado período.' },
    { termo: 'Deploy', definicao: 'Processo de publicar sua aplicação ou site, colocando-o em um servidor para que fique acessível na internet.' },
    { termo: 'Domínio', definicao: 'O endereço humano-legível do seu site na internet (ex: meudominio.com), que mascara o endereço IP real.' },
    { termo: 'DNS', definicao: 'Domain Name System. O sistema que traduz os nomes de domínio (como google.com) em endereços IP compreendidos pela rede.' },
    { termo: 'Edge Function', definicao: 'Funções de código executadas em servidores muito próximos do usuário atual, oferecendo menor latência e maior velocidade.' },
    { termo: 'Freemium', definicao: 'Modelo de negócio onde o serviço básico é oferecido gratuitamente, mas recursos avançados exigem pagamento premium.' },
    { termo: 'Full Stack', definicao: 'O panorama completo do desenvolvimento que engloba tanto o front-end (interface) quanto o back-end (servidor).' },
    { termo: 'Frontend', definicao: 'A parte visual do software ou site que interage diretamente com o usuário no navegador.' },
    { termo: 'HTTPS / SSL', definicao: 'Protocolos de segurança que criptografam a comunicação entre o navegador do usuário e o servidor, garantindo segurança.' },
    { termo: 'Hospedagem', definicao: 'Serviço que fornece o espaço em servidores online para guardar os arquivos que compõem o seu site.' },
    { termo: 'JWT', definicao: 'JSON Web Token. Padrão usado em autenticações modernas de aplicações web para transmitir informações seguras entre partes.' },
    { termo: 'Landing Page', definicao: 'Página web desenhada com um objetivo central de conversão, como gerar um lead, venda ou inscrição.' },
    { termo: 'MRR', definicao: 'Monthly Recurring Revenue (Receita Recorrente Mensal). Métrica usada em modelos de negócios SaaS.' },
    { termo: 'Make / Integromat', definicao: 'Ferramenta de automação visual que permite conectar diversos aplicativos e serviços baseados em webhooks sem programar.' },
    { termo: 'OAuth', definicao: 'Padrão aberto de delegação de acesso usado frequentemente para fazer login com contas externas, como Google ou GitHub.' },
    { termo: 'ORM', definicao: 'Object-Relational Mapping. Técnica que permite consultar e manipular dados de um banco relacional utilizando orientação a objetos.' },
    { termo: 'Prompt Engineering', definicao: 'O processo de estruturar textos (prompts) que podem ser compreendidos por modelos de IA para produzir o resultado desejado.' },
    { termo: 'Responsividade', definicao: 'Prática de ajustar e adaptar o layout da interface gráfica dependendo do tamanho da tela do dispositivo (mobile, tablet, desktop).' },
    { termo: 'RLS', definicao: 'Row Level Security. Recurso em bancos de dados que restringe o acesso ou edição de registros com base num contexto, como o ID do usuário logado.' },
    { termo: 'SaaS', definicao: 'Software as a Service. Modelo de distribuição e venda em que o software é licenciado por assinatura e hospedado de forma centralizada.' },
    { termo: 'Supabase', definicao: 'Plataforma alternativa open source ao Firebase que oferece banco de dados Postgres, Auth e Storage prontos para uso.' },
    { termo: 'Stripe', definicao: 'Plataforma de infraestrutura de pagamentos online na qual empresas processam cartões, pix e assinaturas.' },
    { termo: 'Variável de ambiente', definicao: 'Valores dinâmicos presentes no ambiente do sistema operacional ou servidor, usados para ocultar chaves sensíveis e configurar o app.' },
    { termo: 'Webhook', definicao: 'Forma com que aplicações podem enviar dados automatizados entre elas em tempo real toda vez que determinado evento ocorre.' }
  ].sort((a, b) => a.termo.localeCompare(b.termo));

  constructor() {}

  getTermos(): TermoGlossario[] {
    return this.termos;
  }
}
