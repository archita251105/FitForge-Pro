
"use client";

import { useUser, useAuth, useFirestore } from "@/firebase";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { signOut, deleteUser } from "firebase/auth";
import { doc, deleteDoc } from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { 
  LogOut, Trash2, ArrowLeft, ShieldAlert, 
  User, Settings as SettingsIcon 
} from "lucide-react";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SettingsPage() {
  const { user, isUserLoading } = useUser();
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push("/");
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Logout Error",
        description: "Failed to sign out. Please try again.",
      });
    }
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    setIsDeleting(true);

    try {
      /**
       * CRITICAL: Sensitive operations like deleteUser() require a "recent login".
       * If the user has been logged in for a long time, Firebase will throw 'auth/requires-recent-login'.
       */
      
      // We attempt to delete the Auth account first. If this fails due to security,
      // we don't want to have already deleted their Firestore profile.
      await deleteUser(user);
      
      // If we reach here, the sensitive Auth deletion succeeded.
      // Now we can proceed with best-effort cleanup of Firestore and local data.
      try {
        await deleteDoc(doc(db, "users", user.uid));
      } catch (firestoreError) {
        // Since the Auth user is gone, we might lack permissions to delete the doc now.
        // This is acceptable as the data is now orphaned and inaccessible.
      }

      localStorage.removeItem(`userProfile_${user.uid}`);
      localStorage.removeItem(`fitforge_sessions_${user.uid}`);
      localStorage.removeItem(`fitforge_water_${user.uid}`);

      toast({
        title: "Account deleted",
        description: "Your account and all local data have been removed.",
      });
      router.push("/");
    } catch (error: any) {
      if (error.code === 'auth/requires-recent-login') {
        toast({
          variant: "destructive",
          title: "Security Check Required",
          description: "For your protection, please log out and sign back in before deleting your account.",
        });
      } else {
        console.error("Account deletion error:", error);
        toast({
          variant: "destructive",
          title: "Deletion Failed",
          description: error.message || "An unexpected error occurred. Please try again later.",
        });
      }
    } finally {
      setIsDeleting(false);
    }
  };

  if (isUserLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <SettingsIcon className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-md mx-auto space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold tracking-tighter">Settings</h1>
        </div>

        {/* Profile Info */}
        <GlassCard className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <User className="text-primary w-8 h-8" />
            </div>
            <div>
              <h2 className="text-xl font-bold">{user.displayName || "Athlete"}</h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
        </GlassCard>

        {/* Account Actions */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-widest text-muted-foreground px-2">Preferences</h3>
          <Button 
            variant="ghost" 
            className="w-full justify-start h-14 bg-white/5 border border-white/5 rounded-2xl gap-4 hover:bg-white/10"
            onClick={handleLogout}
          >
            <div className="p-2 bg-blue-500/20 rounded-xl text-blue-400">
              <LogOut className="w-5 h-5" />
            </div>
            <span className="font-bold">Log Out</span>
          </Button>

          <div className="pt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-destructive px-2 mb-4">Danger Zone</h3>
            
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-14 bg-destructive/5 border border-destructive/10 rounded-2xl gap-4 hover:bg-destructive/10 text-destructive"
                >
                  <div className="p-2 bg-destructive/20 rounded-xl">
                    <Trash2 className="w-5 h-5" />
                  </div>
                  <span className="font-bold">Delete Account Permanently</span>
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent className="bg-card border-white/10">
                <AlertDialogHeader>
                  <AlertDialogTitle className="flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-destructive" />
                    Are you absolutely sure?
                  </AlertDialogTitle>
                  <AlertDialogDescription className="text-muted-foreground">
                    This action cannot be undone. This will permanently delete your account, 
                    profile data, and all recorded workout history.
                    <br /><br />
                    <strong>Note:</strong> For security, you may be required to log out and log back in to verify your identity before this action can be completed.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel className="bg-white/5 border-white/10 hover:bg-white/10 rounded-full">Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleDeleteAccount}
                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-full"
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete Permanently"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
        
        <p className="text-center text-[10px] text-muted-foreground pt-8 uppercase tracking-widest font-bold">
          FitForge Pro v1.0.4
        </p>
      </div>
    </div>
  );
}
