"use client";

import { useEffect, useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  ArrowLeft, BarChart3, Activity, Calendar, 
  Dumbbell, TrendingUp, TrendingDown, 
  Scale, Target, Trophy, Flame, Footprints
} from "lucide-react";
import Link from "next/link";
import { 
  Line, LineChart, Bar, BarChart, 
  ResponsiveContainer, XAxis, YAxis, 
  CartesianGrid, Tooltip 
} from "recharts";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";

const weightHistory = [
  { date: "Jan 1", weight: 82.5 },
  { date: "Jan 8", weight: 81.8 },
  { date: "Jan 15", weight: 81.2 },
  { date: "Jan 22", weight: 80.5 },
  { date: "Jan 29", weight: 79.8 },
  { date: "Feb 5", weight: 79.2 },
  { date: "Feb 12", weight: 78.5 },
];

const dailyActivity = [
  { day: "Mon", steps: 8400, kcal: 450 },
  { day: "Tue", steps: 9200, kcal: 520 },
  { day: "Wed", steps: 11000, kcal: 680 },
  { day: "Thu", steps: 7800, kcal: 390 },
  { day: "Fri", steps: 12500, kcal: 720 },
  { day: "Sat", steps: 14000, kcal: 850 },
  { day: "Sun", steps: 6000, kcal: 310 },
];

export default function ProgressPage() {
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem("userProfile");
    if (saved) {
      setProfile(JSON.parse(saved));
    }
  }, []);

  const currentWeight = profile?.weight || 78.5;
  const initialWeight = 82.5;
  const weightDiff = (initialWeight - currentWeight).toFixed(1);
  const isLosing = Number(weightDiff) >= 0;

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="pt-8 px-6 mb-8 flex items-center gap-4">
        <Link href="/dashboard">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <h1 className="text-3xl font-bold font-headline">Progress Lab</h1>
      </div>

      <div className="px-6 space-y-6">
        {/* Top Metrics Cards */}
        <div className="grid grid-cols-2 gap-4">
          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary/20 rounded-xl"><Scale className="text-primary w-5 h-5" /></div>
              <div className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${isLosing ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                {isLosing ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                {Math.abs(Number(weightDiff))}kg
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Current Weight</p>
              <p className="text-2xl font-black">{currentWeight} <span className="text-sm font-normal text-muted-foreground">kg</span></p>
            </div>
          </GlassCard>

          <GlassCard className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-accent/20 rounded-xl"><Target className="text-accent w-5 h-5" /></div>
              <div className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/5 border border-white/10">
                Normal
              </div>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Body Mass Index</p>
              <p className="text-2xl font-black text-primary">{profile?.bmi || 24.2}</p>
            </div>
          </GlassCard>
        </div>

        {/* Weight Evolution Chart */}
        <GlassCard className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold flex items-center gap-2"><Trophy className="w-5 h-5 text-yellow-400" /> Weight Evolution</h3>
            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Last 6 Weeks</p>
          </div>
          <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightHistory}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 10 }} 
                />
                <YAxis 
                  hide={true} 
                  domain={['dataMin - 2', 'dataMax + 2']} 
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: 'hsl(var(--primary))' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="weight" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={3} 
                  dot={{ r: 4, fill: 'hsl(var(--primary))', strokeWidth: 0 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Activity Breakdown */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold flex items-center gap-2"><Flame className="w-5 h-5 text-orange-500" /> Activity Breakdown</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold flex items-center gap-2 text-muted-foreground">
                  <Flame className="w-4 h-4 text-orange-400" /> Calories Burned
                </p>
              </div>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyActivity}>
                    <Bar dataKey="kcal" fill="hsl(var(--accent))" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center justify-between mb-4">
                <p className="text-sm font-bold flex items-center gap-2 text-muted-foreground">
                  <Footprints className="w-4 h-4 text-blue-400" /> Daily Steps
                </p>
              </div>
              <div className="h-[120px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={dailyActivity}>
                    <Bar dataKey="steps" fill="hsl(var(--primary))" radius={[2, 2, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Weekly Completion */}
        <GlassCard className="p-6">
          <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest mb-6">Weekly Completion</h3>
          <div className="grid grid-cols-7 gap-2">
            {dailyActivity.map((d, i) => (
              <div key={d.day} className="flex flex-col items-center gap-2">
                <span className="text-[10px] text-muted-foreground uppercase">{d.day.slice(0, 1)}</span>
                <div className={`w-full aspect-square rounded-lg flex items-center justify-center border transition-all ${
                  i < 5 
                    ? "bg-primary/20 border-primary/40 text-primary" 
                    : "bg-white/5 border-white/10 text-muted-foreground/30"
                }`}>
                  <Trophy className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <div>
              <p className="text-2xl font-black">5/7</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Workouts Finished</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-black text-primary">71%</p>
              <p className="text-[10px] text-muted-foreground uppercase font-bold">Efficiency</p>
            </div>
          </div>
          <Progress value={71} className="h-1.5 mt-4 bg-white/5" />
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
