export type TicketStatus = 'Aberto' | 'Em Andamento' | 'Resolvido';
export type TicketCategory =
  | 'Faturamento'
  | 'Problema Técnico'
  | 'Dúvida Geral'
  | 'Cancelamento'
  | 'Renovação'
  | 'Outro';

export type Message = {
  id: string;
  sender: 'user' | 'admin';
  text: string;
  imageUrl?: string;
  createdAt: string;
};

export type Ticket = {
  id: string;
  whatsappNumber: string;
  description: string; // Used for ticket list summary
  status: TicketStatus;
  category: TicketCategory | null;
  createdAt: string;
  responseDraft?: string;
  messages: Message[];
};
