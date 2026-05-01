"use client";

import { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChevronRight, Info, Filter } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const categories = ["All", "Legs", "Shoulders", "Back", "Biceps", "Chest", "Triceps"];

const exercises = [
  { id: 1, name: "Barbell Squat", category: "Legs", part: "Quads", difficulty: "Advanced", image: "https://picsum.photos/seed/squat/300/200" },
  { id: 2, name: "Bench Press", category: "Chest", part: "Middle", difficulty: "Intermediate", image: "https://picsum.photos/seed/bench/300/200" },
  { id: 3, name: "Overhead Press", category: "Shoulders", part: "Front", difficulty: "Intermediate", image: "https://picsum.photos/seed/press/300/200" },
  { id: 4, name: "Pull-Ups", category: "Back", part: "Lats", difficulty: "Advanced", image: "https://picsum.photos/seed/pullup/300/200" },
  { id: 5, name: "Hammer Curl", category: "Biceps", part: "Brachialis", difficulty: "Beginner", image: "https://picsum.photos/seed/curl/300/200" },
  { id: 6, name: "Dips", category: "Chest", part: "Lower", difficulty: "Advanced", image: "https://picsum.photos/seed/dips/300/200" },
  { id: 7, name: "Deadlift", category: "Back", part: "Lower", difficulty: "Advanced", image: "https://picsum.photos/seed/deadlift/300/200" },
  { id: 8, name: "Leg Press", category: "Legs", part: "Quads", difficulty: "Intermediate", image: "https://picsum.photos/seed/legpress/300/200" },
];

export default function ExerciseLibrary() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = exercises.filter(ex => 
    (activeCategory === "All" || ex.category === activeCategory) &&
    ex.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background pb-24">
      <div className="pt-8 px-6 mb-8">
        <h1 className="text-3xl font-bold mb-4 font-headline">Exercise Library</h1>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search exercises..." 
            className="pl-10 bg-white/5 border-white/10 rounded-xl"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="px-6 mb-8 overflow-x-auto no-scrollbar flex gap-2">
        {categories.map((cat) => (
          <Button 
            key={cat}
            variant={activeCategory === cat ? "default" : "outline"}
            className={`rounded-full px-6 transition-all ${activeCategory === cat ? "shadow-lg shadow-primary/20" : "border-white/10 bg-white/5"}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </Button>
        ))}
      </div>

      <div className="px-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((ex) => (
          <GlassCard key={ex.id} className="p-0 overflow-hidden group">
            <div className="relative h-40 w-full overflow-hidden">
              <Image 
                src={ex.image} 
                alt={ex.name} 
                fill 
                className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-80" 
              />
              <div className="absolute top-3 left-3 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border border-white/10">
                {ex.difficulty}
              </div>
            </div>
            <div className="p-4 flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{ex.name}</h3>
                <p className="text-xs text-muted-foreground">{ex.category} • {ex.part}</p>
              </div>
              <Button size="icon" variant="ghost" className="rounded-full bg-white/5 hover:bg-primary/20 hover:text-primary transition-all">
                <Info className="w-5 h-5" />
              </Button>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Navigation same as dashboard for consistency */}
      <nav className="fixed bottom-0 w-full z-50 px-6 py-4 backdrop-blur-xl bg-background/80 border-t border-white/5">
        <div className="flex justify-between items-center max-w-lg mx-auto">
          <Link href="/dashboard" className="flex flex-col items-center gap-1 text-muted-foreground">
            <BarChart3 className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Home</span>
          </Link>
          <Link href="/workout" className="flex flex-col items-center gap-1 text-muted-foreground">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase">Workouts</span>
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
