'use client';
import { useFormStatus } from 'react-dom';
import { useActionState, useEffect, useRef } from 'react';
import { startChat, type StartChatState } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const initialState: StartChatState = { message: null, errors: {}, success: false };

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending} size="lg">
      {pending ? 'Enviando...' : 'Solicitar Suporte'}
    </Button>
  );
}

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
        <path d="M16.75 13.96c.25.13.41.33.49.57.09.24.08.49.02.72l-.23 1.12c-.08.38-.28.71-.58.94-.3.23-.68.35-1.07.35-.38 0-.76-.09-1.12-.26a12.43 12.43 0 0 1-5.18-3.53c-1.39-1.39-2.39-3-2.9-4.63-.23-.76-.1-1.57.37-2.22l.5-.66c.2-.26.46-.46.75-.58.29-.12.61-.16.92-.12l1.17.16c.3.04.57.17.8.38.23.21.39.48.48.77l.45 1.4c.12.38.09.79-.08 1.14l-.38.76c-.09.2-.09.43 0 .63.09.2.26.36.45.45l.1.05c1.23.63 2.37 1.25 3.42 1.8l.1.05c.2.1.43.1.63,0l.76-.38c.35-.17.76-.2 1.14-.08l1.4.45c.29.09.56.25.77.48.21.23.34.5.38.8zM12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z" />
    </svg>
  );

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
      <Card className="bg-card/70 border-white/10 shadow-lg shadow-primary/10">
        <CardContent className="space-y-4 pt-6">
          <div className="space-y-2">
            <Label htmlFor="whatsappNumber" className="px-1 text-card-foreground/80">Digite seu número de WhatsApp</Label>
            <div className="relative flex items-center">
              <WhatsAppIcon className="absolute left-3 h-5 w-5 text-green-500" />
              <Input
                id="whatsappNumber"
                name="whatsappNumber"
                placeholder="(XX) XXXXX-XXXX"
                required
                className="pl-10"
              />
            </div>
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
