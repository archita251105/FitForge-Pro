"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowLeft, Save, User, Ruler, Weight, Scissors, Activity, Loader2 } from "lucide-react";
import { useUser, useFirestore } from "@/firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

type UnitSystem = "metric" | "imperial";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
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
    finalGoal: "",
    bmi: 0,
    bodyFat: 0,
  });

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
      return;
    }

    const fetchProfile = async () => {
      if (!user) return;
      try {
        const docRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          const data = docSnap.data();
          // Metrics are stored in CM/KG. We initialize them based on current unitSystem.
          setFormData({
            name: data.name || user.displayName || "",
            age: data.age?.toString() || "",
            gender: data.gender || "male",
            height: data.heightCm?.toString() || "",
            weight: data.currentWeightKg?.toString() || "",
            waist: data.waistCm?.toString() || "",
            neck: data.neckCm?.toString() || "",
            hip: data.hipCm?.toString() || "",
            activityLevel: data.activityLevel || "moderately_active",
            experienceLevel: data.experienceLevel || "Beginner",
            finalGoal: data.fitnessGoal || "",
            bmi: data.bmi || 0,
            bodyFat: data.bodyFat || 0,
          });
        }
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setInitialLoading(false);
      }
    };

    if (user) {
      fetchProfile();
    }
  }, [user, isUserLoading, db, router]);

  const convertValue = (val: string, from: UnitSystem, to: UnitSystem) => {
    const num = Number(val);
    if (!num) return "";
    if (from === to) return val;
    return to === "imperial" ? (num / 2.54).toFixed(1) : (num * 2.54).toFixed(1);
  };

  const handleUnitToggle = (newSystem: UnitSystem) => {
    if (newSystem === unitSystem) return;
    
    setFormData(prev => ({
      ...prev,
      height: convertValue(prev.height, unitSystem, newSystem),
      waist: convertValue(prev.waist, unitSystem, newSystem),
      neck: convertValue(prev.neck, unitSystem, newSystem),
      hip: convertValue(prev.hip, unitSystem, newSystem),
    }));
    setUnitSystem(newSystem);
  };

  const updateFormData = (data: Partial<typeof formData>) => {
    const newData = { ...formData, ...data };
    
    // Auto-calculate BMI & Body Fat on metrics change
    const getValInCm = (fieldValue: string) => {
      const val = Number(fieldValue);
      if (!val) return 0;
      return unitSystem === "imperial" ? val * 2.54 : val;
    };

    const weightKg = Number(newData.weight);
    const heightCm = getValInCm(newData.height);
    const waistCm = getValInCm(newData.waist);
    const neckCm = getValInCm(newData.neck);
    const hipCm = getValInCm(newData.hip);

    if (weightKg > 0 && heightCm > 0) {
      const bmi = weightKg / Math.pow(heightCm / 100, 2);
      newData.bmi = parseFloat(bmi.toFixed(1));
    }

    if (waistCm > 0 && neckCm > 0 && heightCm > 0) {
      let bodyFat = 0;
      if (newData.gender === "male") {
        bodyFat = 86.010 * Math.log10(waistCm - neckCm) - 70.041 * Math.log10(heightCm) + 36.76;
      } else if (hipCm > 0 || newData.gender === "female") {
        bodyFat = 163.205 * Math.log10(waistCm + hipCm - neckCm) - 97.684 * Math.log10(heightCm) - 78.387;
      }
      newData.bodyFat = parseFloat(Math.max(0, bodyFat).toFixed(1));
    }

    setFormData(newData);
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      const getValInCm = (fieldValue: string) => {
        const val = Number(fieldValue);
        if (!val) return 0;
        return unitSystem === "imperial" ? val * 2.54 : val;
      };

      const updateData = {
        name: formData.name,
        age: Number(formData.age),
        gender: formData.gender,
        heightCm: Number(getValInCm(formData.height).toFixed(1)),
        currentWeightKg: Number(formData.weight),
        waistCm: Number(getValInCm(formData.waist).toFixed(1)),
        neckCm: Number(getValInCm(formData.neck).toFixed(1)),
        hipCm: formData.gender === "female" ? Number(getValInCm(formData.hip).toFixed(1)) : 0,
        activityLevel: formData.activityLevel,
        experienceLevel: formData.experienceLevel,
        fitnessGoal: formData.finalGoal,
        bmi: formData.bmi,
        bodyFat: formData.bodyFat,
        updatedAt: serverTimestamp(),
      };

      await updateDoc(doc(db, "users", user.uid), updateData);

      toast({
        title: "Profile Updated",
        description: "Your health metrics and progress goals have been synced.",
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast({
        variant: "destructive",
        title: "Sync Error",
        description: "An error occurred while saving your profile data.",
      });
    } finally {
      setLoading(false);
    }
  };

  if (isUserLoading || initialLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-12">
      <div className="max-w-md mx-auto p-6 space-y-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10" onClick={() => router.back()}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-3xl font-bold tracking-tighter">Your Profile</h1>
        </div>

        <div className="flex justify-center mb-4">
          <Tabs value={unitSystem} onValueChange={(v) => handleUnitToggle(v as UnitSystem)}>
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="metric">Metric (cm)</TabsTrigger>
              <TabsTrigger value="imperial">Imperial (in)</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <GlassCard className="space-y-6">
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <User className="text-primary w-10 h-10" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold">{formData.name}</h2>
              <div className="flex gap-2 justify-center mt-1">
                <span className="text-[10px] bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-full font-bold uppercase">BMI: {formData.bmi}</span>
                <span className="text-[10px] bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded-full font-bold uppercase">Fat: {formData.bodyFat}%</span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Display Name</Label>
              <Input 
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
                  value={formData.age} 
                  onChange={(e) => updateFormData({ age: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label>Gender</Label>
                <Select value={formData.gender} onValueChange={(v) => updateFormData({ gender: v })}>
                  <SelectTrigger className="bg-white/5 border-white/10">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Ruler className="w-4 h-4 text-primary" /> Height ({unitSystem === "metric" ? "cm" : "in"})</Label>
                <Input 
                  type="number" 
                  value={formData.height} 
                  onChange={(e) => updateFormData({ height: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Weight className="w-4 h-4 text-accent" /> Weight (kg)</Label>
                <Input 
                  type="number" 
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
                  value={formData.waist} 
                  onChange={(e) => updateFormData({ waist: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-accent" /> Neck ({unitSystem === "metric" ? "cm" : "in"})</Label>
                <Input 
                  type="number" 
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
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sedentary">Sedentary</SelectItem>
                  <SelectItem value="lightly_active">Lightly Active</SelectItem>
                  <SelectItem value="moderately_active">Moderately Active</SelectItem>
                  <SelectItem value="very_active">Very Active</SelectItem>
                  <SelectItem value="super_active">Super Active</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Fitness Goal</Label>
              <Select value={formData.finalGoal} onValueChange={(v) => updateFormData({ finalGoal: v })}>
                <SelectTrigger className="bg-white/5 border-white/10">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Weight Gain">Weight Gain</SelectItem>
                  <SelectItem value="Muscle Gain">Muscle Gain</SelectItem>
                  <SelectItem value="Fat Loss">Fat Loss</SelectItem>
                  <SelectItem value="Weight Loss">Weight Loss</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button 
              className="w-full rounded-full py-6 h-auto text-lg font-bold shadow-lg shadow-primary/20" 
              onClick={handleSave}
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : <Save className="w-5 h-5 mr-2" />}
              Save Profile
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
