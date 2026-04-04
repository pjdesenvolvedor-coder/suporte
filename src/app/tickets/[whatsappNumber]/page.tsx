import { tickets as allTickets } from '@/lib/data';
import ChatInterface from '@/components/chat/chat-interface';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export default function TicketChatPage({ params }: { params: { whatsappNumber: string } }) {
  const whatsappNumber = decodeURIComponent(params.whatsappNumber);

  const userTickets = allTickets.filter(
    (ticket) => ticket.whatsappNumber.replace(/\D/g, '') === whatsappNumber
  );

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4 sm:px-6">
        <h1 className="text-xl font-bold text-primary">Meus Tickets</h1>
        <Button asChild variant="ghost" className="h-10 w-10 p-0 md:w-auto md:px-3">
          <Link href="/">
            <LogOut className="h-5 w-5 md:mr-2" />
            <span className="hidden md:inline">Sair</span>
          </Link>
        </Button>
      </header>
      <main className="flex-1 p-4 sm:p-6">
        <ChatInterface initialTickets={userTickets} whatsappNumber={params.whatsappNumber} />
      </main>
    </div>
  );
}
