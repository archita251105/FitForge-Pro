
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
import { useUser } from "@/firebase";

interface Meal {
  type: string;
  items: string[];
  protein: string;
  calories: string;
  icon: any;
}

interface DietPlan {
  title: string;
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
  summary: string;
  meals: Meal[];
}

const DIET_PLANS: Record<string, DietPlan> = {
  "Fat Loss": {
    title: "Aggressive Fat Loss",
    calories: "1700 - 1900",
    protein: "140g - 160g",
    carbs: "100g - 120g",
    fats: "50g",
    summary: "High protein intake to preserve muscle while maintaining a 500kcal deficit for optimized fat burning.",
    meals: [
      {
        type: "Breakfast",
        items: ["3 Egg Whites + 1 Whole Egg (Scrambled)", "Oats with Skimmed Milk (30g)", "Black Coffee"],
        protein: "22g",
        calories: "320",
        icon: Coffee
      },
      {
        type: "Lunch",
        items: ["150g Grilled Chicken Breast / Soya Chunks", "Large Green Salad with Lemon", "Small bowl of Curd"],
        protein: "45g",
        calories: "450",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Greek Yogurt (Low Fat)", "Handful of Almonds (10-12)"],
        protein: "15g",
        calories: "200",
        icon: Apple
      },
      {
        type: "Dinner",
        items: ["100g Low-Fat Paneer / Tofu Stir-fry", "Sauteed Broccoli and Bell Peppers", "Small bowl of Clear Soup"],
        protein: "25g",
        calories: "350",
        icon: Utensils
      }
    ]
  },
  "Muscle Gain": {
    title: "Lean Bulking Plan",
    calories: "2600 - 2800",
    protein: "160g - 180g",
    carbs: "250g - 300g",
    fats: "70g",
    summary: "A controlled surplus focusing on high-quality carbohydrates to fuel heavy lifting sessions and protein for recovery.",
    meals: [
      {
        type: "Breakfast",
        items: ["3 Whole Eggs", "2 Slices of Whole Wheat Toast", "Peanut Butter (1 tbsp)", "1 Banana"],
        protein: "28g",
        calories: "550",
        icon: Egg
      },
      {
        type: "Lunch",
        items: ["200g Grilled Chicken / Fish", "1.5 cups Brown Rice", "Mixed Dal (Lentils)", "Green Salad"],
        protein: "55g",
        calories: "750",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Whey Protein Shake (or Soya Milk)", "Handful of Walnuts and Raisins"],
        protein: "25g",
        calories: "300",
        icon: Droplets
      },
      {
        type: "Dinner",
        items: ["150g Paneer / Chicken Tikka", "2 Multigrain Rotis", "Sauteed Spinach and Corn"],
        protein: "35g",
        calories: "600",
        icon: Utensils
      }
    ]
  },
  "Weight Loss": {
    title: "Balanced Weight Loss",
    calories: "1800 - 2000",
    protein: "120g - 140g",
    carbs: "150g",
    fats: "55g",
    summary: "Moderate deficit with a balance of complex carbs and lean protein to ensure sustainable weight reduction.",
    meals: [
      {
        type: "Breakfast",
        items: ["Vegetable Poha or Upma", "2 Boiled Egg Whites", "Green Tea"],
        protein: "15g",
        calories: "300",
        icon: Coffee
      },
      {
        type: "Lunch",
        items: ["120g Grilled Chicken / Chickpeas", "1 Whole Wheat Chapati", "Cucumber and Tomato Salad"],
        protein: "35g",
        calories: "450",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["1 Apple or Pear", "Roasted Chana (Handful)"],
        protein: "10g",
        calories: "150",
        icon: Apple
      },
      {
        type: "Dinner",
        items: ["Grilled Fish or 100g Paneer", "Bowl of Yellow Dal", "Mixed Veggies"],
        protein: "28g",
        calories: "400",
        icon: Utensils
      }
    ]
  },
  "Weight Gain": {
    title: "Mass Gaining Plan",
    calories: "3000+",
    protein: "150g - 170g",
    carbs: "400g",
    fats: "80g",
    summary: "High-density nutrient profile designed to maximize weight increase through calorie-dense whole foods.",
    meals: [
      {
        type: "Breakfast",
        items: ["4 Egg Omelette", "2 Stuffed Parathas", "Large Glass of Whole Milk"],
        protein: "35g",
        calories: "800",
        icon: Egg
      },
      {
        type: "Lunch",
        items: ["200g Paneer / Chicken Gravy", "2 cups White Rice", "Large bowl of Dal with Ghee"],
        protein: "50g",
        calories: "900",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Peanut Butter Banana Sandwich", "Milkshake with Dry Fruits"],
        protein: "20g",
        calories: "500",
        icon: Droplets
      },
      {
        type: "Dinner",
        items: ["150g Soya / Chicken Stir-fry", "3 Rotis with Butter", "Potato and Pea Curry"],
        protein: "40g",
        calories: "800",
        icon: Utensils
      }
    ]
  }
};

export default function NutritionPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const [goal, setGoal] = useState<string>("Muscle Gain");

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      const profileStr = localStorage.getItem(`userProfile_${user.uid}`);
      if (profileStr) {
        const profile = JSON.parse(profileStr);
        setGoal(profile.finalGoal || "Muscle Gain");
      }
    }
  }, [user, isUserLoading, router]);

  const activePlan = DIET_PLANS[goal] || DIET_PLANS["Muscle Gain"];

  if (isUserLoading || !user) return null;

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold font-headline tracking-tighter">Nutrition Lab</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Goal Summary Card */}
        <GlassCard className="bg-primary/10 border-primary/20 p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-3 bg-primary/20 rounded-2xl">
              <Utensils className="text-primary w-6 h-6" />
            </div>
            <div className="text-[10px] font-bold px-3 py-1 rounded-full bg-primary text-white uppercase tracking-widest">
              {goal} Plan
            </div>
          </div>
          <h2 className="text-2xl font-bold mb-2">{activePlan.title}</h2>
          <p className="text-sm text-muted-foreground leading-relaxed italic">
            "{activePlan.summary}"
          </p>
        </GlassCard>

        {/* Macros Grid */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 bg-orange-500/5 border-orange-500/10">
            <div className="flex items-center gap-2 mb-2">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Daily Kcal</span>
            </div>
            <p className="text-xl font-bold">{activePlan.calories}</p>
          </GlassCard>

          <GlassCard className="p-4 bg-blue-500/5 border-blue-500/10">
            <div className="flex items-center gap-2 mb-2">
              <Beef className="w-4 h-4 text-blue-400" />
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Protein Target</span>
            </div>
            <p className="text-xl font-bold">{activePlan.protein}</p>
          </GlassCard>
        </div>

        {/* Detailed Macros */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground px-1">
              <span>Carbs</span>
              <span>{activePlan.carbs}</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[70%]" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold uppercase text-muted-foreground px-1">
              <span>Fats</span>
              <span>{activePlan.fats}</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div className="h-full bg-accent w-[40%]" />
            </div>
          </div>
        </div>

        {/* Meal Chart */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <Info className="w-5 h-5 text-primary" /> Daily Meal Chart
          </h3>
          <div className="space-y-4">
            {activePlan.meals.map((meal, idx) => (
              <GlassCard key={idx} className="p-5 border-white/5 group hover:border-primary/20 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white/5 rounded-xl">
                      <meal.icon className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-bold text-primary">{meal.type}</h4>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-tighter">
                        {meal.protein} Protein • {meal.calories} kcal
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                </div>
                <ul className="space-y-2">
                  {meal.items.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-primary/50" />
                      {item}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Pro Tip */}
        <GlassCard className="p-6 bg-accent/5 border-accent/10">
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-5 h-5 text-accent" />
            <span className="font-bold text-sm">Coach's Pro Tip</span>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Consistency is the secret ingredient. Hit your protein targets daily to ensure your hard work in the gym doesn't go to waste. Remember to drink at least 3-4L of water to aid digestion and performance.
          </p>
        </GlassCard>
      </div>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-background/80 border-t border-white/5">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Activity className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <Link href="/workout" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Workouts</span>
          </Link>
          <Link href="/nutrition" className="flex flex-col items-center gap-1 text-primary">
            <Utensils className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Nutrition</span>
          </Link>
          <Link href="/exercises" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Dumbbell className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Library</span>
          </Link>
          <Link href="/progress" className="flex flex-col items-center gap-1 text-muted-foreground">
            <BarChart3 className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Progress</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
