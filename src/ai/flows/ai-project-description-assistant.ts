'use server';
/**
 * @fileOverview An AI assistant for generating engaging project descriptions.
 *
 * - generateProjectDescription - A function that generates a project description based on factual details.
 * - GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * - GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionInputSchema = z.object({
  projectName: z.string().describe('The name of the construction project.'),
  location: z.string().describe('The geographical location of the project.'),
  projectType: z
    .string()
    .describe('The type of construction project (e.g., residential, commercial, infrastructure).'),
  materialsUsed: z
    .array(z.string())
    .describe('A list of key materials used in the project (e.g., steel, concrete, glass, wood).'),
  projectSize: z.string().describe('The approximate size or scale of the project (e.g., 5000 sq ft, 10-story building, 2km road).'),
  clientName: z.string().optional().describe('The name of the client, if applicable and public.'),
  completionDate: z.string().optional().describe('The month and year when the project was completed.'),
  keyFeatures: z.array(z.string()).optional().describe('A list of unique or notable features of the project.'),
  challengesOvercome: z.array(z.string()).optional().describe('A list of significant challenges faced and overcome during the project.'),
});
export type GenerateProjectDescriptionInput = z.infer<typeof GenerateProjectDescriptionInputSchema>;

const GenerateProjectDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe(
      'An engaging, unique, and comprehensive project description suitable for website and marketing materials.'
    ),
});
export type GenerateProjectDescriptionOutput = z.infer<
  typeof GenerateProjectDescriptionOutputSchema
>;

export async function generateProjectDescription(
  input: GenerateProjectDescriptionInput
): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const projectDescriptionPrompt = ai.definePrompt({
  name: 'projectDescriptionPrompt',
  input: { schema: GenerateProjectDescriptionInputSchema },
  output: { schema: GenerateProjectDescriptionOutputSchema },
  prompt: `You are an expert copywriter for a modern construction company. Your goal is to generate an engaging, unique, and comprehensive project description for our website and marketing materials based on the provided factual details.

Craft a compelling narrative that highlights the project's significance, our company's expertise, and the value delivered. Ensure the tone is professional yet appealing to potential clients.

Project Name: {{{projectName}}}
Location: {{{location}}}
Project Type: {{{projectType}}}
Key Materials Used: {{#each materialsUsed}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
Project Size: {{{projectSize}}}
{{#if clientName}}Client: {{{clientName}}}{{/if}}
{{#if completionDate}}Completion Date: {{{completionDate}}}{{/if}}
{{#if keyFeatures}}Key Features: {{#each keyFeatures}}- {{{this}}}\n{{/each}}{{/if}}
{{#if challengesOvercome}}Challenges Overcome: {{#each challengesOvercome}}- {{{this}}}\n{{/each}}{{/if}}

Generate the description now:`,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async (input) => {
    const {output} = await projectDescriptionPrompt(input);
    return output!;
  }
);
