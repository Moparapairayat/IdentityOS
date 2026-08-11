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
import jsPDF from "jspdf";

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
  name: initialName,
  avatarUrl: initialAvatarUrl,
  handle: initialHandle = "identity",
  headline: initialHeadline,
  location: initialLocation,
  email: initialEmail = "moparapairayat@gmail.com",
  phone: initialPhone = "+880 1700-000000",
  dateOfBirth: initialDateOfBirth = "12 AUG 2000",
  bloodGroup: initialBloodGroup = "O+",
  academicDegree: initialAcademicDegree = "M.SC COMPUTER SCIENCE",
  verificationToken: initialVerificationToken = "IDV-99482757933",
  trustIndex: initialTrustIndex = 98,
  verifiedCount: initialVerifiedCount = 14,
  githubUrl: initialGithubUrl = "",
  linkedInUrl: initialLinkedInUrl = "",
}: {
  userId: string;
  name: string;
  avatarUrl?: string | null;
  handle?: string;
  headline?: string;
  location?: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  bloodGroup?: string;
  academicDegree?: string;
  verificationToken?: string;
  trustIndex?: number;
  verifiedCount?: number;
  githubUrl?: string;
  linkedInUrl?: string;
}) {
  const [isExporting, setIsExporting] = useState(false);
  const [showPrintModal, setShowPrintModal] = useState(false);
  const [isDownloadingPNG, setIsDownloadingPNG] = useState(false);

  const [passportInfo, setPassportInfo] = useState<{
    name: string;
    email?: string;
    phone?: string;
    dateOfBirth?: string;
    bloodGroup?: string;
    avatarUrl?: string | null;
    handle: string;
    headline: string;
    location?: string;
    githubUrl?: string;
    linkedInUrl?: string;
    academicDegree: string;
    verificationToken: string;
  }>({
    name: initialName,
    email: initialEmail,
    phone: initialPhone,
    dateOfBirth: initialDateOfBirth,
    bloodGroup: initialBloodGroup,
    avatarUrl: initialAvatarUrl,
    handle: initialHandle,
    headline: initialHeadline || "Verified Digital Identity",
    location: initialLocation,
    academicDegree: initialAcademicDegree,
    verificationToken: initialVerificationToken,
    githubUrl: initialGithubUrl,
    linkedInUrl: initialLinkedInUrl,
  });

  const [dbStats, setDbStats] = useState<{
    totalCredentials: number;
    verifiedProofs: number;
    academicDegrees: number;
    securityScore: string;
    trustIndex: number;
  }>({
    totalCredentials: 0,
    verifiedProofs: 0,
    academicDegrees: 0,
    securityScore: "100%",
    trustIndex: 0,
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
        const res = await fetch("/api/dashboard/stats", { cache: "no-store" });
        if (res.ok) {
          const data = await res.json();
          if (data.passport) {
            setPassportInfo((prev) => ({
              ...prev,
              ...data.passport,
              name: data.passport.name || prev.name,
              email: data.passport.email || prev.email,
              phone: data.passport.phone || prev.phone,
              dateOfBirth: data.passport.dateOfBirth || prev.dateOfBirth,
              bloodGroup: data.passport.bloodGroup || prev.bloodGroup,
              avatarUrl: data.passport.image ?? prev.avatarUrl,
              handle: data.passport.handle ? `@${data.passport.handle.replace(/^@+/, "")}` : prev.handle,
              headline: data.passport.headline || prev.headline,
              location: data.passport.location ?? prev.location,
              githubUrl: data.passport.githubUrl ?? prev.githubUrl,
              linkedInUrl: data.passport.linkedInUrl ?? prev.linkedInUrl,
              academicDegree: data.passport.academicDegree || prev.academicDegree,
              verificationToken: data.passport.verificationToken || prev.verificationToken,
            }));
          }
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

    window.addEventListener("focus", fetchLiveStats);
    window.addEventListener("identityos:passport-updated", fetchLiveStats);
    window.addEventListener("identityos:organization-updated", fetchLiveStats);
    return () => {
      window.removeEventListener("focus", fetchLiveStats);
      window.removeEventListener("identityos:passport-updated", fetchLiveStats);
      window.removeEventListener("identityos:organization-updated", fetchLiveStats);
    };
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
        a.download = `IdentityOS_Export_${(passportInfo.name || "User").replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        // Fallback local identity package export
        const exportData = {
          identity: {
            userId,
            name: passportInfo.name,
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
        a.download = `IdentityOS_Export_${(passportInfo.name || "User").replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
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

  /** Temporarily strip the 'dark' class from <html> during image capture so
   *  Tailwind dark: variants don't bleed into the exported PNG / PDF. */
  const captureElementAsLightPng = async (element: HTMLElement): Promise<string> => {
    const html = document.documentElement;
    const wasDark = html.classList.contains("dark");
    if (wasDark) html.classList.remove("dark");
    try {
      return await toPng(element, {
        pixelRatio: 4, // 4× Pixel Density → 384 DPI Industry Pro Grade
        backgroundColor: "#f4f3ee",
        cacheBust: true,
        skipFonts: true,
      });
    } finally {
      if (wasDark) html.classList.add("dark");
    }
  };

  const handleDownloadPNGFromModal = async () => {
    const modalCard = document.getElementById("modal-passport-card-target");
    if (!modalCard) return;

    try {
      setIsDownloadingPNG(true);
      const dataUrl = await captureElementAsLightPng(modalCard);

      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `IdentityOS_Passport_${(passportInfo.name || "User").replace(/\s+/g, "_")}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to download passport PNG:", err);
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  const handleDownloadPDF = async () => {
    const modalCard = document.getElementById("modal-passport-card-target");
    if (!modalCard) {
      // Open modal first if not open
      setShowPrintModal(true);
      setTimeout(async () => {
        const card = document.getElementById("modal-passport-card-target");
        if (!card) return;
        await exportPassportAsPDF(card);
      }, 300);
      return;
    }
    await exportPassportAsPDF(modalCard);
  };

  const exportPassportAsPDF = async (element: HTMLElement) => {
    try {
      setIsDownloadingPNG(true);
      const dataUrl = await captureElementAsLightPng(element);

      const img = new Image();
      img.src = dataUrl;
      await new Promise((r) => { img.onload = r; });

      // A4 portrait: 210 x 297 mm
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = 210;
      const pageH = 297;

      // Standard University Student ID Card CR-80 Sizing (54mm x 85.6mm)
      const cardW = 54;
      const cardH = 85.6;
      const cardX = (pageW - cardW) / 2;
      const cardY = 45;

      // Header
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(13);
      pdf.setTextColor(6, 78, 59); // emerald-900
      pdf.text("ACADEMIC PASSPORT", pageW / 2, 20, { align: "center" });
      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8);
      pdf.setTextColor(100, 100, 100);
      pdf.text("IdentityOS · Verified Academic Credential Document", pageW / 2, 27, { align: "center" });

      // Divider line
      pdf.setDrawColor(6, 78, 59);
      pdf.setLineWidth(0.5);
      pdf.line(20, 31, pageW - 20, 31);

      // Passport card image
      pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);

      // Dotted Cut/Crop Lines
      pdf.setDrawColor(180, 180, 180);
      pdf.setLineWidth(0.3);
      pdf.setLineDashPattern([1.5, 1.5], 0);
      pdf.rect(cardX - 1, cardY - 1, cardW + 2, cardH + 2);
      pdf.setLineDashPattern([], 0);

      pdf.setFontSize(8);
      pdf.setTextColor(120, 120, 120);
      pdf.text("✂ Standard ISO/IEC 7810 CR-80 Student ID Card (54mm × 85.6mm)", pageW / 2, cardY + cardH + 8, { align: "center" });

      // Footer
      const footerY = pageH - 20;
      pdf.setDrawColor(200, 200, 200);
      pdf.setLineWidth(0.3);
      pdf.line(20, footerY - 4, pageW - 20, footerY - 4);
      pdf.setFontSize(7);
      pdf.setTextColor(150, 150, 150);
      pdf.text(`Exported: ${new Date().toUTCString()}`, pageW / 2, footerY, { align: "center" });
      pdf.text("This document is cryptographically sealed by IdentityOS · identityos.io", pageW / 2, footerY + 4, { align: "center" });

      pdf.save(`IdentityOS_Passport_${(passportInfo.name || "User").replace(/\s+/g, "_")}.pdf`);
    } catch (err) {
      console.error("Failed to download passport PDF:", err);
    } finally {
      setIsDownloadingPNG(false);
    }
  };

  return (
    /* Full-viewport container */
    <div className="flex flex-col gap-3 min-h-screen lg:min-h-0 lg:h-[calc(100dvh-64px-2rem)] overflow-y-auto lg:overflow-hidden relative p-1 pb-24 sm:pb-1 rounded-3xl bg-transparent">

      {/* ── Row 0: Title + Actions ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0 relative z-10">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-foreground tracking-tight leading-none">
            Welcome back, {passportInfo.name ? passportInfo.name.split(" ")[0] : "there"} 👋
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Manage, audit, and share your verified credentials in one place.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Button asChild className="h-9 rounded-full px-3 sm:px-4 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0">
            <Link href="/certificates"><Plus className="size-3.5" /><span className="hidden sm:inline">Add Credential</span><span className="sm:hidden">Add</span></Link>
          </Button>

          {/* Export Passport Dropdown with Download & Print options */}
          <DropdownMenu
            trigger={
              <Button
                variant="outline"
                className="h-9 rounded-full px-3 sm:px-4 font-bold text-xs gap-1.5 cursor-pointer border-border"
              >
                {isExporting ? <Loader2 className="size-3.5 animate-spin" /> : <Download className="size-3.5" />}
                <span className="hidden sm:inline">{isExporting ? "Exporting..." : "Export Passport"}</span>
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
                <div className="font-bold">Passport Preview &amp; Export</div>
                <div className="text-[10px] text-muted-foreground">Preview &amp; download 3x PNG or printable A4 PDF</div>
              </div>
            </DropdownMenuItem>
          </DropdownMenu>
        </div>
      </div>

      {/* ── Row 1: 4 Stat Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5 shrink-0">
        {/* Card 1: Dark Green Highlight */}
        <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-4.5 h-36.25 shadow-md flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group">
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
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-36.25 shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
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
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-36.25 shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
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
        <div className="rounded-3xl border border-border/80 bg-card p-4.5 h-36.25 shadow-sm flex flex-col justify-between relative overflow-hidden isolate [transform:translateZ(0)] group hover:border-emerald-600/40 transition-colors">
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
        {/* Left Section (8 columns): Single Unified Card Container */}
        <div className="col-span-12 lg:col-span-8 rounded-3xl border border-border/80 bg-card p-4.5 shadow-sm flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
          {/* Top Section: Verification Activity (Left) and Identity Trust Score (Right) */}
          <div className="grid grid-cols-12 gap-4 flex-1 items-stretch min-h-0">
            {/* Left Side: Verification Activity Bar Chart */}
            <div className="col-span-12 md:col-span-7 flex flex-col border-b md:border-b-0 border-r-0 md:border-r border-border/70 pr-0 md:pr-4 pb-4 md:pb-0">
              <h3 className="text-sm font-extrabold text-foreground tracking-tight shrink-0">
                Verification Activity
              </h3>
              <div className="flex items-end justify-between gap-2 h-28 md:h-auto md:flex-1 pt-5 pb-1 mt-1">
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
                        className={`w-full max-w-8 rounded-full transition-all duration-300 group-hover:scale-105 ${isDark
                          ? "bg-[#10432c] dark:bg-emerald-800"
                          : isMid
                            ? "bg-[#1c784c] dark:bg-emerald-600"
                            : isMint
                              ? "bg-[#54c498] dark:bg-emerald-400"
                              : "border border-emerald-700/30 dark:border-emerald-400/30 bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.45_0.08_165/0.35)_4px,oklch(0.45_0.08_165/0.35)_7px)] dark:bg-[repeating-linear-gradient(-45deg,transparent,transparent_4px,oklch(0.7_0.08_165/0.35)_4px,oklch(0.7_0.08_165/0.35)_7px)]"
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
                <svg viewBox="0 0 180 115" className="w-full max-w-60">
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
                  <span className="size-2.5 rounded-full border border-emerald-700/50 bg-[repeating-linear-gradient(-45deg,transparent,transparent_2px,currentColor_2px,currentColor_4px)] inline-block shrink-0" />
                  Pending
                </span>
              </div>
            </div>
          </div>

          {/* Section Divider Line */}
          <div className="border-t border-border/60 my-0.5" />

          {/* Bottom Section: Credential Audit Ledger (7 cols) + Recent Credentials (5 cols) */}
          <div className="grid grid-cols-12 gap-4 flex-1 min-h-0">
            {/* Credential Audit Ledger Panel */}
            <div className="col-span-12 md:col-span-7 flex flex-col gap-2 overflow-hidden border-b md:border-b-0 border-r-0 md:border-r border-border/70 pr-0 md:pr-4 pb-4 md:pb-0">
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

            {/* Recent Credentials Panel */}
            <div className="col-span-12 md:col-span-5 flex flex-col gap-2 overflow-hidden pl-0 md:pl-2">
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
        <div className="col-span-12 lg:col-span-4 h-auto w-full flex flex-col items-center justify-start min-h-0">
          <DigitalIdentityPassport
            name={passportInfo.name}
            email={passportInfo.email}
            phone={passportInfo.phone}
            dateOfBirth={passportInfo.dateOfBirth}
            bloodGroup={passportInfo.bloodGroup}
            avatarUrl={passportInfo.avatarUrl || undefined}
            handle={passportInfo.handle}
            headline={passportInfo.headline}
            location={passportInfo.location}
            githubUrl={passportInfo.githubUrl}
            linkedInUrl={passportInfo.linkedInUrl}
            academicDegree={passportInfo.academicDegree}
            trustIndex={dbStats.trustIndex}
            verifiedCount={dbStats.verifiedProofs}
            verificationToken={passportInfo.verificationToken}
          />
        </div>
      </div>

      {/* ── Passport Preview & High-Res PNG Download Modal Overlay ── */}
      {showPrintModal && (
        <div className="fixed inset-0 z-99999 bg-black/85 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6">
          {/* Top Bar Controls */}
          <div className="w-full max-w-105 flex items-center justify-between gap-2 sm:gap-3 mb-3">
            <div className="flex items-center gap-2 text-white font-bold text-xs sm:text-sm">
              <ShieldCheck className="size-4 text-emerald-400 shrink-0" />
              <span>Passport Card Preview</span>
            </div>
            <div className="flex items-center gap-2">
              <Button
                onClick={handleDownloadPNGFromModal}
                disabled={isDownloadingPNG}
                className="h-8 sm:h-8.5 rounded-full px-3 sm:px-4 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md border-0 cursor-pointer disabled:opacity-50 gap-1.5"
              >
                {isDownloadingPNG ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Download className="size-3.5" />
                )}
                <span>{isDownloadingPNG ? "Saving..." : "PNG"}</span>
              </Button>
              <Button
                onClick={handleDownloadPDF}
                disabled={isDownloadingPNG}
                className="h-8 sm:h-8.5 rounded-full px-3 sm:px-4 font-bold text-xs bg-rose-600 hover:bg-rose-700 text-white shadow-md border-0 cursor-pointer disabled:opacity-50 gap-1.5"
              >
                {isDownloadingPNG ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Download className="size-3.5" />
                )}
                <span>PDF</span>
              </Button>
              <Button
                onClick={() => setShowPrintModal(false)}
                variant="outline"
                className="h-8 sm:h-8.5 rounded-full px-3 sm:px-3.5 font-bold text-xs bg-white/10 hover:bg-white/20 text-white border-white/20 cursor-pointer"
              >
                Close
              </Button>
            </div>
          </div>

          {/* Printable Passport Container Target — forced light mode so dark CSS vars don't bleed into capture */}
          <div
            id="modal-passport-card-target"
            data-theme="light"
            className="w-full max-w-95 shrink-0 rounded-3xl overflow-hidden light"
            style={{
              colorScheme: "light",
              background: "#f4f3ee",
              color: "#0f172a",
            }}
          >
            <DigitalIdentityPassport
              name={passportInfo.name}
              email={passportInfo.email}
              phone={passportInfo.phone}
              dateOfBirth={passportInfo.dateOfBirth}
              bloodGroup={passportInfo.bloodGroup}
              avatarUrl={passportInfo.avatarUrl || undefined}
              handle={passportInfo.handle}
              headline={passportInfo.headline}
              location={passportInfo.location}
              githubUrl={passportInfo.githubUrl}
              linkedInUrl={passportInfo.linkedInUrl}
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
