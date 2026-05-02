
"use client";

import { useState, useMemo } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from "@/components/ui/dialog";
import { Search, Info, BarChart3, Calendar, Dumbbell, Activity, FilterX, Utensils, Maximize2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { EXERCISES, type Exercise } from "@/lib/exercises";

const mainCategories = ["All", "Legs", "Shoulders", "Back", "Biceps", "Chest", "Triceps"];

export default function ExerciseLibrary() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredExercises = useMemo(() => {
    return EXERCISES.filter(ex => 
      (activeCategory === "All" || ex.category === activeCategory) &&
      ex.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [activeCategory, search]);

  const subsections = useMemo(() => {
    if (activeCategory === "All") return [];
    const subs = new Set(EXERCISES.filter(ex => ex.category === activeCategory).map(ex => ex.subsection));
    return Array.from(subs);
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-white/5 pt-8 pb-4">
        <div className="px-6 mb-4">
          <h1 className="text-3xl font-bold font-headline mb-4 tracking-tighter text-white">Exercise Library</h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name..." 
              className="pl-10 bg-white/5 border-white/10 rounded-xl focus:ring-primary text-white"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="px-6 no-scrollbar flex gap-2 overflow-x-auto pb-2">
          {mainCategories.map((cat) => (
            <button 
              key={cat}
              className={`rounded-full px-5 h-9 shrink-0 transition-all text-sm font-bold tracking-tight border ${
                activeCategory === cat 
                ? "bg-primary border-primary text-white shadow-lg shadow-primary/20" 
                : "border-white/10 bg-white/5 text-muted-foreground hover:bg-white/10"
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="px-6 py-6">
        {activeCategory !== "All" && subsections.length > 0 && (
          <div className="mb-6 space-y-8">
            {subsections.map(sub => (
              <div key={sub} className="space-y-4">
                <div className="flex items-center gap-2">
                  <div className="h-4 w-1 bg-primary rounded-full" />
                  <h2 className="text-lg font-bold tracking-tight text-white">{sub}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredExercises
                    .filter(ex => ex.subsection === sub)
                    .map(ex => <ExerciseCard key={ex.id} exercise={ex} />)
                  }
                </div>
              </div>
            ))}
          </div>
        )}

        {(activeCategory === "All" || subsections.length === 0) && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredExercises.length > 0 ? (
              filteredExercises.map((ex) => (
                <ExerciseCard key={ex.id} exercise={ex} />
              ))
            ) : (
              <div className="col-span-full py-20 text-center space-y-4">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto">
                  <FilterX className="text-muted-foreground w-8 h-8" />
                </div>
                <p className="text-muted-foreground">No exercises found matching your search.</p>
                <Button variant="ghost" className="text-primary" onClick={() => {setSearch(""); setActiveCategory("All")}}>
                  Clear filters
                </Button>
              </div>
            )}
          </div>
        )}
      </div>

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
          <Link href="/exercises" className="flex flex-col items-center gap-1 text-primary">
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

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [imageError, setImageError] = useState(false);

  return (
    <Dialog>
      <GlassCard className="p-0 overflow-hidden group border-white/5 hover:border-primary/30 transition-all duration-500">
        <DialogTrigger asChild>
          <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-card to-background cursor-zoom-in">
            {!imageError ? (
              <>
                <Image 
                  src={exercise.imageUrl} 
                  alt={exercise.name} 
                  width={800}
                  height={600}
                  className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-700 opacity-60 group-hover:opacity-100" 
                  onError={() => setImageError(true)}
                  data-ai-hint={exercise.imageHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <div className="p-2 bg-primary/20 backdrop-blur-md rounded-full border border-primary/30">
                      <Maximize2 className="w-5 h-5 text-white" />
                   </div>
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center space-y-3 bg-gradient-to-br from-primary/10 to-accent/5">
                <div className="p-4 bg-primary/20 rounded-full border border-primary/30">
                  <Dumbbell className="w-8 h-8 text-primary opacity-50" />
                </div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{exercise.name}</p>
              </div>
            )}
            
            <div className="absolute top-3 left-3 flex gap-2">
              <Badge variant="secondary" className="bg-black/60 backdrop-blur-md border-white/10 text-[10px] font-bold uppercase tracking-wider">
                {exercise.difficulty}
              </Badge>
              <Badge variant="outline" className="bg-primary/20 backdrop-blur-md border-primary/30 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                {exercise.subsection}
              </Badge>
            </div>
          </div>
        </DialogTrigger>
        <div className="p-5 flex justify-between items-center bg-card/90">
          <div>
            <h3 className="font-bold text-lg group-hover:text-primary transition-colors leading-tight text-white">{exercise.name}</h3>
            <p className="text-[10px] text-muted-foreground flex items-center gap-1.5 mt-1 font-bold uppercase tracking-wider">
              <Activity className="w-3 h-3 text-primary" />
              {exercise.category}
            </p>
          </div>
          <DialogTrigger asChild>
            <button className="h-8 w-8 rounded-full bg-white/5 flex items-center justify-center text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all">
              <Info className="w-4 h-4" />
            </button>
          </DialogTrigger>
        </div>
      </GlassCard>

      <DialogContent className="max-w-[95vw] sm:max-w-5xl bg-background/95 backdrop-blur-2xl border-white/10 p-0 overflow-hidden max-h-[90vh] flex flex-col">
        <DialogHeader className="sr-only">
          <DialogTitle>{exercise.name} Form Guide</DialogTitle>
        </DialogHeader>
        
        <div className="relative flex-1 min-h-0 bg-muted/10 overflow-auto flex items-center justify-center">
          <div className="relative w-full h-full min-h-[400px]">
            {!imageError ? (
              <Image
                src={exercise.imageUrl}
                alt={exercise.name}
                fill
                className="object-contain p-4"
                priority
                data-ai-hint={exercise.imageHint}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-muted/5">
                <Dumbbell className="w-20 h-20 text-muted-foreground/10" />
                <p className="text-muted-foreground mt-4 italic">Exercise visualization unavailable</p>
              </div>
            )}
          </div>
        </div>

        <div className="p-6 sm:p-8 border-t border-white/5 bg-background">
           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-3xl font-bold text-white mb-1">{exercise.name}</h2>
                <div className="flex gap-2">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">{exercise.category}</Badge>
                  <Badge variant="outline" className="border-white/10 text-muted-foreground">{exercise.subsection}</Badge>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-2xl border border-white/10 w-fit">
                <BarChart3 className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold text-white uppercase tracking-widest">{exercise.difficulty} Level</span>
              </div>
           </div>
           <p className="text-muted-foreground text-sm leading-relaxed max-w-3xl">
              Study the form shown above for the <strong>{exercise.name}</strong>. Proper technique is vital for targeting the correct muscle groups and preventing injury. Maintain a controlled tempo and focus on the mind-muscle connection throughout the entire range of motion.
           </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
