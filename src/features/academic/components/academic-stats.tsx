"use client";

import { Award, Trophy, Percent, ArrowUpRight } from "lucide-react";

interface AcademicStatsProps {
  stats: {
    totalDegrees: number;
    currentEducation: number;
    graduatedPrograms: number;
    averageCGPA: number;
    creditsEarned: number;
    academicProgress: number;
  };
}

export function AcademicStats({ stats }: AcademicStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
      {/* Card 1: Highlight Card */}
      <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden group">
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
          <span className="text-xs font-semibold text-emerald-100/90">Academic Qualifications</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
            <ArrowUpRight className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-white tracking-tight leading-none">{stats.totalDegrees}</span>
          <div className="flex items-center gap-2 text-[10px] text-emerald-200">
            <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">Degrees & Diplomas</span>
            <span>Verified Transcripts</span>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
          <span className="text-xs font-semibold text-muted-foreground">Cumulative GPA</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Trophy className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">
            {stats.averageCGPA > 0 ? stats.averageCGPA.toFixed(2) : "0.00"}
          </span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">{stats.creditsEarned} Credits</span>
            <span>Normalized GPA</span>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
          <span className="text-xs font-semibold text-muted-foreground">Graduated Programs</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Award className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.graduatedPrograms}</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Completed</span>
            <span>Institutional Seals</span>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
          <span className="text-xs font-semibold text-muted-foreground">Academic Progress</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
            <Percent className="size-4" />
          </div>
        </div>
        <div className="relative z-10 space-y-2">
          <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">{stats.academicProgress}%</span>
          <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Active</span>
            <span>Degree Completion</span>
          </div>
        </div>
      </div>
    </div>
  );
}
