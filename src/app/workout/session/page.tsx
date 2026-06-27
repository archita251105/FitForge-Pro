
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  X, Timer, CheckCircle2, ChevronRight, 
  Dumbbell, Play, Pause, RotateCcw, Footprints, AlertTriangle,
  Flame, Clock
} from "lucide-react";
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

interface Exercise {
  name: string;
  sets: string;
  reps: string;
}

interface Routine {
  day: string;
  focus: string;
  exercises: Exercise[];
}

export default function WorkoutSessionPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [completedSets, setCompletedSets] = useState<boolean[]>([]);
  const [gymSteps, setGymSteps] = useState<string>("");
  const [gymCalories, setGymCalories] = useState<string>("");
  const [gymDuration, setGymDuration] = useState<string>("");
  const [isCancelDialogOpen, setIsCancelDialogOpen] = useState(false);
  
  const [totalCompletedSets, setTotalCompletedSets] = useState(0);
  const [totalPlannedSets, setTotalPlannedSets] = useState(0);

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }

    const data = localStorage.getItem("activeSession");
    if (!data) {
      router.push("/workout");
      return;
    }
    try {
      const parsed = JSON.parse(data);
      setRoutine(parsed);
      
      let total = 0;
      parsed.exercises.forEach((ex: Exercise) => {
        const match = ex.sets.match(/\d+/);
        total += match ? parseInt(match[0]) : 3;
      });
      setTotalPlannedSets(total);

      if (parsed.exercises[0]) {
        const setMatch = parsed.exercises[0].sets.match(/\d+/);
        const setCount = setMatch ? parseInt(setMatch[0]) : 3;
        setCompletedSets(new Array(setCount).fill(false));
      }
    } catch (e) {
      router.push("/workout");
    }
  }, [router, user, isUserLoading]);

  useEffect(() => {
    let interval: any = null;
    if (isActive) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentExercise = routine?.exercises[currentIndex];
  const allSetsDone = completedSets.length > 0 && completedSets.every(s => s);
  
  const progress = totalPlannedSets > 0 ? (totalCompletedSets / totalPlannedSets) * 100 : 0;

  const handleToggleSet = (idx: number) => {
    const newSets = [...completedSets];
    const wasCompleted = newSets[idx];
    newSets[idx] = !newSets[idx];
    setCompletedSets(newSets);
    
    setTotalCompletedSets(prev => wasCompleted ? prev - 1 : prev + 1);
  };

  const handleNext = () => {
    if (!routine || !allSetsDone) return;
    if (currentIndex < routine.exercises.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      const setMatch = routine.exercises[nextIdx].sets.match(/\d+/);
      const setCount = setMatch ? parseInt(setMatch[0]) : 3;
      setCompletedSets(new Array(setCount).fill(false));
    }
  };

  const confirmCancel = () => {
    localStorage.removeItem("activeSession");
    router.push("/workout");
  };

  const handleFinish = () => {
    if (!routine || !allSetsDone || !user) return;

    // Use manual duration if provided, otherwise fallback to the active timer
    const manualMinutes = parseInt(gymDuration);
    const durationMinutes = !isNaN(manualMinutes) ? manualMinutes : Math.floor(seconds / 60);
    
    const calories = parseInt(gymCalories) || 0;
    const steps = parseInt(gymSteps) || 0;
    const completionPercentage = Math.round((totalCompletedSets / totalPlannedSets) * 100);

    const sessionId = `session-${Date.now()}`;

    const sessionData = {
      id: sessionId,
      userId: user.uid,
      date: new Date().toISOString(),
      name: routine.focus,
      completedSets: totalCompletedSets,
      totalSets: totalPlannedSets,
      durationMinutes,
      steps,
      calories,
      completionPercentage,
      status: "completed"
    };

    const storageKey = `fitforge_sessions_${user.uid}`;
    const existingSessions = JSON.parse(localStorage.getItem(storageKey) || "[]");
    localStorage.setItem(storageKey, JSON.stringify([sessionData, ...existingSessions]));
    
    localStorage.removeItem("activeSession");
    
    toast({
      title: "Workout saved successfully",
      description: `Logged ${durationMinutes} min, ${calories} kcal and ${steps} steps.`,
    });

    router.push("/dashboard");
  };

  if (isUserLoading || !user || !routine || !currentExercise) return null;

  const isLastExercise = currentIndex === routine.exercises.length - 1;

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full bg-white/5"
          onClick={() => setIsCancelDialogOpen(true)}
        >
          <X className="w-5 h-5" />
        </Button>
        <div className="flex flex-col items-center">
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Active Session</p>
          <h1 className="text-sm font-bold">{routine.focus}</h1>
        </div>
        <div className="w-10 h-10" />
      </div>

      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <span>Overall Effort</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-1.5 bg-white/5" />
      </div>

      <div className="flex-1 space-y-6">
        <GlassCard className="p-8 text-center flex flex-col items-center justify-center space-y-4">
          <div className="p-4 bg-primary/10 rounded-full border border-primary/20">
            <Timer className="w-8 h-8 text-primary" />
          </div>
          <p className="text-4xl font-black font-mono tracking-tighter">{formatTime(seconds)}</p>
          <div className="flex gap-4">
            <Button variant="outline" size="icon" className="rounded-full bg-white/5" onClick={() => setIsActive(!isActive)}>
              {isActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </Button>
            <Button variant="outline" size="icon" className="rounded-full bg-white/5" onClick={() => setSeconds(0)}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </GlassCard>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent/20 rounded-xl"><Dumbbell className="text-accent w-5 h-5" /></div>
            <div>
              <h2 className="text-2xl font-bold">{currentExercise.name}</h2>
              <p className="text-sm text-muted-foreground">{currentExercise.sets} • {currentExercise.reps}</p>
            </div>
          </div>

          <div className="grid gap-3">
            {completedSets.map((done, idx) => (
              <button 
                key={idx}
                onClick={() => handleToggleSet(idx)}
                className={`flex items-center justify-between p-4 rounded-2xl border transition-all ${
                  done 
                    ? "bg-primary/20 border-primary text-primary" 
                    : "bg-white/5 border-white/10 text-muted-foreground"
                }`}
              >
                <span className="font-bold">Set {idx + 1}</span>
                <div className="flex items-center gap-4">
                  <span className="text-xs font-medium uppercase">{currentExercise.reps}</span>
                  <CheckCircle2 className={`w-6 h-6 ${done ? 'text-primary' : 'text-muted-foreground/30'}`} />
                </div>
              </button>
            ))}
          </div>
        </div>

        {isLastExercise && allSetsDone && (
          <GlassCard className="p-6 space-y-6 bg-primary/5 border-primary/10">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  <Label className="text-xs font-bold uppercase">Duration (Minutes)</Label>
                </div>
                <Input 
                  type="number"
                  placeholder={`Logged: ${Math.floor(seconds / 60)}`}
                  value={gymDuration}
                  onChange={(e) => setGymDuration(e.target.value.replace(/\D/g, ""))}
                  className="bg-white/5 border-white/10 h-12 text-lg font-bold"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Footprints className="w-4 h-4 text-blue-400" />
                  <Label className="text-xs font-bold uppercase">Gym Steps Taken</Label>
                </div>
                <Input 
                  type="number"
                  placeholder="e.g. 500"
                  value={gymSteps}
                  onChange={(e) => setGymSteps(e.target.value.replace(/\D/g, ""))}
                  className="bg-white/5 border-white/10 h-12 text-lg font-bold"
                />
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <Flame className="w-4 h-4 text-accent" />
                  <Label className="text-xs font-bold uppercase">Calories Burned</Label>
                </div>
                <Input 
                  type="number"
                  placeholder="e.g. 350"
                  value={gymCalories}
                  onChange={(e) => setGymCalories(e.target.value.replace(/\D/g, ""))}
                  className="bg-white/5 border-white/10 h-12 text-lg font-bold"
                />
              </div>
            </div>
            <p className="text-[10px] text-muted-foreground italic text-center">Manually confirm your session metrics for precise tracking.</p>
          </GlassCard>
        )}
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex flex-col gap-3">
        {!isLastExercise ? (
          <Button 
            className="w-full rounded-full h-14 font-bold text-lg shadow-xl shadow-primary/20 disabled:opacity-50"
            onClick={handleNext}
            disabled={!allSetsDone}
          >
            Next Exercise <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        ) : (
          <Button 
            className="w-full rounded-full h-14 font-bold text-lg bg-green-500 hover:bg-green-600 shadow-xl shadow-green-500/20 disabled:opacity-50"
            onClick={handleFinish}
            disabled={!allSetsDone}
          >
            Finish Workout <CheckCircle2 className="ml-2 w-5 h-5" />
          </Button>
        )}
        <Button variant="ghost" className="text-muted-foreground hover:text-white" onClick={() => setIsCancelDialogOpen(true)}>
          Cancel Session
        </Button>
      </div>

      <AlertDialog open={isCancelDialogOpen} onOpenChange={setIsCancelDialogOpen}>
        <AlertDialogContent className="bg-card border-white/10">
          <AlertDialogHeader>
            <AlertDialogTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-destructive" />
              Cancel Workout?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-muted-foreground">
              Are you sure you want to exit? Your progress for this session will be lost.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-white/5 border-white/10 hover:bg-white/10 rounded-full">Keep Training</AlertDialogCancel>
            <AlertDialogAction 
              onClick={confirmCancel}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full"
            >
              Exit Session
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
