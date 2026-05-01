
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { GlassCard } from "@/components/ui/glass-card";
import { ArrowLeft, Save, User, Ruler, Weight, Scissors, Activity, Loader2 } from "lucide-react";
import { useUser, useFirestore } from "@/firebase";
import { doc, getDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [initialLoading, setInitialLoading] = useState(true);
  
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

  const updateFormData = (data: Partial<typeof formData>) => {
    setFormData((prev) => ({ ...prev, ...data }));
  };

  const calculateBMI = () => {
    const heightM = Number(formData.height) / 100;
    const weightKg = Number(formData.weight);
    if (!heightM || !weightKg) return 0;
    return parseFloat((weightKg / (heightM * heightM)).toFixed(1));
  };

  const calculateBodyFat = () => {
    const h = Number(formData.height);
    const w = Number(formData.waist);
    const n = Number(formData.neck);
    const hip = Number(formData.hip);

    if (!h || !w || !n) return 0;

    let bf = 0;
    if (formData.gender === "male") {
      const diff = w - n;
      if (diff <= 0) return 0;
      bf = 86.010 * Math.log10(diff) - 70.041 * Math.log10(h) + 36.76;
    } else {
      const sum = w + hip - n;
      if (sum <= 0) return 0;
      bf = 163.205 * Math.log10(sum) - 97.684 * Math.log10(h) - 78.387;
    }
    return parseFloat(bf.toFixed(1));
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
      const bmi = calculateBMI();
      const bodyFat = calculateBodyFat();
      
      const updateData = {
        name: formData.name,
        age: Number(formData.age),
        gender: formData.gender,
        heightCm: Number(formData.height),
        currentWeightKg: Number(formData.weight),
        waistCm: Number(formData.waist),
        neckCm: Number(formData.neck),
        hipCm: formData.gender === "female" ? Number(formData.hip) : 0,
        activityLevel: formData.activityLevel,
        experienceLevel: formData.experienceLevel,
        fitnessGoal: formData.finalGoal,
        bodyFatPercentage: bodyFat,
        bmi: bmi,
        updatedAt: serverTimestamp(),
      };

      await updateDoc(doc(db, "users", user.uid), updateData);
      
      // Update local storage for immediate UI reflected in current session
      localStorage.setItem(`userProfile_${user.uid}`, JSON.stringify({
        ...formData,
        bmi,
        bodyFatPercentage: bodyFat,
      }));

      toast({
        title: "Profile Updated",
        description: "Your physical metrics and goals have been saved.",
      });
      router.push("/dashboard");
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "There was an error saving your profile details.",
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

        <GlassCard className="space-y-6">
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className="w-20 h-20 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <User className="text-primary w-10 h-10" />
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold">{formData.name}</h2>
              <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Body Metrics Lab</p>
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
                <Label className="flex items-center gap-2"><Ruler className="w-4 h-4 text-primary" /> Height (cm)</Label>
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
                <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-primary" /> Waist (cm)</Label>
                <Input 
                  type="number" 
                  value={formData.waist} 
                  onChange={(e) => updateFormData({ waist: e.target.value })}
                  className="bg-white/5 border-white/10"
                />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-accent" /> Neck (cm)</Label>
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
                <Label className="flex items-center gap-2"><Scissors className="w-4 h-4 text-primary" /> Hip (cm)</Label>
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
              Save Changes
            </Button>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
