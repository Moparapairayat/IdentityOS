"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Clock,
  Download,
  Plus,
  Pause,
  Play,
  Square,
  Users,
  TrendingUp,
  FolderOpen,
  Award,
  BookOpen,
  FlaskConical,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

function Avatar({ name, color }: { name: string; color: string }) {
  const initials = name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
  return (
    <div
      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-white font-bold text-xs ${color}`}
    >
      {initials}
    </div>
  );
}

export function DashboardPage({ userId, name }: { userId: string; name: string }) {
  const [timerSeconds, setTimerSeconds] = useState(5048);
  const [isTimerRunning, setIsTimerRunning] = useState(true);

  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = setInterval(() => setTimerSeconds((s) => s + 1), 1000);
    return () => clearInterval(interval);
  }, [isTimerRunning]);

  const formatTimer = (s: number) => {
    const h = String(Math.floor(s / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sec = String(s % 60).padStart(2, "0");
    return `${h}:${m}:${sec}`;
  };

  const barData = [
    { day: "S", pct: 68, type: "striped" },
    { day: "M", pct: 82, type: "solid-mid" },
    { day: "T", pct: 65, type: "solid-mint", tag: "74%" },
    { day: "W", pct: 96, type: "solid-dark" },
    { day: "T", pct: 88, type: "striped" },
    { day: "F", pct: 60, type: "striped" },
    { day: "S", pct: 76, type: "striped" },
  ];

  const recentCredentials = [
    { title: "AWS Solutions Architect", date: "Dec 5, 2024", icon: Award, color: "bg-amber-500/10 text-amber-500" },
    { title: "Identity Core Repository", date: "Nov 29, 2024", icon: FolderOpen, color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { title: "Build Dashboard", date: "Nov 30, 2024", icon: TrendingUp, color: "bg-blue-500/10 text-blue-500" },
    { title: "M.Sc Computer Science", date: "Dec 5, 2024", icon: BookOpen, color: "bg-violet-500/10 text-violet-500" },
    { title: "Research Publication", date: "Dec 6, 2024", icon: FlaskConical, color: "bg-rose-500/10 text-rose-500" },
  ];

  const teamMembers = [
    { name: "Alexandra Deff", task: "Github Project Repository", status: "Completed", color: "bg-rose-400", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { name: "Edwin Adenike", task: "User Authentication System", status: "In Progress", color: "bg-emerald-600", statusColor: "bg-blue-500/10 text-blue-500" },
    { name: "Isaac Oluwatemilorun", task: "Search and Filter Functionality", status: "Pending", color: "bg-amber-400", statusColor: "bg-amber-500/10 text-amber-500" },
    { name: "David Oshodi", task: "Responsive Layout for Homepage", status: "In Progress", color: "bg-blue-500", statusColor: "bg-blue-500/10 text-blue-500" },
  ];

  return (
    /* Full-viewport no-scroll container: subtract header (h-16 = 64px) + main padding (p-4 top/bottom = 32px) */
    <div className="flex flex-col gap-3 h-[calc(100dvh-64px-2rem)] overflow-hidden">
      {/* ── Row 0: Title + Actions ── */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-2xl font-extrabold text-foreground tracking-tight leading-none">Dashboard</h1>
          <p className="text-xs text-muted-foreground mt-0.5">Plan, prioritize, and verify your digital identity with ease.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="h-9 rounded-full px-4 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0">
            <Link href="/certificates"><Plus className="size-3.5" /> Add Record</Link>
          </Button>
          <Button asChild variant="outline" className="h-9 rounded-full px-4 font-bold text-xs gap-1.5">
            <Link href="/api/system/export"><Download className="size-3.5" /> Export Data</Link>
          </Button>
        </div>
      </div>

      {/* ── Row 1: 4 Stat Cards (Height & proportions matching attached image) ── */}
      <div className="grid grid-cols-4 gap-3.5 shrink-0">
        {/* Card 1: Dark Green Highlight */}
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
            <span className="text-xs font-semibold text-emerald-100/90">Total Credentials</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-white tracking-tight leading-none">24</span>
            <div className="flex items-center gap-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">↗ +5</span>
              <span>Increased from last month</span>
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
            <span className="text-xs font-semibold text-muted-foreground">Verified Proofs</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">18</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">100% Verified</span>
              <span>SHA-256 Proven</span>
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
            <span className="text-xs font-semibold text-muted-foreground">Active Modules</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">12</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">All Clear</span>
              <span>Operational Systems</span>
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
            <span className="text-xs font-semibold text-muted-foreground">Security Score</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">100%</span>
            <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
              <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">Verified</span>
              <span>Encrypted Seal</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Rows 2 & 3: Unified Panels (Eliminates card fragmentation) ── */}
      <div className="flex flex-col gap-3 flex-1 min-h-0">
        {/* Row 2: Analytics Panel (5 cols) + Activity Hub Panel (7 cols) */}
        <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
          {/* Project Analytics Panel */}
          <div className="col-span-5 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col justify-between gap-3 overflow-hidden">
            <h3 className="text-base font-extrabold text-foreground tracking-tight shrink-0">
              Project Analytics
            </h3>
            <div className="flex items-end justify-between gap-2 flex-1 pt-6 pb-1">
              {barData.map((bar, idx) => {
                const isDark = bar.type === "solid-dark";
                const isMid = bar.type === "solid-mid";
                const isMint = bar.type === "solid-mint";

                return (
                  <div key={idx} className="flex flex-col items-center gap-2 flex-1 h-full justify-end group relative">
                    {/* Floating 74% Badge with connector dot */}
                    {bar.tag ? (
                      <div className="absolute -top-6 flex flex-col items-center z-10">
                        <span className="text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300/60 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-200 px-2 py-0.5 rounded-md shadow-xs">
                          {bar.tag}
                        </span>
                        <div className="size-2 rounded-full border-2 border-emerald-600 bg-background -mt-0.5" />
                      </div>
                    ) : null}

                    {/* Bar Pill */}
                    <div
                      className={`w-full max-w-[36px] rounded-full transition-all duration-300 group-hover:scale-105 ${
                        isDark
                          ? "bg-[#10432c] dark:bg-emerald-800"
                          : isMid
                          ? "bg-[#1c784c] dark:bg-emerald-600"
                          : isMint
                          ? "bg-[#54c498] dark:bg-emerald-400"
                          : "border border-emerald-700/30 dark:border-emerald-400/30 [background-image:repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.45_0.08_165/0.35)_4px,oklch(0.45_0.08_165/0.35)_7px)] dark:[background-image:repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.7_0.08_165/0.35)_4px,oklch(0.7_0.08_165/0.35)_7px)]"
                      }`}
                      style={{ height: `${bar.pct}%` }}
                    />
                    <span className="text-xs font-semibold text-muted-foreground shrink-0">{bar.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Unified Activity Hub Panel (7 cols: Reminders + Credentials combined seamlessly) */}
          <div className="col-span-7 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex gap-4 overflow-hidden">
            {/* Reminders section (40% width) */}
            <div className="w-[42%] flex flex-col justify-between gap-2 pr-4 border-r border-border/60">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest block">
                  Reminders
                </span>
                <h3 className="text-base font-extrabold text-foreground leading-snug">
                  Profile Review &amp; Verification
                </h3>
                <p className="text-xs text-muted-foreground">
                  Time : 02:00 pm – 04:00 pm
                </p>
              </div>

              <Button
                asChild
                className="w-full h-9 rounded-full font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0"
              >
                <Link href="/analytics">
                  <Clock className="size-3.5" /> Start Review
                </Link>
              </Button>
            </div>

            {/* Recent Credentials section (60% width) */}
            <div className="w-[58%] flex flex-col gap-2 min-w-0">
              <div className="flex items-center justify-between shrink-0">
                <h3 className="text-sm font-bold text-foreground">Recent Credentials</h3>
                <Button asChild variant="ghost" size="sm" className="h-6 text-[10px] font-bold rounded-full px-2 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10">
                  <Link href="/certificates">+ New</Link>
                </Button>
              </div>
              <div className="flex flex-col gap-1.5 flex-1 overflow-hidden">
                {recentCredentials.slice(0, 4).map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-muted/40 transition-colors cursor-pointer"
                    >
                      <div className={`flex size-7 items-center justify-center rounded-xl ${item.color} shrink-0`}>
                        <Icon className="size-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h4 className="font-bold text-xs text-foreground truncate">{item.title}</h4>
                        <p className="text-[10px] text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Row 3: Combined Stream & Progress Panel (8 cols) + Time Tracker (4 cols) */}
        <div className="grid grid-cols-12 gap-3 flex-1 min-h-0">
          {/* Combined Stream & Progress Panel (8 cols) */}
          <div className="col-span-8 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex gap-4 overflow-hidden">
            {/* Verification Stream (60% width) */}
            <div className="w-[60%] flex flex-col gap-2 pr-4 border-r border-border/60">
              <div className="flex items-center justify-between shrink-0">
                <h3 className="text-sm font-bold text-foreground">Verification Stream</h3>
                <Button variant="ghost" size="sm" className="h-6 text-[10px] font-bold rounded-full px-2 gap-1 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10">
                  <Users className="size-3" /> Add Member
                </Button>
              </div>
              <div className="flex flex-col gap-1.5 flex-1 overflow-hidden">
                {teamMembers.map((member, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-muted/30 transition-colors">
                    <Avatar name={member.name} color={member.color} />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-bold text-xs text-foreground">{member.name}</h4>
                      <p className="text-[10px] text-muted-foreground truncate">{member.task}</p>
                    </div>
                    <span className={`shrink-0 text-[8px] font-extrabold uppercase px-2 py-0.5 rounded-full whitespace-nowrap ${member.statusColor}`}>
                      {member.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Progress Gauge (40% width) */}
            <div className="w-[40%] flex flex-col justify-between gap-1">
              <h3 className="text-sm font-extrabold text-foreground tracking-tight shrink-0">
                Project Progress
              </h3>

              <div className="flex flex-col items-center justify-center flex-1 min-h-0 relative">
                <svg viewBox="0 0 180 115" className="w-full max-w-[170px]">
                  <defs>
                    <pattern
                      id="gauge-stripe-pattern"
                      width="6"
                      height="6"
                      patternUnits="userSpaceOnUse"
                      patternTransform="rotate(-45)"
                    >
                      <line
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="6"
                        stroke="#1c784c"
                        strokeWidth="2.2"
                        className="dark:stroke-emerald-400"
                      />
                    </pattern>
                  </defs>

                  {/* Segment 1: Completed */}
                  <path
                    d="M 22 95 A 68 68 0 0 1 158 95"
                    fill="none"
                    stroke="#1c784c"
                    strokeWidth="22"
                    strokeLinecap="round"
                    strokeDasharray="115 214"
                    className="dark:stroke-emerald-600"
                  />

                  {/* Segment 2: In Progress */}
                  <path
                    d="M 22 95 A 68 68 0 0 1 158 95"
                    fill="none"
                    stroke="#10432c"
                    strokeWidth="22"
                    strokeDasharray="50 214"
                    strokeDashoffset="-105"
                    className="dark:stroke-emerald-800"
                  />

                  {/* Segment 3: Pending */}
                  <path
                    d="M 22 95 A 68 68 0 0 1 158 95"
                    fill="none"
                    stroke="url(#gauge-stripe-pattern)"
                    strokeWidth="22"
                    strokeLinecap="round"
                    strokeDasharray="65 214"
                    strokeDashoffset="-148"
                  />

                  <text
                    x="90"
                    y="74"
                    textAnchor="middle"
                    className="fill-foreground font-black"
                    style={{ fontSize: "32px", fontWeight: 900 }}
                  >
                    41%
                  </text>
                  <text
                    x="90"
                    y="92"
                    textAnchor="middle"
                    className="fill-[#1c784c] dark:fill-emerald-400 font-semibold"
                    style={{ fontSize: "10px" }}
                  >
                    Project Ended
                  </text>
                </svg>
              </div>

              <div className="flex items-center justify-center gap-2.5 text-[9px] font-semibold text-emerald-900 dark:text-emerald-300 shrink-0">
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#1c784c] inline-block shrink-0" />
                  Completed
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full bg-[#10432c] dark:bg-emerald-900 inline-block shrink-0" />
                  In Progress
                </span>
                <span className="flex items-center gap-1">
                  <span className="size-2 rounded-full border border-emerald-700/50 [background-image:repeating-linear-gradient(-45deg,transparent,transparent_2px,currentColor_2px,currentColor_4px)] inline-block shrink-0" />
                  Pending
                </span>
              </div>
            </div>
          </div>

          {/* Time Tracker Dark Green Widget (4 cols) */}
          <div className="col-span-4 rounded-2xl bg-[#0a331d] text-white p-4 shadow-xl flex flex-col justify-between gap-3 relative overflow-hidden border border-emerald-800/40">
            {/* Wavy Green Ribbon Swirl Graphic */}
            <svg
              viewBox="0 0 300 200"
              className="absolute inset-0 size-full object-cover opacity-75 pointer-events-none"
              preserveAspectRatio="none"
            >
              {[...Array(18)].map((_, i) => (
                <path
                  key={i}
                  d={`M -60 ${40 + i * 7} C 70 ${-20 + i * 2}, 160 ${160 + i * 4}, 360 ${20 + i * 9}`}
                  fill="none"
                  stroke={`rgba(52, 195, 115, ${0.06 + (i % 8) * 0.04})`}
                  strokeWidth={1.8 + i * 0.3}
                />
              ))}
            </svg>

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between shrink-0">
              <h3 className="text-base font-extrabold text-white tracking-tight">
                Time Tracker
              </h3>
            </div>

            {/* Timer Value */}
            <div className="relative z-10 text-center py-1 my-auto">
              <span className="text-4xl font-extrabold font-sans text-white tracking-tight block drop-shadow-md">
                {formatTimer(timerSeconds)}
              </span>
            </div>

            {/* Controls: White Pause Circle + Red Stop Circle */}
            <div className="relative z-10 flex items-center justify-center gap-3.5 shrink-0">
              {/* Pause / Resume Button */}
              <button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                className="size-11 flex items-center justify-center rounded-full bg-white hover:bg-emerald-50 text-[#0a331d] transition-all active:scale-95 shadow-lg cursor-pointer"
                aria-label={isTimerRunning ? "Pause timer" : "Resume timer"}
              >
                {isTimerRunning ? (
                  <Pause className="size-5 fill-[#0a331d] text-[#0a331d]" />
                ) : (
                  <Play className="size-5 fill-[#0a331d] text-[#0a331d] ml-0.5" />
                )}
              </button>

              {/* Stop / Reset Button */}
              <button
                onClick={() => {
                  setTimerSeconds(0);
                  setIsTimerRunning(false);
                }}
                className="size-11 flex items-center justify-center rounded-full bg-[#e53935] hover:bg-red-600 text-white transition-all active:scale-95 shadow-lg cursor-pointer"
                aria-label="Stop timer"
              >
                <Square className="size-4 fill-white text-white rounded-xs" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
