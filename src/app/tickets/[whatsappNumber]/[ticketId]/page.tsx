import { tickets as allTickets } from '@/lib/data';
import ChatView from '@/components/chat/chat-view';
import { notFound } from 'next/navigation';

export default function TicketChatPage({ params }: { params: { whatsappNumber: string, ticketId: string } }) {
  const ticket = allTickets.find(
    (ticket) => ticket.id === params.ticketId
  );

  if (!ticket) {
    notFound();
  }

  const sanitizedTicketNumber = ticket.whatsappNumber.replace(/\D/g, '');
  if (sanitizedTicketNumber !== params.whatsappNumber) {
    notFound(); 
  }

  return (
    <ChatView ticket={ticket} whatsappNumber={params.whatsappNumber} />
  );
}
