'use server';

/**
 * @fileOverview Customizes an existing study plan based on user feedback.
 *
 * - customizeStudyPlan - A function that takes an existing plan and a customization request, and returns a new plan.
 * - CustomizeStudyPlanInput - The input type for the customizeStudyPlan function.
 * - CustomizeStudyPlanOutput - The return type for the customizeStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CustomizeStudyPlanInputSchema = z.object({
  studyPlan: z.string().describe('The existing study plan in Markdown format.'),
  customizationRequest: z.string().describe('The user\'s request for how to change the study plan. For example, "make it shorter" or "add more practice problems".'),
});
export type CustomizeStudyPlanInput = z.infer<typeof CustomizeStudyPlanInputSchema>;

const CustomizeStudyPlanOutputSchema = z.object({
  customizedStudyPlan: z.string().describe('The modified study plan in Markdown format, based on the user\'s request.'),
});
export type CustomizeStudyPlanOutput = z.infer<typeof CustomizeStudyPlanOutputSchema>;

export async function customizeStudyPlan(input: CustomizeStudyPlanInput): Promise<CustomizeStudyPlanOutput> {
  return customizeStudyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'customizeStudyPlanPrompt',
  input: {schema: CustomizeStudyPlanInputSchema},
  output: {schema: CustomizeStudyPlanOutputSchema},
  prompt: `You are an AI study assistant. A user has an existing study plan and wants to modify it.

Based on the user's request, update the provided study plan and return the new, complete plan in Markdown format.

Original Study Plan:
---
{{{studyPlan}}}
---

User's Customization Request: "{{{customizationRequest}}}"

Generate the new, complete, and customized study plan below. Ensure it is still a valid and coherent plan.
`,
});

const customizeStudyPlanFlow = ai.defineFlow(
  {
    name: 'customizeStudyPlanFlow',
    inputSchema: CustomizeStudyPlanInputSchema,
    outputSchema: CustomizeStudyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
