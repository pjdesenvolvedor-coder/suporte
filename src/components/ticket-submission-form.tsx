'use client';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import { createTicket, type SubmissionState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const initialState: SubmissionState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Enviando...' : 'Abrir Ticket'}
    </Button>
  );
}

export default function TicketSubmissionForm() {
  const [state, dispatch] = useFormState(createTicket, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message) {
      toast({
        title: state.success ? 'Sucesso!' : 'Ocorreu um erro',
        description: state.message,
        variant: state.success ? 'default' : 'destructive',
      });
    }
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state, toast]);

  return (
    <form action={dispatch} ref={formRef}>
      <Card>
        <CardHeader>
          <CardTitle>Abrir Novo Ticket</CardTitle>
          <CardDescription>Preencha os campos abaixo para nos enviar sua solicitação.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="whatsappNumber">Seu número de WhatsApp</Label>
            <Input id="whatsappNumber" name="whatsappNumber" placeholder="(XX) XXXXX-XXXX" required />
            {state.errors?.whatsappNumber && <p className="text-sm text-destructive mt-1">{state.errors.whatsappNumber[0]}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Descrição do Problema</Label>
            <Textarea id="description" name="description" placeholder="Descreva seu problema ou dúvida..." required rows={5} />
            {state.errors?.description && <p className="text-sm text-destructive mt-1">{state.errors.description[0]}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
