'use client';

import Link from 'next/link';
import { Ticket } from '@/lib/definitions';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Card, CardContent } from '@/components/ui/card';
import TicketStatusBadge from '@/components/admin/ticket-status-badge';

export default function TicketListItem({ ticket, whatsappNumber }: { ticket: Ticket; whatsappNumber: string }) {

  return (
    <Link href={`/tickets/${whatsappNumber}/${ticket.id}`} className="block">
      <Card className="cursor-pointer hover:bg-muted/50 transition-colors w-full">
        <CardContent className="p-4">
            <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-3">
                    <TicketStatusBadge status={ticket.status} />
                    <span className="text-sm font-bold">
                        Ticket #{ticket.id}
                    </span>
                </div>
                <span className="text-xs text-muted-foreground">
                    {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true, locale: ptBR })}
                </span>
            </div>
            <p className="text-sm text-muted-foreground truncate">
                {ticket.description}
            </p>
        </CardContent>
      </Card>
    </Link>
  );
}
