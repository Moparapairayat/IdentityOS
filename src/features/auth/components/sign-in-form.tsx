"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { signInSchema, type SignInValues } from "@/features/auth/schemas/sign-in-schema";
import { credentialsSignInAction } from "@/features/auth/actions/sign-in-action";

export function SignInForm() {
  const [error, setError] = useState<string>();
  const [showPassword, setShowPassword] = useState(false);
  const [keepLoggedIn, setKeepLoggedIn] = useState(true);
  const searchParams = useSearchParams();
  const redirectTarget = (() => {
    const candidate = searchParams.get("redirect") || "/dashboard";
    return candidate.startsWith("/") && !candidate.startsWith("//") ? candidate : "/dashboard";
  })();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({ resolver: zodResolver(signInSchema) });

  const onSubmit = async (values: SignInValues) => {
    setError(undefined);
    try {
      const res = await credentialsSignInAction(values.email, values.password);
      if (res.success) {
        window.location.assign(redirectTarget);
        return;
      }
      const result = await authClient.signIn.email({ ...values, rememberMe: keepLoggedIn });
      if (result.error) {
        setError(res.error || result.error.message);
        return;
      }
      window.location.assign(redirectTarget);
    } catch (err: any) {
      setError(err?.message || "Sign in failed. Please check your credentials.");
    }
  };

  return (
    <form className="space-y-3.5 sm:space-y-4" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Email / Username Field */}
      <div className="space-y-1 sm:space-y-1.5">
        <label className="text-xs font-semibold text-slate-800 dark:text-slate-100 pl-1" htmlFor="email">
          Email or Username
        </label>
        <Input
          id="email"
          type="text"
          autoComplete="username"
          placeholder="Johndoe@gmail.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-11 sm:h-12 bg-slate-100/90 dark:bg-[#070e0c] border border-slate-300 dark:border-emerald-500/40 rounded-full px-4 sm:px-5 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-100/40 focus-visible:ring-2 focus-visible:ring-emerald-500/40 shadow-inner"
          {...register("email")}
        />
        {errors.email ? (
          <p id="email-error" className="text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-1 pl-3 pt-0.5">
            <AlertCircle className="size-3.5 shrink-0" />
            <span>{errors.email.message}</span>
          </p>
        ) : null}
      </div>

      {/* Password Field */}
      <div className="space-y-1 sm:space-y-1.5">
        <label className="text-xs font-semibold text-slate-800 dark:text-slate-100 pl-1" htmlFor="password">
          Password
        </label>
        <div className="relative flex items-center">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            className="h-11 sm:h-12 bg-slate-100/90 dark:bg-[#070e0c] border border-slate-300 dark:border-emerald-500/40 rounded-full px-4 sm:px-5 pr-11 sm:pr-12 text-xs sm:text-sm text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-emerald-100/40 focus-visible:ring-2 focus-visible:ring-emerald-500/40 shadow-inner"
            {...register("password")}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
            className="absolute right-3.5 sm:right-4 text-slate-400 dark:text-emerald-300 hover:text-slate-700 dark:hover:text-emerald-200 transition-colors p-1"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <Eye className="size-4" /> : <EyeOff className="size-4" />}
          </button>
        </div>
        {errors.password ? (
          <p id="password-error" className="text-rose-600 dark:text-rose-400 text-xs font-medium flex items-center gap-1 pl-3 pt-0.5">
            <AlertCircle className="size-3.5 shrink-0" />
            <span>{errors.password.message}</span>
          </p>
        ) : null}
      </div>

      {/* Keep Logged In & Forgot Password Row */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs px-1 pt-1 text-slate-700 dark:text-slate-200 font-medium">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={keepLoggedIn}
            onChange={(e) => setKeepLoggedIn(e.target.checked)}
            className="size-4 rounded-md border-slate-300 dark:border-emerald-600 bg-slate-100 dark:bg-emerald-950 text-emerald-600 focus:ring-emerald-500/30"
          />
          <span>Keep me logged in</span>
        </label>

        <Link
          href="/forgot-password"
          className="underline text-slate-800 dark:text-emerald-300 hover:text-emerald-700 dark:hover:text-emerald-200 transition-colors font-semibold"
        >
          Forgot Password
        </Link>
      </div>

      {/* Main Error Alert */}
      {error ? (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-2xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs font-medium text-rose-700 dark:text-rose-300 animate-in fade-in-50 duration-200"
        >
          <AlertCircle className="size-4 shrink-0" />
          <span>{error}</span>
        </div>
      ) : null}

      {/* Academic Passport Forest Emerald Button */}
      <Button
        className="w-full h-11 sm:h-12 bg-[#064e3b] hover:bg-[#0b5345] text-white font-bold rounded-full text-xs sm:text-sm shadow-md shadow-emerald-950/20 border border-emerald-400/40 transition-all duration-200 mt-2"
        type="submit"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <LoaderCircle className="size-5 animate-spin text-emerald-200" aria-hidden="true" />
        ) : (
          <span>Sign in</span>
        )}
      </Button>

      {/* Circle Social Buttons Row */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 pt-3 sm:pt-4">
        {/* Google */}
        <button
          type="button"
          onClick={async () => {
            setError(undefined);
            try {
              const res = await authClient.signIn.social({ provider: "google", callbackURL: redirectTarget });
              if (res?.error) setError(res.error.message || "Google sign in failed.");
            } catch (err: any) {
              setError(err?.message || "Google OAuth client ID is not configured.");
            }
          }}
          className="size-10 sm:size-11 rounded-full bg-white border border-slate-200/80 hover:bg-slate-50 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95"
          title="Sign in with Google"
        >
          <svg className="size-4.5 sm:size-5" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
        </button>

        {/* GitHub */}
        <button
          type="button"
          onClick={async () => {
            setError(undefined);
            try {
              const res = await authClient.signIn.social({ provider: "github", callbackURL: redirectTarget });
              if (res?.error) setError(res.error.message || "GitHub sign in failed.");
            } catch (err: any) {
              setError(err?.message || "GitHub OAuth client ID is not configured.");
            }
          }}
          className="size-10 sm:size-11 rounded-full bg-white border border-slate-200/80 hover:bg-slate-50 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95 text-slate-900"
          title="Sign in with GitHub"
        >
          <svg className="size-4.5 sm:size-5 fill-slate-900" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
          </svg>
        </button>

        {/* Facebook */}
        <button
          type="button"
          onClick={async () => {
            setError(undefined);
            try {
              const res = await authClient.signIn.social({ provider: "facebook", callbackURL: redirectTarget });
              if (res?.error) setError(res.error.message || "Facebook sign in failed.");
            } catch (err: any) {
              setError(err?.message || "Facebook OAuth client ID is not configured.");
            }
          }}
          className="size-10 sm:size-11 rounded-full bg-white border border-slate-200/80 hover:bg-slate-50 flex items-center justify-center shadow-md transition-transform hover:scale-105 active:scale-95"
          title="Sign in with Facebook"
        >
          <svg className="size-4.5 sm:size-5" viewBox="0 0 24 24" fill="#1877F2">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
        </button>
      </div>
    </form>
  );
}
