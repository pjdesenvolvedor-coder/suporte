import type { Ticket } from './definitions';

// Mock data for tickets
export const tickets: Ticket[] = [
  {
    id: 'TKT-001',
    whatsappNumber: '5511987654321',
    description: 'Não consigo renovar minha assinatura. O sistema apresenta um erro ao processar o pagamento.',
    status: 'Aberto',
    category: 'Renovação',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'msg-1-1',
        sender: 'user',
        text: 'Não consigo renovar minha assinatura. O sistema apresenta um erro ao processar o pagamento.',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      }
    ]
  },
  {
    id: 'TKT-002',
    whatsappNumber: '5521912345678',
    description: 'Fui cobrado duas vezes este mês. Gostaria de solicitar o estorno de uma das cobranças.',
    status: 'Aberto',
    category: 'Faturamento',
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'msg-2-1',
        sender: 'user',
        text: 'Fui cobrado duas vezes este mês. Gostaria de solicitar o estorno de uma das cobranças.',
        createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
      }
    ]
  },
  {
    id: 'TKT-003',
    whatsappNumber: '5531999998888',
    description: 'Como faço para cancelar meu plano? Não encontrei a opção no painel do usuário.',
    status: 'Em Andamento',
    category: 'Cancelamento',
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    messages: [
      {
        id: 'msg-3-1',
        sender: 'user',
        text: 'Como faço para cancelar meu plano? Não encontrei a opção no painel do usuário.',
        createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'msg-3-2',
        sender: 'admin',
        text: 'Olá! Para cancelar seu plano, acesse a seção "Minha Conta", depois "Assinatura" e você encontrará o botão "Cancelar Assinatura".',
        createdAt: new Date(Date.now() - 23 * 60 * 60 * 1000).toISOString(),
      }
    ]
  },
  {
    id: 'TKT-004',
    whatsappNumber: '5541988887777',
    description: 'O aplicativo está fechando sozinho toda vez que tento abrir a seção de relatórios.',
    status: 'Resolvido',
    category: 'Problema Técnico',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    responseDraft: 'Nossa equipe técnica já está ciente do problema e uma correção será lançada na próxima atualização. Como solução temporária, por favor, tente limpar o cache do aplicativo.',
    messages: [
      {
        id: 'msg-4-1',
        sender: 'user',
        text: 'O aplicativo está fechando sozinho toda vez que tento abrir a seção de relatórios.',
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: 'msg-4-2',
        sender: 'admin',
        text: 'Nossa equipe técnica já está ciente do problema e uma correção será lançada na próxima atualização. Como solução temporária, por favor, tente limpar o cache do aplicativo.',
        createdAt: new Date(Date.now() - (2 * 24 * 60 * 60 * 1000 - 30 * 60 * 1000)).toISOString(),
      }
    ]
  },
];
