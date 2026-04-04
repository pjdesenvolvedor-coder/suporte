import { tickets as allTickets } from '@/lib/data';
import ChatInterface from '@/components/chat/chat-interface';

export default function TicketChatPage({ params }: { params: { whatsappNumber: string } }) {
  const whatsappNumber = decodeURIComponent(params.whatsappNumber);

  const userTickets = allTickets.filter(
    (ticket) => ticket.whatsappNumber.replace(/\D/g, '') === whatsappNumber
  );

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4 sm:p-8">
      <ChatInterface initialTickets={userTickets} whatsappNumber={params.whatsappNumber} />
    </main>
  );
}
