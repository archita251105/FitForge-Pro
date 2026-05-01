"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  X, Timer, CheckCircle2, ChevronRight, 
  Dumbbell, Play, Pause, RotateCcw
} from "lucide-react";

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
  const [routine, setRoutine] = useState<Routine | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);
  const [completedSets, setCompletedSets] = useState<boolean[]>([]);

  useEffect(() => {
    const data = localStorage.getItem("activeSession");
    if (!data) {
      router.push("/workout");
      return;
    }
    const parsed = JSON.parse(data);
    setRoutine(parsed);
    
    // Initialize completed sets based on first exercise
    if (parsed.exercises[0]) {
      const setMatch = parsed.exercises[0].sets.match(/\d+/);
      const setCount = setMatch ? parseInt(setMatch[0]) : 3;
      setCompletedSets(new Array(setCount).fill(false));
    }
  }, [router]);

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
  const progress = routine ? ((currentIndex) / routine.exercises.length) * 100 : 0;

  const handleToggleSet = (idx: number) => {
    const newSets = [...completedSets];
    newSets[idx] = !newSets[idx];
    setCompletedSets(newSets);
  };

  const handleNext = () => {
    if (!routine) return;
    if (currentIndex < routine.exercises.length - 1) {
      const nextIdx = currentIndex + 1;
      setCurrentIndex(nextIdx);
      // Reset sets for next exercise
      const setMatch = routine.exercises[nextIdx].sets.match(/\d+/);
      const setCount = setMatch ? parseInt(setMatch[0]) : 3;
      setCompletedSets(new Array(setCount).fill(false));
    }
  };

  const handleFinish = () => {
    localStorage.removeItem("activeSession");
    router.push("/dashboard");
  };

  if (!routine || !currentExercise) return null;

  return (
    <div className="min-h-screen bg-background p-6 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Button 
          variant="ghost" 
          size="icon" 
          className="rounded-full bg-white/5"
          onClick={() => {
            if (confirm("End session? Progress will be lost.")) {
              router.push("/workout");
            }
          }}
        >
          <X className="w-5 h-5" />
        </Button>
        <div className="flex flex-col items-center">
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Active Session</p>
          <h1 className="text-sm font-bold">{routine.focus}</h1>
        </div>
        <div className="w-10 h-10" /> {/* Spacer */}
      </div>

      {/* Progress */}
      <div className="mb-8 space-y-2">
        <div className="flex justify-between text-xs font-bold uppercase tracking-wider text-muted-foreground">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <Progress value={progress} className="h-1.5 bg-white/5" />
      </div>

      {/* Timer & Main Exercise Card */}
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
      </div>

      {/* Footer Controls */}
      <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
        {currentIndex < routine.exercises.length - 1 ? (
          <Button 
            className="flex-1 rounded-full h-14 font-bold text-lg shadow-xl shadow-primary/20"
            onClick={handleNext}
          >
            Next Exercise <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        ) : (
          <Button 
            className="flex-1 rounded-full h-14 font-bold text-lg bg-green-500 hover:bg-green-600 shadow-xl shadow-green-500/20"
            onClick={handleFinish}
          >
            Finish Workout <CheckCircle2 className="ml-2 w-5 h-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
