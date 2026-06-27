
'use server';
/**
 * @fileOverview A Genkit flow for recommending a fitness goal based on body assessment data.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFitnessGoalRecommendationInputSchema = z.object({
  heightCm: z.number().describe('The user\'s height in centimeters.'),
  weightKg: z.number().describe('The user\'s weight in kilograms.'),
  activityLevel: z
    .enum([
      'sedentary',
      'lightly_active',
      'moderately_active',
      'very_active',
      'super_active',
    ])
    .describe('The user\'s activity level.'),
});
export type GenerateFitnessGoalRecommendationInput = z.infer<
  typeof GenerateFitnessGoalRecommendationInputSchema
>;

const GenerateFitnessGoalRecommendationOutputSchema = z.object({
  suggestedGoal: z
    .enum(['Weight Gain', 'Muscle Gain', 'Fat Loss'])
    .describe('The suggested primary fitness goal based on body assessment.'),
  rationale: z
    .string()
    .describe(
      'A brief explanation of why this fitness goal was recommended, considering height, weight, and activity level.'
    ),
});
export type GenerateFitnessGoalRecommendationOutput = z.infer<
  typeof GenerateFitnessGoalRecommendationOutputSchema
>;

export async function generateFitnessGoalRecommendation(
  input: GenerateFitnessGoalRecommendationInput
): Promise<GenerateFitnessGoalRecommendationOutput> {
  return generateFitnessGoalRecommendationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fitnessGoalRecommendationPrompt',
  input: {schema: GenerateFitnessGoalRecommendationInputSchema},
  output: {schema: GenerateFitnessGoalRecommendationOutputSchema},
  prompt: `You are an expert fitness coach. Your task is to recommend a primary fitness goal (Weight Gain, Muscle Gain, or Fat Loss) based on the user's data and provide a brief rationale.

Here is the user's data:
Height: {{{heightCm}}} cm
Weight: {{{weightKg}}} kg
Activity Level: {{{activityLevel}}}

Consider the physical profile of the user to suggest a goal and a concise rationale.`,
});

const generateFitnessGoalRecommendationFlow = ai.defineFlow(
  {
    name: 'generateFitnessGoalRecommendationFlow',
    inputSchema: GenerateFitnessGoalRecommendationInputSchema,
    outputSchema: GenerateFitnessGoalRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
