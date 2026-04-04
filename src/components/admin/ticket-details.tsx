
'use client';

import { useState, useTransition, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from '@/components/ui/sheet';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { type Ticket, type TicketStatus } from '@/lib/definitions';
import { updateTicketStatus, generateDraftForTicket } from '@/lib/actions';
import TicketStatusBadge from './ticket-status-badge';
import TicketCategoryBadge from './ticket-category-badge';
import { useToast } from '@/hooks/use-toast';

interface TicketDetailsProps {
  ticket?: Ticket;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

function StatusSelector({ ticketId, currentStatus }: { ticketId: string, currentStatus: TicketStatus }) {
  const [isPending, startTransition] = useTransition();

  const handleStatusChange = (newStatus: TicketStatus) => {
    startTransition(async () => {
      await updateTicketStatus(ticketId, newStatus);
    });
  };

  return (
    <div className="flex items-center gap-2">
      <Select
        defaultValue={currentStatus}
        onValueChange={(value: TicketStatus) => handleStatusChange(value)}
        disabled={isPending}
      >
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Mudar status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="Aberto">Aberto</SelectItem>
          <SelectItem value="Em Andamento">Em Andamento</SelectItem>
          <SelectItem value="Resolvido">Resolvido</SelectItem>
        </SelectContent>
      </Select>
      {isPending && <Loader2 className="h-5 w-5 animate-spin" />}
    </div>
  );
}

export default function TicketDetails({ ticket, isOpen, onOpenChange }: TicketDetailsProps) {
  const [draft, setDraft] = useState('');
  const [isGenerating, startGeneratingTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    setDraft(ticket?.responseDraft || '');
  }, [ticket?.id, ticket?.responseDraft]);

  const handleGenerateDraft = () => {
    if (!ticket) return;
    startGeneratingTransition(async () => {
      const result = await generateDraftForTicket(ticket.id);
      if (result.success && result.draft) {
        setDraft(result.draft);
        toast({ title: 'Rascunho gerado com sucesso!', variant: 'default' });
      } else {
        toast({ title: 'Erro ao gerar rascunho.', description: result.message, variant: 'destructive' });
      }
    });
  };

  if (!ticket) return null;

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="sm:max-w-2xl w-full p-0">
        <div className="flex flex-col h-full">
          <SheetHeader className="p-6">
            <SheetTitle>Detalhes do Ticket: {ticket.id}</SheetTitle>
            <SheetDescription>
              Criado em {format(new Date(ticket.createdAt), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Informações do Cliente</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label>Número de WhatsApp</Label>
                  <p className="text-muted-foreground">{ticket.whatsappNumber}</p>
                </div>
                <div>
                  <Label>Descrição do Problema</Label>
                  <p className="text-muted-foreground whitespace-pre-wrap">{ticket.description}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Status e Categoria</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <TicketStatusBadge status={ticket.status} />
                  <TicketCategoryBadge category={ticket.category} />
                </div>
                <div>
                  <Label>Alterar Status</Label>
                  <StatusSelector ticketId={ticket.id} currentStatus={ticket.status} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resposta</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <Label htmlFor="response-draft">Rascunho de Resposta (Gerado por IA)</Label>
                    <Button variant="outline" size="sm" onClick={handleGenerateDraft} disabled={isGenerating}>
                      {isGenerating ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Gerando...
                        </>
                      ) : (
                        <>
                          <Wand2 className="mr-2 h-4 w-4" />
                          Gerar Rascunho
                        </>
                      )}
                    </Button>
                  </div>
                  <Textarea
                    id="response-draft"
                    rows={8}
                    placeholder="Clique em 'Gerar Rascunho' para que a IA crie uma sugestão de resposta."
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          <SheetFooter className="p-6 border-t bg-background">
            <Button onClick={() => onOpenChange(false)} variant="outline">Fechar</Button>
            <Button>Enviar Resposta</Button>
          </SheetFooter>
        </div>
      </SheetContent>
    </Sheet>
  );
}
