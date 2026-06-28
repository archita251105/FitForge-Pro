
"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { 
  Utensils, Beef, Apple, Activity, 
  Calendar, Dumbbell, BarChart3, 
  ArrowLeft, Flame, Droplets, Egg, Coffee,
  ChevronRight, Info
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

interface MealTemplate {
  type: string;
  items: string[];
  proteinRatio: number; // Percentage of daily protein
  calorieRatio: number; // Percentage of daily calories
  icon: any;
}

const MEAL_TEMPLATES: MealTemplate[] = [
  {
    type: "Breakfast",
    items: ["3-4 Egg Whites + 1 Whole Egg", "Small bowl of oats or berries", "Black Coffee or Green Tea"],
    proteinRatio: 0.20,
    calorieRatio: 0.20,
    icon: Coffee
  },
  {
    type: "Lunch",
    items: ["Grilled Chicken Breast or Lean Beef", "Brown Rice or Quinoa", "Large seasonal salad with olive oil"],
    proteinRatio: 0.35,
    calorieRatio: 0.35,
    icon: Beef
  },
  {
    type: "Snack",
    items: ["Greek Yogurt or Whey Shake", "Handful of raw almonds", "1 piece of fruit"],
    proteinRatio: 0.15,
    calorieRatio: 0.15,
    icon: Apple
  },
  {
    type: "Dinner",
    items: ["Baked Fish, Paneer, or Tofu", "Sautéed green vegetables", "Sweet potato or 1 Chapati"],
    proteinRatio: 0.30,
    calorieRatio: 0.30,
    icon: Utensils
  }
];

export default function NutritionPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);

  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || isProfileLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-primary">
        <Utensils className="w-8 h-8 animate-pulse" />
      </div>
    );
  }

  // Calculation Logic
  const weight = profile?.currentWeightKg || 75; // Fallback to 75kg
  const goal = profile?.fitnessGoal || "Muscle Gain";

  // Physiological Calculation Multipliers
  let proteinMultiplier = 2.0;
  let calorieMultiplier = 30;
  let carbRatio = 0.45;
  let fatRatio = 0.25;
  let goalTitle = "Balanced Performance";
  let summary = "Maintaining a steady energy balance for optimal performance.";
  let mealAdvice = "Focus on balanced meals with moderate portions.";

  if (goal === "Weight Loss") {
    proteinMultiplier = 2.4; // Extremely high to prevent catabolism in significant deficit
    calorieMultiplier = 22; // Aggressive deficit
    carbRatio = 0.35;
    fatRatio = 0.25;
    goalTitle = "Lean Transformation";
    summary = "Prioritizing aggressive fat loss while preserving as much lean tissue as possible.";
    mealAdvice = "Focus on high-volume, low-calorie foods like green vegetables and lean proteins.";
  } else if (goal === "Fat Loss") {
    proteinMultiplier = 2.2; // High protein to preserve muscle in moderate deficit
    calorieMultiplier = 26; // Moderate deficit
    carbRatio = 0.40;
    fatRatio = 0.30;
    goalTitle = "Sculpt & Shred";
    summary = "Focused on high protein density to preserve lean muscle while burning fat.";
    mealAdvice = "Maintain a moderate deficit. Keep protein high and fiber intake consistent.";
  } else if (goal === "Muscle Gain") {
    proteinMultiplier = 2.2; // High protein for synthesis
    calorieMultiplier = 36; // Surplus
    carbRatio = 0.50;
    fatRatio = 0.25;
    goalTitle = "Power & Growth";
    summary = "High energy availability to fuel heavy lifting and maximize muscle growth.";
    mealAdvice = "Fuel your workouts with complex carbs and ensure a steady stream of protein.";
  } else if (goal === "Weight Gain") {
    proteinMultiplier = 1.8; // Lower ratio to allow more room for energy-dense carbs/fats
    calorieMultiplier = 42; // Heavy surplus
    carbRatio = 0.55;
    fatRatio = 0.25;
    goalTitle = "Anabolic Mass";
    summary = "Nutrient-dense approach focusing on frequent meals to overcome a fast metabolism.";
    mealAdvice = "Incorporate healthy fats and liquid calories (shakes) to hit high energy targets.";
  }

  const dailyProtein = Math.round(weight * proteinMultiplier);
  const dailyCalories = Math.round(weight * calorieMultiplier);
  const dailyCarbs = Math.round((dailyCalories * carbRatio) / 4);
  const dailyFats = Math.round((dailyCalories * fatRatio) / 9);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tighter">Nutrition Lab</h1>
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
            Based on your {weight}kg body weight
          </p>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Goal Summary Card */}
        <GlassCard className="bg-primary/10 border-primary/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/20 rounded-2xl">
              <Utensils className="text-primary w-6 h-6" />
            </div>
            <div className="text-[10px] font-bold px-3 py-1 rounded-full bg-primary text-white uppercase tracking-widest">
              {goal} Target
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">{goalTitle}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed italic">
            "{summary}"
          </p>
        </GlassCard>

        {/* Macros Grid */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 bg-orange-500/5 border-orange-500/10">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Daily Kcal</span>
            </div>
            <p className="text-xl font-bold">{dailyCalories} kcal</p>
          </GlassCard>

          <GlassCard className="p-4 bg-blue-500/5 border-blue-500/10">
            <div className="flex items-center gap-2 mb-2">
              <Beef className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Protein ({proteinMultiplier}g/kg)</span>
            </div>
            <p className="text-xl font-bold">{dailyProtein}g</p>
          </GlassCard>
        </div>

        {/* Detailed Macros Progress Bars */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground px-1">
              <span>Carbs</span>
              <span>{dailyCarbs}g</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary transition-all duration-1000" 
                style={{ width: `${carbRatio * 100}%` }} 
              />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground px-1">
              <span>Fats</span>
              <span>{dailyFats}g</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-accent transition-all duration-1000" 
                style={{ width: `${fatRatio * 100}%` }} 
              />
            </div>
          </div>
        </div>

        {/* Meal Chart */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" /> Goal-Specific Meal Chart
          </h3>
          <div className="space-y-4">
            {MEAL_TEMPLATES.map((meal, idx) => {
              const mealProtein = Math.round(dailyProtein * meal.proteinRatio);
              const mealCalories = Math.round(dailyCalories * meal.calorieRatio);
              
              return (
                <GlassCard key={idx} className="p-5 border-white/5 group hover:border-primary/20 transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-white/5 rounded-xl">
                        <meal.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="font-bold text-primary">{meal.type}</h4>
                        <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">
                          {mealProtein}g Protein • {mealCalories} kcal
                        </p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                  </div>
                  <ul className="space-y-2">
                    {meal.items.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary/50" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              );
            })}
          </div>
        </div>

        {/* Pro Tip */}
        <GlassCard className="p-6 bg-accent/5 border-accent/10">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-accent" />
            <span className="font-bold text-sm">Coach's Pro Tip</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {mealAdvice} Since your goal is {goal}, hitting your {dailyProtein}g protein target is critical for {goal.includes('Gain') ? 'building new tissue' : 'protecting existing muscle'}.
          </p>
        </GlassCard>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-background/80 border-t border-white/5">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <Activity className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <Link href="/workout" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Workouts</span>
          </Link>
          <Link href="/nutrition" className="flex flex-col items-center gap-1 text-primary">
            <Utensils className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Nutrition</span>
          </Link>
          <Link href="/exercises" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <Dumbbell className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Library</span>
          </Link>
          <Link href="/progress" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <BarChart3 className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Progress</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
