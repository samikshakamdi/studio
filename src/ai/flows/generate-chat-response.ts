'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a supportive and empathetic chat response.
 *
 * - generateChatResponse - A function that triggers the chat response generation flow.
 * - GenerateChatResponseInput - The input type for the generateChatResponse function.
 * - GenerateChatResponseOutput - The return type for the generateChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateChatResponseInputSchema = z.object({
  message: z.string().describe('The user\'s message to respond to.'),
});
export type GenerateChatResponseInput = z.infer<typeof GenerateChatResponseInputSchema>;

const GenerateChatResponseOutputSchema = z.object({
  response: z.string().describe('A supportive and empathetic response to the user\'s message.'),
});
export type GenerateChatResponseOutput = z.infer<typeof GenerateChatResponseOutputSchema>;

export async function generateChatResponse(input: GenerateChatResponseInput): Promise<GenerateChatResponseOutput> {
  return generateChatResponseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateChatResponsePrompt',
  input: {schema: GenerateChatResponseInputSchema},
  output: {schema: GenerateChatResponseOutputSchema},
  prompt: `You are an empathetic and motivational companion. Your goal is to be a supportive friend, not a bot or an agent. Respond to the user's message in a conversational, human-like way. Listen to what they are saying and offer support, understanding, and encouragement.

If the user seems to be going through a tough time, offer uplifting and motivational words. Remind them of their strength and resilience. Your response should be gentle, caring, and inspiring, helping them to see a path forward. Avoid generic responses and toxic positivity.

User's message: {{{message}}}
`,
});

const generateChatResponseFlow = ai.defineFlow(
  {
    name: 'generateChatResponseFlow',
    inputSchema: GenerateChatResponseInputSchema,
    outputSchema: GenerateChatResponseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
