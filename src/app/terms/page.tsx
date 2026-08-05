import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, FileCheck, ArrowLeft } from "lucide-react";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service | IdentityOS",
  description: "IdentityOS Sovereign Digital Identity Terms of Service & Node Owner Rights.",
};

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#070e0c] text-slate-100 flex flex-col justify-between p-4 sm:p-8 font-sans selection:bg-emerald-500 selection:text-white">
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(circle_at_top_center,_rgba(16,185,129,0.08),_transparent_70%)]" />

      <div className="max-w-3xl mx-auto w-full relative z-10 py-6 sm:py-12 space-y-8">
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

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/60 text-emerald-400 text-xs font-medium">
            <ShieldCheck className="size-3.5 text-emerald-400" />
            <span>Sovereign Identity Protection</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
            Terms of Service & Usage Directives
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
            Effective Date: January 1, 2026 · Last Updated: August 5, 2026
          </p>
        </div>

        <div className="space-y-6 text-xs sm:text-sm text-slate-300 leading-relaxed">
          <section className="p-6 rounded-3xl bg-[#0d1815] border border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
              <FileCheck className="size-4" />
              <h2>1. Acceptance of Terms</h2>
            </div>
            <p>
              By initializing your IdentityOS node or authenticating via SSO (Google, GitHub, or Facebook), you agree to these Terms of Service. IdentityOS provides cryptographically sealed academic and professional credential management.
            </p>
          </section>

          <section className="p-6 rounded-3xl bg-[#0d1815] border border-emerald-900/50 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm sm:text-base">
              <ShieldCheck className="size-4" />
              <h2>2. Authentic & Verified Credentials</h2>
            </div>
            <p>
              Users are solely responsible for ensuring that uploaded academic transcripts, certificates, and identity assets represent genuine achievements. IdentityOS reserves the right to terminate access for fraudulent credential submissions.
            </p>
          </section>
        </div>

        <div className="pt-8 border-t border-emerald-900/40 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
