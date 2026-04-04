'use client';

import { useState, useRef, useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Ticket } from '@/lib/definitions';
import { createTicket, type SubmissionState } from '@/lib/actions';
import { Send, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import TicketBubble from './ticket-bubble';

const initialState: SubmissionState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
    </Button>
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
  const [state, formAction] = useActionState(createTicket, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.success && state.newTicket) {
      setTickets(prevTickets => [...prevTickets, state.newTicket!]);
      toast({
        title: 'Sucesso!',
        description: state.message,
      });
      formRef.current?.reset();
    } else if (!state.success && state.message) {
      toast({
        title: 'Ocorreu um erro',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [tickets]);
  
  const sortedTickets = [...tickets].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

  return (
    <Card className="w-full max-w-2xl h-[80vh] flex flex-col">
      <CardHeader>
        <CardTitle>Seu Atendimento - {whatsappNumber}</CardTitle>
      </CardHeader>
      <CardContent ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4 space-y-4 flex flex-col">
        <div className="text-center text-muted-foreground p-4 text-sm mb-4">
            Bem-vindo! Seus tickets de suporte anteriores são exibidos aqui. Para abrir um novo, basta digitar sua dúvida abaixo e enviar.
        </div>
        {sortedTickets.length > 0 ? (
          sortedTickets.map(ticket => (
            <TicketBubble key={ticket.id} ticket={ticket} />
          ))
        ) : (
          <div className="text-center text-muted-foreground py-10 flex-1 flex items-center justify-center">
            <div>
              <p>Nenhum ticket encontrado.</p>
              <p>Envie uma mensagem para abrir seu primeiro ticket.</p>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-4 border-t bg-background">
        <form action={formAction} ref={formRef} className="w-full flex items-center gap-2">
          <input type="hidden" name="whatsappNumber" value={whatsappNumber} />
          <Textarea
            name="description"
            placeholder="Digite sua dúvida ou problema..."
            rows={1}
            className="resize-none"
            required
          />
          <SubmitButton />
        </form>
      </CardFooter>
    </Card>
  );
}
