import type { Metadata } from "next";
import { Suspense } from "react";
import { Lock } from "lucide-react";

import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { ResetPasswordForm } from "@/features/auth/components/reset-password-form";

export const metadata: Metadata = { title: "Reset Password | IdentityOS" };

export default function ResetPasswordPage() {
  return (
    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/80 dark:border-emerald-500/30 bg-white/95 dark:bg-[#121c19]/95 shadow-[0_25px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 max-w-md w-full mx-auto">
      <div className="p-6 sm:p-10 flex flex-col gap-6">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5">
          <IdentityOSMark className="size-8 sm:size-9 rounded-2xl bg-[#064e3b] text-emerald-300 border border-emerald-400/40 shadow-md" />
          <div className="flex flex-col leading-none">
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">IdentityOS</span>
            <span className="text-[9px] sm:text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold tracking-widest uppercase">ACADEMIC VAULT</span>
          </div>
        </div>

        {/* Icon + Title */}
        <div className="space-y-1">
          <div className="size-11 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center mb-3">
            <Lock className="size-5 text-emerald-700 dark:text-emerald-400" />
          </div>
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Reset Password
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Choose a strong, unique password for your IdentityOS sovereign node account.
          </p>
        </div>

        {/* Form — Suspense needed for useSearchParams */}
        <Suspense fallback={<div className="h-40 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800/40" />}>
          <ResetPasswordForm />
        </Suspense>
      </div>
    </div>
  );
}
