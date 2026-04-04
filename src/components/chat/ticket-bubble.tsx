import { Ticket } from '@/lib/definitions';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import TicketStatusBadge from '@/components/admin/ticket-status-badge';

export default function TicketBubble({ ticket }: { ticket: Ticket }) {
  return (
    <div className="flex flex-col items-start">
      <div className="rounded-lg bg-muted p-3 max-w-lg">
        <p className="font-semibold text-sm mb-1">Ticket #{ticket.id}</p>
        <p className="text-sm whitespace-pre-wrap">{ticket.description}</p>
        <div className="flex items-center justify-between mt-2 pt-2 border-t border-muted-foreground/20">
          <TicketStatusBadge status={ticket.status} />
          <span className="text-xs text-muted-foreground">
            {format(new Date(ticket.createdAt), "dd/MM 'às' HH:mm", { locale: ptBR })}
          </span>
        </div>
      </div>
    </div>
  );
}
