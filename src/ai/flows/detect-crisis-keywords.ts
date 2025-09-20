'use server';

/**
 * @fileOverview Crisis keyword detection flow.
 *
 * - detectCrisisKeywords - A function that detects crisis-related keywords in a given text.
 * - DetectCrisisKeywordsInput - The input type for the detectCrisisKeywords function.
 * - DetectCrisisKeywordsOutput - The return type for the detectCrisisKeywords function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectCrisisKeywordsInputSchema = z.object({
  text: z.string().describe('The text to analyze for crisis keywords.'),
});
export type DetectCrisisKeywordsInput = z.infer<typeof DetectCrisisKeywordsInputSchema>;

const DetectCrisisKeywordsOutputSchema = z.object({
  hasCrisisKeywords: z
    .boolean()
    .describe('Whether the input text contains crisis-related keywords.'),
  keywords: z.array(z.string()).describe('The crisis-related keywords found in the text.'),
});
export type DetectCrisisKeywordsOutput = z.infer<typeof DetectCrisisKeywordsOutputSchema>;

export async function detectCrisisKeywords(input: DetectCrisisKeywordsInput): Promise<DetectCrisisKeywordsOutput> {
  return detectCrisisKeywordsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectCrisisKeywordsPrompt',
  input: {schema: DetectCrisisKeywordsInputSchema},
  output: {schema: DetectCrisisKeywordsOutputSchema},
  prompt: `You are a crisis detection AI. Your job is to analyze the given text and determine if it contains any crisis-related keywords, such as \"suicide\", \"depressed\", \"harm\", or other similar terms indicating a potential crisis situation. Return whether crisis keywords were detected, and if so, which keywords were detected.

Text: {{{text}}}`,
});

const detectCrisisKeywordsFlow = ai.defineFlow(
  {
    name: 'detectCrisisKeywordsFlow',
    inputSchema: DetectCrisisKeywordsInputSchema,
    outputSchema: DetectCrisisKeywordsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
