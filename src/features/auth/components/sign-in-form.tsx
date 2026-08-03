"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, KeyRound, Sparkles } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient } from "@/lib/auth-client";
import { signInSchema, type SignInValues } from "@/features/auth/schemas/sign-in-schema";
import { demoLoginAction } from "@/features/auth/actions/demo-login";

export function SignInForm() {
  const [error, setError] = useState<string>();
  const [isDemoLoading, setIsDemoLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<SignInValues>({ resolver: zodResolver(signInSchema) });

  const onSubmit = async (values: SignInValues) => {
    setError(undefined);
    const result = await authClient.signIn.email({ ...values, rememberMe: true });
    if (result.error) {
      setError(result.error.message);
      return;
    }
    window.location.href = "/academic";
  };

  const handleDemoLogin = async () => {
    setError(undefined);
    setIsDemoLoading(true);

    try {
      setValue("email", "admin@identityos.dev");
      setValue("password", "DemoPassword123!");

      const res = await demoLoginAction();
      if (res.success) {
        window.location.href = "/academic";
      } else {
        setError(res.error || "Demo login failed");
        setIsDemoLoading(false);
      }
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred");
      setIsDemoLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Quick Demo Login Banner */}
      <div className="rounded-2xl border border-primary/40 bg-primary/10 p-5 space-y-3 text-center sm:text-left shadow-sm">
        <div className="flex items-center justify-center sm:justify-start gap-2 text-primary font-bold text-sm">
          <Sparkles className="size-4" /> Instant Demo Access
        </div>
        <p className="text-xs text-muted-foreground">
          Click below to log in instantly as Administrator to test IdentityOS and Phase 2 Academic Module without entering passwords.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 rounded-xl bg-card p-3 border border-border/80 text-xs">
          <div>
            <p className="font-semibold text-foreground">
              Demo User: <span className="font-mono text-primary font-bold">admin@identityos.dev</span>
            </p>
            <p className="text-[11px] text-muted-foreground">Pre-configured with Stanford & MIT credentials</p>
          </div>

          <Button
            type="button"
            size="sm"
            onClick={handleDemoLogin}
            disabled={isSubmitting || isDemoLoading}
            className="w-full sm:w-auto text-xs font-semibold gap-1.5 h-9 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm shrink-0"
          >
            {isDemoLoading ? (
              <LoaderCircle className="size-4 animate-spin" />
            ) : (
              <KeyRound className="size-4" />
            )}
            One-Click Demo Login →
          </Button>
        </div>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="text-destructive text-sm">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="password">
            Password
          </label>
          <Input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? "password-error" : undefined}
            {...register("password")}
          />
          {errors.password ? (
            <p id="password-error" className="text-destructive text-sm">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        {error ? (
          <p
            role="alert"
            className="bg-destructive/10 text-destructive rounded-lg px-3 py-2 text-sm font-medium"
          >
            {error}
          </p>
        ) : null}

        <Button className="w-full" type="submit" disabled={isSubmitting || isDemoLoading}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
          ) : null}
          Continue securely
        </Button>
      </form>
    </div>
  );
}
