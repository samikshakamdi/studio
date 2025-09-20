'use server';

/**
 * @fileOverview This file defines a Genkit flow for analyzing the user's previous conversation log
 * and providing a supportive summary of their mood.
 * 
 * - analyzePreviousConversation - A function that triggers the analysis flow.
 * - AnalyzePreviousConversationInput - The input type for the analyzePreviousConversation function (currently void).
 * - AnalyzePreviousConversationOutput - The return type for the analyzePreviousConversation function, containing the summary.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzePreviousConversationInputSchema = z.object({
  conversationLog: z.string().describe('The conversation log to analyze.')
});
export type AnalyzePreviousConversationInput = z.infer<typeof AnalyzePreviousConversationInputSchema>;

const AnalyzePreviousConversationOutputSchema = z.object({
  summary: z.string().describe('A supportive summary of the user\'s mood based on the conversation log.'),
});
export type AnalyzePreviousConversationOutput = z.infer<typeof AnalyzePreviousConversationOutputSchema>;

export async function analyzePreviousConversation(input: AnalyzePreviousConversationInput): Promise<AnalyzePreviousConversationOutput> {
  return analyzePreviousConversationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzePreviousConversationPrompt',
  input: {schema: AnalyzePreviousConversationInputSchema},
  output: {schema: AnalyzePreviousConversationOutputSchema},
  prompt: `You are a mental health support chatbot. Analyze the following conversation log and provide a supportive summary of the user\'s mood. Focus on identifying key emotions and providing encouragement. If the conversation log is empty or unavailable, respond with a message indicating that no logs exist and encouraging the user to start a conversation.

Conversation Log: {{{conversationLog}}}
`,
});

const analyzePreviousConversationFlow = ai.defineFlow(
  {
    name: 'analyzePreviousConversationFlow',
    inputSchema: AnalyzePreviousConversationInputSchema,
    outputSchema: AnalyzePreviousConversationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
