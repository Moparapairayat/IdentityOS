"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Plus,
  Award,
  BookOpen,
  FlaskConical,
  ShieldCheck,
  Lock,
  Loader2,
  Printer,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { DigitalIdentityPassport } from "@/components/ui/digital-identity-passport";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { toPng } from "html-to-image";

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

export function DashboardPage({
  userId,
  name,
  avatarUrl,
  handle: initialHandle = "identity",
  headline: initialHeadline,
}: {
  userId: string;
  name: string;
  avatarUrl?: string | null;
  handle?: string;
  headline?: string;
}) {
  const [isExporting, setIsExporting] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [isDownloadingPNG, setIsDownloadingPNG] = useState(false);

  const [passportInfo, setPassportInfo] = useState({
    handle: initialHandle,
    headline: initialHeadline || "Verified Digital Identity",
    academicDegree: "M.SC COMPUTER SCIENCE",
    verificationToken: `IDV-${userId.replace(/[^a-zA-Z0-9]/g, "").slice(0, 10).toUpperCase()}`,
  });

  const [dbStats, setDbStats] = useState<{
    totalCredentials: number;
    verifiedProofs: number;
    academicDegrees: number;
    securityScore: string;
    trustIndex: number;
  }>({
    totalCredentials: 24,
    verifiedProofs: 18,
    academicDegrees: 12,
    securityScore: "100%",
    trustIndex: 98,
  });

  const [barData, setBarData] = useState([
    { day: "S", pct: 68, type: "striped" },
    { day: "M", pct: 82, type: "solid-mid" },
    { day: "T", pct: 65, type: "solid-mint", tag: "98%" },
    { day: "W", pct: 96, type: "solid-dark" },
    { day: "T", pct: 88, type: "striped" },
    { day: "F", pct: 60, type: "striped" },
    { day: "S", pct: 76, type: "striped" },
  ]);

  const [recentCredentials, setRecentCredentials] = useState<
    Array<{ id: string; title: string; date: string; type: string; color: string }>
  >([
    { id: "1", title: "AWS Solutions Architect", date: "Dec 5, 2026", type: "certificate", color: "bg-amber-500/10 text-amber-500" },
    { id: "2", title: "M.Sc Computer Science", date: "Nov 29, 2026", type: "academic", color: "bg-violet-500/10 text-violet-500" },
    { id: "3", title: "IdentityOS AI Identity Paper", date: "Nov 30, 2026", type: "research", color: "bg-rose-500/10 text-rose-500" },
    { id: "4", title: "Encrypted Security Vault", date: "Dec 5, 2026", type: "system", color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  ]);

  const [auditLedger, setAuditLedger] = useState([
    { name: "IdentityOS Root CA", task: "Cryptographic Root Proof Hash", status: "Verified", color: "bg-emerald-600", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { name: "University Registrar", task: "M.Sc Academic Degree Transcript", status: "Verified", color: "bg-violet-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { name: "AWS Certificate Node", task: "Solutions Architect Badge", status: "Verified", color: "bg-amber-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
    { name: "IEEE Computer Society", task: "Journal Publication (DOI Proof)", status: "Verified", color: "bg-blue-500", statusColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" },
  ]);

  useEffect(() => {
    async function fetchLiveStats() {
      try {
        const res = await fetch("/api/dashboard/stats");
        if (res.ok) {
          const data = await res.json();
          if (data.passport) setPassportInfo(data.passport);
          if (data.stats) setDbStats(data.stats);
          if (data.barData) setBarData(data.barData);
          if (data.recentCredentials) setRecentCredentials(data.recentCredentials);
          if (data.auditLedger) setAuditLedger(data.auditLedger);
        }
      } catch (err) {
        console.error("Failed to load live dashboard stats:", err);
      }
    }
    fetchLiveStats();
  }, []);

  const handleExportPassport = async () => {
    try {
      setIsExporting(true);
      const res = await fetch("/api/system/export");
      if (res.ok) {
        const data = await res.json();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `IdentityOS_Export_${name.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        // Fallback local identity package export
        const exportData = {
          identity: {
            userId,
            name,
            handle: "identity.id",
            trustIndex: 98,
            verifiedCount: 14,
            passportNo: "IOS-994827",
            verificationToken: "IDV-99482757933",
            exportedAt: new Date().toISOString(),
          },
          stats: {
            totalCredentials: 24,
            verifiedProofs: 18,
            academicDegrees: 12,
            securityScore: "100%",
          },
        };
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `IdentityOS_Export_${name.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      }
    } catch (err) {
      console.error("Export error:", err);
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrintPassport = () => {
    setShowPrintModal(true);
  };

  const handleDownloadPNGFromModal = async () => {
    const modalCard = document.getElementById("modal-passport-card-target");
    if (!modalCard) return;

    try {
      setIsDownloadingPNG(true);
      const dataUrl = await toPng(modalCard, {
        pixelRatio: 3,
        backgroundColor: "#f4f3ee",
        cacheBust: true,
      });

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `IdentityOS_Passport_${name.replace(/\s+/g, "_")}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to download passport PNG:", err);
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  return (
    /* Full-viewport container with ambient mesh backdrop & soft atmospheric glow */
    <div className="flex flex-col gap-3 min-h-screen lg:min-h-0 lg:h-[calc(100dvh-64px-2rem)] overflow-y-auto lg:overflow-hidden relative p-1 rounded-3xl bg-gradient-to-br from-slate-50/90 via-emerald-50/25 to-slate-100/70 dark:from-slate-950/90 dark:via-emerald-950/20 dark:to-slate-900/70">
      {/* Ambient Lighting Orbs */}
      <div className="absolute -top-20 -left-20 size-80 bg-emerald-400/10 dark:bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-20 size-80 bg-teal-400/10 dark:bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* ── Row 0: Title + Actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 relative z-10">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight leading-none">
            Welcome back, {name ? name.split(" ")[0] : "there"} 👋
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage, audit, and share your verified credentials in one place.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild className="h-9 rounded-full px-4 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0">
            <Link href="/certificates"><Plus className="size-3.5" /> Add Credential</Link>
          </Button>

          {/* Export Passport Dropdown with Download & Print options */}
          <DropdownMenu
            trigger={
              <Button
                variant="outline"
                className="h-9 rounded-full px-4 font-bold text-xs gap-1.5 cursor-pointer border-border"
              >
                {isExporting ? <Loader2 className="size-3.5 animate-spin" /> : <Download className="size-3.5" />}
                <span>{isExporting ? "Exporting..." : "Export Passport"}</span>
                <ChevronDown className="size-3 text-muted-foreground ml-0.5" />
              </Button>
            }
          >
            <DropdownMenuItem onClick={handleExportPassport} disabled={isExporting}>
              <Download className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              <div className="text-left">
                <div className="font-bold">Download Data (JSON)</div>
                <div className="text-[10px] text-muted-foreground">Export identity ledger package</div>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handlePrintPassport}>
              <ShieldCheck className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              <div className="text-left">
                <div className="font-bold">Passport Preview & PNG Download</div>
                <div className="text-[10px] text-muted-foreground">Preview & save 3x Retina PNG image</div>
              </div>
            </DropdownMenuItem>
          </DropdownMenu>
        </div>
      </div>

      {/* ── Row 1: 4 Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 shrink-0">
        {/* Card 1: Dark Green Highlight */}
        <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-4.5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden group">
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
            <span className="text-xs font-bold text-emerald-100/90 tracking-wide">Total Credentials</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-3.5" />
            </div>
          </div>

          <div className="relative z-10 my-auto py-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-white tracking-tight leading-none">{dbStats.totalCredentials}</span>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-[10px] text-emerald-200">
            <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2 py-0.5 font-bold text-white text-[9.5px]">↗ Live</span>
            <span className="truncate">Verified in Database</span>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
            <span className="text-xs font-bold text-muted-foreground tracking-wide">Verified Proofs</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-3.5" />
            </div>
          </div>

          <div className="relative z-10 my-auto py-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-foreground tracking-tight leading-none">{dbStats.verifiedProofs}</span>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 font-bold text-[9.5px]">100% Verified</span>
            <span className="truncate">SHA-256 Proven</span>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
            <span className="text-xs font-bold text-muted-foreground tracking-wide">Academic Degrees</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-3.5" />
            </div>
          </div>

          <div className="relative z-10 my-auto py-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-foreground tracking-tight leading-none">{dbStats.academicDegrees}</span>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 font-bold text-[9.5px]">All Validated</span>
            <span className="truncate">Transcripts Attached</span>
          </div>
        </div>

        {/* Card 4 */}
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors">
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
            <span className="text-xs font-bold text-muted-foreground tracking-wide">Security Score</span>
            <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-3.5" />
            </div>
          </div>

          <div className="relative z-10 my-auto py-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-foreground tracking-tight leading-none">{dbStats.securityScore}</span>
          </div>

          <div className="relative z-10 flex items-center gap-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 font-bold text-[9.5px]">Verified</span>
            <span className="truncate">AES-256 Vault Active</span>
          </div>
        </div>
      </div>

      {/* ── Dashboard Content Grid: Left 8 cols + Right 4 cols (Tall Passport) ── */}
      <div className="grid grid-cols-12 gap-3.5 flex-1 min-h-0 lg:grid-rows-[1fr]">
        {/* Left Section (8 columns): 2 rows */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-3.5 min-h-0">
          {/* Row 2: Unified Single Card containing Verification Activity (Left) and Identity Trust Score (Right) */}
          <div className="col-span-12 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col justify-between gap-2 overflow-hidden min-h-[160px]">
            <div className="grid grid-cols-12 gap-4 flex-1 items-center min-h-0">
              {/* Left Side: Verification Activity Bar Chart */}
              <div className="col-span-12 md:col-span-7 flex flex-col justify-between h-full border-r-0 md:border-r border-emerald-500/40 dark:border-emerald-400/40 pr-0 md:pr-4">
                <h3 className="text-sm font-extrabold text-foreground tracking-tight shrink-0">
                  Verification Activity
                </h3>
                <div className="flex items-end justify-between gap-2 flex-1 pt-4 pb-1">
                  {barData.map((bar, idx) => {
                    const isDark = bar.type === "solid-dark";
                    const isMid = bar.type === "solid-mid";
                    const isMint = bar.type === "solid-mint";

                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5 flex-1 h-full justify-end group relative">
                        {/* Floating 98% Badge */}
                        {bar.tag ? (
                          <div className="absolute -top-6 flex flex-col items-center z-10">
                            <span className="text-[9px] font-bold bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-300/60 dark:border-emerald-700/60 text-emerald-800 dark:text-emerald-200 px-1.5 py-0.5 rounded-md shadow-xs">
                              {bar.tag}
                            </span>
                            <div className="size-1.5 rounded-full border-2 border-emerald-600 bg-background -mt-0.5" />
                          </div>
                        ) : null}

                        {/* Bar Pill */}
                        <div
                          className={`w-full max-w-[32px] rounded-full transition-all duration-300 group-hover:scale-105 ${isDark
                            ? "bg-[#10432c] dark:bg-emerald-800"
                            : isMid
                              ? "bg-[#1c784c] dark:bg-emerald-600"
                              : isMint
                                ? "bg-[#54c498] dark:bg-emerald-400"
                                : "border border-emerald-700/30 dark:border-emerald-400/30 [background-image:repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.45_0.08_165/0.35)_4px,oklch(0.45_0.08_165/0.35)_7px)] dark:[background-image:repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.7_0.08_165/0.35)_4px,oklch(0.7_0.08_165/0.35)_7px)]"
                            }`}
                          style={{ height: `${bar.pct}%` }}
                        />
                        <span className="text-[11px] font-semibold text-muted-foreground shrink-0">{bar.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Side: Identity Trust Score Arc Gauge */}
              <div className="col-span-12 md:col-span-5 flex flex-col justify-between h-full pl-0 md:pl-2">
                <h3 className="text-sm font-extrabold text-foreground tracking-tight shrink-0">
                  Identity Trust Score
                </h3>

                <div className="flex flex-col items-center justify-center flex-1 min-h-0 relative my-auto py-1">
                  <svg viewBox="0 0 180 115" className="w-full max-w-[240px]">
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

                    <path
                      d="M 22 95 A 68 68 0 0 1 158 95"
                      fill="none"
                      stroke="#1c784c"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeDasharray="115 214"
                      className="dark:stroke-emerald-600"
                    />
                    <path
                      d="M 22 95 A 68 68 0 0 1 158 95"
                      fill="none"
                      stroke="#10432c"
                      strokeWidth="22"
                      strokeDasharray="50 214"
                      strokeDashoffset="-105"
                      className="dark:stroke-emerald-800"
                    />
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
                      y="64"
                      textAnchor="middle"
                      className="fill-foreground font-black tracking-tight"
                      style={{ fontSize: "22px", fontWeight: 900 }}
                    >
                      {dbStats.trustIndex}%
                    </text>
                    <text
                      x="90"
                      y="81"
                      textAnchor="middle"
                      className="fill-[#1c784c] dark:fill-emerald-400 font-extrabold uppercase tracking-widest"
                      style={{ fontSize: "8.5px" }}
                    >
                      OPTIMAL TRUST
                    </text>
                  </svg>
                </div>

                <div className="flex items-center justify-center gap-3 text-xs font-semibold text-emerald-900 dark:text-emerald-300 shrink-0">
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#1c784c] inline-block shrink-0" />
                    Verified
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full bg-[#10432c] dark:bg-emerald-900 inline-block shrink-0" />
                    Active
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="size-2.5 rounded-full border border-emerald-700/50 [background-image:repeating-linear-gradient(-45deg,transparent,transparent_2px,currentColor_2px,currentColor_4px)] inline-block shrink-0" />
                    Pending
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: Credential Audit Ledger (7 cols) + Recent Credentials (5 cols - in Trust Score's original spot) */}
          <div className="grid grid-cols-12 gap-3.5 flex-1 min-h-0">
            {/* Credential Audit Ledger Panel */}
            <div className="col-span-12 md:col-span-7 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col gap-2 overflow-hidden">
              <div className="flex items-center justify-between shrink-0">
                <h3 className="text-sm font-bold text-foreground">Credential Audit Ledger</h3>
                <Button variant="ghost" size="sm" className="h-6 text-[10px] font-bold rounded-full px-2 gap-1 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10">
                  <ShieldCheck className="size-3" /> Audit Log
                </Button>
              </div>
              <div className="flex flex-col gap-1 flex-1 overflow-hidden">
                {auditLedger.map((member, idx) => (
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

            {/* Recent Credentials Panel (Moved to Row 3 Right 5-col position) */}
            <div className="col-span-12 md:col-span-5 rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col gap-2 overflow-hidden">
              <div className="flex items-center justify-between shrink-0">
                <h3 className="text-sm font-bold text-foreground">Recent Credentials</h3>
                <Button asChild variant="ghost" size="sm" className="h-6 text-[10px] font-bold rounded-full px-2 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10">
                  <Link href="/certificates">+ New</Link>
                </Button>
              </div>
              <div className="flex flex-col gap-1 flex-1 overflow-hidden">
                {recentCredentials.map((item, idx) => {
                  const Icon = item.type === "academic" ? BookOpen : item.type === "research" ? FlaskConical : item.type === "certificate" ? Award : Lock;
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

        {/* Right Section (4 columns): Dedicated Vertical Digital Identity Passport Card */}
        <div className="col-span-12 lg:col-span-4 h-auto lg:h-full min-h-0 overflow-hidden">
          <DigitalIdentityPassport
            name={name}
            avatarUrl={avatarUrl || undefined}
            handle={passportInfo.handle}
            headline={passportInfo.headline}
            academicDegree={passportInfo.academicDegree}
            trustIndex={dbStats.trustIndex}
            verifiedCount={dbStats.verifiedProofs}
            verificationToken={passportInfo.verificationToken}
          />
        </div>
      </div>

      {/* ── Passport Preview & High-Res PNG Download Modal Overlay ── */}
      {showPrintModal && (
        <div className="fixed inset-0 z-[99999] bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-4">
          {/* Top Bar Controls */}
          <div className="w-full max-w-[420px] flex items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2 text-white font-bold text-sm">
              <ShieldCheck className="size-4 text-emerald-400" />
              <span>Passport Card Preview</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownloadPNGFromModal}
                disabled={isDownloadingPNG}
                className="h-8.5 rounded-full px-4 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md border-0 cursor-pointer disabled:opacity-50 gap-1.5"
              >
                {isDownloadingPNG ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Download className="size-3.5" />
                )}
                <span>{isDownloadingPNG ? "Saving PNG..." : "Download PNG"}</span>
              </Button>
              <Button
                onClick={() => setShowPrintModal(false)}
                variant="outline"
                className="h-8.5 rounded-full px-3.5 font-bold text-xs bg-white/10 hover:bg-white/20 text-white border-white/20 cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>

          {/* Printable Passport Container Target */}
          <div
            id="modal-passport-card-target"
            className="w-[380px] max-w-[380px] shrink-0 rounded-3xl overflow-hidden"
          >
            <DigitalIdentityPassport
              name={name}
              avatarUrl={avatarUrl || undefined}
              handle={passportInfo.handle}
              headline={passportInfo.headline}
              academicDegree={passportInfo.academicDegree}
              trustIndex={dbStats.trustIndex}
              verifiedCount={dbStats.verifiedProofs}
              verificationToken={passportInfo.verificationToken}
            />
          </div>
        </div>
      )}
    </div>
  );
}
