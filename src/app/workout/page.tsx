"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, Calendar, Dumbbell, Sparkles, 
  CheckCircle2, Clock, Zap, ArrowLeft, BarChart3
} from "lucide-react";
import Link from "next/link";
import { generatePersonalizedWorkoutPlan, type GenerateWorkoutPlanOutput } from "@/ai/flows/generate-personalized-workout-plan-flow";

export default function WorkoutPlanPage() {
  const [loading, setLoading] = useState(true);
  const [plan, setPlan] = useState<GenerateWorkoutPlanOutput | null>(null);
  const [selectedDay, setSelectedDay] = useState("Monday");

  useEffect(() => {
    const fetchPlan = async () => {
      const profileStr = localStorage.getItem("userProfile");
      if (!profileStr) return;
      
      const profile = JSON.parse(profileStr);
      try {
        const result = await generatePersonalizedWorkoutPlan({
          fitnessGoal: profile.finalGoal as any,
          experienceLevel: profile.experienceLevel as any,
          activityLevel: "Moderately Active" // Map appropriately
        });
        setPlan(result);
      } catch (e) {
        console.error("Plan generation failed", e);
      } finally {
        setLoading(false);
      }
    };

    fetchPlan();
  }, []);

  const currentRoutine = plan?.find(d => d.day === selectedDay);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold font-headline">Training Plan</h1>
        </div>
      </div>

      <div className="px-6 mb-8 overflow-x-auto no-scrollbar flex gap-3">
        {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`flex flex-col items-center justify-center min-w-[64px] h-20 rounded-2xl transition-all duration-300 border ${
              selectedDay === day 
                ? "bg-primary border-primary shadow-lg shadow-primary/30" 
                : "bg-white/5 border-white/10 text-muted-foreground"
            }`}
          >
            <span className="text-[10px] font-bold uppercase mb-1">{day.slice(0, 3)}</span>
            <span className="text-xl font-bold">{day === "Monday" ? "12" : day === "Tuesday" ? "13" : "14"}</span>
          </button>
        ))}
      </div>

      <div className="px-6 space-y-6">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-24 w-full bg-white/5 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : currentRoutine ? (
          <>
            <GlassCard className="bg-primary/10 border-primary/20 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-primary/20 rounded-2xl"><Sparkles className="text-primary w-6 h-6" /></div>
                <div className="flex gap-2">
                  <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-white/5 border border-white/10"><Clock className="w-3 h-3" /> 45 min</div>
                  <div className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full bg-white/5 border border-white/10"><Zap className="w-3 h-3 text-orange-400" /> High Intensity</div>
                </div>
              </div>
              <h2 className="text-2xl font-bold mb-1">{currentRoutine.focus}</h2>
              <p className="text-muted-foreground text-sm">Personalized session tailored for {selectedDay}</p>
            </GlassCard>

            <div className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2"><Dumbbell className="w-5 h-5 text-primary" /> Exercises</h3>
              {currentRoutine.exercises.length > 0 ? (
                currentRoutine.exercises.map((ex, i) => (
                  <GlassCard key={i} className="flex items-center justify-between p-4 glass-hover">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center font-bold text-primary border border-white/5">
                        {i + 1}
                      </div>
                      <div>
                        <h4 className="font-bold">{ex.name}</h4>
                        <p className="text-xs text-muted-foreground">{ex.sets} • {ex.reps}</p>
                        {ex.notes && <p className="text-[10px] text-primary/70 mt-1 italic">{ex.notes}</p>}
                      </div>
                    </div>
                    <Button size="icon" variant="ghost" className="rounded-full bg-white/5 text-muted-foreground hover:text-green-400">
                      <CheckCircle2 className="w-6 h-6" />
                    </Button>
                  </GlassCard>
                ))
              ) : (
                <GlassCard className="p-8 text-center text-muted-foreground italic">
                  Rest day! Focus on active recovery and hydration.
                </GlassCard>
              )}
            </div>
          </>
        ) : null}
        
        <Button className="w-full rounded-full py-6 h-auto text-lg font-bold shadow-xl shadow-primary/20">
          Start Workout Session
        </Button>
      </div>

      {/* Navigation */}
      <nav className="fixed bottom-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-background/80 border-t border-white/5">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Activity className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <Link href="/workout" className="flex flex-col items-center gap-1 text-primary">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Workouts</span>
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
