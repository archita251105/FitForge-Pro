"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GlassCard } from "@/components/ui/glass-card";
import { ChevronRight, ChevronLeft, Check, Sparkles, Activity, Weight, Ruler } from "lucide-react";
import { generateFitnessGoalRecommendation, type GenerateFitnessGoalRecommendationInput } from "@/ai/flows/generate-fitness-goal-recommendation";

type OnboardingStep = "profile" | "metrics" | "assessment" | "goal";

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState<OnboardingStep>("profile");
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "male",
    height: "",
    weight: "",
    activityLevel: "moderately_active",
    experienceLevel: "Beginner",
    suggestedGoal: "",
    rationale: "",
    finalGoal: "",
  });

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const calculateBMI = () => {
    const heightM = Number(formData.height) / 100;
    const weightKg = Number(formData.weight);
    if (!heightM || !weightKg) return 0;
    return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
  };

  const runAssessment = async () => {
    setLoading(true);
    const bmi = calculateBMI();
    
    const input: GenerateFitnessGoalRecommendationInput = {
      heightCm: Number(formData.height),
      weightKg: Number(formData.weight),
      activityLevel: formData.activityLevel as any,
      bmi: bmi,
      isUnderweight: bmi < 18.5,
      isNormalWeight: bmi >= 18.5 && bmi < 25,
      isOverweight: bmi >= 25,
    };

    try {
      const result = await generateFitnessGoalRecommendation(input);
      updateFormData({ 
        suggestedGoal: result.suggestedGoal, 
        rationale: result.rationale,
        finalGoal: result.suggestedGoal
      });
      setStep("assessment");
    } catch (error) {
      console.error("Assessment failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = () => {
    // Save to local storage for demo purposes
    localStorage.setItem("userProfile", JSON.stringify({
      ...formData,
      bmi: calculateBMI(),
    }));
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 items-center justify-center relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full" />

      <div className="w-full max-w-lg z-10">
        {/* Step Indicators */}
        <div className="flex gap-2 mb-8 justify-center">
          {["profile", "metrics", "assessment", "goal"].map((s, idx) => (
            <div 
              key={s} 
              className={`h-1.5 rounded-full transition-all duration-300 ${
                ["profile", "metrics", "assessment", "goal"].indexOf(step) >= idx ? "w-8 bg-primary" : "w-4 bg-white/10"
              }`} 
            />
          ))}
        </div>

        {step === "profile" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Build Your Profile</h1>
              <p className="text-muted-foreground">Let's start with the basics.</p>
            </div>
            <GlassCard className="space-y-4">
              <div className="space-y-2">
                <Label>What's your name?</Label>
                <Input 
                  placeholder="Full Name" 
                  value={formData.name} 
                  onChange={(e) => updateFormData({ name: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Age</Label>
                  <Input 
                    type="number" 
                    placeholder="25" 
                    value={formData.age} 
                    onChange={(e) => updateFormData({ age: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Select 
                    value={formData.gender} 
                    onValueChange={(v) => updateFormData({ gender: v })}
                  >
                    <SelectTrigger className="bg-white/5 border-white/10">
                      <SelectValue placeholder="Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button 
                className="w-full rounded-full py-6 h-auto" 
                disabled={!formData.name || !formData.age}
                onClick={() => setStep("metrics")}
              >
                Next Step <ChevronRight className="ml-2 w-4 h-4" />
              </Button>
            </GlassCard>
          </div>
        )}

        {step === "metrics" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Physical Assessment</h1>
              <p className="text-muted-foreground">We need your measurements for accuracy.</p>
            </div>
            <GlassCard className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Ruler className="w-4 h-4 text-primary" /> Height (cm)</Label>
                  <Input 
                    type="number" 
                    placeholder="175" 
                    value={formData.height} 
                    onChange={(e) => updateFormData({ height: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Weight className="w-4 h-4 text-accent" /> Weight (kg)</Label>
                  <Input 
                    type="number" 
                    placeholder="70" 
                    value={formData.weight} 
                    onChange={(e) => updateFormData({ weight: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Activity Level</Label>
                <Select value={formData.activityLevel} onValueChange={(v) => updateFormData({ activityLevel: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Activity Level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (Office job)</SelectItem>
                    <SelectItem value="lightly_active">Lightly Active (1-2 days/week)</SelectItem>
                    <SelectItem value="moderately_active">Moderately Active (3-5 days/week)</SelectItem>
                    <SelectItem value="very_active">Very Active (Daily exercise)</SelectItem>
                    <SelectItem value="super_active">Super Active (Professional athlete)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Experience Level</Label>
                <Select value={formData.experienceLevel} onValueChange={(v) => updateFormData({ experienceLevel: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue placeholder="Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Beginner">Beginner (0-6 months)</SelectItem>
                    <SelectItem value="Intermediate">Intermediate (1-2 years)</SelectItem>
                    <SelectItem value="Advanced">Advanced (3+ years)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-4 pt-4">
                <Button variant="outline" className="flex-1 rounded-full border-white/10" onClick={() => setStep("profile")}>
                  <ChevronLeft className="mr-2 w-4 h-4" /> Back
                </Button>
                <Button 
                  className="flex-[2] rounded-full h-auto py-4 shadow-lg shadow-primary/20" 
                  disabled={!formData.height || !formData.weight || loading}
                  onClick={runAssessment}
                >
                  {loading ? "Analyzing..." : "Analyze Body"} <Activity className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </GlassCard>
          </div>
        )}

        {step === "assessment" && (
          <div className="space-y-6 animate-in zoom-in duration-500">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <Sparkles className="text-primary w-10 h-10 animate-pulse" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Assessment Results</h1>
              <p className="text-muted-foreground">Our AI engine has analyzed your stats.</p>
            </div>
            
            <GlassCard className="space-y-6">
              <div className="flex justify-between items-center p-4 rounded-2xl bg-white/5 border border-white/10">
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Your BMI</p>
                  <p className="text-2xl font-black text-primary">{calculateBMI()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Category</p>
                  <p className="text-lg font-semibold">{calculateBMI() < 18.5 ? "Underweight" : calculateBMI() < 25 ? "Normal" : "Overweight"}</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 space-y-2">
                <p className="text-sm font-bold flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Recommended Goal</p>
                <p className="text-xl font-bold">{formData.suggestedGoal}</p>
                <p className="text-sm text-muted-foreground italic">"{formData.rationale}"</p>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 rounded-full border-white/10" onClick={() => setStep("metrics")}>
                   Recalculate
                </Button>
                <Button 
                  className="flex-[2] rounded-full h-auto py-4" 
                  onClick={() => setStep("goal")}
                >
                  Continue <ChevronRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </GlassCard>
          </div>
        )}

        {step === "goal" && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="text-center">
              <h1 className="text-3xl font-bold mb-2">Final Goal Selection</h1>
              <p className="text-muted-foreground">You can stick to our recommendation or override it.</p>
            </div>
            <GlassCard className="space-y-6">
              <RadioGroup value={formData.finalGoal} onValueChange={(v) => updateFormData({ finalGoal: v })} className="space-y-3">
                {["Weight Gain", "Muscle Gain", "Fat Loss", "Weight Loss"].map((goal) => (
                  <label 
                    key={goal}
                    className={`flex items-center justify-between p-4 rounded-2xl border transition-all cursor-pointer ${
                      formData.finalGoal === goal ? "bg-primary/10 border-primary ring-1 ring-primary" : "bg-white/5 border-white/10"
                    }`}
                  >
                    <span className="font-semibold">{goal}</span>
                    <RadioGroupItem value={goal} className="sr-only" />
                    {formData.suggestedGoal === goal && (
                      <span className="text-[10px] bg-primary text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">Recommended</span>
                    )}
                  </label>
                ))}
              </RadioGroup>

              <Button 
                className="w-full rounded-full py-6 h-auto text-lg font-bold" 
                onClick={handleFinish}
              >
                Complete Setup <Check className="ml-2 w-5 h-5" />
              </Button>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
