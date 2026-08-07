"use client";

import { CheckCircle, ShieldCheck, Zap, ArrowUpRight } from "lucide-react";

interface CertificateStatsProps {
  stats: {
    totalCertificates: number;
    activeCertificates: number;
    expiredCertificates: number;
    expiringSoon: number;
    verifiedCertificates: number;
    totalSkillsVerified: number;
  };
}

export function CertificateStats({ stats }: CertificateStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* Card 1: Highlight Card */}
      <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group">
        {/* Wavy Ribbon Swirl Background */}
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full object-cover opacity-45 pointer-events-none" preserveAspectRatio="none">
          {[...Array(14)].map((_, i) => (
            <path
              key={i}
              d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
              fill="none"
              stroke={`rgba(255, 255, 255, ${0.05 + (i % 6) * 0.035})`}
              strokeWidth={1.4 + i * 0.25}
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-emerald-100/90">Total Certifications</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
            <ArrowUpRight className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-white tracking-tight leading-none">{stats.totalCertificates}</span>
          <div className="flex items-center gap-2 text-[10px] text-emerald-200">
            <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">Verified Issuer</span>
            <span>Lifetime Earned</span>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
        {/* Wavy Ribbon Swirl Background */}
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full object-cover opacity-35 dark:opacity-20 pointer-events-none" preserveAspectRatio="none">
          {[...Array(14)].map((_, i) => (
            <path
              key={i}
              d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
              fill="none"
              stroke={`rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`}
              strokeWidth={1.4 + i * 0.25}
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Active Protected</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <CheckCircle className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.activeCertificates}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">100% Valid</span>
            <span>Non-Expired Licenses</span>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
        {/* Wavy Ribbon Swirl Background */}
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full object-cover opacity-35 dark:opacity-20 pointer-events-none" preserveAspectRatio="none">
          {[...Array(14)].map((_, i) => (
            <path
              key={i}
              d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
              fill="none"
              stroke={`rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`}
              strokeWidth={1.4 + i * 0.25}
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Verified Proofs</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <ShieldCheck className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.verifiedCertificates}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Confirmed</span>
            <span>Issuer Signatures</span>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
        {/* Wavy Ribbon Swirl Background */}
        <svg viewBox="0 0 200 100" className="absolute inset-0 size-full object-cover opacity-35 dark:opacity-20 pointer-events-none" preserveAspectRatio="none">
          {[...Array(14)].map((_, i) => (
            <path
              key={i}
              d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
              fill="none"
              stroke={`rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`}
              strokeWidth={1.4 + i * 0.25}
            />
          ))}
        </svg>

        <div className="relative z-10 flex items-center justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Skills Verified</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Zap className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.totalSkillsVerified}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Documented</span>
            <span>Skills on Record</span>
          </div>
        </div>
      </div>
    </div>
  );
}
