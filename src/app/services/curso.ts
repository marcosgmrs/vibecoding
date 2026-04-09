import { Injectable } from '@angular/core';

export interface AulaInfo {
  id: string;
  titulo: string;
  concluida?: boolean;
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
        { id: '1-1', titulo: 'O que é Vibe Coding e por que está mudando o desenvolvimento' },
        { id: '1-2', titulo: 'Ferramentas que você vai usar neste curso' },
        { id: '1-3', titulo: 'Como usar IA para programar: prompts eficientes' },
        { id: '1-4', titulo: 'Dicas de como usar IA no desenvolvimento (terminal e editores)' }
      ]
    },
    {
      id: 'modulo-2',
      titulo: 'Módulo 2 — Criação de Sites com IA / AI Studio',
      descricao: 'Aprenda a criar páginas usando ferramentas de Inteligência Artificial sem digitar código manualmente.',
      projeto: 'Landing Page',
      aulas: [
        { id: '2-1', titulo: 'O que é o Google AI Studio e como acessar' },
        { id: '2-2', titulo: 'Planejando sua landing page com IA' },
        { id: '2-3', titulo: 'Gerando HTML e CSS com prompts' },
        { id: '2-4', titulo: 'Responsividade mobile com IA' },
        { id: '2-5', titulo: 'Personalizando cores, fontes e layout' },
        { id: '2-6', titulo: 'Integrando formulários de contato' },
        { id: '2-7', titulo: 'Validação de dados no front-end' },
        { id: '2-8', titulo: 'Boas práticas de acessibilidade' },
        { id: '2-9', titulo: 'Testando em diferentes dispositivos' },
        { id: '2-10', titulo: 'Revisando e finalizando a landing page' }
      ]
    },
    {
      id: 'modulo-3',
      titulo: 'Módulo 3 — Colocando o Projeto Online',
      descricao: 'Aprenda sobre deploy, hospedagem e como colocar seus projetos na internet.',
      aulas: [
        { id: '3-1', titulo: 'O que é hospedagem e como funciona' },
        { id: '3-2', titulo: 'Hospedagem gratuita com provedores modernos' },
        { id: '3-3', titulo: 'Deploy automático com GitHub' },
        { id: '3-4', titulo: 'Configurando um domínio personalizado' },
        { id: '3-5', titulo: 'Diferença entre domínio e hospedagem' },
        { id: '3-6', titulo: 'HTTPS e segurança básica' },
        { id: '3-7', titulo: 'Hospedagem paga: quando vale a pena' },
        { id: '3-8', titulo: 'Variáveis de ambiente e secrets' },
        { id: '3-9', titulo: 'Monitorando seu site após o deploy' },
        { id: '3-10', titulo: 'Checklist de publicação profissional' }
      ]
    },
    {
      id: 'modulo-4',
      titulo: 'Módulo 4 — Banco de Dados, Autenticação e APIs',
      descricao: 'Dê vida às suas aplicações conectando um back-end real e armazenando dados dos usuários.',
      projeto: 'TubeAI',
      aulas: [
        { id: '4-1', titulo: 'O que é um banco de dados e para que serve' },
        { id: '4-2', titulo: 'Introdução ao Supabase' },
        { id: '4-3', titulo: 'Criando tabelas e relacionamentos' },
        { id: '4-4', titulo: 'O que é autenticação e por que importa' },
        { id: '4-5', titulo: 'Login com email e senha no Supabase' },
        { id: '4-6', titulo: 'OAuth — login com provedores externos' },
        { id: '4-7', titulo: 'Row Level Security (RLS) — protegendo dados' },
        { id: '4-8', titulo: 'O que é uma API e como consumir' },
        { id: '4-9', titulo: 'E-mails transacionais' },
        { id: '4-10', titulo: 'Conectando front-end ao Supabase' },
        { id: '4-11', titulo: 'Tratamento de erros e estados de carregamento' },
        { id: '4-12', titulo: 'Finalizando a aplicação' }
      ]
    },
    {
      id: 'modulo-5',
      titulo: 'Módulo 5 — Construindo um CRM de Vendas',
      descricao: 'Construa uma aplicação completa para gerenciar vendas, do banco de dados aos pagamentos.',
      projeto: 'VibeCRM',
      aulas: [
        { id: '5-1', titulo: 'O que é um CRM e para que serve' },
        { id: '5-2', titulo: 'Planejando o banco de dados do CRM' },
        { id: '5-3', titulo: 'CRUD completo — Create, Read, Update, Delete' },
        { id: '5-4', titulo: 'Interface de listagem de clientes' },
        { id: '5-5', titulo: 'Formulário de cadastro e edição' },
        { id: '5-6', titulo: 'Filtros e busca' },
        { id: '5-7', titulo: 'O que é automação e para que serve' },
        { id: '5-8', titulo: 'Introdução ao Make (Integromat)' },
        { id: '5-9', titulo: 'Criando automações com Make' },
        { id: '5-10', titulo: 'O que é Stripe e como funciona pagamento online' },
        { id: '5-11', titulo: 'Integrando Stripe ao projeto' },
        { id: '5-12', titulo: 'Dashboard com métricas' },
        { id: '5-13', titulo: 'Finalizando o CRM' }
      ]
    },
    {
      id: 'modulo-6',
      titulo: 'Módulo 6 — Back-end Sem Código e Segurança',
      descricao: 'Técnicas avançadas de infraestrutura e automações backend visuais.',
      projeto: 'TubeAI Completo',
      aulas: [
        { id: '6-1', titulo: 'O que é um Back-end visual e quando usar' },
        { id: '6-2', titulo: 'Configurando o ambiente local' },
        { id: '6-3', titulo: 'Integração com repositório' },
        { id: '6-4', titulo: 'O que são Edge Functions' },
        { id: '6-5', titulo: 'Protegendo webhooks' },
        { id: '6-6', titulo: 'Variáveis de ambiente seguras' },
        { id: '6-7', titulo: 'Logs e monitoramento' },
        { id: '6-8', titulo: 'Testando automações localmente' },
        { id: '6-9', titulo: 'Deploy de infraestrutura backend' }
      ]
    },
    {
      id: 'modulo-7',
      titulo: 'Módulo 7 — Construindo um SaaS de Assinatura',
      descricao: 'O processo passo-a-passo para montar seu produto digital com receita recorrente.',
      projeto: 'TubeAI SaaS',
      aulas: [
        { id: '7-1', titulo: 'O que é SaaS e modelos de negócio' },
        { id: '7-2', titulo: 'Plano freemium vs pago' },
        { id: '7-3', titulo: 'Pagamento recorrente' },
        { id: '7-4', titulo: 'Portal de assinaturas' },
        { id: '7-5', titulo: 'Controle de acesso por plano' },
        { id: '7-6', titulo: 'E-mails de cobrança e notificação' },
        { id: '7-7', titulo: 'Painel administrativo' },
        { id: '7-8', titulo: 'Métricas de negócio (MRR, Churn)' },
        { id: '7-9', titulo: 'Lançamento e divulgação' }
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
}
