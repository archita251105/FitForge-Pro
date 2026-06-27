
"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, BarChart3, Activity, Calendar, 
  Dumbbell, Trophy, Flame, Footprints, History,
  Trash2, AlertTriangle, Utensils, Clock
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Bar, BarChart, 
  ResponsiveContainer
} from "recharts";
import { useToast } from "@/hooks/use-toast";
import { useUser } from "@/firebase";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface WorkoutSession {
  id: string;
  userId: string;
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
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);
  const [sessionToDelete, setSessionToDelete] = useState<WorkoutSession | null>(null);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      const storageKey = `fitforge_sessions_${user.uid}`;
      const savedSessionsData = localStorage.getItem(storageKey);
      if (savedSessionsData) {
        try {
          setSessions(JSON.parse(savedSessionsData));
        } catch (e) {
          setSessions([]);
        }
      }
    }
  }, [user, isUserLoading, router]);

  const confirmDelete = () => {
    if (!sessionToDelete || !user) return;

    const storageKey = `fitforge_sessions_${user.uid}`;
    const updated = sessions.filter(s => s.id !== sessionToDelete.id);
    
    setSessions(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    setSessionToDelete(null);

    toast({
      title: "Session deleted",
      description: "The workout record has been removed from your history.",
    });
  };

  if (isUserLoading || !user) return null;

  // Compute Session Stats
  const totalWorkouts = sessions.length;
  const totalCalories = sessions.reduce((acc, s) => acc + s.calories, 0);
  const totalSteps = sessions.reduce((acc, s) => acc + s.steps, 0);
  const totalDuration = sessions.reduce((acc, s) => acc + (s.durationMinutes || 0), 0);
  const avgCompletion = totalWorkouts > 0 
    ? Math.round(sessions.reduce((acc, s) => acc + (s.completionPercentage || 0), 0) / totalWorkouts) 
    : 0;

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
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/20 rounded-xl"><Trophy className="text-primary w-5 h-5" /></div>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Workouts</p>
              <p className="text-2xl font-black">{totalWorkouts}</p>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-blue-500/20 rounded-xl"><Clock className="text-blue-400 w-5 h-5" /></div>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Total Time</p>
              <p className="text-2xl font-black">{totalDuration}<span className="text-xs text-muted-foreground ml-1">min</span></p>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-accent/20 rounded-xl"><Activity className="text-accent w-5 h-5" /></div>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Completion</p>
              <p className="text-2xl font-black text-primary">{avgCompletion}%</p>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-orange-500/20 rounded-xl"><Flame className="text-orange-400 w-5 h-5" /></div>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Calories</p>
              <p className="text-2xl font-black">{totalCalories.toLocaleString()}</p>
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
                  <BarChart data={[...sessions].slice(0, 7).reverse()}>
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
                  <BarChart data={[...sessions].slice(0, 7).reverse()}>
                    <Bar dataKey="steps" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Session History */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center gap-2"><History className="w-5 h-5 text-primary" /> Workout History</h3>
            <span className="text-[10px] font-bold text-muted-foreground bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
              {sessions.length} RECORDED
            </span>
          </div>
          <div className="space-y-3">
            {sessions.length > 0 ? (
              sessions.map((session, idx) => (
                <GlassCard key={session.id || `${session.date}-${idx}`} className="p-4 flex items-center justify-between border-white/5 group hover:border-primary/20 transition-all">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-muted-foreground" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm leading-tight">{session.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">
                          {new Date(session.date).toLocaleDateString()}
                        </p>
                        <span className="text-white/20 text-[10px]">•</span>
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3 text-primary" />
                          <span className="text-[10px] text-muted-foreground font-bold uppercase">{session.durationMinutes} min</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right hidden sm:block">
                      <p className="text-sm font-black text-primary">{session.calories} kcal</p>
                      <p className="text-[10px] text-muted-foreground font-bold uppercase">{session.steps} steps</p>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-9 w-9 rounded-full bg-white/5 hover:bg-destructive/20 hover:text-destructive text-muted-foreground transition-all border border-white/5"
                      onClick={() => setSessionToDelete(session)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </GlassCard>
              ))
            ) : (
              <GlassCard className="p-10 text-center border-dashed border-white/10">
                <Dumbbell className="w-10 h-10 text-muted-foreground/20 mx-auto mb-4" />
                <p className="text-muted-foreground text-sm italic">No history yet. Complete a workout to start tracking!</p>
              </GlassCard>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <AlertDialog open={!!sessionToDelete} onOpenChange={(open) => !open && setSessionToDelete(null)}>
        <AlertDialogContent className="bg-card border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Delete Session?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to remove this session from your history? This will permanently update your total calories and step counts.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 border-white/10 hover:bg-white/10 rounded-full">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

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
          <Link href="/nutrition" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <Utensils className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Nutrition</span>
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
