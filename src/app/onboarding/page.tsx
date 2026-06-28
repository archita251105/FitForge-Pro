"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassCard } from "@/components/ui/glass-card";
import { ChevronRight, ChevronLeft, Check, Activity, Weight, Ruler, Zap, Scissors } from "lucide-react";
import { useUser, useFirestore } from "@/firebase";
import { doc, updateDoc, serverTimestamp } from "firebase/firestore";

type OnboardingStep = "profile" | "metrics" | "assessment" | "goal";
type UnitSystem = "metric" | "imperial";

export default function OnboardingPage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  
  const [step, setStep] = useState<OnboardingStep>("profile");
  const [loading, setLoading] = useState(false);
  const [unitSystem, setUnitSystem] = useState<UnitSystem>("metric");
  
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "male",
    height: "",
    weight: "",
    waist: "",
    neck: "",
    hip: "",
    activityLevel: "moderately_active",
    experienceLevel: "Beginner",
    suggestedGoal: "",
    rationale: "",
    finalGoal: "",
    bmi: 0,
    bodyFat: 0,
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }
    if (user) {
      setFormData(prev => ({ ...prev, name: user.displayName || "" }));
    }
  }, [user, isUserLoading, router]);

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const convertToCm = (val: string) => {
    const num = Number(val);
    if (!num) return 0;
    return unitSystem === "imperial" ? num * 2.54 : num;
  };

  const runAssessment = () => {
    setLoading(true);
    // Simulate assessment delay
    setTimeout(() => {
      const weightKg = Number(formData.weight);
      const heightCm = convertToCm(formData.height);
      const waistCm = convertToCm(formData.waist);
      const neckCm = convertToCm(formData.neck);
      const hipCm = convertToCm(formData.hip);

      if (heightCm <= 0 || weightKg <= 0) {
        setLoading(false);
        return;
      }

      // BMI Calculation
      const bmi = weightKg / Math.pow(heightCm / 100, 2);

      // Body Fat Calculation (U.S. Navy Method)
      let bodyFat = 0;
      if (formData.gender === "male") {
        bodyFat = 86.010 * Math.log10(waistCm - neckCm) - 70.041 * Math.log10(heightCm) + 36.76;
      } else {
        bodyFat = 163.205 * Math.log10(waistCm + hipCm - neckCm) - 97.684 * Math.log10(heightCm) - 78.387;
      }

      let suggested = "Muscle Gain";
      let rationale = "Building lean tissue will improve your metabolic baseline and performance.";

      if (bmi < 18.5) {
        suggested = "Weight Gain";
        rationale = "Your BMI suggests you are underweight. A focus on nutrient-dense mass building is recommended.";
      } else if (bmi > 25) {
        suggested = "Fat Loss";
        rationale = "Optimizing your body composition through fat loss will enhance your physical efficiency.";
      }

      updateFormData({ 
        suggestedGoal: suggested, 
        rationale: rationale,
        finalGoal: suggested,
        bmi: parseFloat(bmi.toFixed(1)),
        bodyFat: parseFloat(Math.max(0, bodyFat).toFixed(1))
      });
      setStep("assessment");
      setLoading(false);
    }, 800);
  };

  const handleFinish = async () => {
    if (!user || !db) return;
    setLoading(true);
    
    try {
      const updatePayload = {
        name: formData.name,
        age: Number(formData.age),
        gender: formData.gender,
        heightCm: Number(convertToCm(formData.height).toFixed(1)),
        currentWeightKg: Number(formData.weight),
        waistCm: Number(convertToCm(formData.waist).toFixed(1)),
        neckCm: Number(convertToCm(formData.neck).toFixed(1)),
        hipCm: formData.gender === "female" ? Number(convertToCm(formData.hip).toFixed(1)) : 0,
        activityLevel: formData.activityLevel,
        experienceLevel: formData.experienceLevel,
        fitnessGoal: formData.finalGoal,
        bmi: formData.bmi,
        bodyFat: formData.bodyFat,
        updatedAt: serverTimestamp(),
      };

      const userRef = doc(db, "users", user.uid);
      await updateDoc(userRef, updatePayload);
      router.push("/dashboard");
    } catch (error) {
      console.error("Failed to save profile:", error);
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading || !user) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col p-6 items-center justify-center relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/10 blur-[100px] rounded-full" />

      <div className="w-full max-w-lg z-10">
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
                <Label>Confirm your name</Label>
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
              <h1 className="text-3xl font-bold mb-2">Physical Metrics</h1>
              <p className="text-muted-foreground">Please provide your current body measurements.</p>
            </div>
            
            <div className="flex justify-center mb-4">
              <Tabs value={unitSystem} onValueChange={(v) => setUnitSystem(v as UnitSystem)}>
                <TabsList className="bg-white/5 border border-white/10">
                  <TabsTrigger value="metric">Metric (cm)</TabsTrigger>
                  <TabsTrigger value="imperial">Imperial (in)</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            <GlassCard className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Ruler className="w-4 h-4 text-primary" /> Height ({unitSystem === "metric" ? "cm" : "in"})</Label>
                  <Input 
                    type="number" 
                    placeholder={unitSystem === "metric" ? "175" : "69"} 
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-primary" /> Waist ({unitSystem === "metric" ? "cm" : "in"})</Label>
                  <Input 
                    type="number" 
                    placeholder={unitSystem === "metric" ? "80" : "31"} 
                    value={formData.waist} 
                    onChange={(e) => updateFormData({ waist: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-accent" /> Neck ({unitSystem === "metric" ? "cm" : "in"})</Label>
                  <Input 
                    type="number" 
                    placeholder={unitSystem === "metric" ? "40" : "15"} 
                    value={formData.neck} 
                    onChange={(e) => updateFormData({ neck: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
              </div>

              {formData.gender === "female" && (
                <div className="space-y-2">
                  <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-primary" /> Hip ({unitSystem === "metric" ? "cm" : "in"})</Label>
                  <Input 
                    type="number" 
                    placeholder={unitSystem === "metric" ? "90" : "35"} 
                    value={formData.hip} 
                    onChange={(e) => updateFormData({ hip: e.target.value })}
                    className="bg-white/5 border-white/10"
                  />
                </div>
              )}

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
                  disabled={!formData.height || !formData.weight || !formData.waist || !formData.neck || (formData.gender === 'female' && !formData.hip) || loading}
                  onClick={runAssessment}
                >
                  {loading ? "Analyzing..." : "Analyze Profile"} <Activity className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </GlassCard>
          </div>
        )}

        {step === "assessment" && (
          <div className="space-y-6 animate-in zoom-in duration-500">
            <div className="text-center">
              <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center mx-auto mb-6">
                <Zap className="text-primary w-10 h-10 animate-pulse" />
              </div>
              <h1 className="text-3xl font-bold mb-2">Profile Assessment</h1>
              <p className="text-muted-foreground">Analysis based on your physical metrics.</p>
            </div>
            
            <GlassCard className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">BMI</p>
                  <p className="text-2xl font-bold">{formData.bmi}</p>
                </div>
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-center">
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Body Fat</p>
                  <p className="text-2xl font-bold">{formData.bodyFat}%</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 space-y-2">
                <p className="text-sm font-bold flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Recommended Goal</p>
                <p className="text-xl font-bold">{formData.suggestedGoal}</p>
                <p className="text-sm text-muted-foreground italic">"{formData.rationale}"</p>
              </div>

              <div className="flex gap-4">
                <Button variant="outline" className="flex-1 rounded-full border-white/10" onClick={() => setStep("metrics")}>
                   Edit Metrics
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
                  <div key={goal}>
                    <label 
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
                  </div>
                ))}
              </RadioGroup>

              <Button 
                className="w-full rounded-full py-6 h-auto text-lg font-bold" 
                onClick={handleFinish}
                disabled={loading}
              >
                {loading ? "Saving Profile..." : "Complete Setup"} <Check className="ml-2 w-5 h-5" />
              </Button>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
}
