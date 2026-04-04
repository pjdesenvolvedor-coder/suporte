'use client';

import { useActionState, useEffect, useRef } from 'react';
import { useFormStatus } from 'react-dom';
import Image from 'next/image';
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
      className="w-full h-[55px] rounded-full border-none bg-gradient-to-r from-primary to-[#ff3b3b] text-white text-base font-semibold transition-all hover:shadow-[0_0_20px_rgba(255,0,0,0.8)]"
      disabled={pending}
    >
      {pending ? 'Enviando...' : 'Solicitar Suporte'}
    </Button>
  );
}

export default function Home() {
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
    <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-background">
      <div className="neon-card">
        <div className="relative z-[2]">
          <h1 className="font-headline text-[34px] tracking-[3px] m-0">
            <span className="text-primary">PJ CONTAS</span>
            <br />
            <span className="text-white">SUPORTE</span>
          </h1>
          <p className="text-[#aaa] text-sm mt-3 mb-[25px]">
            Digite seu número e solicite suporte
          </p>
          
          <form action={dispatch} ref={formRef} className="space-y-4">
            <div className="relative w-full">
               <div className="absolute left-[15px] top-1/2 -translate-y-1/2 z-10">
                <Image 
                  src="https://cdn-icons-png.flaticon.com/512/733/733585.png" 
                  alt="WhatsApp Icon"
                  width={20}
                  height={20}
                />
              </div>
              <Input
                id="whatsappNumber"
                name="whatsappNumber"
                placeholder="(XX) XXXXX-XXXX"
                required
                className="w-full h-[55px] p-0 pr-5 pl-[50px] rounded-full border-none outline-none bg-white/10 text-white text-base focus:border focus:border-primary focus:shadow-[0_0_12px_rgba(255,0,0,0.6)] placeholder:text-white/50"
              />
              {state.errors?.whatsappNumber && <p className="text-sm text-destructive mt-1 text-left pl-4">{state.errors.whatsappNumber[0]}</p>}
            </div>
            <SubmitButton />
          </form>
        </div>
      </div>
    </main>
  );
}
