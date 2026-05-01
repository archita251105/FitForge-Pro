"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Zap, Activity, Flame, Footprints, Droplets, 
  ChevronRight, Calendar, User, Settings, BarChart3,
  Dumbbell, Target, Plus
} from "lucide-react";
import Link from "next/link";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const weeklyData = [
  { name: "Mon", steps: 8400, kcal: 2100 },
  { name: "Tue", steps: 9200, kcal: 2300 },
  { name: "Wed", steps: 11000, kcal: 2500 },
  { name: "Thu", steps: 7800, kcal: 1900 },
  { name: "Fri", steps: 12500, kcal: 2800 },
  { name: "Sat", steps: 14000, kcal: 3100 },
  { name: "Sun", steps: 6000, kcal: 1800 },
];

export default function Dashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [waterIntake, setWaterIntake] = useState(1.2);

  useEffect(() => {
    const saved = localStorage.getItem("userProfile");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Welcome back,</p>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {profile.name} <span className="text-xl">👋</span>
          </h1>
        </div>
        <div className="flex gap-3">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
            <Settings className="w-5 h-5" />
          </Button>
          <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
            <User className="text-primary w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/20 rounded-lg"><Footprints className="text-primary w-4 h-4" /></div>
              <span className="text-xs text-muted-foreground">Steps</span>
            </div>
            <p className="text-xl font-bold">10,245</p>
            <Progress value={85} className="h-1 bg-white/5" />
            <p className="text-[10px] text-muted-foreground">85% of daily goal</p>
          </GlassCard>
          
          <GlassCard className="p-4 space-y-2">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-accent/20 rounded-lg"><Flame className="text-accent w-4 h-4" /></div>
              <span className="text-xs text-muted-foreground">Calories</span>
            </div>
            <p className="text-xl font-bold">1,420</p>
            <Progress value={60} className="h-1 bg-white/5" />
            <p className="text-[10px] text-muted-foreground">Goal: 2,400 kcal</p>
          </GlassCard>
        </div>

        {/* Main Banner / Active Workout */}
        <Link href="/workout">
          <GlassCard className="bg-gradient-to-br from-primary/30 to-background/50 border-primary/20 p-6 flex justify-between items-center group">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2 py-0.5 rounded-full bg-primary text-[10px] font-bold uppercase tracking-widest">Today's Session</div>
              <h2 className="text-2xl font-bold">Push Day + Cardio</h2>
              <p className="text-sm text-muted-foreground">6 Exercises • 45-60 mins</p>
            </div>
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/20">
              <ChevronRight className="w-6 h-6" />
            </div>
          </GlassCard>
        </Link>

        {/* BMI & Goal Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <GlassCard className="p-6">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">Body Composition</h3>
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-xs text-muted-foreground">Current BMI</p>
                <p className="text-3xl font-black text-primary">{profile.bmi}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">Current Weight</p>
                <p className="text-xl font-bold">{profile.weight} kg</p>
              </div>
            </div>
            <div className="flex gap-1 h-2 mb-2">
              <div className="flex-1 bg-blue-500/50 rounded-full" title="Underweight" />
              <div className="flex-[1.5] bg-green-500 rounded-full" title="Normal" />
              <div className="flex-1 bg-yellow-500/50 rounded-full" title="Overweight" />
              <div className="flex-1 bg-red-500/50 rounded-full" title="Obese" />
            </div>
            <p className="text-xs text-muted-foreground text-center">Your weight is in the healthy range.</p>
          </GlassCard>

          <GlassCard className="p-6">
            <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-4">Primary Goal</h3>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center">
                <Target className="text-accent w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-lg">{profile.finalGoal}</p>
                <p className="text-xs text-muted-foreground">Targeting 75kg in 12 weeks</p>
              </div>
            </div>
            <Progress value={24} className="h-2 mb-2" />
            <p className="text-[10px] text-muted-foreground text-right">2.4kg to go</p>
          </GlassCard>
        </div>

        {/* Weekly Activity Chart */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center gap-2"><BarChart3 className="w-5 h-5 text-primary" /> Activity Analysis</h3>
            <Select defaultValue="week">
              <SelectTrigger className="w-[120px] h-8 text-xs bg-white/5 border-white/10">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Weekly</SelectItem>
                <SelectItem value="month">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} 
                />
                <Bar 
                  dataKey="steps" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                  barSize={16}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Water & Logs */}
        <div className="grid grid-cols-2 gap-4">
           <GlassCard className="p-4 relative overflow-hidden">
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-blue-500/20 rounded-xl"><Droplets className="text-blue-400 w-5 h-5" /></div>
                <Button size="icon" variant="ghost" className="h-8 w-8 rounded-full bg-white/5" onClick={() => setWaterIntake(prev => prev + 0.25)}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-2xl font-bold">{waterIntake.toFixed(1)}L</p>
              <p className="text-xs text-muted-foreground">Daily hydration</p>
              <div className="absolute bottom-0 left-0 h-1 bg-blue-500 transition-all duration-500" style={{ width: `${(waterIntake / 3) * 100}%` }} />
           </GlassCard>
           
           <GlassCard className="p-4">
              <div className="p-2 bg-orange-500/20 rounded-xl w-fit mb-4"><Zap className="text-orange-400 w-5 h-5" /></div>
              <p className="text-2xl font-bold">14</p>
              <p className="text-xs text-muted-foreground">Current Streak</p>
              <div className="mt-2 flex gap-0.5">
                {[1,2,3,4,5,6,7].map(d => (
                  <div key={d} className={`h-1 flex-1 rounded-full ${d <= 5 ? 'bg-orange-500' : 'bg-white/5'}`} />
                ))}
              </div>
           </GlassCard>
        </div>
      </div>

      {/* Bottom Nav */}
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
