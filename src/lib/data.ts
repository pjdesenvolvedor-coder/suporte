import type { Ticket } from './definitions';

// Mock data for tickets
export const tickets: Ticket[] = [
  {
    id: 'TKT-001',
    whatsappNumber: '5511987654321',
    description: 'Não consigo renovar minha assinatura. O sistema apresenta um erro ao processar o pagamento.',
    status: 'Aberto',
    category: 'Renovação',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
  },
  {
    id: 'TKT-002',
    whatsappNumber: '5521912345678',
    description: 'Fui cobrado duas vezes este mês. Gostaria de solicitar o estorno de uma das cobranças.',
    status: 'Aberto',
    category: 'Faturamento',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
  },
  {
    id: 'TKT-003',
    whatsappNumber: '5531999998888',
    description: 'Como faço para cancelar meu plano? Não encontrei a opção no painel do usuário.',
    status: 'Em Andamento',
    category: 'Cancelamento',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // 1 day ago
  },
  {
    id: 'TKT-004',
    whatsappNumber: '5541988887777',
    description: 'O aplicativo está fechando sozinho toda vez que tento abrir a seção de relatórios.',
    status: 'Resolvido',
    category: 'Problema Técnico',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(), // 2 days ago
  },
];
