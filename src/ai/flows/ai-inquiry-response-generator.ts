'use server';
/**
 * @fileOverview This file implements a Genkit flow for an AI administrative assistant.
 * It generates draft email responses to client inquiries received through a contact form.
 *
 * - generateInquiryResponse - A function that handles the inquiry response generation process.
 * - InquiryResponseInput - The input type for the generateInquiryResponse function.
 * - InquiryResponseOutput - The return type for the generateInquiryResponse function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InquiryResponseInputSchema = z.object({
  senderName: z.string().describe('The name of the person who sent the inquiry.'),
  senderEmail: z.string().email().describe('The email address of the sender.'),
  inquirySubject: z.string().describe('The subject line of the inquiry.'),
  inquiryMessage: z.string().describe('The full message content of the inquiry.'),
});
export type InquiryResponseInput = z.infer<typeof InquiryResponseInputSchema>;

const InquiryResponseOutputSchema = z.object({
  draftResponseSubject: z.string().describe('A suggested subject line for the reply email.'),
  draftResponseMessage: z.string().describe('The generated draft response message.'),
});
export type InquiryResponseOutput = z.infer<typeof InquiryResponseOutputSchema>;

export async function generateInquiryResponse(input: InquiryResponseInput): Promise<InquiryResponseOutput> {
  return inquiryResponseGeneratorFlow(input);
}

const inquiryResponsePrompt = ai.definePrompt({
  name: 'inquiryResponsePrompt',
  input: { schema: InquiryResponseInputSchema },
  output: { schema: InquiryResponseOutputSchema },
  prompt: `You are a professional administrative assistant for 'ModernBuild Connect', a modern construction company.
Your task is to generate a draft email response to a client inquiry. The response should be polite, professional, and address the client's questions or requests based on their inquiry.

Here is the client's inquiry details:

Sender Name: {{{senderName}}}
Sender Email: {{{senderEmail}}}
Subject: {{{inquirySubject}}}
Message: {{{inquiryMessage}}}

Please generate a suitable subject line for the reply and the body of the email response.
The response should reassure the client that their inquiry has been received and that someone will follow up shortly, or provide initial information if possible.

Output should be a JSON object with 'draftResponseSubject' and 'draftResponseMessage' fields.`,
});

const inquiryResponseGeneratorFlow = ai.defineFlow(
  {
    name: 'inquiryResponseGeneratorFlow',
    inputSchema: InquiryResponseInputSchema,
    outputSchema: InquiryResponseOutputSchema,
  },
  async (input) => {
    const { output } = await inquiryResponsePrompt(input);
    return output!;
  }
);
