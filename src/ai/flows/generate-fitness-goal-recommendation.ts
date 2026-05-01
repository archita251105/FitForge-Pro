'use server';
/**
 * @fileOverview A Genkit flow for recommending a fitness goal based on body assessment data.
 *
 * - generateFitnessGoalRecommendation - A function that handles the fitness goal recommendation process.
 * - GenerateFitnessGoalRecommendationInput - The input type for the generateFitnessGoalRecommendation function.
 * - GenerateFitnessGoalRecommendationOutput - The return type for the generateFitnessGoalRecommendation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFitnessGoalRecommendationInputSchema = z.object({
  heightCm: z.number().describe('The user\u0027s height in centimeters.'),
  weightKg: z.number().describe('The user\u0027s weight in kilograms.'),
  activityLevel: z
    .enum([
      'sedentary',
      'lightly_active',
      'moderately_active',
      'very_active',
      'super_active',
    ])
    .describe('The user\u0027s activity level.'),
  bmi: z.number().describe('The user\u0027s calculated Body Mass Index.'),
  isUnderweight: z
    .boolean()
    .describe('True if the user\u0027s BMI indicates they are underweight.'),
  isNormalWeight: z
    .boolean()
    .describe('True if the user\u0027s BMI indicates they are of normal weight.'),
  isOverweight: z
    .boolean()
    .describe('True if the user\u0027s BMI indicates they are overweight.'),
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
      'A brief explanation of why this fitness goal was recommended, considering BMI and activity level.'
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
  prompt: `You are an expert fitness coach. Your task is to recommend a primary fitness goal (Weight Gain, Muscle Gain, or Fat Loss) based on the user's body assessment data and provide a brief rationale.

Here is the user's data:
Height: {{{heightCm}}} cm
Weight: {{{weightKg}}} kg
Activity Level: {{{activityLevel}}}
BMI: {{{bmi}}}
Underweight: {{{isUnderweight}}}
Normal Weight: {{{isNormalWeight}}}
Overweight: {{{isOverweight}}}

Consider the following general guidelines for recommendations:
- If the user is underweight (isUnderweight is true), suggest 'Weight Gain'.
- If the user is of normal weight (isNormalWeight is true), suggest 'Muscle Gain'.
- If the user is overweight (isOverweight is true), suggest 'Fat Loss'.

Provide the suggested goal and a concise rationale.`,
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
