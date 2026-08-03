"use client";

import { BriefcaseBusiness, ShieldCheck, Users, Star, ArrowUpRight } from "lucide-react";

interface ProfessionalStatsProps {
  stats: {
    totalProfiles: number;
    verifiedCount: number;
    featuredCount: number;
    devProfilesCount: number;
    researchProfilesCount: number;
    totalFollowers: number;
    totalStars: number;
    healthScore: number;
  };
}

const RibbonBg = ({ white = false }: { white?: boolean }) => (
  <svg viewBox="0 0 200 100" className="absolute inset-0 size-full pointer-events-none" preserveAspectRatio="none"
    style={{ opacity: white ? 0.45 : 0.35 }}>
    {[...Array(14)].map((_, i) => (
      <path
        key={i}
        d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
        fill="none"
        stroke={white
          ? `rgba(255, 255, 255, ${0.05 + (i % 6) * 0.035})`
          : `rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`}
        strokeWidth={1.4 + i * 0.25}
      />
    ))}
  </svg>
);

export function ProfessionalStats({ stats }: ProfessionalStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* Card 1: Highlight */}
      <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden group">
        <RibbonBg white />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-emerald-100/90">Total Profiles</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
            <ArrowUpRight className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-white tracking-tight leading-none">{stats.totalProfiles}</span>
          <div className="flex items-center gap-2 text-[10px] text-emerald-200">
            <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">{stats.healthScore}% Health</span>
            <span>Digital Footprint</span>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
        <RibbonBg />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Verified Accounts</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <ShieldCheck className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.verifiedCount}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Identity Verified</span>
            <span>Confirmed Presences</span>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
        <RibbonBg />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Total Followers</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Users className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.totalFollowers.toLocaleString()}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Networks</span>
            <span>Across all platforms</span>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
        <RibbonBg />
        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Stars & Impact</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Star className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.totalStars.toLocaleString()}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">{stats.devProfilesCount} Dev Hubs</span>
            <span>Repository Stars</span>
          </div>
        </div>
      </div>
    </div>
  );
}
