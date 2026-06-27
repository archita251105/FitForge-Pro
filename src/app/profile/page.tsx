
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

  const updateFormData = (data: Partial<typeof formData>) => {
    const newData = { ...formData, ...data };
    
    // Auto-calculate BMI & Body Fat on metrics change
    const weight = Number(newData.weight);
    const height = Number(newData.height);
    const waist = Number(newData.waist);
    const neck = Number(newData.neck);
    const hip = Number(newData.hip);

    if (weight > 0 && height > 0) {
      const bmi = weight / Math.pow(height / 100, 2);
      newData.bmi = parseFloat(bmi.toFixed(1));
    }

    if (waist > 0 && neck > 0 && height > 0) {
      let bodyFat = 0;
      if (newData.gender === "male") {
        bodyFat = 86.010 * Math.log10(waist - neck) - 70.041 * Math.log10(height) + 36.76;
      } else if (hip > 0) {
        bodyFat = 163.205 * Math.log10(waist + hip - neck) - 97.684 * Math.log10(height) - 78.387;
      }
      newData.bodyFat = parseFloat(Math.max(0, bodyFat).toFixed(1));
    }

    setFormData(newData);
  };

  const handleSave = async () => {
    if (!user) return;
    setLoading(true);
    
    try {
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
        bmi: formData.bmi,
        bodyFat: formData.bodyFat,
        updatedAt: serverTimestamp(),
      };

      await updateDoc(doc(db, "users", user.uid), updateData);
      localStorage.setItem(`userProfile_${user.uid}`, JSON.stringify(updateData));

      toast({
        title: "Profile Updated",
        description: "Your physical metrics and calculations have been saved.",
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
