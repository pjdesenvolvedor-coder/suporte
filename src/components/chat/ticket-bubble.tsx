'use client';

import { useState } from 'react';
import { Ticket } from '@/lib/definitions';
import { format, formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Card, CardContent } from '@/components/ui/card';
import TicketStatusBadge from '@/components/admin/ticket-status-badge';
import TicketCategoryBadge from '@/components/admin/ticket-category-badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

function TicketDetailsDialog({ ticket, isOpen, onOpenChange }: { ticket: Ticket; isOpen: boolean; onOpenChange: (open: boolean) => void; }) {
  if (!ticket) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Ticket #{ticket.id}</DialogTitle>
          <DialogDescription>
            Aberto em {format(new Date(ticket.createdAt), "dd 'de' MMMM 'de' yyyy, 'às' HH:mm", { locale: ptBR })}
          </DialogDescription>
        </DialogHeader>

        <div className="py-2 space-y-4">
            <div className="space-y-2">
                <Label className="font-semibold">Status</Label>
                <div className="flex gap-2">
                    <TicketStatusBadge status={ticket.status} />
                    {ticket.category && <TicketCategoryBadge category={ticket.category} />}
                </div>
            </div>
            <Separator />
            <div className="space-y-2">
                <Label className="font-semibold">Sua Mensagem</Label>
                <p className="text-sm text-foreground p-3 bg-muted rounded-md whitespace-pre-wrap border">{ticket.description}</p>
            </div>
            
            {ticket.responseDraft && (
                <>
                  <Separator />
                  <div className="space-y-2">
                      <Label className="font-semibold">Resposta do Suporte</Label>
                      <p className="text-sm text-foreground p-3 bg-muted rounded-md whitespace-pre-wrap border">{ticket.responseDraft}</p>
                  </div>
                </>
            )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function TicketListItem({ ticket }: { ticket: Ticket }) {
  const [isDetailsOpen, setDetailsOpen] = useState(false);

  return (
    <>
      <Card className="cursor-pointer hover:bg-muted/50 transition-colors w-full" onClick={() => setDetailsOpen(true)}>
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
      <TicketDetailsDialog ticket={ticket} isOpen={isDetailsOpen} onOpenChange={setDetailsOpen} />
    </>
  );
}
