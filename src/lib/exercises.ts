
export interface Exercise {
  id: string;
  name: string;
  category: string;
  subsection: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageUrl: string;
  imageHint: string;
}

export const EXERCISES: Exercise[] = [
  // LEGS
  { id: 'l1', name: 'Barbell Squat', category: 'Legs', subsection: 'Quads', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/sq1/800/600', imageHint: 'squat workout' },
  { id: 'l2', name: 'Leg Press', category: 'Legs', subsection: 'Quads', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/lp1/800/600', imageHint: 'leg press' },
  { id: 'l3', name: 'Leg Extension', category: 'Legs', subsection: 'Quads', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/le1/800/600', imageHint: 'leg extension' },
  { id: 'l4', name: 'Romanian Deadlift', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/rdl1/800/600', imageHint: 'deadlift exercise' },
  { id: 'l5', name: 'Lying Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/lc1/800/600', imageHint: 'leg curl' },
  { id: 'l6', name: 'Seated Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/slc1/800/600', imageHint: 'leg curl' },
  { id: 'l7', name: 'Hip Thrust', category: 'Legs', subsection: 'Glutes', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/ht1/800/600', imageHint: 'hip thrust' },
  { id: 'l8', name: 'Glute Bridge', category: 'Legs', subsection: 'Glutes', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/gb1/800/600', imageHint: 'glute bridge' },
  { id: 'l9', name: 'Sumo Deadlift', category: 'Legs', subsection: 'Glutes', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/sd1/800/600', imageHint: 'sumo deadlift' },
  { id: 'l10', name: 'Hip Adduction Machine', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/ha1/800/600', imageHint: 'hip adduction' },
  { id: 'l11', name: 'Sumo Squat', category: 'Legs', subsection: 'Adductors', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/ss1/800/600', imageHint: 'sumo squat' },
  { id: 'l12', name: 'Side Lunge', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/sl1/800/600', imageHint: 'side lunge' },

  // SHOULDERS
  { id: 's1', name: 'Overhead Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/op1/800/600', imageHint: 'overhead press' },
  { id: 's2', name: 'Dumbbell Front Raise', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/fr1/800/600', imageHint: 'front raise' },
  { id: 's3', name: 'Arnold Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/ap1/800/600', imageHint: 'arnold press' },
  { id: 's4', name: 'Dumbbell Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/lr1/800/600', imageHint: 'lateral raise' },
  { id: 's5', name: 'Cable Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/clr1/800/600', imageHint: 'cable lateral' },
  { id: 's6', name: 'Upright Row', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/ur1/800/600', imageHint: 'upright row' },
  { id: 's7', name: 'Face Pull', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/fp1/800/600', imageHint: 'face pull' },
  { id: 's8', name: 'Reverse Pec Deck', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/rpd1/800/600', imageHint: 'reverse pec' },
  { id: 's9', name: 'Rear Delt Fly', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/rdf1/800/600', imageHint: 'rear delt' },

  // BACK
  { id: 'b1', name: 'Pull-Up', category: 'Back', subsection: 'Lats', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/pu1/800/600', imageHint: 'pull up' },
  { id: 'b2', name: 'Lat Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/lp2/800/600', imageHint: 'lat pulldown' },
  { id: 'b3', name: 'Straight Arm Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/sap1/800/600', imageHint: 'straight arm' },
  { id: 'b4', name: 'Barbell Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/br1/800/600', imageHint: 'barbell row' },
  { id: 'b5', name: 'Seated Cable Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/scr1/800/600', imageHint: 'cable row' },
  { id: 'b6', name: 'T-Bar Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/tbr1/800/600', imageHint: 'tbar row' },
  { id: 'b7', name: 'Deadlift', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/dl1/800/600', imageHint: 'deadlift gym' },
  { id: 'b8', name: 'Back Extension', category: 'Back', subsection: 'Lower Back', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/be1/800/600', imageHint: 'back extension' },
  { id: 'b9', name: 'Good Morning', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/gm1/800/600', imageHint: 'good morning' },
  { id: 'b10', name: 'Barbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/bs1/800/600', imageHint: 'barbell shrug' },
  { id: 'b11', name: 'Dumbbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/ds1/800/600', imageHint: 'dumbbell shrug' },
  { id: 'b12', name: 'Farmer’s Walk', category: 'Back', subsection: 'Traps', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/fw1/800/600', imageHint: 'farmers walk' },

  // BICEPS
  { id: 'bi1', name: 'Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/hc1/800/600', imageHint: 'hammer curl' },
  { id: 'bi2', name: 'Reverse Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/rc1/800/600', imageHint: 'reverse curl' },
  { id: 'bi3', name: 'Rope Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/rhc1/800/600', imageHint: 'hammer curl' },
  { id: 'bi4', name: 'Incline Dumbbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/idc1/800/600', imageHint: 'incline curl' },
  { id: 'bi5', name: 'Drag Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/dc1/800/600', imageHint: 'drag curl' },
  { id: 'bi6', name: 'Close Grip Barbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/cgbc1/800/600', imageHint: 'bicep curl' },
  { id: 'bi7', name: 'Preacher Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/pc1/800/600', imageHint: 'preacher curl' },
  { id: 'bi8', name: 'Wide Grip Barbell Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/wgbc1/800/600', imageHint: 'bicep curl' },
  { id: 'bi9', name: 'Spider Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/sc1/800/600', imageHint: 'spider curl' },

  // CHEST
  { id: 'c1', name: 'Incline Bench Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/ibp1/800/600', imageHint: 'incline bench' },
  { id: 'c2', name: 'Incline Dumbbell Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/idp1/800/600', imageHint: 'incline bench' },
  { id: 'c3', name: 'Low to High Cable Fly', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/lhcf1/800/600', imageHint: 'cable fly' },
  { id: 'c4', name: 'Flat Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/fbp1/800/600', imageHint: 'bench press' },
  { id: 'c5', name: 'Dumbbell Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/dbp1/800/600', imageHint: 'bench press' },
  { id: 'c6', name: 'Push-Up', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/pu2/800/600', imageHint: 'push up' },
  { id: 'c7', name: 'Dips', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/d1/800/600', imageHint: 'dips gym' },
  { id: 'c8', name: 'Decline Bench Press', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/dbp2/800/600', imageHint: 'bench press' },
  { id: 'c9', name: 'Cable High to Low Fly', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/chlf1/800/600', imageHint: 'cable fly' },

  // TRICEPS
  { id: 't1', name: 'Overhead Dumbbell Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/ode1/800/600', imageHint: 'tricep extension' },
  { id: 't2', name: 'Skull Crusher', category: 'Triceps', subsection: 'Long Head', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/sk1/800/600', imageHint: 'skull crusher' },
  { id: 't3', name: 'Cable Overhead Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/coe1/800/600', imageHint: 'tricep extension' },
  { id: 't4', name: 'Close Grip Bench Press', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Advanced', imageUrl: 'https://picsum.photos/seed/cgbp1/800/600', imageHint: 'bench press' },
  { id: 't5', name: 'Reverse Grip Pushdown', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/rgp1/800/600', imageHint: 'tricep pushdown' },
  { id: 't6', name: 'Diamond Push-Up', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageUrl: 'https://picsum.photos/seed/dpu1/800/600', imageHint: 'push up' },
  { id: 't7', name: 'Rope Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/rp1/800/600', imageHint: 'tricep pushdown' },
  { id: 't8', name: 'Straight Bar Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/sbp1/800/600', imageHint: 'tricep pushdown' },
  { id: 't9', name: 'Triceps Kickback', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: 'https://picsum.photos/seed/tk1/800/600', imageHint: 'tricep kickback' },
];
