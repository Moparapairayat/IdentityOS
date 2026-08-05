import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Lock, Eye, FileText, ArrowLeft } from "lucide-react";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | IdentityOS",
  description: "IdentityOS Sovereign Digital Identity Privacy Policy & Data Protection Directives.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[#070e0c] text-slate-100 flex flex-col justify-between p-4 sm:p-8 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Background Subtle Gradient Glow */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_center,_rgba(16,185,129,0.08),_transparent_70%)]" />

      <div className="max-w-3xl mx-auto w-full relative z-10 py-6 sm:py-12 space-y-8">
        {/* Header Navigation */}
        <div className="flex items-center justify-between border-b border-emerald-900/40 pb-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 group transition-transform active:scale-95"
          >
            <IdentityOSMark className="size-8 rounded-2xl bg-[#064e3b] text-emerald-300 border border-emerald-400/40 shadow-md group-hover:border-emerald-300 transition-colors" />
            <div className="flex flex-col leading-none">
              <span className="text-sm font-bold text-white tracking-tight">IdentityOS</span>
              <span className="text-[9px] font-mono text-emerald-400 font-bold tracking-widest uppercase">
                ACADEMIC VAULT
              </span>
            </div>
          </Link>

          <Link
            href="/sign-in"
            className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 flex items-center gap-1.5 transition-colors bg-emerald-950/60 px-3.5 py-1.5 rounded-full border border-emerald-800/40"
          >
            <ArrowLeft className="size-3.5" /> Back to Sign In
          </Link>
        </div>

        {/* Page Title Badge */}
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 text-xs font-medium">
            <ShieldCheck className="size-3.5 text-emerald-400" />
            <span>Sovereign Identity Protection</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Privacy Policy & Data Security Directive
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Effective Date: January 1, 2026 · Last Updated: August 5, 2026
          </p>
        </div>

        {/* Content Cards */}
        <div className="space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {/* Section 1 */}
          <section className="p-6 rounded-3xl bg-[#0d1815] border border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
              <Lock className="size-4" />
              <h2>1. Sovereign Data Architecture</h2>
            </div>
            <p>
              IdentityOS operates on a sovereign single-tenant model. Your verified academic degrees, professional credentials, transcript records, and biometrics remain cryptographically sealed under your direct control. We do not sell, monetize, or harvest your personal records for third-party advertising.
            </p>
          </section>

          {/* Section 2 */}
          <section className="p-6 rounded-3xl bg-[#0d1815] border border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
              <Eye className="size-4" />
              <h2>2. Information Collected via OAuth Providers</h2>
            </div>
            <p>
              When you authenticate using Google, GitHub, or Facebook SSO:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-slate-400">
              <li><strong>Basic Profile Information:</strong> We store your full name, primary email address, and avatar image to establish your verified primary node owner identity.</li>
              <li><strong>Authentication Tokens:</strong> Secure OAuth access tokens used solely for account authentication and credential synchronization.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section className="p-6 rounded-3xl bg-[#0d1815] border border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
              <FileText className="size-4" />
              <h2>4. Data Deletion & User Rights</h2>
            </div>
            <p>
              You maintain full sovereign ownership over your account data. You may export your entire cryptographic identity package or request complete deletion of your account at any time via your Node Settings dashboard or by contacting us at <a href="mailto:privacy@identityos.pro.bd" className="text-emerald-400 underline">privacy@identityos.pro.bd</a>.
            </p>
          </section>
        </div>

        {/* Footer */}
        <div className="pt-8 border-t border-emerald-900/40 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
