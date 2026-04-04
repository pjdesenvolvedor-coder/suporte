'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating a draft response for a support ticket.
 *
 * - generateResponseDraft - A function that handles the generation of a draft response.
 * - GenerateResponseDraftInput - The input type for the generateResponseDraft function.
 * - GenerateResponseDraftOutput - The return type for the generateResponseDraft function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResponseDraftInputSchema = z.object({
  ticketDescription: z
    .string()
    .describe('A brief description of the support ticket.'),
  customerQuestion: z
    .string()
    .describe('The specific question or issue raised by the customer.'),
});
export type GenerateResponseDraftInput = z.infer<
  typeof GenerateResponseDraftInputSchema
>;

const GenerateResponseDraftOutputSchema = z.object({
  draftResponse: z
    .string()
    .describe('A draft response for the customer based on the ticket details.'),
});
export type GenerateResponseDraftOutput = z.infer<
  typeof GenerateResponseDraftOutputSchema
>;

export async function generateResponseDraft(
  input: GenerateResponseDraftInput
): Promise<GenerateResponseDraftOutput> {
  return generateResponseDraftFlow(input);
}

const generateResponseDraftPrompt = ai.definePrompt({
  name: 'generateResponseDraftPrompt',
  input: {schema: GenerateResponseDraftInputSchema},
  output: {schema: GenerateResponseDraftOutputSchema},
  prompt: `You are a helpful and efficient customer support agent.
Your task is to generate a concise and polite draft response to a customer's support ticket.
Use the provided ticket description and customer's question to formulate an appropriate answer.

Ticket Description: {{{ticketDescription}}}
Customer's Question: {{{customerQuestion}}}

Draft a response in a professional and helpful tone.`,
});

const generateResponseDraftFlow = ai.defineFlow(
  {
    name: 'generateResponseDraftFlow',
    inputSchema: GenerateResponseDraftInputSchema,
    outputSchema: GenerateResponseDraftOutputSchema,
  },
  async input => {
    const {output} = await generateResponseDraftPrompt(input);
    return output!;
  }
);
