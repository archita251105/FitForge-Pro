
export interface Exercise {
  id: string;
  name: string;
  category: string;
  subsection: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageId: string;
}

export const EXERCISES: Exercise[] = [
  // LEGS
  { id: 'l1', name: 'Barbell Squat', category: 'Legs', subsection: 'Quads', difficulty: 'Advanced', imageId: 'squat' },
  { id: 'l2', name: 'Leg Press', category: 'Legs', subsection: 'Quads', difficulty: 'Intermediate', imageId: 'extension' },
  { id: 'l3', name: 'Leg Extension', category: 'Legs', subsection: 'Quads', difficulty: 'Beginner', imageId: 'extension' },
  { id: 'l4', name: 'Romanian Deadlift', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Advanced', imageId: 'deadlift' },
  { id: 'l5', name: 'Lying Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageId: 'extension' },
  { id: 'l6', name: 'Seated Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageId: 'extension' },
  { id: 'l7', name: 'Hip Thrust', category: 'Legs', subsection: 'Glutes', difficulty: 'Intermediate', imageId: 'deadlift' },
  { id: 'l8', name: 'Glute Bridge', category: 'Legs', subsection: 'Glutes', difficulty: 'Beginner', imageId: 'deadlift' },
  { id: 'l9', name: 'Sumo Deadlift', category: 'Legs', subsection: 'Glutes', difficulty: 'Advanced', imageId: 'deadlift' },
  { id: 'l10', name: 'Hip Adduction Machine', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageId: 'extension' },
  { id: 'l11', name: 'Sumo Squat', category: 'Legs', subsection: 'Adductors', difficulty: 'Intermediate', imageId: 'squat' },
  { id: 'l12', name: 'Side Lunge', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageId: 'squat' },

  // SHOULDERS
  { id: 's1', name: 'Overhead Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Intermediate', imageId: 'press' },
  { id: 's2', name: 'Dumbbell Front Raise', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Beginner', imageId: 'press' },
  { id: 's3', name: 'Arnold Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Advanced', imageId: 'press' },
  { id: 's4', name: 'Dumbbell Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Beginner', imageId: 'press' },
  { id: 's5', name: 'Cable Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageId: 'fly' },
  { id: 's6', name: 'Upright Row', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageId: 'row' },
  { id: 's7', name: 'Face Pull', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageId: 'fly' },
  { id: 's8', name: 'Reverse Pec Deck', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageId: 'fly' },
  { id: 's9', name: 'Rear Delt Fly', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Intermediate', imageId: 'fly' },

  // BACK
  { id: 'b1', name: 'Pull-Up', category: 'Back', subsection: 'Lats', difficulty: 'Advanced', imageId: 'pulldown' },
  { id: 'b2', name: 'Lat Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Beginner', imageId: 'pulldown' },
  { id: 'b3', name: 'Straight Arm Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Intermediate', imageId: 'pulldown' },
  { id: 'b4', name: 'Barbell Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Advanced', imageId: 'row' },
  { id: 'b5', name: 'Seated Cable Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Beginner', imageId: 'row' },
  { id: 'b6', name: 'T-Bar Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Intermediate', imageId: 'row' },
  { id: 'b7', name: 'Deadlift', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageId: 'deadlift' },
  { id: 'b8', name: 'Back Extension', category: 'Back', subsection: 'Lower Back', difficulty: 'Beginner', imageId: 'deadlift' },
  { id: 'b9', name: 'Good Morning', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageId: 'deadlift' },
  { id: 'b10', name: 'Barbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageId: 'row' },
  { id: 'b11', name: 'Dumbbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageId: 'row' },
  { id: 'b12', name: 'Farmer’s Walk', category: 'Back', subsection: 'Traps', difficulty: 'Intermediate', imageId: 'deadlift' },

  // BICEPS
  { id: 'bi1', name: 'Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageId: 'curl' },
  { id: 'bi2', name: 'Reverse Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Intermediate', imageId: 'curl' },
  { id: 'bi3', name: 'Rope Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageId: 'curl' },
  { id: 'bi4', name: 'Incline Dumbbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageId: 'curl' },
  { id: 'bi5', name: 'Drag Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageId: 'curl' },
  { id: 'bi6', name: 'Close Grip Barbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageId: 'curl' },
  { id: 'bi7', name: 'Preacher Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Beginner', imageId: 'curl' },
  { id: 'bi8', name: 'Wide Grip Barbell Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Intermediate', imageId: 'curl' },
  { id: 'bi9', name: 'Spider Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Advanced', imageId: 'curl' },

  // CHEST
  { id: 'c1', name: 'Incline Bench Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Advanced', imageId: 'bench' },
  { id: 'c2', name: 'Incline Dumbbell Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageId: 'bench' },
  { id: 'c3', name: 'Low to High Cable Fly', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageId: 'fly' },
  { id: 'c4', name: 'Flat Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Intermediate', imageId: 'bench' },
  { id: 'c5', name: 'Dumbbell Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageId: 'bench' },
  { id: 'c6', name: 'Push-Up', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageId: 'bench' },
  { id: 'c7', name: 'Dips', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageId: 'fly' },
  { id: 'c8', name: 'Decline Bench Press', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageId: 'bench' },
  { id: 'c9', name: 'Cable High to Low Fly', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Intermediate', imageId: 'fly' },

  // TRICEPS
  { id: 't1', name: 'Overhead Dumbbell Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Intermediate', imageId: 'tricep' },
  { id: 't2', name: 'Skull Crusher', category: 'Triceps', subsection: 'Long Head', difficulty: 'Advanced', imageId: 'tricep' },
  { id: 't3', name: 'Cable Overhead Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Beginner', imageId: 'tricep' },
  { id: 't4', name: 'Close Grip Bench Press', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Advanced', imageId: 'bench' },
  { id: 't5', name: 'Reverse Grip Pushdown', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageId: 'tricep' },
  { id: 't6', name: 'Diamond Push-Up', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageId: 'tricep' },
  { id: 't7', name: 'Rope Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageId: 'tricep' },
  { id: 't8', name: 'Straight Bar Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageId: 'tricep' },
  { id: 't9', name: 'Triceps Kickback', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageId: 'tricep' },
];
