"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, BarChart3, Activity, Calendar, 
  Dumbbell, TrendingUp, TrendingDown, 
  Scale, Target, Trophy, Flame, Footprints, History
} from "lucide-react";
import Link from "next/link";
import { 
  Line, LineChart, Bar, BarChart, 
  ResponsiveContainer, XAxis, YAxis, 
  CartesianGrid, Tooltip 
} from "recharts";

interface WorkoutSession {
  id: string;
  date: string;
  name: string;
  completedSets: number;
  totalSets: number;
  durationMinutes: number;
  steps: number;
  calories: number;
  completionPercentage: number;
  status: string;
}

export default function ProgressPage() {
  const [profile, setProfile] = useState<any>(null);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);

  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    const savedSessions = JSON.parse(localStorage.getItem("fitforge_sessions") || "[]");
    setSessions(savedSessions);
  }, []);

  const currentWeight = profile?.weight || 78.5;
  const initialWeight = 82.5;
  const weightDiff = (initialWeight - currentWeight).toFixed(1);
  const isLosing = Number(weightDiff) >= 0;

  // Compute Session Stats
  const totalWorkouts = sessions.length;
  const totalCalories = sessions.reduce((acc, s) => acc + s.calories, 0);
  const totalSteps = sessions.reduce((acc, s) => acc + s.steps, 0);
  const avgCompletion = totalWorkouts > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + s.completionPercentage, 0) / totalWorkouts) 
    : 0;

  const last7Days = sessions.filter(s => {
    const date = new Date(s.date);
    const now = new Date();
    return (now.getTime() - date.getTime()) < (7 * 24 * 60 * 60 * 1000);
  });

  const latestWorkout = sessions[0];

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold font-headline tracking-tighter">Progress Lab</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Top Metrics Cards */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/20 rounded-xl"><Trophy className="text-primary w-5 h-5" /></div>
              <div className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/20 text-primary">
                Total
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Workouts</p>
              <p className="text-2xl font-black">{totalWorkouts}</p>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-accent/20 rounded-xl"><Activity className="text-accent w-5 h-5" /></div>
              <div className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                Avg.
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Completion</p>
              <p className="text-2xl font-black text-primary">{avgCompletion}%</p>
            </div>
          </GlassCard>
        </div>

        {/* Workout Activity Breakdown */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><Flame className="w-5 h-5 text-orange-500" /> Workout Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard className="p-6">
              <div className="flex flex-col gap-1 mb-4">
                <p className="text-sm font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest text-[10px]">
                  <Flame className="w-4 h-4 text-orange-400" /> Total Calories
                </p>
                <p className="text-2xl font-black">{totalCalories.toLocaleString()}</p>
              </div>
              <div className="h-[100px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sessions.slice(0, 7).reverse()}>
                    <Bar dataKey="calories" fill="hsl(var(--accent))" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex flex-col gap-1 mb-4">
                <p className="text-sm font-bold flex items-center gap-2 text-muted-foreground uppercase tracking-widest text-[10px]">
                  <Footprints className="w-4 h-4 text-blue-400" /> Workout Steps
                </p>
                <p className="text-2xl font-black">{totalSteps.toLocaleString()}</p>
              </div>
              <div className="h-[100px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={sessions.slice(0, 7).reverse()}>
                    <Bar dataKey="steps" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Latest Session */}
        {latestWorkout && (
          <GlassCard className="p-6">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6 flex items-center gap-2">
              <History className="w-4 h-4" /> Latest Workout
            </h3>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xl font-bold">{latestWorkout.name}</p>
                <p className="text-xs text-muted-foreground">{new Date(latestWorkout.date).toLocaleDateString()} • {latestWorkout.durationMinutes} mins</p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-primary">{latestWorkout.completionPercentage}%</p>
                <p className="text-[10px] text-muted-foreground font-bold uppercase">Done</p>
              </div>
            </div>
            <Progress value={latestWorkout.completionPercentage} className="h-1.5 bg-white/5" />
          </GlassCard>
        )}

        {/* Weekly Efficiency */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6">Weekly Training Frequency</h3>
          <div className="grid grid-cols-7 gap-2">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
              const hasWorkout = last7Days.some(s => new Date(s.date).getDay() === (i + 1) % 7);
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <span className="text-[10px] text-muted-foreground uppercase">{day}</span>
                  <div className={`w-full aspect-square rounded-lg flex items-center justify-center border transition-all ${
                    hasWorkout 
                      ? "bg-primary/20 border-primary/40 text-primary" 
                      : "bg-white/5 border-white/10 text-muted-foreground/30"
                  }`}>
                    <Dumbbell className="w-4 h-4" />
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-2xl font-black">{last7Days.length}/7</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Sessions This Week</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-primary">{Math.round((last7Days.length / 7) * 100)}%</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Frequency</p>
            </div>
          </div>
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
          <Link href="/exercises" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Dumbbell className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Library</span>
          </Link>
          <Link href="/progress" className="flex flex-col items-center gap-1 text-primary">
            <BarChart3 className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Progress</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
