"use client";

import { useState } from "react";
import { UserCheck, Mail, KeyRound, AtSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface AdminFormData {
  name: string;
  email: string;
  password: string;
  handle: string;
}

export function StepAdminCreate({
  initialData,
  onNext,
  onBack,
}: {
  initialData: AdminFormData;
  onNext: (data: AdminFormData) => void;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState<AdminFormData>(initialData);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.name.trim()) return setError("Please enter your name.");
    if (!formData.email.includes("@")) return setError("Please enter a valid email.");
    if (formData.password.length < 6) return setError("Password must be at least 6 characters.");
    if (!formData.handle.trim()) return setError("Please choose a handle.");

    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center size-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 mb-1">
          <UserCheck className="size-5" />
        </div>
        <h2 className="text-lg font-bold text-foreground">Create Admin Account</h2>
        <p className="text-[12px] text-muted-foreground">
          This will be the owner account for your IdentityOS workspace.
        </p>
      </div>

      <div className="space-y-3">
        <div className="space-y-1">
          <label className="text-[12px] font-medium text-foreground">Full Name</label>
          <Input
            type="text"
            placeholder="Your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="h-9 rounded-lg text-sm"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-[12px] font-medium text-foreground">Email</label>
          <Input
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="h-9 rounded-lg text-sm"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-[12px] font-medium text-foreground">Password</label>
          <Input
            type="password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="h-9 rounded-lg text-sm"
            required
          />
        </div>

        <div className="space-y-1">
          <label className="text-[12px] font-medium text-foreground">Username</label>
          <div className="relative">
            <span className="absolute left-3 top-2.5 text-xs font-mono text-muted-foreground">@</span>
            <Input
              type="text"
              placeholder="yourhandle"
              value={formData.handle}
              onChange={(e) => setFormData({ ...formData, handle: e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, "") })}
              className="h-9 pl-7 rounded-lg text-sm font-mono"
              required
            />
          </div>
        </div>
      </div>

      {error && (
        <p className="text-xs text-rose-500 text-center">{error}</p>
      )}

      <div className="flex items-center justify-between gap-3 pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onBack} className="text-xs text-muted-foreground">
          ← Back
        </Button>
        <Button
          type="submit"
          className="rounded-full text-xs font-semibold h-9 px-6 bg-emerald-600 hover:bg-emerald-500 text-white border-0"
        >
          Create Account →
        </Button>
      </div>
    </form>
  );
}
