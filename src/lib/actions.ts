'use server';

import { z } from 'zod';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

import { tickets } from './data'; // In a real app, this would be a database.
import type { Ticket, TicketStatus, TicketCategory, Message } from './definitions';
import { classifyTicket } from '@/ai/flows/classify-ticket-flow';
import { generateResponseDraft } from '@/ai/flows/generate-response-draft-flow';

// --- AUTH ACTIONS ---

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Ae@1234Br';
const AUTH_COOKIE_NAME = 'suporte-agil-auth';

export async function login(prevState: { message: string } | undefined, formData: FormData) {
  const password = formData.get('password');
  if (password === ADMIN_PASSWORD) {
    cookies().set(AUTH_COOKIE_NAME, 'true', { httpOnly: true, path: '/' });
    redirect('/admin');
  }
  return { message: 'Senha incorreta.' };
}

export async function logout() {
  cookies().delete(AUTH_COOKIE_NAME);
  redirect('/login');
}

// --- "LOGIN" ACTION ---
const WhatsappLoginSchema = z.object({
  whatsappNumber: z.string().min(10, { message: 'Por favor, insira um número de WhatsApp válido.' }),
});

export type StartChatState = {
  errors?: {
    whatsappNumber?: string[];
  };
  message?: string | null;
  success?: boolean;
};

export async function startChat(prevState: StartChatState, formData: FormData): Promise<StartChatState> {
  const validatedFields = WhatsappLoginSchema.safeParse({
    whatsappNumber: formData.get('whatsappNumber'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Erro de validação. Por favor, corrija o campo.',
      success: false,
    };
  }

  const { whatsappNumber } = validatedFields.data;
  const sanitizedNumber = whatsappNumber.replace(/\D/g, '');

  redirect(`/tickets/${sanitizedNumber}`);
}


// --- TICKET ACTIONS ---

const TicketSchema = z.object({
  whatsappNumber: z.string().min(10, { message: 'Por favor, insira um número de WhatsApp válido.' }),
  description: z.string().min(10, { message: 'A descrição precisa ter pelo menos 10 caracteres.' }),
});

export type SubmissionState = {
  errors?: {
    whatsappNumber?: string[];
    description?: string[];
  };
  message?: string | null;
  success?: boolean;
  newTicket?: Ticket;
};

export async function createTicket(prevState: SubmissionState, formData: FormData): Promise<SubmissionState> {
  const validatedFields = TicketSchema.safeParse({
    whatsappNumber: formData.get('whatsappNumber'),
    description: formData.get('description'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Erro de validação. Por favor, corrija os campos.',
      success: false,
    };
  }
  
  const { whatsappNumber, description } = validatedFields.data;

  let ticketCategory: TicketCategory | null = 'Outro';
  try {
    const classification = await classifyTicket({ ticketDescription: description });
    ticketCategory = classification.category;
  } catch (error) {
    console.error('AI classification failed, falling back to default category:', error);
  }

  try {
    const createdAt = new Date().toISOString();
    const newTicket: Ticket = {
      id: `TKT-${String(Date.now()).slice(-5)}`,
      whatsappNumber,
      description,
      status: 'Aberto',
      category: ticketCategory,
      createdAt,
      messages: [{
        id: `msg-${Date.now()}`,
        sender: 'user',
        text: description,
        createdAt: createdAt,
      }]
    };

    tickets.unshift(newTicket);

    revalidatePath('/admin');
    const sanitizedNumber = whatsappNumber.replace(/\D/g, '');
    revalidatePath(`/tickets/${sanitizedNumber}`);
    
    return { message: `Ticket ${newTicket.id} criado com sucesso!`, success: true, newTicket };
  } catch (error) {
    console.error('Failed to save ticket:', error);
    return { message: 'Erro no servidor ao tentar criar o ticket.', success: false };
  }
}

export async function updateTicketStatus(ticketId: string, status: TicketStatus) {
  const ticketIndex = tickets.findIndex(t => t.id === ticketId);
  if (ticketIndex === -1) {
    return { success: false, message: 'Ticket não encontrado.' };
  }
  
  tickets[ticketIndex].status = status;
  revalidatePath('/admin');
  
  return { success: true, message: 'Status do ticket atualizado.' };
}


export async function generateDraftForTicket(ticketId: string) {
   const ticket = tickets.find(t => t.id === ticketId);
   if (!ticket) {
     return { success: false, message: 'Ticket não encontrado.' };
   }
   
   try {
     const result = await generateResponseDraft({
       ticketDescription: ticket.category || 'Geral',
       customerQuestion: ticket.description,
     });
     
     ticket.responseDraft = result.draftResponse;
     revalidatePath('/admin');
     
     return { success: true, draft: result.draftResponse };
   } catch (error) {
     console.error('AI draft generation failed:', error);
     return { success: false, message: 'Falha ao gerar o rascunho.' };
   }
}

export type SendMessageState = {
    errors?: {
      message?: string[];
    };
    message?: string | null;
    success?: boolean;
};
  
const SendMessageSchema = z.object({
    ticketId: z.string(),
    whatsappNumber: z.string(),
    text: z.string().optional(),
    imageUrl: z.string().optional(),
});
  
export async function sendMessage(prevState: SendMessageState, formData: FormData): Promise<SendMessageState> {
    const validatedFields = SendMessageSchema.safeParse({
      ticketId: formData.get('ticketId'),
      whatsappNumber: formData.get('whatsappNumber'),
      text: formData.get('text'),
      imageUrl: formData.get('imageUrl'),
    });
  
    if (!validatedFields.success) {
      return {
        message: 'Dados inválidos.',
        success: false,
      };
    }
    
    const { ticketId, whatsappNumber, text, imageUrl } = validatedFields.data;
  
    if (!text && !imageUrl) {
        return {
            errors: { message: ['A mensagem não pode estar vazia.'] },
            message: 'Mensagem vazia.',
            success: false,
        }
    }
  
    const ticketIndex = tickets.findIndex(t => t.id === ticketId);
  
    if (ticketIndex === -1) {
      return { message: 'Ticket não encontrado.', success: false };
    }
    
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      sender: 'user' as const,
      text: text || '',
      imageUrl: imageUrl,
      createdAt: new Date().toISOString(),
    };
  
    tickets[ticketIndex].messages.push(newMessage);
    
    if (tickets[ticketIndex].status === 'Resolvido') {
      tickets[ticketIndex].status = 'Em Andamento';
    }
  
    revalidatePath(`/tickets/${whatsappNumber}/${ticketId}`);
    revalidatePath('/admin');
  
    return { success: true, message: 'Mensagem enviada.' };
}
