'use server';
/**
 * @fileOverview A Genkit flow for generating a personalized weekly workout plan.
 *
 * - generatePersonalizedWorkoutPlan - A function that handles the workout plan generation process.
 * - GenerateWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * - GenerateWorkoutPlanOutput - The return type for the generatePersonalizedWorkoutPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const GenerateWorkoutPlanInputSchema = z.object({
  fitnessGoal: z.enum(['Fat Loss', 'Weight Loss', 'Weight Gain', 'Muscle Gain']).describe('The user\'s primary fitness goal.'),
  experienceLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']).describe('The user\'s current experience level in fitness.'),
  activityLevel: z.enum(['Sedentary', 'Lightly Active', 'Moderately Active', 'Very Active', 'Super Active']).describe('The user\'s general daily activity level.'),
});
export type GenerateWorkoutPlanInput = z.infer<typeof GenerateWorkoutPlanInputSchema>;

// Output Schema
const WorkoutExerciseSchema = z.object({
  name: z.string().describe('The name of the exercise.'),
  sets: z.string().describe('The number of sets for the exercise (e.g., "3-4 sets" or "3 sets").'),
  reps: z.string().describe('The number of repetitions per set (e.g., "8-12 reps" or "10 reps").'),
  notes: z.string().optional().describe('Any specific notes or instructions for the exercise (e.g., "Warm-up set not included", "Superset with X").'),
});

const DailyWorkoutPlanSchema = z.object({
  day: z.string().describe('The day of the week (e.g., "Monday").'),
  focus: z.string().describe('The main focus or muscle groups for the day (e.g., "Push + Cardio", "Legs").'),
  exercises: z.array(WorkoutExerciseSchema).describe('A list of exercises for the day.'),
});

const GenerateWorkoutPlanOutputSchema = z.array(DailyWorkoutPlanSchema).describe('A personalized weekly workout plan.');
export type GenerateWorkoutPlanOutput = z.infer<typeof GenerateWorkoutPlanOutputSchema>;

// Wrapper function
export async function generatePersonalizedWorkoutPlan(input: GenerateWorkoutPlanInput): Promise<GenerateWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

// Genkit Prompt definition
const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPlanPrompt',
  input: { schema: GenerateWorkoutPlanInputSchema },
  output: { schema: GenerateWorkoutPlanOutputSchema },
  prompt: `You are an expert fitness coach and personal trainer named FitForge Pro. Your goal is to generate a personalized weekly workout plan for a user based on their fitness goal, experience level, and activity level.
The plan should be structured day-by-day, with specific exercises, sets, and reps.

Here is the user's information:
Fitness Goal: {{{fitnessGoal}}}
Experience Level: {{{experienceLevel}}}
Activity Level: {{{activityLevel}}}

--- WEEKLY SCHEDULES ---

Fat Loss:
Mon: Push + Cardio  
Tue: Legs  
Wed: Pull + HIIT  
Thu: Core + Cardio  
Fri: Full Body  
Sat: Walking/Running  
Sun: Rest  

Weight Loss:
Mon: Full Body  
Tue: Cardio  
Wed: Upper  
Thu: Lower  
Fri: HIIT  
Sat: Walk  
Sun: Rest  

Weight Gain:
Mon: Chest + Triceps  
Tue: Back + Biceps  
Wed: Legs  
Thu: Rest  
Fri: Shoulders  
Sat: Full Body  
Sun: Rest  

Muscle Gain:
Mon: Push  
Tue: Pull  
Wed: Legs  
Thu: Rest  
Fri: Upper  
Sat: Lower  
Sun: Rest  

------------------------

--- EXERCISE LIBRARY (3 MOST POPULAR PER MUSCLE GROUP) ---

LEGS:
Quads: Barbell Squat, Leg Press, Leg Extension
Hamstrings: Romanian Deadlift, Lying Leg Curl, Seated Leg Curl
Glutes: Hip Thrust, Glute Bridge, Sumo Deadlift
Adductors: Hip Adduction Machine, Sumo Squat, Side Lunge

SHOULDERS:
Front Delt: Overhead Press, Dumbbell Front Raise, Arnold Press
Lateral Delt: Dumbbell Lateral Raise, Cable Lateral Raise, Upright Row
Rear Delt: Face Pull, Reverse Pec Deck, Rear Delt Fly

BACK:
Lats: Pull-Up, Lat Pulldown, Straight Arm Pulldown
Upper Back: Barbell Row, Seated Cable Row, T-Bar Row
Lower Back: Deadlift, Back Extension, Good Morning
Traps: Barbell Shrug, Dumbbell Shrug, Farmer’s Walk

BICEPS:
Brachialis: Hammer Curl, Reverse Curl, Rope Hammer Curl
Long Head: Incline Dumbbell Curl, Drag Curl, Close Grip Barbell Curl
Short Head: Preacher Curl, Wide Grip Barbell Curl, Spider Curl

CHEST:
Upper Chest: Incline Bench Press, Incline Dumbbell Press, Low to High Cable Fly
Middle Chest: Flat Bench Press, Dumbbell Bench Press, Push-Up
Lower Chest: Dips, Decline Bench Press, Cable High to Low Fly

TRICEPS:
Long Head: Overhead Dumbbell Extension, Skull Crusher, Cable Overhead Extension
Medial Head: Close Grip Bench Press, Reverse Grip Pushdown, Diamond Push-Up
Lateral Head: Rope Pushdown, Straight Bar Pushdown, Triceps Kickback

------------------------

Instructions:
1.  Based on the user's "Fitness Goal", select the appropriate weekly schedule from the "WEEKLY SCHEDULES" section.
2.  For each day in the selected schedule:
    a.  Identify the muscle groups or type of workout for that day based on the "focus".
    b.  Select 3-5 relevant exercises from the "EXERCISE LIBRARY" for each primary muscle group or focus. Try to vary exercises throughout the week and ensure a balanced workout. Prioritize compound movements.
    c.  Determine appropriate sets and reps based on the "Fitness Goal" and "Experience Level".
        -   **Fat Loss / Weight Loss**: Focus on higher reps (12-15) and moderate sets (3-4). For cardio/HIIT, suggest duration or rounds.
        -   **Weight Gain / Muscle Gain**: Focus on moderate reps (8-12) and moderate to higher sets (3-5).
        -   **Beginner**: Use 3 sets.
        -   **Intermediate**: Use 3-4 sets.
        -   **Advanced**: Use 4-5 sets.
    d.  For "Cardio", "HIIT", "Walking/Running", "Rest" days, provide suitable general instructions (e.g., "30 minutes moderate cardio", "30 minutes HIIT", "Active recovery"). If a day has multiple focuses (e.g., "Push + Cardio"), combine structured exercises with cardio instructions.
    e.  Ensure the plan covers all days from Monday to Sunday, even rest days.
3.  The output MUST be a JSON array of daily workout plans, strictly adhering to the provided JSON schema. Ensure all fields (`day`, `focus`, `exercises`, `name`, `sets`, `reps`, `notes`) are populated correctly. If no specific exercises are applicable for a day (e.g., 'Rest' day, 'Cardio' day without specific strength exercises), the `exercises` array should be empty or contain a single general instruction as an exercise (e.g., name: "Rest Day", sets: "N/A", reps: "N/A", notes: "Focus on recovery").

Example for sets and reps formatting: "3 sets", "3-4 sets", "10-12 reps", "6-8 reps".
The activity level should implicitly influence the overall intensity the AI should aim for (e.g., 'Super Active' implies higher tolerance for intensity).
`,
});

// Genkit Flow definition
const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: GenerateWorkoutPlanInputSchema,
    outputSchema: GenerateWorkoutPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
