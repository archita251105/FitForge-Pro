export interface Exercise {
  id: string;
  name: string;
  category: string;
  subsection: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageHint: string;
  seed: string;
}

export const EXERCISES: Exercise[] = [
  // LEGS
  { id: 'l1', name: 'Barbell Squat', category: 'Legs', subsection: 'Quads', difficulty: 'Advanced', imageHint: 'squat gym', seed: 'squat1' },
  { id: 'l2', name: 'Leg Press', category: 'Legs', subsection: 'Quads', difficulty: 'Intermediate', imageHint: 'leg press', seed: 'lp1' },
  { id: 'l3', name: 'Leg Extension', category: 'Legs', subsection: 'Quads', difficulty: 'Beginner', imageHint: 'leg extension', seed: 'le1' },
  { id: 'l4', name: 'Romanian Deadlift', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Advanced', imageHint: 'deadlift gym', seed: 'rdl1' },
  { id: 'l5', name: 'Lying Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageHint: 'leg curl', seed: 'lc1' },
  { id: 'l6', name: 'Seated Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageHint: 'seated leg curl', seed: 'slc1' },
  { id: 'l7', name: 'Hip Thrust', category: 'Legs', subsection: 'Glutes', difficulty: 'Intermediate', imageHint: 'hip thrust', seed: 'ht1' },
  { id: 'l8', name: 'Glute Bridge', category: 'Legs', subsection: 'Glutes', difficulty: 'Beginner', imageHint: 'glute bridge', seed: 'gb1' },
  { id: 'l9', name: 'Sumo Deadlift', category: 'Legs', subsection: 'Glutes', difficulty: 'Advanced', imageHint: 'sumo deadlift', seed: 'sd1' },
  { id: 'l10', name: 'Hip Adduction Machine', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageHint: 'gym machine', seed: 'ham1' },
  { id: 'l11', name: 'Sumo Squat', category: 'Legs', subsection: 'Adductors', difficulty: 'Intermediate', imageHint: 'sumo squat', seed: 'ss1' },
  { id: 'l12', name: 'Side Lunge', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageHint: 'side lunge', seed: 'sl1' },

  // SHOULDERS
  { id: 's1', name: 'Overhead Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Intermediate', imageHint: 'shoulder press', seed: 'ohp1' },
  { id: 's2', name: 'Dumbbell Front Raise', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Beginner', imageHint: 'front raise', seed: 'dfr1' },
  { id: 's3', name: 'Arnold Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Advanced', imageHint: 'arnold press', seed: 'ap1' },
  { id: 's4', name: 'Dumbbell Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Beginner', imageHint: 'lateral raise', seed: 'dlr1' },
  { id: 's5', name: 'Cable Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageHint: 'cable raise', seed: 'clr1' },
  { id: 's6', name: 'Upright Row', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageHint: 'upright row', seed: 'ur1' },
  { id: 's7', name: 'Face Pull', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageHint: 'face pull', seed: 'fp1' },
  { id: 's8', name: 'Reverse Pec Deck', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageHint: 'pec deck', seed: 'rpd1' },
  { id: 's9', name: 'Rear Delt Fly', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Intermediate', imageHint: 'rear fly', seed: 'rdf1' },

  // BACK
  { id: 'b1', name: 'Pull-Up', category: 'Back', subsection: 'Lats', difficulty: 'Advanced', imageHint: 'pull up', seed: 'pu1' },
  { id: 'b2', name: 'Lat Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Beginner', imageHint: 'lat pulldown', seed: 'lpd1' },
  { id: 'b3', name: 'Straight Arm Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Intermediate', imageHint: 'cable pulldown', seed: 'sap1' },
  { id: 'b4', name: 'Barbell Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Advanced', imageHint: 'barbell row', seed: 'br1' },
  { id: 'b5', name: 'Seated Cable Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Beginner', imageHint: 'cable row', seed: 'scr1' },
  { id: 'b6', name: 'T-Bar Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Intermediate', imageHint: 'tbar row', seed: 'tbr1' },
  { id: 'b7', name: 'Deadlift', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageHint: 'deadlift', seed: 'dl1' },
  { id: 'b8', name: 'Back Extension', category: 'Back', subsection: 'Lower Back', difficulty: 'Beginner', imageHint: 'back extension', seed: 'be1' },
  { id: 'b9', name: 'Good Morning', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageHint: 'good morning', seed: 'gm1' },
  { id: 'b10', name: 'Barbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageHint: 'shrug', seed: 'bs1' },
  { id: 'b11', name: 'Dumbbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageHint: 'dumbbell shrug', seed: 'ds1' },
  { id: 'b12', name: 'Farmer’s Walk', category: 'Back', subsection: 'Traps', difficulty: 'Intermediate', imageHint: 'farmers walk', seed: 'fw1' },

  // BICEPS
  { id: 'bi1', name: 'Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageHint: 'hammer curl', seed: 'hc1' },
  { id: 'bi2', name: 'Reverse Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Intermediate', imageHint: 'reverse curl', seed: 'rc1' },
  { id: 'bi3', name: 'Rope Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageHint: 'cable curl', seed: 'rhc1' },
  { id: 'bi4', name: 'Incline Dumbbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageHint: 'incline curl', seed: 'idc1' },
  { id: 'bi5', name: 'Drag Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageHint: 'drag curl', seed: 'dc1' },
  { id: 'bi6', name: 'Close Grip Barbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageHint: 'barbell curl', seed: 'cgbc1' },
  { id: 'bi7', name: 'Preacher Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Beginner', imageHint: 'preacher curl', seed: 'pc1' },
  { id: 'bi8', name: 'Wide Grip Barbell Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Intermediate', imageHint: 'wide curl', seed: 'wgbc1' },
  { id: 'bi9', name: 'Spider Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Advanced', imageHint: 'spider curl', seed: 'spc1' },

  // CHEST
  { id: 'c1', name: 'Incline Bench Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Advanced', imageHint: 'incline bench', seed: 'ibp1' },
  { id: 'c2', name: 'Incline Dumbbell Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageHint: 'incline dumbbell press', seed: 'idp1' },
  { id: 'c3', name: 'Low to High Cable Fly', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageHint: 'cable fly', seed: 'lhcf1' },
  { id: 'c4', name: 'Flat Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Intermediate', imageHint: 'bench press', seed: 'fbp1' },
  { id: 'c5', name: 'Dumbbell Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageHint: 'dumbbell bench', seed: 'dbp1' },
  { id: 'c6', name: 'Push-Up', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageHint: 'push up', seed: 'pu2' },
  { id: 'c7', name: 'Dips', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageHint: 'dips', seed: 'dips1' },
  { id: 'c8', name: 'Decline Bench Press', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageHint: 'decline bench', seed: 'debp1' },
  { id: 'c9', name: 'Cable High to Low Fly', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Intermediate', imageHint: 'cable fly', seed: 'chtlf1' },

  // TRICEPS
  { id: 't1', name: 'Overhead Dumbbell Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Intermediate', imageHint: 'tricep extension', seed: 'ode1' },
  { id: 't2', name: 'Skull Crusher', category: 'Triceps', subsection: 'Long Head', difficulty: 'Advanced', imageHint: 'skull crusher', seed: 'sc1' },
  { id: 't3', name: 'Cable Overhead Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Beginner', imageHint: 'cable tricep', seed: 'coe1' },
  { id: 't4', name: 'Close Grip Bench Press', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Advanced', imageHint: 'close grip bench', seed: 'cgbp1' },
  { id: 't5', name: 'Reverse Grip Pushdown', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageHint: 'tricep pushdown', seed: 'rgp1' },
  { id: 't6', name: 'Diamond Push-Up', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageHint: 'diamond pushup', seed: 'dpu1' },
  { id: 't7', name: 'Rope Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageHint: 'rope pushdown', seed: 'rp1' },
  { id: 't8', name: 'Straight Bar Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageHint: 'straight bar pushdown', seed: 'sbp1' },
  { id: 't9', name: 'Triceps Kickback', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageHint: 'tricep kickback', seed: 'tk1' },
];
