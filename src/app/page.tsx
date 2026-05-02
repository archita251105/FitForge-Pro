
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Activity, Zap, Shield, Sparkles, Target } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function LandingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <div className="flex flex-col min-h-screen overflow-hidden">
      <header className="fixed top-0 w-full z-50 px-6 py-4 flex items-center justify-between backdrop-blur-md bg-background/50 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white font-headline">
            FitForge <span className="text-primary">Pro</span>
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
          <Link href="#features" className="hover:text-white transition-colors">Features</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How it Works</Link>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="text-sm font-semibold text-muted-foreground hover:text-white">
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button className="rounded-full px-6 font-semibold shadow-lg shadow-primary/20">
              Get Started
            </Button>
          </Link>
        </div>
      </header>

      <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-primary/20 blur-[120px] -z-10 rounded-full" />
        
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold mb-6 animate-in fade-in slide-in-from-top-4 duration-1000">
          <span className="flex h-2 w-2 rounded-full bg-primary animate-pulse" />
          Intelligent Performance Ecosystem
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60 font-headline max-w-4xl leading-[1.1]">
          Forge Your Ultimate <br /> <span className="text-primary">Physical Evolution</span>
        </h1>
        
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl animate-in fade-in duration-1000 delay-300">
          The premium standard in fitness tracking. Detailed body composition analysis, AI-driven plans, and professional library.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-in fade-in duration-1000 delay-500">
          <Link href="/signup">
            <Button size="lg" className="rounded-full px-8 py-7 text-lg h-auto shadow-xl shadow-primary/30">
              Start Free Assessment <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
          <Link href="/exercises">
            <Button variant="outline" size="lg" className="rounded-full px-8 py-7 text-lg h-auto border-white/10 bg-white/5 hover:bg-white/10 transition-all">
              Explore Library
            </Button>
          </Link>
        </div>

        <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-in zoom-in duration-1000 delay-700">
       

        <div className="relative w-full max-w-5xl aspect-video rounded-3xl overflow-hidden">
          <Image
          src="/hero.jpg?v=1"
          alt="Fitness Gym"
          fill
          className="object-cover opacity-90"
          priority
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
       </div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          
          <div className="absolute top-10 left-10 glass p-4 rounded-2xl animate-bounce delay-75 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg"><Sparkles className="text-primary" /></div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Analysis</p>
                <p className="font-bold">Real-time Metrics</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-20 right-10 glass p-4 rounded-2xl animate-bounce delay-200 hidden md:block">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/20 rounded-lg"><Target className="text-accent" /></div>
              <div className="text-left">
                <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-widest">Strategy</p>
                <p className="font-bold">Custom Goals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="py-24 px-6 bg-card/20 border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 font-headline">Unrivaled Performance Tools</h2>
            <p className="text-muted-foreground">Everything you need to master your fitness journey in one app.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Body Assessment",
                desc: "Intelligent BMI calculation and goal recommendations based on your unique physiology.",
                icon: <Activity className="w-6 h-6 text-primary" />,
              },
              {
                title: "Dynamic Workouts",
                desc: "Structured weekly plans tailored to your specific experience level and goals.",
                icon: <Zap className="w-6 h-6 text-accent" />,
              },
              {
                title: "Premium Analytics",
                desc: "Interactive charts and tracking systems to visualize your progress and keep the streak alive.",
                icon: <Shield className="w-6 h-6 text-primary" />,
              },
            ].map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover:translate-y-[-8px] transition-transform duration-300">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-white/5 mt-auto">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-primary flex items-center justify-center">
              <Zap className="text-white w-4 h-4" />
            </div>
            <span className="font-bold tracking-tight text-white">FitForge Pro</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white">Terms of Service</Link>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 FitForge Pro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
