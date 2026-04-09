import { Component } from '@angular/core';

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
  styleUrl: './ferramentas.css',
})
export class Ferramentas {
  ferramentas: Ferramenta[] = [
    { nome: 'Google AI Studio', descricao: 'Geração de código incrível com as inteligências do Google (Gemini).', icon: '🧠', link: 'https://aistudio.google.com/' },
    { nome: 'Cursor', descricao: 'Editor de código projetado do zero com integração nativa de IAs avançadas.', icon: '💻', link: 'https://cursor.sh/' },
    { nome: 'Antigravity', descricao: 'Plataforma de criação de backend com painel flexível, ideal para Vibe Coders.', icon: '⚡', link: 'https://antigravity.dev/' },
    { nome: 'Supabase', descricao: 'Backend instancíavel que fornece banco em PostgreSQL em minutos aliada com Auth.', icon: '🗄️', link: 'https://supabase.com/' },
    { nome: 'Vercel', descricao: 'Rede de deploy onde suas interfaces ganham vida e hospedagem grátis na borda.', icon: '🚀', link: 'https://vercel.com/' },
    { nome: 'Make', descricao: 'Seu maestro de automações juntando diferentes serviços e APIs em um só lugar.', icon: '🔗', link: 'https://make.com/' },
    { nome: 'Stripe', descricao: 'A forma mais eficiente de processar pagamentos online e assinaturas no mundo.', icon: '💳', link: 'https://stripe.com/' },
    { nome: 'GitHub', descricao: 'Central de armazenamento, versão de códigos e portfólio oficial de todo desenvolvedor.', icon: '🐙', link: 'https://github.com/' },
    { nome: 'Claude', descricao: 'Atuação conversacional da IA direto da sua tela do terminal interativo.', icon: '💬', link: 'https://claude.ai/' }
  ];
}
