import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, ShieldCheck, Fingerprint } from "lucide-react";

import { getSetupStatus } from "@/features/setup/services/setup-service";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export const metadata: Metadata = { title: "Sign in | IdentityOS Academic Passport" };

export default async function SignInPage() {
  const status = await getSetupStatus();
  if (status.isSetupRequired) {
    redirect("/setup" as any);
  }

  return (
    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/80 dark:border-emerald-500/30 bg-white/95 dark:bg-[#121c19]/95 shadow-[0_25px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300">
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[500px] sm:min-h-[580px]">
        {/* ── LEFT SIDE: SIGN-IN FORM COLUMN (Col 6/12) ── */}
        <div className="lg:col-span-6 p-5 sm:p-10 flex flex-col justify-between relative z-10">
          {/* Top Brand Logo Header */}
          <div>
            <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
              <IdentityOSMark className="size-8 sm:size-9 rounded-2xl bg-[#064e3b] text-emerald-300 border border-emerald-400/40 shadow-md" />
              <div className="flex flex-col leading-none">
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">IdentityOS</span>
                <span className="text-[9px] sm:text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold tracking-widest uppercase">ACADEMIC VAULT</span>
              </div>
            </div>

            {/* Header Title */}
            <div className="mb-4 sm:mb-6 space-y-1">
              <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                Welcome back
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Please Enter your Account details
              </p>
            </div>

            {/* Sign-In Form */}
            <SignInForm />
          </div>

          {/* Bottom Security Note */}
          <div className="pt-4 sm:pt-6 mt-3 sm:mt-4 border-t border-slate-200/80 dark:border-emerald-900/60 flex items-center gap-2 text-[10px] sm:text-[11px] text-slate-600 dark:text-slate-300 font-medium">
            <ShieldCheck className="size-3.5 text-[#064e3b] dark:text-emerald-400 shrink-0" />
            <span>IdentityOS Protected Account • 256-Bit Encrypted</span>
          </div>
        </div>

        {/* ── RIGHT SIDE: BRANDING SHOWCASE COLUMN (Col 6/12) ── */}
        <div className="hidden lg:flex lg:col-span-6 p-4 relative flex-col justify-between overflow-hidden">
          {/* Main Sovereign Emerald Card Container with Custom Notched Cutout */}
          <div className="relative w-full h-full rounded-[28px] bg-gradient-to-b from-[#064e3b] via-[#0b5345] to-[#043e2e] border border-emerald-400/30 p-8 flex flex-col justify-between overflow-hidden shadow-2xl text-white">
            {/* Flowing Mint Guilloche Wavy Lines SVG Overlay */}
            <svg
              className="pointer-events-none absolute inset-0 size-full opacity-35"
              viewBox="0 0 320 320"
              preserveAspectRatio="none"
            >
              {[...Array(14)].map((_, i) => (
                <path
                  key={i}
                  d={`M -20 ${10 + i * 22} Q 100 ${-20 + i * 18}, 200 ${110 + i * 14} T 340 ${10 + i * 20}`}
                  fill="none"
                  stroke="#6ee7b7"
                  strokeWidth="1.2"
                />
              ))}
            </svg>

            {/* Top Sovereign Header Badge */}
            <div className="relative z-10 flex items-center justify-between">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl border border-emerald-300/40 bg-[#022c22]/80 text-emerald-200 shadow-sm backdrop-blur-md">
                <ShieldCheck className="size-3.5 text-emerald-300" strokeWidth={2} />
                <span className="text-[9px] font-mono font-black tracking-widest uppercase">ACADEMIC VAULT</span>
              </div>

              <div className="size-8 rounded-xl border border-emerald-300/60 bg-[#064e3b] flex items-center justify-center shadow-sm">
                <Fingerprint className="size-4 text-emerald-200" strokeWidth={2} />
              </div>
            </div>

            {/* Showcase Content */}
            <div className="relative z-10 space-y-4 my-auto py-4">
              <h2 className="text-2xl font-bold tracking-tight text-white leading-tight">
                What our Founder Says.
              </h2>

              <span className="text-4xl text-emerald-300/60 leading-none font-serif block">“</span>

              <p className="text-xs text-emerald-100/90 leading-relaxed max-w-[320px]">
                &ldquo;Managing my lifetime academic qualifications, publications, and identity credentials in IdentityOS is now easier than ever.&rdquo;
              </p>

              <div className="flex items-center gap-3 pt-1">
                {/* Author Avatar with Warm Amber Gold Accent */}
                <div className="size-9 rounded-full bg-gradient-to-tr from-[#d97706] to-[#b45309] border-2 border-white/80 p-0.5 shadow-md flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-white">M</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">Mopara Pair Ayat</h4>
                  <p className="text-[11px] text-emerald-200/80">Lead Architect at IdentityOS</p>
                </div>
              </div>

              {/* Navigation Arrow Buttons */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  className="size-9 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/30 flex items-center justify-center transition-colors"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="size-4" />
                </button>
                <button
                  type="button"
                  className="size-9 rounded-xl bg-emerald-900/90 hover:bg-emerald-800 text-emerald-200 border border-emerald-400/40 flex items-center justify-center transition-colors"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="size-4" />
                </button>
              </div>
            </div>

            {/* Floating Overlapping White Card Badge */}
            <div className="relative z-20 mt-auto translate-y-4 translate-x-4 self-end w-[92%] rounded-[24px] bg-white text-slate-900 p-5 shadow-2xl border border-slate-200/90">
              <h3 className="text-xs sm:text-sm font-bold tracking-tight text-slate-900 leading-snug">
                Verify your credentials anytime, anywhere
              </h3>
              <p className="text-[11px] text-slate-500 mt-1 leading-normal">
                Instantly share tamper-proof academic transcripts, certificates, and passport proofs.
              </p>

              {/* Scholar Avatars Stack */}
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider">
                  VERIFIED DEGREES
                </span>
                <div className="flex items-center -space-x-2">
                  <Image
                    className="size-6 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=60&auto=format&fit=crop&q=80"
                    alt="Scholar 1"
                    width={24}
                    height={24}
                  />
                  <Image
                    className="size-6 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&auto=format&fit=crop&q=80"
                    alt="Scholar 2"
                    width={24}
                    height={24}
                  />
                  <Image
                    className="size-6 rounded-full ring-2 ring-white object-cover"
                    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&auto=format&fit=crop&q=80"
                    alt="Scholar 3"
                    width={24}
                    height={24}
                  />
                  <div className="size-6 rounded-full ring-2 ring-white bg-[#064e3b] text-emerald-200 text-[9px] font-bold flex items-center justify-center">
                    +2
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
