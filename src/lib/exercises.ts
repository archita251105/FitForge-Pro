
import { PlaceHolderImages } from './placeholder-images';

export interface Exercise {
  id: string;
  name: string;
  category: string;
  subsection: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  imageUrl: string;
  imageHint: string;
}

const getImageForCategory = (name: string, category: string) => {
  const lowerName = name.toLowerCase();
  const lowerCat = category.toLowerCase();
  
  // Specific overrides to match IDs in placeholder-images.json
  if (lowerName.includes('romanian deadlift')) return PlaceHolderImages.find(i => i.id === 'l4');
  if (lowerName.includes('lying leg curl')) return PlaceHolderImages.find(i => i.id === 'l5');
  if (lowerName.includes('seated leg curl')) return PlaceHolderImages.find(i => i.id === 'l6');
  if (lowerName.includes('hip thrust')) return PlaceHolderImages.find(i => i.id === 'l7');
  if (lowerName.includes('glute bridge')) return PlaceHolderImages.find(i => i.id === 'l8');
  if (lowerName.includes('sumo deadlift')) return PlaceHolderImages.find(i => i.id === 'l9');
  if (lowerName.includes('hip adduction')) return PlaceHolderImages.find(i => i.id === 'l10');
  if (lowerName.includes('sumo squat')) return PlaceHolderImages.find(i => i.id === 'l11');
  if (lowerName.includes('side lunge')) return PlaceHolderImages.find(i => i.id === 'l12');
  if (lowerName.includes('leg extension')) return PlaceHolderImages.find(i => i.id === 'legextension');
  if (lowerName.includes('barbell squat')) return PlaceHolderImages.find(i => i.id === 'squat');
  if (lowerName.includes('leg press')) return PlaceHolderImages.find(i => i.id === 'leg-press');

  // Shoulders
  if (lowerName.includes('overhead press')) return PlaceHolderImages.find(i => i.id === 'overheadpress');
  if (lowerName.includes('front raise')) return PlaceHolderImages.find(i => i.id === 'dumbbellfrontraise');
  if (lowerName.includes('arnold press')) return PlaceHolderImages.find(i => i.id === 'arnoldpress');
  if (lowerName.includes('lateral raise') && lowerName.includes('cable')) return PlaceHolderImages.find(i => i.id === 'cablelateralraise');
  if (lowerName.includes('lateral raise')) return PlaceHolderImages.find(i => i.id === 'dumbbelllateralraise');
  if (lowerName.includes('upright row')) return PlaceHolderImages.find(i => i.id === 'uprightrow');
  if (lowerName.includes('face pull')) return PlaceHolderImages.find(i => i.id === 'facepull');
  if (lowerName.includes('reverse pec deck')) return PlaceHolderImages.find(i => i.id === 'reversepecdeck');
  if (lowerName.includes('rear delt fly')) return PlaceHolderImages.find(i => i.id === 'reardeltfly');

  // Back
  if (lowerName.includes('pull-up')) return PlaceHolderImages.find(i => i.id === 'pullup');
  if (lowerName.includes('lat pulldown')) return PlaceHolderImages.find(i => i.id === 'latpulldown');
  if (lowerName.includes('straight arm pulldown')) return PlaceHolderImages.find(i => i.id === 'straightarmpulldown');
  if (lowerName.includes('barbell row')) return PlaceHolderImages.find(i => i.id === 'barbellrow');
  if (lowerName.includes('seated cable row')) return PlaceHolderImages.find(i => i.id === 'seatedcablerow');
  if (lowerName.includes('t-bar row')) return PlaceHolderImages.find(i => i.id === 'tbarrow');
  if (lowerName.includes('deadlift') && !lowerName.includes('sumo')) return PlaceHolderImages.find(i => i.id === 'deadlift');
  if (lowerName.includes('back extension')) return PlaceHolderImages.find(i => i.id === 'backextension');
  if (lowerName.includes('good morning')) return PlaceHolderImages.find(i => i.id === 'goodmorning');
  if (lowerName.includes('shrug') && lowerName.includes('barbell')) return PlaceHolderImages.find(i => i.id === 'barbellshrug');
  if (lowerName.includes('shrug')) return PlaceHolderImages.find(i => i.id === 'dumbbellshrug');
  if (lowerName.includes('farmer’s walk')) return PlaceHolderImages.find(i => i.id === 'farmerwalk');

  // Biceps
  if (lowerName.includes('hammer curl') && lowerName.includes('rope')) return PlaceHolderImages.find(i => i.id === 'ropehammercurl');
  if (lowerName.includes('hammer curl')) return PlaceHolderImages.find(i => i.id === 'hammercurl');
  if (lowerName.includes('reverse curl')) return PlaceHolderImages.find(i => i.id === 'reversecurl');
  if (lowerName.includes('incline dumbbell curl')) return PlaceHolderImages.find(i => i.id === 'inclinedumbbellcurl');
  if (lowerName.includes('drag curl')) return PlaceHolderImages.find(i => i.id === 'dragcurl');
  if (lowerName.includes('close grip barbell curl')) return PlaceHolderImages.find(i => i.id === 'closegripbarbellcurl');
  if (lowerName.includes('preacher curl')) return PlaceHolderImages.find(i => i.id === 'preachercurl');
  if (lowerName.includes('wide grip barbell curl')) return PlaceHolderImages.find(i => i.id === 'widegripbarbellcurl');
  if (lowerName.includes('spider curl')) return PlaceHolderImages.find(i => i.id === 'spidercurl');

  // Chest
  if (lowerName.includes('incline bench press')) return PlaceHolderImages.find(i => i.id === 'inclinebenchpress');
  if (lowerName.includes('incline dumbbell press')) return PlaceHolderImages.find(i => i.id === 'inclinedumbbellpress');
  if (lowerName.includes('low to high cable fly')) return PlaceHolderImages.find(i => i.id === 'lowtohighcablefly');
  if (lowerName.includes('flat bench press')) return PlaceHolderImages.find(i => i.id === 'flatbenchpress');
  if (lowerName.includes('dumbbell bench press')) return PlaceHolderImages.find(i => i.id === 'dumbbellbenchpress');
  if (lowerName.includes('push-up') && !lowerName.includes('diamond')) return PlaceHolderImages.find(i => i.id === 'pushup');
  if (lowerName.includes('dips')) return PlaceHolderImages.find(i => i.id === 'chestdips');
  if (lowerName.includes('decline bench press')) return PlaceHolderImages.find(i => i.id === 'declinebenchpress');
  if (lowerName.includes('cable high to low fly')) return PlaceHolderImages.find(i => i.id === 'cablehightolow');

  // Triceps
  if (lowerName.includes('overhead dumbbell extension')) return PlaceHolderImages.find(i => i.id === 'overheaddumbbellextension');
  if (lowerName.includes('skull crusher')) return PlaceHolderImages.find(i => i.id === 'skullcrusher');
  if (lowerName.includes('cable overhead extension')) return PlaceHolderImages.find(i => i.id === 'cableoverheadextension');
  if (lowerName.includes('close grip bench press')) return PlaceHolderImages.find(i => i.id === 'closegripbenchpress');
  if (lowerName.includes('reverse grip pushdown')) return PlaceHolderImages.find(i => i.id === 'reversegrippushdown');
  if (lowerName.includes('diamond push-up')) return PlaceHolderImages.find(i => i.id === 'diamondpushup');
  if (lowerName.includes('rope pushdown')) return PlaceHolderImages.find(i => i.id === 'ropepushdown');
  if (lowerName.includes('straight bar pushdown')) return PlaceHolderImages.find(i => i.id === 'straightbarpushdown');
  if (lowerName.includes('triceps kickback')) return PlaceHolderImages.find(i => i.id === 'tricepskickback');

  return PlaceHolderImages.find(i => i.id === 'hero'); // ultimate fallback
};

export const EXERCISES: Exercise[] = [
  // LEGS
  { id: 'l1', name: 'Barbell Squat', category: 'Legs', subsection: 'Quads', difficulty: 'Advanced', imageUrl: getImageForCategory('Barbell Squat', 'Legs')?.imageUrl || '', imageHint: 'squat workout' },
  { id: 'l2', name: 'Leg Press', category: 'Legs', subsection: 'Quads', difficulty: 'Intermediate', imageUrl: getImageForCategory('Leg Press', 'Legs')?.imageUrl || '', imageHint: 'leg press' },
  { id: 'l3', name: 'Leg Extension', category: 'Legs', subsection: 'Quads', difficulty: 'Beginner', imageUrl: getImageForCategory('Leg Extension', 'Legs')?.imageUrl || '', imageHint: 'leg extension' },
  { id: 'l4', name: 'Romanian Deadlift', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Advanced', imageUrl: getImageForCategory('Romanian Deadlift', 'Legs')?.imageUrl || '', imageHint: 'romanian deadlift' },
  { id: 'l5', name: 'Lying Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageUrl: getImageForCategory('Lying Leg Curl', 'Legs')?.imageUrl || '', imageHint: 'lying leg curl machine' },
  { id: 'l6', name: 'Seated Leg Curl', category: 'Legs', subsection: 'Hamstrings', difficulty: 'Beginner', imageUrl: getImageForCategory('Seated Leg Curl', 'Legs')?.imageUrl || '', imageHint: 'seated leg curl machine' },
  { id: 'l7', name: 'Hip Thrust', category: 'Legs', subsection: 'Glutes', difficulty: 'Intermediate', imageUrl: getImageForCategory('Hip Thrust', 'Legs')?.imageUrl || '', imageHint: 'hip thrust' },
  { id: 'l8', name: 'Glute Bridge', category: 'Legs', subsection: 'Glutes', difficulty: 'Beginner', imageUrl: getImageForCategory('Glute Bridge', 'Legs')?.imageUrl || '', imageHint: 'glute bridge' },
  { id: 'l9', name: 'Sumo Deadlift', category: 'Legs', subsection: 'Glutes', difficulty: 'Advanced', imageUrl: getImageForCategory('Sumo Deadlift', 'Legs')?.imageUrl || '', imageHint: 'sumo deadlift' },
  { id: 'l10', name: 'Hip Adduction Machine', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageUrl: getImageForCategory('Hip Adduction Machine', 'Legs')?.imageUrl || '', imageHint: 'hip adduction' },
  { id: 'l11', name: 'Sumo Squat', category: 'Legs', subsection: 'Adductors', difficulty: 'Intermediate', imageUrl: getImageForCategory('Sumo Squat', 'Legs')?.imageUrl || '', imageHint: 'sumo squat' },
  { id: 'l12', name: 'Side Lunge', category: 'Legs', subsection: 'Adductors', difficulty: 'Beginner', imageUrl: getImageForCategory('Side Lunge', 'Legs')?.imageUrl || '', imageHint: 'side lunge' },

  // SHOULDERS
  { id: 's1', name: 'Overhead Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Intermediate', imageUrl: getImageForCategory('Overhead Press', 'Shoulders')?.imageUrl || '', imageHint: 'overhead press' },
  { id: 's2', name: 'Dumbbell Front Raise', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Beginner', imageUrl: getImageForCategory('Dumbbell Front Raise', 'Shoulders')?.imageUrl || '', imageHint: 'front raise' },
  { id: 's3', name: 'Arnold Press', category: 'Shoulders', subsection: 'Front Delt', difficulty: 'Advanced', imageUrl: getImageForCategory('Arnold Press', 'Shoulders')?.imageUrl || '', imageHint: 'arnold press' },
  { id: 's4', name: 'Dumbbell Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Beginner', imageUrl: getImageForCategory('Dumbbell Lateral Raise', 'Shoulders')?.imageUrl || '', imageHint: 'lateral raise' },
  { id: 's5', name: 'Cable Lateral Raise', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageUrl: getImageForCategory('Cable Lateral Raise', 'Shoulders')?.imageUrl || '', imageHint: 'cable lateral' },
  { id: 's6', name: 'Upright Row', category: 'Shoulders', subsection: 'Lateral Delt', difficulty: 'Intermediate', imageUrl: getImageForCategory('Upright Row', 'Shoulders')?.imageUrl || '', imageHint: 'upright row' },
  { id: 's7', name: 'Face Pull', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageUrl: getImageForCategory('Face Pull', 'Shoulders')?.imageUrl || '', imageHint: 'face pull' },
  { id: 's8', name: 'Reverse Pec Deck', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Beginner', imageUrl: getImageForCategory('Reverse Pec Deck', 'Shoulders')?.imageUrl || '', imageHint: 'reverse pec' },
  { id: 's9', name: 'Rear Delt Fly', category: 'Shoulders', subsection: 'Rear Delt', difficulty: 'Intermediate', imageUrl: getImageForCategory('Rear Delt Fly', 'Shoulders')?.imageUrl || '', imageHint: 'rear delt' },

  // BACK
  { id: 'b1', name: 'Pull-Up', category: 'Back', subsection: 'Lats', difficulty: 'Advanced', imageUrl: getImageForCategory('Pull-Up', 'Back')?.imageUrl || '', imageHint: 'pull up' },
  { id: 'b2', name: 'Lat Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Beginner', imageUrl: getImageForCategory('Lat Pulldown', 'Back')?.imageUrl || '', imageHint: 'lat pulldown' },
  { id: 'b3', name: 'Straight Arm Pulldown', category: 'Back', subsection: 'Lats', difficulty: 'Intermediate', imageUrl: getImageForCategory('Straight Arm Pulldown', 'Back')?.imageUrl || '', imageHint: 'straight arm' },
  { id: 'b4', name: 'Barbell Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Advanced', imageUrl: getImageForCategory('Barbell Row', 'Back')?.imageUrl || '', imageHint: 'barbell row' },
  { id: 'b5', name: 'Seated Cable Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Beginner', imageUrl: getImageForCategory('Seated Cable Row', 'Back')?.imageUrl || '', imageHint: 'cable row' },
  { id: 'b6', name: 'T-Bar Row', category: 'Back', subsection: 'Upper Back', difficulty: 'Intermediate', imageUrl: getImageForCategory('T-Bar Row', 'Back')?.imageUrl || '', imageHint: 'tbar row' },
  { id: 'b7', name: 'Deadlift', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageUrl: getImageForCategory('Deadlift', 'Back')?.imageUrl || '', imageHint: 'deadlift gym' },
  { id: 'b8', name: 'Back Extension', category: 'Back', subsection: 'Lower Back', difficulty: 'Beginner', imageUrl: getImageForCategory('Back Extension', 'Back')?.imageUrl || '', imageHint: 'back extension' },
  { id: 'b9', name: 'Good Morning', category: 'Back', subsection: 'Lower Back', difficulty: 'Advanced', imageUrl: getImageForCategory('Good Morning', 'Back')?.imageUrl || '', imageHint: 'good morning' },
  { id: 'b10', name: 'Barbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageUrl: getImageForCategory('Barbell Shrug', 'Back')?.imageUrl || '', imageHint: 'barbell shrug' },
  { id: 'b11', name: 'Dumbbell Shrug', category: 'Back', subsection: 'Traps', difficulty: 'Beginner', imageUrl: getImageForCategory('Dumbbell Shrug', 'Back')?.imageUrl || '', imageHint: 'dumbbell shrug' },
  { id: 'b12', name: 'Farmer’s Walk', category: 'Back', subsection: 'Traps', difficulty: 'Intermediate', imageUrl: getImageForCategory('Farmer’s Walk', 'Back')?.imageUrl || '', imageHint: 'farmers walk' },

  // BICEPS
  { id: 'bi1', name: 'Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageUrl: getImageForCategory('Hammer Curl', 'Biceps')?.imageUrl || '', imageHint: 'hammer curl' },
  { id: 'bi2', name: 'Reverse Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Intermediate', imageUrl: getImageForCategory('Reverse Curl', 'Biceps')?.imageUrl || '', imageHint: 'reverse curl' },
  { id: 'bi3', name: 'Rope Hammer Curl', category: 'Biceps', subsection: 'Brachialis', difficulty: 'Beginner', imageUrl: getImageForCategory('Rope Hammer Curl', 'Biceps')?.imageUrl || '', imageHint: 'hammer curl' },
  { id: 'bi4', name: 'Incline Dumbbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Incline Dumbbell Curl', 'Biceps')?.imageUrl || '', imageHint: 'incline curl' },
  { id: 'bi5', name: 'Drag Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Drag Curl', 'Biceps')?.imageUrl || '', imageHint: 'drag curl' },
  { id: 'bi6', name: 'Close Grip Barbell Curl', category: 'Biceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Close Grip Barbell Curl', 'Biceps')?.imageUrl || '', imageHint: 'bicep curl' },
  { id: 'bi7', name: 'Preacher Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Beginner', imageUrl: getImageForCategory('Preacher Curl', 'Biceps')?.imageUrl || '', imageHint: 'preacher curl' },
  { id: 'bi8', name: 'Wide Grip Barbell Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Wide Grip Barbell Curl', 'Biceps')?.imageUrl || '', imageHint: 'bicep curl' },
  { id: 'bi9', name: 'Spider Curl', category: 'Biceps', subsection: 'Short Head', difficulty: 'Advanced', imageUrl: getImageForCategory('Spider Curl', 'Biceps')?.imageUrl || '', imageHint: 'spider curl' },

  // CHEST
  { id: 'c1', name: 'Incline Bench Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Advanced', imageUrl: getImageForCategory('Incline Bench Press', 'Chest')?.imageUrl || '', imageHint: 'incline bench' },
  { id: 'c2', name: 'Incline Dumbbell Press', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageUrl: getImageForCategory('Incline Dumbbell Press', 'Chest')?.imageUrl || '', imageHint: 'incline bench' },
  { id: 'c3', name: 'Low to High Cable Fly', category: 'Chest', subsection: 'Upper Chest', difficulty: 'Intermediate', imageUrl: getImageForCategory('Low to High Cable Fly', 'Chest')?.imageUrl || '', imageHint: 'cable fly' },
  { id: 'c4', name: 'Flat Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Intermediate', imageUrl: getImageForCategory('Flat Bench Press', 'Chest')?.imageUrl || '', imageHint: 'bench press' },
  { id: 'c5', name: 'Dumbbell Bench Press', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageUrl: getImageForCategory('Dumbbell Bench Press', 'Chest')?.imageUrl || '', imageHint: 'bench press' },
  { id: 'c6', name: 'Push-Up', category: 'Chest', subsection: 'Middle Chest', difficulty: 'Beginner', imageUrl: getImageForCategory('Push-Up', 'Chest')?.imageUrl || '', imageHint: 'push up' },
  { id: 'c7', name: 'Dips', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageUrl: getImageForCategory('Dips', 'Chest')?.imageUrl || '', imageHint: 'dips gym' },
  { id: 'c8', name: 'Decline Bench Press', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Advanced', imageUrl: getImageForCategory('Decline Bench Press', 'Chest')?.imageUrl || '', imageHint: 'bench press' },
  { id: 'c9', name: 'Cable High to Low Fly', category: 'Chest', subsection: 'Lower Chest', difficulty: 'Intermediate', imageUrl: getImageForCategory('Cable High to Low Fly', 'Chest')?.imageUrl || '', imageHint: 'cable fly' },

  // TRICEPS
  { id: 't1', name: 'Overhead Dumbbell Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Overhead Dumbbell Extension', 'Triceps')?.imageUrl || '', imageHint: 'tricep extension' },
  { id: 't2', name: 'Skull Crusher', category: 'Triceps', subsection: 'Long Head', difficulty: 'Advanced', imageUrl: getImageForCategory('Skull Crusher', 'Triceps')?.imageUrl || '', imageHint: 'skull crusher' },
  { id: 't3', name: 'Cable Overhead Extension', category: 'Triceps', subsection: 'Long Head', difficulty: 'Beginner', imageUrl: getImageForCategory('Cable Overhead Extension', 'Triceps')?.imageUrl || '', imageHint: 'tricep extension' },
  { id: 't4', name: 'Close Grip Bench Press', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Advanced', imageUrl: getImageForCategory('Close Grip Bench Press', 'Triceps')?.imageUrl || '', imageHint: 'bench press' },
  { id: 't5', name: 'Reverse Grip Pushdown', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Reverse Grip Pushdown', 'Triceps')?.imageUrl || '', imageHint: 'tricep pushdown' },
  { id: 't6', name: 'Diamond Push-Up', category: 'Triceps', subsection: 'Medial Head', difficulty: 'Intermediate', imageUrl: getImageForCategory('Diamond Push-Up', 'Triceps')?.imageUrl || '', imageHint: 'push up' },
  { id: 't7', name: 'Rope Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: getImageForCategory('Rope Pushdown', 'Triceps')?.imageUrl || '', imageHint: 'tricep pushdown' },
  { id: 't8', name: 'Straight Bar Pushdown', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: getImageForCategory('Straight Bar Pushdown', 'Triceps')?.imageUrl || '', imageHint: 'tricep pushdown' },
  { id: 't9', name: 'Triceps Kickback', category: 'Triceps', subsection: 'Lateral Head', difficulty: 'Beginner', imageUrl: getImageForCategory('Triceps Kickback', 'Triceps')?.imageUrl || '', imageHint: 'tricep kickback' },
];
