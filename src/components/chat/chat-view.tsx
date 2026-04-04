'use client';

import { useState, useRef, useActionState, useEffect } from 'react';
import { useFormStatus } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Paperclip, Send, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { type Ticket, type Message } from '@/lib/definitions';
import { sendMessage, type SendMessageState } from '@/lib/actions';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import TicketStatusBadge from '@/components/admin/ticket-status-badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user';
  return (
    <div className={cn('flex items-end gap-2', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>A</AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[75%] rounded-lg p-3',
          isUser ? 'bg-primary text-primary-foreground' : 'bg-muted'
        )}
      >
        {message.text && <p className="text-sm whitespace-pre-wrap">{message.text}</p>}
        {message.imageUrl && (
            <div className="mt-2">
                <Image 
                    src={message.imageUrl}
                    alt="Imagem enviada"
                    width={200}
                    height={200}
                    className="rounded-md object-cover"
                />
            </div>
        )}
        <p className={cn('mt-1 text-xs', isUser ? 'text-primary-foreground/70' : 'text-muted-foreground')}>
          {format(new Date(message.createdAt), 'HH:mm')}
        </p>
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>V</AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

const initialState: SendMessageState = { message: null, errors: {}, success: false };

function ChatInputForm({ ticketId, whatsappNumber }: { ticketId: string, whatsappNumber: string }) {
    const [state, formAction] = useActionState(sendMessage, initialState);
    const [text, setText] = useState('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageDataUrl, setImageDataUrl] = useState<string>('');
    const formRef = useRef<HTMLFormElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { toast } = useToast();
    const { pending } = useFormStatus();

    useEffect(() => {
        if (state.success) {
            formRef.current?.reset();
            setText('');
            setImagePreview(null);
            setImageDataUrl('');
        }
        if (!state.success && state.message) {
            toast({ title: "Erro ao enviar mensagem", description: state.message, variant: "destructive" });
        }
    }, [state, toast]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const result = e.target?.result as string;
                setImagePreview(result);
                setImageDataUrl(result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    return (
        <form ref={formRef} action={formAction} className="flex items-center gap-2 p-4 border-t bg-background">
            <input type="hidden" name="ticketId" value={ticketId} />
            <input type="hidden" name="whatsappNumber" value={whatsappNumber} />
            <input type="hidden" name="imageUrl" value={imageDataUrl} />

            <Button type="button" variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()} disabled={pending}>
                <Paperclip className="h-5 w-5" />
            </Button>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />

            {imagePreview && (
                <div className="relative">
                    <Image src={imagePreview} alt="Preview" width={40} height={40} className="rounded-md object-cover" />
                    <button type="button" onClick={() => { setImagePreview(null); setImageDataUrl(''); if(fileInputRef.current) fileInputRef.current.value = ''; }} className="absolute -top-2 -right-2 bg-destructive text-destructive-foreground rounded-full h-5 w-5 text-xs flex items-center justify-center">X</button>
                </div>
            )}

            <Input
                name="text"
                placeholder="Digite sua mensagem..."
                className="flex-1"
                autoComplete="off"
                value={text}
                onChange={(e) => setText(e.target.value)}
                disabled={pending}
            />
            <Button type="submit" size="icon" disabled={pending || (!text && !imageDataUrl)}>
                {pending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
            </Button>
        </form>
    );
}

export default function ChatView({ ticket, whatsappNumber }: { ticket: Ticket, whatsappNumber: string }) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scrollViewport = scrollAreaRef.current?.querySelector('div[style*="overflow: scroll"]');
    if (scrollViewport) {
      scrollViewport.scrollTop = scrollViewport.scrollHeight;
    }
  }, [ticket.messages.length]);

  return (
    <div className="flex flex-col h-screen bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background px-4">
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost" size="icon">
                <Link href={`/tickets/${whatsappNumber}`}>
                    <ArrowLeft className="h-5 w-5" />
                </Link>
            </Button>
            <div>
                <h1 className="text-lg font-bold">Ticket #{ticket.id}</h1>
                <TicketStatusBadge status={ticket.status} />
            </div>
        </div>
      </header>
      
      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="p-4 md:p-6 space-y-4">
            {ticket.messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
            ))}
        </div>
      </ScrollArea>
      
      <div className="mt-auto">
        <ChatInputForm ticketId={ticket.id} whatsappNumber={whatsappNumber} />
      </div>
    </div>
  );
}
