import { Component, ChangeDetectionStrategy } from '@angular/core';

interface Ferramenta {
  nome: string;
  descricao: string;
  icon: string;
  link: string;
}

@Component({
  selector: 'app-ferramentas',
  imports: [],
  templateUrl: './ferramentas.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './ferramentas.css',
})
export class Ferramentas {
  ferramentas: Ferramenta[] = [
    {
      nome: 'Google AI Studio',
      descricao: 'Geração de código incrível com as inteligências do Google (Gemini).',
      icon: '🧠',
      link: 'https://aistudio.google.com/',
    },
    {
      nome: 'Cursor',
      descricao: 'Editor de código projetado do zero com integração nativa de IAs avançadas.',
      icon: '💻',
      link: 'https://cursor.sh/',
    },
    {
      nome: 'Bolt.new',
      descricao: 'Desenvolva, rode e faça deploy de aplicações full-stack direto no navegador.',
      icon: '⚡',
      link: 'https://bolt.new/',
    },
    {
      nome: 'Lovable',
      descricao: 'Crie apps complexos e refinados em minutos com o poder da engenharia assistida.',
      icon: '❤️',
      link: 'https://lovable.dev/',
    },
    {
      nome: 'Replit',
      descricao: 'IDE colaborativa com agentes de IA que constroem e hospedam apps para você.',
      icon: '🌀',
      link: 'https://replit.com/',
    },
    {
      nome: 'GitHub Copilot',
      descricao: 'O assistente de código pioneiro que vive dentro do seu editor de preferência.',
      icon: '🤖',
      link: 'https://github.com/features/copilot',
    },
    {
      nome: 'Claude Code',
      descricao: 'IA de alto nível operando diretamente no seu terminal para codificação ágil.',
      icon: '⌨️',
      link: 'https://anthropic.com/claude',
    },
    {
      nome: 'Antigravity',
      descricao: 'Plataforma de criação de backend com painel flexível, ideal para Vibe Coders.',
      icon: '🛸',
      link: 'https://antigravity.dev/',
    },
    {
      nome: 'Supabase',
      descricao: 'Backend instancíavel que fornece banco em PostgreSQL em minutos aliada com Auth.',
      icon: '🗄️',
      link: 'https://supabase.com/',
    },
    {
      nome: 'Vercel',
      descricao: 'Rede de deploy onde suas interfaces ganham vida e hospedagem grátis na borda.',
      icon: '🚀',
      link: 'https://vercel.com/',
    },
    {
      nome: 'Make',
      descricao: 'Seu maestro de automações juntando diferentes serviços e APIs em um só lugar.',
      icon: '🔗',
      link: 'https://make.com/',
    },
    {
      nome: 'Stripe',
      descricao: 'A forma mais eficiente de processar pagamentos online e assinaturas no mundo.',
      icon: '💳',
      link: 'https://stripe.com/',
    },
    {
      nome: 'Resend',
      descricao: 'Infraestrutura de e-mail focada em desenvolvedores para envios transacionais.',
      icon: '📧',
      link: 'https://resend.com/',
    },
    {
      nome: 'Formspree',
      descricao: 'A maneira mais fácil de lidar com formulários em sites estáticos e SPAs.',
      icon: '📝',
      link: 'https://formspree.io/',
    },
    {
      nome: 'GitHub',
      descricao:
        'Central de armazenamento, versão de códigos e portfólio oficial de todo desenvolvedor.',
      icon: '🐙',
      link: 'https://github.com/',
    },
  ];
}
