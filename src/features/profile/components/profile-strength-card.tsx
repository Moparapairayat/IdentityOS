"use client";

import { ShieldCheck, Sparkles, TrendingUp, CheckCircle2, Camera, Briefcase, Globe, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileStrengthCardProps {
  score: number;
  imageValid: boolean;
  headlineValid: boolean;
  bioValid: boolean;
  linksValid: boolean;
  onActionClick: (tab: "personal" | "professional" | "links", triggerFile?: boolean) => void;
}

export function ProfileStrengthCard({
  score,
  imageValid,
  headlineValid,
  bioValid,
  linksValid,
  onActionClick,
}: ProfileStrengthCardProps) {
  const remaining = 100 - score;

  // Humanized Status Messaging & Aesthetics
  const getStatusDetails = (val: number) => {
    if (val >= 100) {
      return {
        badgeLabel: "👑 Sovereign Identity",
        badgeBg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30",
        message: "Your identity ledger is fully complete & verified!",
        icon: Sparkles,
      };
    }
    if (val >= 80) {
      return {
        badgeLabel: "⚡ High Verification",
        badgeBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
        message: "Almost there! Complete the final details for maximum trust.",
        icon: TrendingUp,
      };
    }
    if (val >= 50) {
      return {
        badgeLabel: "🌱 Growing Identity",
        badgeBg: "bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/30",
        message: "Solid foundation! Add a bio and social links to elevate your passport.",
        icon: ShieldCheck,
      };
    }
    return {
      badgeLabel: "✨ Starter Profile",
      badgeBg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30",
      message: "Let's personalize your verified digital identity profile.",
      icon: ShieldCheck,
    };
  };

  const status = getStatusDetails(score);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-teal-500/5 to-emerald-500/0 dark:from-emerald-950/70 dark:via-teal-950/40 dark:to-slate-950/80 p-5 sm:p-6 shadow-lg transition-all duration-300">
      {/* Background Soft Glow Accents */}
      <div className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-emerald-500/15 blur-3xl dark:bg-emerald-400/10" />
      <div className="pointer-events-none absolute -left-16 -bottom-16 size-48 rounded-full bg-teal-500/10 blur-3xl dark:bg-teal-400/5" />

      <div className="relative z-10 space-y-4">
        {/* Header Row: Icon, Title, Status Badge & Percentage */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="relative flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30 shadow-inner">
              <ShieldCheck className="size-5" />
              <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500" />
              </span>
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-extrabold text-foreground tracking-tight">Profile Strength</h3>
                <span
                  className={cn(
                    "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border transition-colors",
                    status.badgeBg
                  )}
                >
                  {status.badgeLabel}
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-medium mt-0.5">{status.message}</p>
            </div>
          </div>

          <div className="flex items-baseline gap-1.5 self-end sm:self-auto bg-background/60 dark:bg-black/40 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-emerald-500/20 shadow-xs">
            <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">{score}%</span>
            {remaining > 0 ? (
              <span className="text-xs font-semibold text-muted-foreground">({remaining}% left)</span>
            ) : (
              <span className="text-xs font-bold text-emerald-500 flex items-center gap-1">
                <CheckCircle2 className="size-3.5" /> Perfect
              </span>
            )}
          </div>
        </div>

        {/* Humanized Progress Bar with Milestone Markers */}
        <div className="space-y-1.5">
          <div className="relative w-full h-3 bg-muted/80 dark:bg-black/50 rounded-full p-0.5 border border-emerald-500/20 overflow-hidden shadow-inner">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-300 dark:from-emerald-600 dark:via-emerald-400 dark:to-teal-300 transition-all duration-700 ease-out shadow-[0_0_12px_rgba(16,185,129,0.35)]"
              style={{ width: `${score}%` }}
            />
          </div>

          {/* Milestone markers */}
          <div className="flex justify-between px-1 text-[10px] font-semibold text-muted-foreground/70 font-mono">
            <span>Basic Setup</span>
            <span>Verified Member</span>
            <span>Sovereign Identity</span>
          </div>
        </div>

        {/* Quick Action Suggestions Chips */}
        {score < 100 && (
          <div className="pt-2 border-t border-emerald-500/15 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
              <Sparkles className="size-3.5 text-emerald-500 animate-pulse" />
              <span>Recommended actions to reach 100%:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!imageValid && (
                <button
                  type="button"
                  onClick={() => onActionClick("personal", true)}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background/80 hover:bg-emerald-500/10 dark:bg-card dark:hover:bg-emerald-950/50 text-xs font-semibold text-foreground border border-border hover:border-emerald-500/40 shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Camera className="size-3.5 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Add Avatar Photo</span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded-md">
                    +15%
                  </span>
                </button>
              )}

              {!headlineValid && (
                <button
                  type="button"
                  onClick={() => onActionClick("professional")}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background/80 hover:bg-emerald-500/10 dark:bg-card dark:hover:bg-emerald-950/50 text-xs font-semibold text-foreground border border-border hover:border-emerald-500/40 shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Briefcase className="size-3.5 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Add Headline</span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded-md">
                    +15%
                  </span>
                </button>
              )}

              {!bioValid && (
                <button
                  type="button"
                  onClick={() => onActionClick("professional")}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background/80 hover:bg-emerald-500/10 dark:bg-card dark:hover:bg-emerald-950/50 text-xs font-semibold text-foreground border border-border hover:border-emerald-500/40 shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Briefcase className="size-3.5 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Write Short Bio</span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded-md">
                    +15%
                  </span>
                </button>
              )}

              {!linksValid && (
                <button
                  type="button"
                  onClick={() => onActionClick("links")}
                  className="group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-background/80 hover:bg-emerald-500/10 dark:bg-card dark:hover:bg-emerald-950/50 text-xs font-semibold text-foreground border border-border hover:border-emerald-500/40 shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-95"
                >
                  <Globe className="size-3.5 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Connect Social Links</span>
                  <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-1.5 py-0.2 rounded-md">
                    +10%
                  </span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
