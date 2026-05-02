import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background p-6 md:p-12">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/5 border border-white/10">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <h1 className="text-3xl font-bold tracking-tighter flex items-center gap-3">
            <Shield className="text-primary w-8 h-8" /> Privacy Policy
          </h1>
        </div>

        <GlassCard className="space-y-6 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">1. Introduction</h2>
            <p>
              Welcome to FitForge Pro. We value your privacy and are committed to protecting your personal data. This Privacy Policy explains how we collect, use, and safeguard your information when you use our application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">2. Information We Collect</h2>
            <p>
              We collect information that you provide directly to us, including:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Profile data: Name, age, gender, height, weight, and body measurements.</li>
              <li>Authentication data: Email address and password (securely handled by Firebase).</li>
              <li>Fitness data: Workout logs, nutrition logs, steps, and progress goals.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">3. How We Use Your Information</h2>
            <p>
              Your data is used solely to provide and improve our services:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Calculating your BMI and Body Fat Percentage.</li>
              <li>Generating personalized workout and nutrition plans.</li>
              <li>Tracking your fitness progress over time.</li>
              <li>Maintaining your account and preferences.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">4. Data Storage and Security</h2>
            <p>
              We use Firebase (a Google platform) to securely store your authentication and profile data. We implement industry-standard security measures to protect your data from unauthorized access or disclosure.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">5. Your Rights</h2>
            <p>
              You have the right to access, update, or delete your personal information at any time through the Settings page within the app. Deleting your account will permanently remove your data from our servers.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">6. Updates to This Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page.
            </p>
          </section>

          <div className="pt-8 border-t border-white/5 text-xs">
            Last Updated: January 2026
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
