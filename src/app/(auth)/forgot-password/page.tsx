import type { Metadata } from "next";
import { Mail } from "lucide-react";

import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { ForgotPasswordForm } from "@/features/auth/components/forgot-password-form";

export const metadata: Metadata = { title: "Forgot Password | IdentityOS" };

export default function ForgotPasswordPage() {
  return (
    <div className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] border border-white/80 dark:border-emerald-500/30 bg-white/95 dark:bg-[#121c19]/95 shadow-[0_25px_60px_rgba(0,0,0,0.08)] dark:shadow-[0_25px_80px_rgba(0,0,0,0.8)] backdrop-blur-2xl transition-all duration-300 max-w-md w-full mx-auto">
      <div className="p-6 sm:p-10 flex flex-col gap-6">
        {/* Brand Header + Top-right Icon Card */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <IdentityOSMark className="size-8 sm:size-9 rounded-2xl bg-[#064e3b] text-emerald-300 border border-emerald-400/40 shadow-md" />
            <div className="flex flex-col leading-none">
              <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight">IdentityOS</span>
              <span className="text-[9px] sm:text-[10px] font-mono text-emerald-700 dark:text-emerald-400 font-bold tracking-widest uppercase">ACADEMIC VAULT</span>
            </div>
          </div>

          <div className="shrink-0 size-12 sm:size-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center shadow-sm">
            <Mail className="size-5 sm:size-6 text-emerald-700 dark:text-emerald-400" />
          </div>
        </div>

        {/* Icon + Title */}
        <div className="space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Forgot Password?
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Enter your email address and we&apos;ll send you a secure link to reset your password.
          </p>
        </div>

        {/* Form */}
        <ForgotPasswordForm />
      </div>
    </div>
  );
}
