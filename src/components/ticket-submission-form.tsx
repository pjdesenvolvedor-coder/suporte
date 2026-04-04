'use client';
import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import { startChat, type StartChatState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const initialState: StartChatState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button 
      type="submit" 
      className="w-full rounded-full p-4 text-base font-semibold h-auto bg-primary hover:bg-red-700 transition hover:shadow-[0_0_15px_hsl(var(--primary))]" 
      disabled={pending}
    >
      {pending ? 'Enviando...' : 'Solicitar Suporte'}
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
    <form action={dispatch} ref={formRef} className="space-y-5">
      <div>
        <Input
          id="whatsappNumber"
          name="whatsappNumber"
          placeholder="(XX) XXXXX-XXXX"
          required
          className="w-full p-4 rounded-full bg-white/10 border-none text-white text-base h-auto"
        />
        {state.errors?.whatsappNumber && <p className="text-sm text-destructive mt-1 text-left">{state.errors.whatsappNumber[0]}</p>}
      </div>
      <SubmitButton />
    </form>
  );
}
