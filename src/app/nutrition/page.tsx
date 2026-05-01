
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
    title: "Sculpt & Shred Plan",
    calories: "1600 - 1800",
    protein: "120g - 140g",
    carbs: "100g",
    fats: "45g",
    summary: "Focused on high protein density to preserve lean muscle while burning fat through a controlled caloric deficit.",
    meals: [
      {
        type: "Breakfast",
        items: ["3 Egg Whites + 1 Whole Egg", "Small bowl of berries", "Black Coffee or Green Tea"],
        protein: "18g",
        calories: "280",
        icon: Coffee
      },
      {
        type: "Lunch",
        items: ["150g Grilled Chicken Breast", "Large Spinach & Broccoli Salad", "Olive oil dressing"],
        protein: "40g",
        calories: "400",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Low-fat Greek Yogurt", "Handful of almonds"],
        protein: "12g",
        calories: "180",
        icon: Apple
      },
      {
        type: "Dinner",
        items: ["120g Baked Fish or Tofu", "Stir-fry mixed vegetables", "Small portion of quinoa"],
        protein: "25g",
        calories: "350",
        icon: Utensils
      }
    ]
  },
  "Muscle Gain": {
    title: "Power & Growth Plan",
    calories: "2700 - 2900",
    protein: "150g - 170g",
    carbs: "300g",
    fats: "75g",
    summary: "High energy availability with optimized carbohydrate timing to fuel heavy lifting and maximize muscle protein synthesis.",
    meals: [
      {
        type: "Breakfast",
        items: ["3 Whole Eggs", "Oats with whole milk", "1 Banana", "Peanut butter"],
        protein: "30g",
        calories: "650",
        icon: Egg
      },
      {
        type: "Lunch",
        items: ["200g Grilled Chicken / Lean Beef", "1.5 cups White Rice", "Mixed Lentils", "Avocado"],
        protein: "50g",
        calories: "800",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Whey Protein Shake", "Cottage cheese with pineapple"],
        protein: "35g",
        calories: "350",
        icon: Droplets
      },
      {
        type: "Dinner",
        items: ["180g Paneer or Salmon", "2 Whole wheat rotis / Sweet potato", "Sautéed greens"],
        protein: "35g",
        calories: "700",
        icon: Utensils
      }
    ]
  },
  "Weight Loss": {
    title: "Sustainable Balance Plan",
    calories: "1900 - 2100",
    protein: "100g - 120g",
    carbs: "180g",
    fats: "60g",
    summary: "Balanced macronutrients with high fiber to ensure satiety and metabolic health during weight reduction.",
    meals: [
      {
        type: "Breakfast",
        items: ["Vegetable Omelette", "1 slice whole grain toast", "Fruit juice (unsweetened)"],
        protein: "15g",
        calories: "350",
        icon: Coffee
      },
      {
        type: "Lunch",
        items: ["120g Chickpeas or Chicken", "Small bowl brown rice", "Cucumber & Tomato salad"],
        protein: "25g",
        calories: "500",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["1 Apple", "Small bowl of sprouts"],
        protein: "8g",
        calories: "150",
        icon: Apple
      },
      {
        type: "Dinner",
        items: ["100g Grilled Tofu or Fish", "Mixed vegetable curry", "1 Chapati"],
        protein: "22g",
        calories: "450",
        icon: Utensils
      }
    ]
  },
  "Weight Gain": {
    title: "Anabolic Mass Plan",
    calories: "3200+",
    protein: "130g - 150g",
    carbs: "450g",
    fats: "85g",
    summary: "Nutrient-dense approach focusing on liquid calories and frequent meals to overcome a fast metabolism.",
    meals: [
      {
        type: "Breakfast",
        items: ["4 Egg Scramble", "2 Stuffed Parathas", "Large glass of whole milk"],
        protein: "40g",
        calories: "850",
        icon: Egg
      },
      {
        type: "Lunch",
        items: ["200g Paneer/Chicken gravy", "2 cups Rice", "Dal with Ghee", "Curd"],
        protein: "45g",
        calories: "950",
        icon: Beef
      },
      {
        type: "Snack",
        items: ["Peanut butter sandwich", "Handful of dried fruits and nuts"],
        protein: "15g",
        calories: "500",
        icon: Droplets
      },
      {
        type: "Dinner",
        items: ["150g Soya or Meat stir-fry", "3 Chapatis with butter", "Potato vegetable"],
        protein: "35g",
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
      // Use the unique user-scoped key to fetch the correct profile
      const profileStr = localStorage.getItem(`userProfile_${user.uid}`);
      if (profileStr) {
        try {
          const profile = JSON.parse(profileStr);
          // Set the goal from profile, with a fallback
          setGoal(profile.finalGoal || profile.suggestedGoal || "Muscle Gain");
        } catch (e) {
          console.error("Failed to parse user profile", e);
        }
      }
    }
  }, [user, isUserLoading, router]);

  const activePlan = DIET_PLANS[goal] || DIET_PLANS["Muscle Gain"];

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-primary">
        <Utensils className="w-8 h-8 animate-pulse" />
      </div>
    );
  }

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
              {goal} Target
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

        {/* Detailed Macros Progress Bars */}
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
            Nutritional success is built on consistency, not perfection. Focus on meeting your protein goal daily to support muscle recovery, and drink at least 3-4 liters of water for peak performance.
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
