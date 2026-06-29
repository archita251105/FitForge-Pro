"use client";

import { useEffect, useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Zap, Activity, Flame, Footprints, Droplets, 
  ChevronRight, Calendar, User, BarChart3,
  Dumbbell, Target, Plus, Settings, Utensils,
  Ruler, Clock
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bar, BarChart, ResponsiveContainer, XAxis, Tooltip, CartesianGrid } from "recharts";
import { useToast } from "@/hooks/use-toast";
import { useUser, useFirestore, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";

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

export default function Dashboard() {
  const { toast } = useToast();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  
  const [waterIntake, setWaterIntake] = useState(0);
  const [sessions, setSessions] = useState<WorkoutSession[]>([]);

  const profileRef = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return doc(firestore, "users", user.uid);
  }, [firestore, user]);
  
  const { data: profile } = useDoc(profileRef);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      const savedSessions = JSON.parse(localStorage.getItem(`fitforge_sessions_${user.uid}`) || "[]");
      setSessions(savedSessions);

      const savedWater = localStorage.getItem(`fitforge_water_${user.uid}`);
      if (savedWater) {
        setWaterIntake(parseFloat(savedWater));
      }
    }
  }, [user, isUserLoading, router]);

  const updateWater = (amount: number) => {
    if (!user) return;
    const newAmount = Math.max(0, waterIntake + amount);
    setWaterIntake(newAmount);
    localStorage.setItem(`fitforge_water_${user.uid}`, newAmount.toString());
  };

  const chartData = useMemo(() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date();
    const currentDayOfWeek = today.getDay(); // 0 is Sunday
    
    // Find the Monday of the current week
    const monday = new Date(today);
    const diff = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
    monday.setDate(today.getDate() + diff);
    monday.setHours(0, 0, 0, 0);

    return days.map((dayName, index) => {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      const dateStr = date.toDateString();

      const dailySessions = sessions.filter(s => new Date(s.date).toDateString() === dateStr);
      const totalKcal = dailySessions.reduce((acc, s) => acc + (Number(s.calories) || 0), 0);
      const totalSteps = dailySessions.reduce((acc, s) => acc + (Number(s.steps) || 0), 0);
      const avgCompletion = dailySessions.length > 0 
        ? Math.round(dailySessions.reduce((acc, s) => acc + (Number(s.completionPercentage) || 0), 0) / dailySessions.length) 
        : 0;

      return {
        name: dayName,
        calories: totalKcal,
        steps: totalSteps,
        completion: avgCompletion
      };
    });
  }, [sessions]);

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Zap className="w-8 h-8 text-primary animate-pulse" />
      </div>
    );
  }

  const todayStr = new Date().toDateString();
  const todaySessions = sessions.filter(s => new Date(s.date).toDateString() === todayStr);
  const todayCalories = todaySessions.reduce((acc, s) => acc + (Number(s.calories) || 0), 0);
  const todaySteps = todaySessions.reduce((acc, s) => acc + (Number(s.steps) || 0), 0);
  const todayDuration = todaySessions.reduce((acc, s) => acc + (Number(s.durationMinutes) || 0), 0);

  const last7DaysCount = sessions.filter(s => {
    const date = new Date(s.date);
    const now = new Date();
    return (now.getTime() - date.getTime()) < (7 * 24 * 60 * 60 * 1000);
  }).length;

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="pt-8 px-6 mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {profile?.name || user.displayName || "Athlete"} <span className="text-xl">👋</span>
          </h1>
        </div>
        <div className="flex gap-2">
          <Link href="/settings">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full bg-white/5 border border-white/10 text-muted-foreground hover:text-primary transition-colors"
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </Link>
          <Link href="/profile">
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center p-0"
              title="Profile"
            >
              <User className="text-primary w-6 h-6" />
            </Button>
          </Link>
        </div>
      </div>

      <div className="px-6 space-y-10">
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/20 rounded-lg"><Footprints className="text-primary w-4 h-4" /></div>
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Gym Steps</span>
            </div>
            <p className="text-xl font-bold">{todaySteps.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">From today's activity</p>
          </GlassCard>
          
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-accent/20 rounded-lg"><Flame className="text-accent w-4 h-4" /></div>
              <span className="text-[10px] font-bold uppercase text-muted-foreground">Kcal Burned</span>
            </div>
            <p className="text-xl font-bold">{todayCalories.toLocaleString()}</p>
            <p className="text-[10px] text-muted-foreground">From workout activity</p>
          </GlassCard>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-blue-500/20 rounded-lg"><Ruler className="text-blue-400 w-4 h-4" /></div>
            </div>
            <p className="text-xl font-bold">{profile?.bmi || "0.0"}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">BMI</p>
          </GlassCard>
          
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-purple-500/20 rounded-lg"><Activity className="text-purple-400 w-4 h-4" /></div>
            </div>
            <p className="text-xl font-bold">{profile?.bodyFat || "0.0"}%</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Body Fat</p>
          </GlassCard>

          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/20 rounded-lg"><Clock className="text-primary w-4 h-4" /></div>
            </div>
            <p className="text-xl font-bold">{todayDuration}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tight">Time (min)</p>
          </GlassCard>
        </div>

        <Link href="/workout" className="block mt-10">
          <GlassCard className="bg-gradient-to-br from-primary/30 to-background/50 border-primary/20 p-6 flex justify-between items-center group">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-primary text-[10px] font-bold uppercase tracking-widest text-white">Daily Training</div>
              <h2 className="text-2xl font-bold">Start Your Session</h2>
              <p className="text-sm text-muted-foreground">Access your personalized plan</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
              <ChevronRight className="w-6 h-6 text-white" />
            </div>
          </GlassCard>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-6">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Training Frequency</h3>
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Completed Sessions</p>
                <p className="text-3xl font-black text-primary">{sessions.length}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">This Week</p>
                <p className="text-xl font-bold">{last7DaysCount}</p>
              </div>
            </div>
            <div className="flex gap-1 h-2 mb-2">
              {[...Array(7)].map((_, i) => (
                <div 
                  key={i} 
                  className={`flex-1 rounded-full ${i < last7DaysCount ? 'bg-primary' : 'bg-white/5'}`} 
                />
              ))}
            </div>
            <p className="text-[10px] text-muted-foreground text-center">Track your consistency.</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">Current Focus</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center">
                <Target className="text-accent w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">{profile?.fitnessGoal || 'Performance'}</p>
                <p className="text-xs text-muted-foreground">Personal goal set</p>
              </div>
            </div>
            <Progress value={Math.min(100, (sessions.length / 24) * 100)} className="h-2 mb-2" />
            <p className="text-[10px] text-muted-foreground text-right">{sessions.length}/24 Milestone</p>
          </GlassCard>
        </div>

        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" /> Workout Volume</h3>
            <div className="text-[10px] font-bold uppercase text-muted-foreground tracking-widest">Mon-Sat Intensity</div>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }}
                  itemStyle={{ fontSize: '12px' }}
                />
                <Bar 
                  dataKey="calories" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={10}
                  name="Kcal"
                />
                <Bar 
                  dataKey="steps" 
                  fill="hsl(var(--accent))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={10}
                  opacity={0.6}
                  name="Steps"
                />
                <Bar 
                  dataKey="completion" 
                  fill="hsl(var(--secondary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={10}
                  opacity={0.8}
                  name="Done %"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <div className="grid grid-cols-2 gap-6">
           <GlassCard className="p-4 relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-500/20 rounded-xl"><Droplets className="text-blue-400 w-5 h-5" /></div>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-white/5" onClick={() => updateWater(0.25)}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-2xl font-bold">{waterIntake.toFixed(1)}L</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Daily Hydration</p>
              <div className="absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-500" style={{ width: `${Math.min(100, (waterIntake / 3) * 100)}%` }} />
           </GlassCard>
           
           <GlassCard className="p-4">
              <div className="p-2 bg-orange-500/20 rounded-xl w-fit mb-4"><Zap className="text-orange-400 w-5 h-5" /></div>
              <p className="text-2xl font-bold">{last7DaysCount}</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Weekly Streak</p>
              <div className="mt-2 flex gap-0.5">
                {[1,2,3,4,5,6,7].map(d => (
                  <div key={d} className={`h-1 flex-1 rounded-full ${d <= last7DaysCount ? 'bg-orange-500' : 'bg-white/5'}`} />
                ))}
              </div>
           </GlassCard>
        </div>
      </div>

      <nav className="fixed bottom-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-background/80 border-t border-white/5">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-primary">
            <Activity className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <Link href="/workout" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Workouts</span>
          </Link>
          <Link href="/nutrition" className="flex flex-col items-center gap-1 text-muted-foreground hover:text-white transition-colors">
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
