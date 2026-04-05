
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { type Ticket } from '@/lib/definitions';
import TicketList from './ticket-list';
import TicketDetails from './ticket-details';

export default function TicketDashboard({ tickets, selectedTicket: initialSelectedTicket }: { tickets: Ticket[], selectedTicket?: Ticket }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [selectedTicket, setSelectedTicket] = useState<Ticket | undefined>(initialSelectedTicket);
  const [isSheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setSelectedTicket(initialSelectedTicket);
    setSheetOpen(!!initialSelectedTicket);
  }, [initialSelectedTicket]);

  const handleTicketSelect = (ticket: Ticket) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('ticketId', ticket.id);
    const query = Object.fromEntries(params.entries());
    router.push({ pathname, query });
  };

  const handleSheetClose = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.delete('ticketId');
    const query = Object.fromEntries(params.entries());
    router.push({ pathname, query });
  };

  return (
    <div className="grid gap-6">
      <h2 className="text-2xl font-bold">Tickets de Suporte</h2>
      <TicketList tickets={tickets} onTicketSelect={handleTicketSelect} selectedTicketId={selectedTicket?.id}/>
      <TicketDetails
        ticket={selectedTicket}
        isOpen={isSheetOpen}
        onOpenChange={(open) => {
          if (!open) {
            handleSheetClose();
          }
        }}
      />
    </div>
  );
}
