
import { Suspense } from 'react';
import { tickets as allTickets } from '@/lib/data';
import type { Ticket, TicketStatus } from '@/lib/definitions';
import TicketDashboard from '@/components/admin/ticket-dashboard';

export const dynamic = 'force-dynamic';

export default function AdminPage({
  searchParams,
}: {
  searchParams?: {
    status?: TicketStatus;
    ticketId?: string;
  };
}) {
  const statusFilter = searchParams?.status;
  const selectedTicketId = searchParams?.ticketId;

  const filteredTickets = allTickets.filter(ticket => 
    !statusFilter || ticket.status === statusFilter
  );

  const selectedTicket = selectedTicketId 
    ? allTickets.find(t => t.id === selectedTicketId) 
    : undefined;

  return (
    <Suspense fallback={<div>Carregando...</div>}>
      <TicketDashboard 
        tickets={filteredTickets} 
        selectedTicket={selectedTicket} 
      />
    </Suspense>
  );
}
