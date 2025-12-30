'use server';

/**
 * @fileOverview An AI agent that provides tutoring assistance to students, using web search to verify information.
 *
 * - getTutoringAssistance - A function that provides tutoring assistance based on a question and uses a tool to search the web.
 * - GetTutoringAssistanceInput - The input type for the getTutoringAssistance function.
 * - GetTutoringAssistanceOutput - The return type for the getTutoringAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetTutoringAssistanceInputSchema = z.object({
  question: z.string().describe('The question the student is asking.'),
});
export type GetTutoringAssistanceInput = z.infer<typeof GetTutoringAssistanceInputSchema>;

const GetTutoringAssistanceOutputSchema = z.object({
  answer: z.string().describe('The answer to the question, incorporating information from the web if relevant.'),
});
export type GetTutoringAssistanceOutput = z.infer<typeof GetTutoringAssistanceOutputSchema>;

export async function getTutoringAssistance(input: GetTutoringAssistanceInput): Promise<GetTutoringAssistanceOutput> {
  return getTutoringAssistanceFlow(input);
}

const searchWeb = ai.defineTool(
  {
    name: 'searchWeb',
    description: 'Searches the web for relevant information to answer the question.',
    inputSchema: z.object({
      query: z.string().describe('The search query to use.'),
    }),
    outputSchema: z.string(),
  },
  async (input) => {
    // TODO: Implement web search functionality here.
    // This is a placeholder; replace with actual web search.
    return `Web search results for "${input.query}": Placeholder search results.  Include relevant information from the internet here`;
  }
);

const tutoringAssistancePrompt = ai.definePrompt({
  name: 'tutoringAssistancePrompt',
  input: {schema: GetTutoringAssistanceInputSchema},
  output: {schema: GetTutoringAssistanceOutputSchema},
  tools: [searchWeb],
  prompt: `You are an AI tutor. A student will ask you a question, and you should provide a helpful and relevant explanation.

If the question requires up-to-date information or verification, use the searchWeb tool to search for relevant information.  Use the information to generate a final response to the user.

Question: {{{question}}}`,
});

const getTutoringAssistanceFlow = ai.defineFlow(
  {
    name: 'getTutoringAssistanceFlow',
    inputSchema: GetTutoringAssistanceInputSchema,
    outputSchema: GetTutoringAssistanceOutputSchema,
  },
  async input => {
    const {output} = await tutoringAssistancePrompt(input);
    return output!;
  }
);
