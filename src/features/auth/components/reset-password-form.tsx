"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams, useRouter } from "next/navigation";
import { z } from "zod";
import { LoaderCircle, Eye, EyeOff, AlertCircle, CheckCircle2, Lock } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { resetPasswordAction } from "@/features/auth/actions/reset-password-action";

const schema = z.object({
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});
type Values = z.infer<typeof schema>;

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token") ?? "";

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string>();

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<Values>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (values: Values) => {
    setError(undefined);
    if (!token) {
      setError("Invalid or expired reset link. Please request a new one.");
      return;
    }
    const result = await resetPasswordAction(values.password, token);
    if (result.success) {
      setDone(true);
      setTimeout(() => router.push("/sign-in"), 2500);
    } else {
      setError(result.error || "Something went wrong. Please try again.");
    }
  };

  if (done) {
    return (
      <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
        <div className="size-14 rounded-full bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center border border-emerald-200 dark:border-emerald-700">
          <CheckCircle2 className="size-7 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Password Reset!</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
            Your password has been updated. Redirecting you to sign in...
          </p>
        </div>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="flex flex-col items-center justify-center py-8 gap-4 text-center">
        <div className="size-14 rounded-full bg-rose-100 dark:bg-rose-950 flex items-center justify-center border border-rose-200 dark:border-rose-800">
          <AlertCircle className="size-7 text-rose-500" />
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-xs">
          Invalid or missing reset token. Please request a new password reset link.
        </p>
        <Link href="/forgot-password" className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline">
          Request New Link →
        </Link>
      </div>
    );
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* New Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-800 dark:text-slate-100 pl-1" htmlFor="new-password">
          New Password
        </label>
        <div className="relative flex items-center">
          <Lock className="absolute left-4 size-4 text-slate-400 dark:text-emerald-500/60 pointer-events-none" />
          <Input
            id="new-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.password)}
            className="h-11 sm:h-12 bg-slate-100/90 dark:bg-[#070e0c] border border-slate-300 dark:border-emerald-500/40 rounded-full pl-10 pr-12 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-100/40 focus-visible:ring-2 focus-visible:ring-emerald-500/40 shadow-inner"
            {...register("password")}
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)} tabIndex={-1}
            className="absolute right-4 text-slate-400 dark:text-emerald-300 hover:text-slate-700 transition-colors p-1">
            {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </button>
        </div>
        {errors.password && (
          <p className="text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-1 pl-3 pt-0.5">
            <AlertCircle className="size-3.5 shrink-0" /><span>{errors.password.message}</span>
          </p>
        )}
      </div>

      {/* Confirm Password */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-slate-800 dark:text-slate-100 pl-1" htmlFor="confirm-password">
          Confirm Password
        </label>
        <div className="relative flex items-center">
          <Lock className="absolute left-4 size-4 text-slate-400 dark:text-emerald-500/60 pointer-events-none" />
          <Input
            id="confirm-password"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.confirmPassword)}
            className="h-11 sm:h-12 bg-slate-100/90 dark:bg-[#070e0c] border border-slate-300 dark:border-emerald-500/40 rounded-full pl-10 pr-12 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-100/40 focus-visible:ring-2 focus-visible:ring-emerald-500/40 shadow-inner"
            {...register("confirmPassword")}
          />
          <button type="button" onClick={() => setShowConfirm(!showConfirm)} tabIndex={-1}
            className="absolute right-4 text-slate-400 dark:text-emerald-300 hover:text-slate-700 transition-colors p-1">
            {showConfirm ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </button>
        </div>
        {errors.confirmPassword && (
          <p className="text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-1 pl-3 pt-0.5">
            <AlertCircle className="size-3.5 shrink-0" /><span>{errors.confirmPassword.message}</span>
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
          "Reset Password"
        )}
      </Button>
    </form>
  );
}
