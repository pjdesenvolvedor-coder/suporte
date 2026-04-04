'use client';

import { useState, useRef, useActionState, useEffect, ReactNode } from 'react';
import { useFormStatus } from 'react-dom';
import { Ticket } from '@/lib/definitions';
import { createTicket, type SubmissionState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import TicketListItem from './ticket-bubble';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Loader2, PlusCircle } from 'lucide-react';

const initialState: SubmissionState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Criando...</> : 'Criar Ticket'}
    </Button>
  );
}

function CreateTicketDialog({ 
  whatsappNumber, 
  onTicketCreated,
  children 
}: { 
  whatsappNumber: string; 
  onTicketCreated: (ticket: Ticket) => void;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [state, formAction] = useActionState(createTicket, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.success && state.newTicket) {
      onTicketCreated(state.newTicket);
      setOpen(false);
      formRef.current?.reset();
    } else if (!state.success && state.message) {
      toast({
        title: 'Ocorreu um erro',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, onTicketCreated, toast]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children ? children : (
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Novo Ticket
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Abrir Novo Ticket</DialogTitle>
          <DialogDescription>
            Descreva seu problema ou dúvida abaixo. Nossa equipe responderá em até 24 horas após a solicitação.
          </DialogDescription>
        </DialogHeader>
        <form action={formAction} ref={formRef} className="mt-4">
          <div className="grid gap-4">
            <input type="hidden" name="whatsappNumber" value={whatsappNumber} />
            <div className="grid grid-cols-1 items-center gap-2">
              <Label htmlFor="description" className="text-left">
                Descrição do Problema
              </Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Ex: Não consigo renovar minha assinatura..."
                className="col-span-3"
                rows={5}
                required
              />
              {state.errors?.description && <p className="text-sm text-destructive mt-1">{state.errors.description[0]}</p>}
            </div>
          </div>
          <DialogFooter className="mt-6">
            <DialogClose asChild>
              <Button type="button" variant="outline">
                Cancelar
              </Button>
            </DialogClose>
            <SubmitButton />
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}


export default function ChatInterface({
  initialTickets,
  whatsappNumber,
}: {
  initialTickets: Ticket[];
  whatsappNumber: string;
}) {
  const [tickets, setTickets] = useState(initialTickets);
  const { toast } = useToast();

  const sortedTickets = [...tickets].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleTicketCreated = (newTicket: Ticket) => {
    setTickets(prevTickets => [newTicket, ...prevTickets]);
    toast({
      title: 'Ticket criado com sucesso!',
      description: `Seu ticket ${newTicket.id} foi aberto.`,
    });
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {sortedTickets.length > 0 ? (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-muted-foreground">Você tem {sortedTickets.length} ticket(s).</h2>
            <CreateTicketDialog whatsappNumber={whatsappNumber} onTicketCreated={handleTicketCreated} />
          </div>
          <div className="space-y-3">
            {sortedTickets.map(ticket => (
              <TicketListItem key={ticket.id} ticket={ticket} whatsappNumber={whatsappNumber} />
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-muted-foreground py-10 flex flex-col items-center justify-center h-[calc(80vh-80px)] border-2 border-dashed rounded-lg bg-card/50">
          <div className="space-y-4">
            <h3 className="text-2xl font-bold">Bem-vindo!</h3>
            <p>Parece que você ainda não tem nenhum ticket de suporte.</p>
            <CreateTicketDialog whatsappNumber={whatsappNumber} onTicketCreated={handleTicketCreated}>
                <Button size="lg">Criar seu primeiro ticket</Button>
            </CreateTicketDialog>
          </div>
        </div>
      )}
    </div>
  );
}
