"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { LoaderCircle, Mail, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { forgotPasswordAction } from "@/features/auth/actions/forgot-password-action";

const schema = z.object({
  email: z.string().email("Please enter a valid email address"),
});
type Values = z.infer<typeof schema>;

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string>();

  const { register, handleSubmit, getValues, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: Values) => {
    setError(undefined);
    const result = await forgotPasswordAction(values.email);
    if (result.success) {
      setSent(true);
    } else {
      setError(result.error || "Something went wrong. Please try again.");
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
        <div className="size-14 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center border border-emerald-200 dark:border-emerald-700">
          <CheckCircle2 className="size-7 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Check your inbox</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
            We sent a password reset link to <strong className="text-slate-700 dark:text-slate-200">{getValues("email")}</strong>.<br />
            Click the link in the email to reset your password.
          </p>
        </div>
        <Link href="/sign-in" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline flex items-center gap-1 mt-2">
          <ArrowLeft className="size-3.5" /> Back to Sign in
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-800 dark:text-slate-100 pl-1" htmlFor="fp-email">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-slate-400 dark:text-emerald-500/60 pointer-events-none" />
          <Input
            id="fp-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            className="h-11 sm:h-12 bg-slate-100/90 dark:bg-[#070e0c] border border-slate-300 dark:border-emerald-500/40 rounded-full pl-10 pr-4 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-100/40 focus-visible:ring-2 focus-visible:ring-emerald-500/40 shadow-inner"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-1 pl-3 pt-0.5">
            <AlertCircle className="size-3.5 shrink-0" />
            <span>{errors.email.message}</span>
          </p>
        )}
      </div>

      {error && (
        <div role="alert" className="flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300 animate-in fade-in-50">
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <Button
        className="w-full h-11 sm:h-12 bg-[#064e3b] hover:bg-[#0b5345] text-white font-bold rounded-full text-xs sm:text-sm shadow-md shadow-emerald-950/20 border border-emerald-400/40 transition-all duration-200"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <LoaderCircle className="size-5 animate-spin text-emerald-200" />
        ) : (
          "Send Reset Link"
        )}
      </Button>

      <div className="text-center pt-1">
        <Link href="/sign-in" className="text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors flex items-center justify-center gap-1">
          <ArrowLeft className="size-3.5" /> Back to Sign in
        </Link>
      </div>
    </form>
  );
}
