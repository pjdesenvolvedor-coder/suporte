export type TicketStatus = 'Aberto' | 'Em Andamento' | 'Resolvido';
export type TicketCategory =
  | 'Faturamento'
  | 'Problema Técnico'
  | 'Dúvida Geral'
  | 'Cancelamento'
  | 'Renovação'
  | 'Outro';

export type Ticket = {
  id: string;
  whatsappNumber: string;
  description: string;
  status: TicketStatus;
  category: TicketCategory | null;
  createdAt: string;
  responseDraft?: string;
};
