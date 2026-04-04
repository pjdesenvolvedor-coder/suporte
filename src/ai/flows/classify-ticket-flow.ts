'use server';
/**
 * @fileOverview A Genkit flow for classifying support tickets.
 *
 * - classifyTicket - A function that handles the ticket classification process.
 * - ClassifyTicketInput - The input type for the classifyTicket function.
 * - ClassifyTicketOutput - The return type for the classifyTicket function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TicketCategorySchema = z.enum([
  'Faturamento',
  'Problema Técnico',
  'Dúvida Geral',
  'Cancelamento',
  'Renovação',
  'Outro'
]);

const ClassifyTicketInputSchema = z.object({
  ticketDescription: z.string().describe("A brief description of the support ticket's issue.")
});
export type ClassifyTicketInput = z.infer<typeof ClassifyTicketInputSchema>;

const ClassifyTicketOutputSchema = z.object({
  category: TicketCategorySchema.describe('The classified category of the support ticket.'),
  reasoning: z.string().optional().describe('An optional brief explanation for the classification.')
});
export type ClassifyTicketOutput = z.infer<typeof ClassifyTicketOutputSchema>;

const classifyTicketPrompt = ai.definePrompt({
  name: 'classifyTicketPrompt',
  input: {schema: ClassifyTicketInputSchema},
  output: {schema: ClassifyTicketOutputSchema},
  prompt: `Você é um assistente de IA especializado em classificar tickets de suporte.\nSua tarefa é analisar a descrição do ticket e atribuir uma das seguintes categorias:\n- Faturamento (Billing/Invoicing issues, payment problems, subscription costs)\n- Problema Técnico (Technical problems, errors, malfunctions, bugs)\n- Dúvida Geral (General questions, information requests, how-to questions)\n- Cancelamento (Subscription cancellation requests, service termination)\n- Renovação (Subscription renewal inquiries, auto-renewal issues)\n- Outro (Any other issue not covered by the above categories)\n\nForneça a categoria mais apropriada para a descrição do ticket abaixo.\nAlém da categoria, forneça um breve raciocínio para sua escolha, se possível.\n\nDescrição do Ticket: {{{ticketDescription}}}`
});

const classifyTicketFlow = ai.defineFlow(
  {
    name: 'classifyTicketFlow',
    inputSchema: ClassifyTicketInputSchema,
    outputSchema: ClassifyTicketOutputSchema
  },
  async input => {
    const {output} = await classifyTicketPrompt(input);
    if (!output) {
      throw new Error('Failed to classify ticket: No output from prompt.');
    }
    return output;
  }
);

export async function classifyTicket(
  input: ClassifyTicketInput
): Promise<ClassifyTicketOutput> {
  return classifyTicketFlow(input);
}
