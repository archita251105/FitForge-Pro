import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

export default function TermsOfServicePage() {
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
            <FileText className="text-primary w-8 h-8" /> Terms of Service
          </h1>
        </div>

        <GlassCard className="space-y-6 text-muted-foreground leading-relaxed">
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">1. Acceptance of Terms</h2>
            <p>
              By accessing or using FitForge Pro, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the application.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">2. Health Disclaimer</h2>
            <p className="bg-primary/10 p-4 rounded-xl border border-primary/20 text-white font-medium">
              IMPORTANT: FitForge Pro is a fitness tool and does not provide medical advice. Consult with a healthcare professional before starting any new exercise or nutrition program.
            </p>
            <p>
              The information provided by FitForge Pro is for educational and informational purposes only. Use of any information provided is solely at your own risk.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">3. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials. You agree to notify us immediately of any unauthorized use of your account.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">4. User Conduct</h2>
            <p>
              You agree not to use the application for any unlawful purpose or in any way that could damage, disable, or impair the service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">5. Intellectual Property</h2>
            <p>
              All content and designs within FitForge Pro are the property of FitForge Pro and are protected by copyright and other intellectual property laws.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">6. Limitation of Liability</h2>
            <p>
              FitForge Pro shall not be liable for any direct, indirect, incidental, or consequential damages resulting from the use or inability to use the service.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-bold text-white">7. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your access to the application at our sole discretion, without notice, for conduct that we believe violates these Terms of Service.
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
