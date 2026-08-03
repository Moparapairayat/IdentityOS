"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Award,
  BookOpenCheck,
  Bot,
  CheckCircle2,
  Clock,
  Download,
  FileBadge2,
  FolderKanban,
  GraduationCap,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Play,
  Pause,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DashboardPage({ userId, name }: { userId: string; name: string }) {
  const firstName = name.trim().split(" ")[0] || "Owner";
  const [timerSeconds, setTimerSeconds] = useState(5048); // 01:24:08 initial
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => {
      setTimerSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (totalSec: number) => {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, "0");
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    const secs = String(totalSec % 60).padStart(2, "0");
    return `${hrs}:${mins}:${secs}`;
  };

  return (
    <div className="space-y-6">
      {/* Top Header Row (Donezo Style) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            Dashboard
          </h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Plan, prioritize, and verify your sovereign digital identity with ease.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            asChild
            className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
          >
            <Link href="/certificates">
              <Plus className="size-4" /> Add Record
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 border-emerald-800/20 dark:border-emerald-500/30 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10"
          >
            <Link href="/api/system/export">
              <Download className="size-3.5" /> Export Data
            </Link>
          </Button>
        </div>
      </div>

      {/* 4 Top Stat Cards Grid (Donezo Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Dark Emerald Green Highlight Card */}
        <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 shadow-lg flex flex-col justify-between space-y-4 relative overflow-hidden group">
          <div className="flex items-start justify-between">
            <span className="text-xs font-semibold text-emerald-100/80">Total Credentials</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-extrabold text-white tracking-tight">24</span>
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-700/80 px-2 py-0.5 font-bold text-white">
                ↗ +5
              </span>
              <span>Increased from last month</span>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
          <div className="flex items-start justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Verified Proofs</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-extrabold text-foreground tracking-tight">18</span>
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-muted px-2 py-0.5 font-bold text-foreground">
                98%
              </span>
              <span>SHA-256 Verified Integrity</span>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
          <div className="flex items-start justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Active Modules</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-extrabold text-foreground tracking-tight">13</span>
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 font-bold">
                100%
              </span>
              <span>All Systems Online</span>
            </div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
          <div className="flex items-start justify-between">
            <span className="text-xs font-semibold text-muted-foreground">Share Links</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div>
            <span className="text-4xl font-extrabold text-foreground tracking-tight">4</span>
            <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center gap-0.5 rounded-full bg-muted px-2 py-0.5 font-bold text-foreground">
                Active
              </span>
              <span>Employer & University Portals</span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Analytics Bar Graphic, AI Spotlight, & Recent Projects */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Identity Analytics Bar Graphic */}
        <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Identity Analytics</h3>
            <span className="text-[11px] font-semibold text-muted-foreground font-mono">Weekly Density</span>
          </div>

          <div className="flex items-end justify-between gap-2 h-40 pt-4 px-2">
            {[
              { day: "S", height: "h-24", pattern: true },
              { day: "M", height: "h-32", active: true, tag: "74%" },
              { day: "T", height: "h-20", activeSoft: true },
              { day: "W", height: "h-36", activeDark: true },
              { day: "T", height: "h-28", pattern: true },
              { day: "F", height: "h-16", pattern: true },
              { day: "S", height: "h-24", pattern: true },
            ].map((bar, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2 flex-1 group">
                {bar.tag && (
                  <span className="text-[9px] font-bold bg-card border border-border shadow-xs px-1.5 py-0.5 rounded-full text-foreground">
                    {bar.tag}
                  </span>
                )}
                <div
                  className={`w-full max-w-[28px] rounded-full transition-all duration-300 group-hover:scale-105 ${
                    bar.activeDark
                      ? "bg-emerald-900 dark:bg-emerald-800"
                      : bar.active
                      ? "bg-emerald-600 dark:bg-emerald-500"
                      : bar.activeSoft
                      ? "bg-emerald-400 dark:bg-emerald-400"
                      : "bg-muted/60 border border-dashed border-border"
                  } ${bar.height}`}
                />
                <span className="text-[10px] font-bold text-muted-foreground">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Action / Reminders Spotlight Card */}
        <div className="lg:col-span-3 rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider block">
              AI Spotlight
            </span>
            <h3 className="text-base font-extrabold text-foreground leading-snug">
              Google Gemini 2.5 Audit Ready
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Verify research paper citations and calculate ATS resume score.
            </p>
          </div>

          <Button
            asChild
            className="w-full h-10 rounded-full font-bold text-xs gap-2 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
          >
            <Link href="/analytics">
              <Bot className="size-4" /> Run AI Audit
            </Link>
          </Button>
        </div>

        {/* Recent Projects List Widget */}
        <div className="lg:col-span-4 rounded-3xl border border-border/80 bg-card p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Recent Credentials</h3>
            <Button asChild variant="ghost" size="sm" className="h-6 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
              <Link href="/certificates">+ New</Link>
            </Button>
          </div>

          <div className="space-y-2.5">
            {[
              { title: "AWS Solutions Architect Cert", date: "Verified Dec 2024", type: "CERTIFICATE", status: "VERIFIED" },
              { title: "IdentityOS AI Core Repo", date: "Updated Nov 2024", type: "PROJECT", status: "VERIFIED" },
              { title: "Sovereign AI Research Paper", date: "Published Oct 2024", type: "RESEARCH", status: "PENDING" },
              { title: "M.Sc Computer Science", date: "Verified Sep 2024", type: "DEGREE", status: "VERIFIED" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-2xl border border-border/60 bg-muted/20 hover:bg-muted/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex size-7 items-center justify-center rounded-xl bg-emerald-600/10 text-emerald-600 dark:text-emerald-400 font-bold text-xs shrink-0">
                    <CheckCircle2 className="size-3.5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-foreground truncate">{item.title}</h4>
                    <p className="text-[10px] text-muted-foreground font-mono">{item.date}</p>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className={`text-[9px] font-bold ${
                    item.status === "VERIFIED"
                      ? "border-emerald-600/30 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
                      : "border-amber-500/30 text-amber-500 bg-amber-500/10"
                  }`}
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Verifications Matrix, Progress Gauge, & Dark Time Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Verification Evidence Matrix */}
        <div className="lg:col-span-5 rounded-3xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-foreground">Verification Stream</h3>
            <Badge variant="outline" className="text-[10px] font-bold border-emerald-600/30 text-emerald-600">
              LIVE PROOFS
            </Badge>
          </div>

          <div className="space-y-3">
            {[
              { name: "University Admissions Board", task: "Academic Records Package", status: "VERIFIED", bg: "bg-emerald-500/10 text-emerald-600" },
              { name: "Enterprise Hiring Reviewer", task: "ATS Resume & GitHub Proofs", status: "IN_PROGRESS", bg: "bg-indigo-500/10 text-indigo-500" },
              { name: "Research Grant Committee", task: "Sovereign AI Publication", status: "PENDING", bg: "bg-amber-500/10 text-amber-500" },
            ].map((user, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 rounded-2xl border border-border/60 bg-muted/20"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex size-9 items-center justify-center rounded-full bg-emerald-700 text-white font-bold text-xs shrink-0">
                    {user.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs text-foreground truncate">{user.name}</h4>
                    <p className="text-[11px] text-muted-foreground truncate">{user.task}</p>
                  </div>
                </div>
                <span className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${user.bg}`}>
                  {user.status.replace("_", " ")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Progress Gauge (Donezo Semi-Circle Donut) */}
        <div className="lg:col-span-3 rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4">
          <h3 className="text-sm font-bold text-foreground">Identity Progress</h3>

          <div className="flex flex-col items-center justify-center relative py-2">
            {/* SVG Semi-Circle Progress Gauge */}
            <svg className="size-36 -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="10"
                className="text-muted/40"
                fill="none"
                strokeDasharray="251"
                strokeDashoffset="62"
              />
              <circle
                cx="50"
                cy="50"
                r="40"
                stroke="currentColor"
                strokeWidth="10"
                className="text-emerald-700 dark:text-emerald-500 transition-all duration-1000"
                fill="none"
                strokeDasharray="251"
                strokeDashoffset="90"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-center">
              <span className="text-3xl font-extrabold text-foreground tracking-tight">98%</span>
              <span className="text-[10px] font-bold text-muted-foreground block uppercase">Trust Score</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 text-[10px] font-bold text-muted-foreground">
            <span className="flex items-center gap-1">
              <div className="size-2 rounded-full bg-emerald-700" /> Verified
            </span>
            <span className="flex items-center gap-1">
              <div className="size-2 rounded-full bg-emerald-500" /> Active
            </span>
            <span className="flex items-center gap-1">
              <div className="size-2 rounded-full bg-muted" /> Pending
            </span>
          </div>
        </div>

        {/* Dark Time Tracker / System Meter Widget (Donezo Dark Emerald Card) */}
        <div className="lg:col-span-4 rounded-3xl bg-slate-950 text-white p-6 shadow-xl flex flex-col justify-between space-y-6 relative overflow-hidden border border-emerald-900/40">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/40 via-slate-950 to-slate-900 pointer-events-none" />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              System Uptime Tracker
            </span>
            <Badge variant="outline" className="text-[9px] border-emerald-500/40 text-emerald-400 font-mono">
              ONLINE
            </Badge>
          </div>

          <div className="relative z-10 text-center space-y-2 py-2">
            <span className="text-4xl font-extrabold font-mono text-white tracking-widest block drop-shadow-md">
              {formatTimer(timerSeconds)}
            </span>
            <span className="text-[10px] font-mono text-emerald-300/80 uppercase tracking-widest block">
              Continuous Zero-Trust Monitoring Active
            </span>
          </div>

          <div className="relative z-10 flex items-center justify-center gap-3 pt-2">
            <Button
              size="icon"
              onClick={() => setIsTimerRunning(!isTimerRunning)}
              className="size-11 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white shadow-lg border-0 transition-transform active:scale-95"
            >
              {isTimerRunning ? <Pause className="size-5" /> : <Play className="size-5 ml-0.5" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
