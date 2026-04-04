'use client';
import { useFormStatus } from 'react-dom';
import { useEffect, useRef, useActionState } from 'react';
import { startChat, type StartChatState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const initialState: StartChatState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      {pending ? 'Entrando...' : 'Entrar'}
    </Button>
  );
}

export default function TicketSubmissionForm() {
  const [state, dispatch] = useActionState(startChat, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.success) {
      toast({
        title: 'Ocorreu um erro',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast]);

  return (
    <form action={dispatch} ref={formRef}>
      <Card>
        <CardHeader>
          <CardTitle>Acessar Atendimento</CardTitle>
          <CardDescription>Digite seu número de WhatsApp para ver seus tickets ou criar um novo.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="whatsappNumber">Seu número de WhatsApp</Label>
            <Input id="whatsappNumber" name="whatsappNumber" placeholder="(XX) XXXXX-XXXX" required />
            {state.errors?.whatsappNumber && <p className="text-sm text-destructive mt-1">{state.errors.whatsappNumber[0]}</p>}
          </div>
        </CardContent>
        <CardFooter>
          <SubmitButton />
        </CardFooter>
      </Card>
    </form>
  );
}
