'use server';

/**
 * @fileOverview Generates a personalized study plan based on user inputs.
 *
 * - generateStudyPlan - A function that generates a study plan.
 * - GenerateStudyPlanInput - The input type for the generateStudyPlan function.
 * - GenerateStudyPlanOutput - The return type for the generateStudyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStudyPlanInputSchema = z.object({
  courseName: z.string().describe('The name of the course for which to generate a study plan.'),
  examDate: z.string().describe('The date of the exam for which to prepare. Format as YYYY-MM-DD.'),
  learningPreferences: z.string().describe('The learning preferences of the student, e.g., visual, auditory, kinesthetic.'),
  topics: z.string().describe('The list of topics to study for the course. Separated by commas.'),
});
export type GenerateStudyPlanInput = z.infer<typeof GenerateStudyPlanInputSchema>;

const GenerateStudyPlanOutputSchema = z.object({
  studyPlan: z.string().describe('A personalized study plan in Markdown format. Use headings for weeks and days.'),
});
export type GenerateStudyPlanOutput = z.infer<typeof GenerateStudyPlanOutputSchema>;

export async function generateStudyPlan(input: GenerateStudyPlanInput): Promise<GenerateStudyPlanOutput> {
  return generateStudyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStudyPlanPrompt',
  input: {schema: GenerateStudyPlanInputSchema},
  output: {schema: GenerateStudyPlanOutputSchema},
  prompt: `You are an AI study assistant. Generate a personalized study plan in Markdown format for a student based on the following information:

Course Name: {{{courseName}}}
Exam Date: {{{examDate}}}
Learning Preferences: {{{learningPreferences}}}
Topics: {{{topics}}}

The study plan should be detailed and easy to follow. Use Markdown headings for weeks and days (e.g., '# Week 1: Topic', '## Day 1: Sub-topic'). It should include specific topics to study each day, and should accommodate the student's learning preferences. Be sure to include practice problems and review sessions.
`,
});

const generateStudyPlanFlow = ai.defineFlow(
  {
    name: 'generateStudyPlanFlow',
    inputSchema: GenerateStudyPlanInputSchema,
    outputSchema: GenerateStudyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
