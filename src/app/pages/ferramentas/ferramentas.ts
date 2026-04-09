import { Component } from '@angular/core';

interface Ferramenta {
  nome: string;
  descricao: string;
  icon: string;
}

@Component({
  selector: 'app-ferramentas',
  imports: [],
  templateUrl: './ferramentas.html',
  styleUrl: './ferramentas.css',
})
export class Ferramentas {
  ferramentas: Ferramenta[] = [
    { nome: 'Google AI Studio', descricao: 'Geração de código incrível com as inteligências do Google (Gemini).', icon: '🧠' },
    { nome: 'Cursor', descricao: 'Editor de código projetado do zero com integração nativa de IAs avançadas.', icon: '💻' },
    { nome: 'Antigravity', descricao: 'Plataforma de criação de backend com painel flexível, ideal para Vibe Coders.', icon: '⚡' },
    { nome: 'Supabase', descricao: 'Backend instancíavel que fornece banco em PostgreSQL em minutos aliada com Auth.', icon: '🗄️' },
    { nome: 'Vercel', descricao: 'Rede de deploy onde suas interfaces ganham vida e hospedagem grátis na borda.', icon: '🚀' },
    { nome: 'Make / Integromat', descricao: 'Seu maestro de automações juntando diferentes serviços e APIs em um só lugar.', icon: '🔗' },
    { nome: 'Stripe', descricao: 'A forma mais eficiente de processar pagamentos online e assinaturas no mundo.', icon: '💳' },
    { nome: 'GitHub', descricao: 'Central de armazenamento, versão de códigos e portfólio oficial de todo desenvolvedor.', icon: '🐙' },
    { nome: 'Claude Code', descricao: 'Atuação conversacional da IA direto da sua tela do terminal interativo.', icon: '💬' }
  ];
}
