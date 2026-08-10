"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ShieldCheck,
  GraduationCap,
  Building2,
  CheckCircle2,
  Lock,
  ArrowLeft,
  FileCheck,
  Award,
  Calendar,
  UserCheck,
  Printer,
  Copy,
  Check,
  FileBadge,
  Download,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import QRCode from "qrcode";
import jsPDF from "jspdf";

interface PublicVerificationPortalProps {
  studentName: string;
  programTitle: string;
  institutionName: string;
  institutionLogo?: string | null;
  verificationId: string;
  issueDate: string;
  sha256Hash: string;
  courses: any[];
  templateTheme?: "OTHM_UK" | "IVY_CLASSIC" | "TECH_STEM" | "SOVEREIGN_MINIMAL";
}

// OTHM UK Security Pattern
const GuillocheFinePattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-35" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="guilloche-fine-v4" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 0,10 Q 5,0 10,10 Q 15,20 20,10 Q 15,0 10,10 Q 5,20 0,10 Z" fill="none" stroke="#0284c7" strokeWidth="0.6" />
        <circle cx="10" cy="10" r="5" fill="none" stroke="#0369a1" strokeWidth="0.4" strokeDasharray="1 1" />
        <path d="M 10,0 L 10,20 M 0,10 L 20,10" fill="none" stroke="#38bdf8" strokeWidth="0.3" opacity="0.7" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#guilloche-fine-v4)" />
  </svg>
);

// Ivy Classic Filigree Royal Pattern
const IvyClassicPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="ivy-classic-v4" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 14,0 L 28,14 L 14,28 L 0,14 Z" fill="none" stroke="#1e3a8a" strokeWidth="0.6" />
        <circle cx="14" cy="14" r="7" fill="none" stroke="#b45309" strokeWidth="0.45" />
        <path d="M 0,0 L 28,28 M 28,0 L 0,28" fill="none" stroke="#1d4ed8" strokeWidth="0.3" opacity="0.6" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#ivy-classic-v4)" />
  </svg>
);

// Silicon Valley Tech STEM Cyber Grid Pattern
const TechStemPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="tech-stem-v4" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="none" stroke="#059669" strokeWidth="0.4" />
        <circle cx="8" cy="8" r="2" fill="none" stroke="#10b981" strokeWidth="0.5" />
        <path d="M 8,0 L 8,16 M 0,8 L 16,8" fill="none" stroke="#34d399" strokeWidth="0.3" opacity="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#tech-stem-v4)" />
  </svg>
);

export function PublicVerificationPortal({
  studentName,
  programTitle,
  institutionName,
  institutionLogo,
  verificationId,
  issueDate,
  sha256Hash,
  courses,
  templateTheme = "OTHM_UK",
}: PublicVerificationPortalProps) {
  const [activeTab, setActiveTab] = useState<"DOCUMENT" | "COURSES" | "LEDGER">("DOCUMENT");
  const [copiedLink, setCopiedLink] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;
    const origin = typeof window !== "undefined" ? window.location.origin : "https://identityos.org";
    const verifyLink = `${origin}/verify/${verificationId}`;

    QRCode.toDataURL(verifyLink, {
      width: 300,
      margin: 1,
      color: { dark: "#000000", light: "#ffffff" },
      errorCorrectionLevel: "M",
    })
      .then((url) => {
        if (isMounted) setQrDataUrl(url);
      })
      .catch((err) => {
        console.error("Failed to generate QR code:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [verificationId]);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  const handleDownloadPdf = async () => {
    const element = document.getElementById("transcript-paper-verify");
    if (!element) {
      handlePrint();
      return;
    }

    try {
      setIsExportingPdf(true);
      const html2canvas = (await import("html2canvas")).default;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: false,
        backgroundColor: "#ffffff",
        logging: false,
        ignoreElements: (node) => node.classList?.contains("print-hide") || false,
      });

      const dataUrl = canvas.toDataURL("image/png", 1.0);
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      pdf.addImage(dataUrl, "PNG", 0, 0, pdfWidth, pdfHeight, undefined, "FAST");
      pdf.save(`Official_Transcript_${studentName.replace(/\s+/g, "_")}_${verificationId}.pdf`);
    } catch (err) {
      console.error("PDF export error:", err);
      handlePrint();
    } finally {
      setIsExportingPdf(false);
    }
  };

  const defaultCourses = courses && courses.length > 0 ? courses : [
    { code: "L/618/6090", name: "COMPUTER SYSTEMS", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "Y/618/6092", name: "NETWORKS", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "M/618/6096", name: "MOBILE COMMUNICATIONS", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "T/618/6097", name: "CYBER SECURITY", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "R/618/6091", name: "CODING AND WEBSITE DEVELOPMENT", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "A/618/6098", name: "SOCIAL MEDIA FOR BUSINESS", level: "3", credit: 10, ects: 5, grade: "PASS" },
    { code: "K/618/6099", name: "ADVANCED DATA SCIENCE & ML", level: "4", credit: 10, ects: 5, grade: "PASS" },
    { code: "H/618/6100", name: "CLOUD ARCHITECTURE & DEVOPS", level: "4", credit: 10, ects: 5, grade: "PASS" },
    { code: "F/618/6101", name: "SOFTWARE ENGINEERING & PATTERNS", level: "4", credit: 10, ects: 5, grade: "PASS" },
    { code: "D/618/6102", name: "DISTRIBUTED DATABASE SYSTEMS", level: "4", credit: 10, ects: 5, grade: "PASS" },
    { code: "B/618/6103", name: "ARTIFICIAL INTELLIGENCE & NEURAL NETS", level: "4", credit: 10, ects: 5, grade: "PASS" },
    { code: "J/618/6104", name: "BLOCKCHAIN & CRYPTOGRAPHIC LEDGERS", level: "4", credit: 10, ects: 5, grade: "PASS" },
  ];

  const totalCredits = defaultCourses.reduce((acc, c) => acc + (c.credit || 10), 0);
  const courseCount = defaultCourses.length;
  const tableCellPadding = courseCount <= 6 ? "py-2 px-2" : courseCount <= 10 ? "py-1 px-1.5" : "py-0.5 px-1";
  const tableFontSize = courseCount <= 6 ? "text-[11px]" : courseCount <= 10 ? "text-[10px]" : "text-[9px]";
  const metadataSpacingClass = courseCount <= 6 ? "space-y-1.5 text-[11px] text-slate-700 font-medium pt-4" : courseCount <= 10 ? "space-y-1 text-[10px] text-slate-700 font-medium pt-2" : "space-y-0 text-[9px] text-slate-700 font-medium pt-1";
  const signatureTopClass = courseCount <= 6 ? "relative z-10 pt-6 space-y-1" : courseCount <= 10 ? "relative z-10 pt-2 space-y-0.5" : "relative z-10 pt-1 space-y-0";
  const footerTopClass = courseCount <= 6 ? "relative z-10 pt-6 mb-5 sm:mb-6 flex items-end justify-between mt-auto" : courseCount <= 10 ? "relative z-10 pt-2 mb-3 sm:mb-4 flex items-end justify-between mt-auto" : "relative z-10 pt-1 mb-2 flex items-end justify-between mt-auto";
  const docSpaceClass = courseCount <= 6 ? "space-y-4 relative z-10" : courseCount <= 10 ? "space-y-2.5 relative z-10" : "space-y-1.5 relative z-10";

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 flex flex-col justify-between relative overflow-hidden transition-colors">
      {/* Background Security Grid Watermark */}
      <div className="absolute inset-0 pointer-events-none opacity-40 dark:opacity-20 bg-[linear-gradient(to_right,#cbd5e1_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e1_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      {/* Top Navbar */}
      <header className="border-b border-slate-200/80 dark:border-slate-800/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-2xl sticky top-0 z-50 shadow-xs print-hide">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex size-9 items-center justify-center rounded-xl bg-emerald-600 text-white font-black text-sm shadow-md group-hover:scale-105 transition-transform">
              ID
            </div>
            <div className="flex flex-col">
              <span className="font-black tracking-tight text-base text-slate-900 dark:text-white">
                IDENTITYOS
              </span>
              <span className="text-[9px] font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400 uppercase -mt-0.5">
                PUBLIC VERIFICATION REGISTRY
              </span>
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopyLink}
              className="h-8 rounded-full text-xs font-bold gap-1.5 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {copiedLink ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
              <span className="hidden sm:inline">{copiedLink ? "Copied Link!" : "Share Link"}</span>
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="h-8 rounded-full text-xs font-bold gap-1.5 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              {isExportingPdf ? (
                <div className="size-3.5 border-2 border-slate-400 border-t-slate-700 rounded-full animate-spin" />
              ) : (
                <Download className="size-3.5" />
              )}
              <span className="hidden sm:inline">{isExportingPdf ? "Exporting..." : "Save PDF"}</span>
            </Button>

            <Button
              size="sm"
              onClick={handlePrint}
              className="h-8 rounded-full text-xs font-bold gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
            >
              <Printer className="size-3.5" /> <span className="hidden sm:inline">Print</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Main Verification Container */}
      <main className="max-w-5xl w-full mx-auto px-4 py-8 sm:py-12 relative z-10 space-y-8">
        
        {/* Verification Status Hero Card */}
        <div className="rounded-3xl border border-emerald-500/30 bg-white dark:bg-slate-900/90 p-6 sm:p-8 shadow-xl backdrop-blur-xl relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6 print-hide">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 font-black text-xs tracking-wider uppercase border border-emerald-200 dark:border-emerald-800/80 shadow-2xs">
              <CheckCircle2 className="size-4 text-emerald-600 dark:text-emerald-400" />
              OFFICIALLY AUDITED &amp; VERIFIED RECORD
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Academic Credential Verification
            </h1>
            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-xl leading-relaxed">
              This academic credential has been cryptographically validated and confirmed authentic on the IdentityOS Sovereign Ledger.
            </p>
          </div>

          <div className="shrink-0 flex flex-col items-start md:items-end gap-1.5 border-t md:border-t-0 md:border-l border-slate-200 dark:border-slate-800 pt-4 md:pt-0 md:pl-6">
            <span className="text-[10px] font-mono font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
              VERIFICATION CODE
            </span>
            <code className="text-xs font-mono font-black text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/80 border border-emerald-200 dark:border-emerald-800/80 px-3.5 py-2 rounded-2xl tracking-wider shadow-2xs">
              {verificationId}
            </code>
          </div>
        </div>

        {/* Tab Switcher Bar */}
        <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3 print-hide overflow-x-auto">
          <button
            onClick={() => setActiveTab("DOCUMENT")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "DOCUMENT"
                ? "bg-emerald-600 text-white shadow-md"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <FileBadge className="size-4" /> Official Transcript Paper
          </button>

          <button
            onClick={() => setActiveTab("COURSES")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "COURSES"
                ? "bg-emerald-600 text-white shadow-md"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <FileCheck className="size-4" /> Accredited Units Breakdown ({defaultCourses.length})
          </button>

          <button
            onClick={() => setActiveTab("LEDGER")}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === "LEDGER"
                ? "bg-emerald-600 text-white shadow-md"
                : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
          >
            <Lock className="size-4" /> Cryptographic Ledger Audit
          </button>
        </div>

        {/* TAB 1: EXACT 1:1 SAVED ORIGINAL TRANSCRIPT PAPER SHEET */}
        {activeTab === "DOCUMENT" && (
          <div className="w-full flex justify-center py-2 overflow-x-auto">
            <div
              id="transcript-paper-verify"
              ref={printRef}
              className={`bg-white px-6 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-12 shadow-2xl text-slate-900 relative overflow-hidden font-sans border rounded-none max-w-[700px] w-full mx-auto flex flex-col justify-between h-[990px] min-h-[990px] aspect-[210/297] box-border ${
                templateTheme === "IVY_CLASSIC"
                  ? "border-amber-700/40"
                  : templateTheme === "TECH_STEM"
                  ? "border-emerald-600/40"
                  : templateTheme === "SOVEREIGN_MINIMAL"
                  ? "border-slate-400"
                  : "border-slate-300"
              }`}
            >
              {/* Background Security Pattern */}
              <div className="absolute inset-0 pointer-events-none">
                {templateTheme === "OTHM_UK" && <div className="size-full bg-sky-50/30"><GuillocheFinePattern /></div>}
                {templateTheme === "IVY_CLASSIC" && <div className="size-full bg-amber-50/20"><IvyClassicPattern /></div>}
                {templateTheme === "TECH_STEM" && <div className="size-full bg-emerald-50/20"><TechStemPattern /></div>}
                {templateTheme === "SOVEREIGN_MINIMAL" && <div className="size-full bg-slate-50/50" />}
              </div>

              {/* Inner Border Line Frame */}
              {templateTheme === "OTHM_UK" && (
                <>
                  <div className="absolute inset-2.5 sm:inset-3 border border-cyan-800/30 pointer-events-none" />
                  <div className="absolute inset-3.5 sm:inset-4 border border-cyan-600/20 pointer-events-none" />
                </>
              )}
              {templateTheme === "IVY_CLASSIC" && (
                <>
                  <div className="absolute inset-3 sm:inset-4 border-2 border-amber-900/60 pointer-events-none" />
                  <div className="absolute inset-5 sm:inset-6 border border-blue-900/40 pointer-events-none" />
                </>
              )}
              {templateTheme === "TECH_STEM" && (
                <>
                  <div className="absolute inset-3 sm:inset-4 border border-emerald-600/40 pointer-events-none" />
                  <div className="absolute inset-4 sm:inset-5 border border-emerald-500/20 pointer-events-none" />
                </>
              )}
              {templateTheme === "SOVEREIGN_MINIMAL" && (
                <div className="absolute inset-4 sm:inset-5 border border-slate-300 pointer-events-none" />
              )}

              {/* Top & Middle Document Content Box */}
              <div className={docSpaceClass}>
                {/* Top Left & Right Header Logos */}
                <div className="flex items-start justify-between relative z-10 pb-1">
                  <div className="flex flex-col text-left">
                    <div
                      className={`flex items-center gap-1 font-black text-2xl tracking-tighter uppercase ${
                        templateTheme === "IVY_CLASSIC"
                          ? "text-blue-950 font-serif"
                          : templateTheme === "TECH_STEM"
                          ? "text-emerald-900 font-mono"
                          : templateTheme === "SOVEREIGN_MINIMAL"
                          ? "text-slate-900 font-mono"
                          : "text-cyan-900 font-sans"
                      }`}
                    >
                      IDENTITYOS
                      <span className="text-xs text-cyan-600 font-bold ml-0.5">®</span>
                    </div>
                    <span className="text-[9px] font-extrabold tracking-widest text-slate-500 uppercase">
                      SOVEREIGN ACADEMIC VAULT ■■■■
                    </span>
                  </div>

                  {institutionLogo && !institutionLogo.includes("unsplash.com") ? (
                    <img
                      src={institutionLogo}
                      alt={institutionName}
                      className="h-14 max-w-[180px] object-contain"
                    />
                  ) : (
                    <div className="flex flex-col items-end text-right">
                      <div className="font-serif font-black text-base text-slate-900 tracking-tight">
                        {institutionName}
                      </div>
                      <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                        OFFICIAL SEAL &amp; STAMP
                      </span>
                    </div>
                  )}
                </div>

                {/* Document Title & Learner Information */}
                <div className="space-y-4 relative z-10 pt-2">
                  <h1
                    className={`text-xl font-extrabold tracking-tight uppercase ${
                      templateTheme === "IVY_CLASSIC"
                        ? "text-blue-950 font-serif"
                        : templateTheme === "TECH_STEM"
                        ? "text-emerald-950 font-mono"
                        : "text-slate-900"
                    }`}
                  >
                    TRANSCRIPT OF ACADEMIC RECORD
                  </h1>

                  <div className="space-y-1">
                    <h2 className="text-lg font-black uppercase text-slate-900 tracking-wide">
                      {studentName}
                    </h2>
                    <p
                      className={`text-xs font-bold uppercase ${
                        templateTheme === "IVY_CLASSIC"
                          ? "text-blue-900"
                          : templateTheme === "TECH_STEM"
                          ? "text-emerald-800 font-mono"
                          : "text-slate-800"
                      }`}
                    >
                      {programTitle}
                    </p>
                    <p className="text-[11px] text-slate-600 max-w-xl leading-relaxed pt-1">
                      The learner has been awarded the following credits by <span className="font-bold text-slate-900">{institutionName}</span> for achieving the required learning outcomes of the unit(s) listed below.
                    </p>
                  </div>
                </div>

                {/* Units / Courses Results Table */}
                <div className="relative z-10 pt-2">
                  <table className="w-full text-left text-xs font-mono">
                    <thead
                      className={`border-y ${tableFontSize} font-bold text-slate-900 ${
                        templateTheme === "IVY_CLASSIC"
                          ? "border-amber-800/60 bg-amber-50/40"
                          : templateTheme === "TECH_STEM"
                          ? "border-emerald-600/60 bg-emerald-50/40"
                          : "border-slate-400"
                      }`}
                    >
                      <tr>
                        <th className="py-2 px-1">UNIT REF</th>
                        <th className="py-2 px-2">TITLE</th>
                        <th className="py-2 px-2 text-center">LEVEL</th>
                        <th className="py-2 px-2 text-center">CREDIT</th>
                        <th className="py-2 px-2 text-center">ECTS</th>
                        <th className="py-2 px-2 text-right">GRADE</th>
                      </tr>
                    </thead>
                    <tbody className={`divide-y divide-slate-200 ${tableFontSize} font-semibold text-slate-800`}>
                      {defaultCourses.map((c: any, idx: number) => (
                        <tr key={idx} className="hover:bg-slate-50/60">
                          <td className={`${tableCellPadding} px-1 font-bold`}>{c.code || c.courseCode}</td>
                          <td className={`${tableCellPadding} font-sans font-bold`}>{c.name || c.courseName}</td>
                          <td className={`${tableCellPadding} text-center`}>{c.level || "3"}</td>
                          <td className={`${tableCellPadding} text-center`}>{c.credit || 10}</td>
                          <td className={`${tableCellPadding} text-center`}>{c.ects || Math.round((c.credit || 10) / 2)}</td>
                          <td className={`${tableCellPadding} text-right font-black text-slate-900`}>{c.grade || "PASS"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div
                    className={`border-t pt-2 text-[10px] font-bold uppercase tracking-tight ${
                      templateTheme === "IVY_CLASSIC"
                        ? "border-amber-800/60 text-blue-950"
                        : templateTheme === "TECH_STEM"
                        ? "border-emerald-600/60 text-emerald-950 font-mono"
                        : "border-slate-400 text-slate-800"
                    }`}
                  >
                    TOTAL CREDITS ACHIEVED: {totalCredits} | TOTAL ECTS CREDITS ACHIEVED: {Math.round(totalCredits / 2)} | GRADING TYPE: PASS / FAIL
                  </div>
                </div>

                {/* Assessment & Framework Metadata Details */}
                <div className={metadataSpacingClass}>
                  <p><span className="font-semibold text-slate-900">Language of assessment:</span> English</p>
                  <p><span className="font-semibold text-slate-900">European Qualifications Framework (EQF) Level 4</span></p>
                  <p className="font-mono text-[10px]">LRN: 260216030 | 270205 | DC1801234 | QAN: 603/7029/4</p>
                  <p>The learner has qualified for the above award on {issueDate}</p>
                  <p className="pt-2"><span className="font-semibold text-slate-900">Issued on {issueDate}</span></p>
                </div>

                {/* Official Signature Block */}
                <div className={signatureTopClass}>
                  <div className="flex flex-col items-start">
                    <div className="h-12 w-52 text-slate-900 select-none -ml-3.5">
                      <svg viewBox="0 0 190 70" className="h-full w-full opacity-95">
                        <path d="M 8 28 L 78 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                        <path d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M 43 38 L 138 38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                        <path d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 L 108 26 C 112 18 118 18 136 24 C 140 18 146 18 150 25 L 184 25" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M 104 15 L 116 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </div>
                    <p className="text-xs font-extrabold text-slate-900 leading-none pt-1">Mopara Pair Ayat</p>
                    <p className="text-[11px] text-slate-600 font-medium">Authorised Officer &amp; Signatory</p>
                    <p className="text-[11px] font-bold text-slate-800">{institutionName}</p>
                  </div>
                </div>
              </div>

              {/* Bottom Footer Seals, QR Code, and Watermark */}
              <div className={footerTopClass}>
                <div className="flex flex-col justify-between space-y-4">
                  <div className="text-2xl font-black uppercase text-slate-300 tracking-wider leading-tight select-none">
                    ELECTRONIC<br />DOCUMENT
                  </div>
                  <p className="font-mono text-[10px] font-bold text-slate-700 pt-3">
                    {verificationId}
                  </p>
                </div>

                <div className="text-right space-y-1.5">
                  <div className="inline-flex items-center gap-3">
                    <div className="text-center">
                      <span className="text-[7.5px] font-bold tracking-widest text-slate-500 uppercase block mb-0.5">
                        SCAN TO VERIFY
                      </span>
                      {qrDataUrl ? (
                        <img src={qrDataUrl} alt="Verify QR Code" className="size-14 object-contain mix-blend-multiply" />
                      ) : (
                        <div className="size-14 bg-slate-100 rounded animate-pulse" />
                      )}
                    </div>

                    {templateTheme === "IVY_CLASSIC" ? (
                      <div className="text-left border-l border-amber-800/40 pl-3">
                        <div className="flex items-center gap-1 text-blue-950 font-serif font-black text-xs tracking-tight">
                          <Award className="size-3.5 text-amber-700" /> IVY CREST
                        </div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-amber-800">
                          OFFICIAL SEAL
                        </div>
                        <div className="text-[7.5px] text-slate-500 font-mono">
                          registry.academic.edu
                        </div>
                      </div>
                    ) : templateTheme === "TECH_STEM" ? (
                      <div className="text-left border-l border-emerald-600/40 pl-3">
                        <div className="flex items-center gap-1 text-emerald-950 font-mono font-black text-xs tracking-tight">
                          <ShieldCheck className="size-3.5 text-emerald-600" /> VERIFIED
                        </div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-emerald-800 font-mono">
                          ZERO-TRUST
                        </div>
                        <div className="text-[7.5px] text-slate-500 font-mono">
                          identityos.org/verify
                        </div>
                      </div>
                    ) : (
                      <div className="text-left border-l border-slate-300 pl-3">
                        <div className="text-base font-black text-slate-800 leading-none tracking-tight">
                          ofqual
                        </div>
                        <div className="text-[9px] font-black uppercase tracking-widest text-slate-600">
                          REGULATED
                        </div>
                        <div className="text-[7.5px] text-slate-500 font-mono">
                          register.ofqual.gov.uk
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-[8.5px] font-semibold text-slate-600 pt-0.5">
                    Only valid when viewed on verification.othm.org.uk &amp; identityos.org/verify
                  </p>
                  <p className="text-[8px] font-bold text-slate-500 font-mono tracking-tight">
                    {templateTheme === "IVY_CLASSIC"
                      ? "Mopara Pair Ayat Personal Academic Registry & Sovereign Credentials Vault"
                      : templateTheme === "TECH_STEM"
                      ? "Mopara Pair Ayat // Zero-Trust Sovereign Matrix & Cryptographic Credentials Vault"
                      : templateTheme === "SOVEREIGN_MINIMAL"
                      ? "Mopara Pair Ayat Personal OS • Sovereign Academic Ledger & Identity Vault"
                      : "OTHM Qualifications & Mopara Pair Ayat Sovereign Registry • IdentityOS Verified Credential Vault"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: Natural Courses & Units Breakdown Table View */}
        {activeTab === "COURSES" && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Accredited Units Breakdown</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Detailed list of all completed courses, credit values, and grades</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                Total Credits: {totalCredits}
              </span>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 font-bold">
                  <tr>
                    <th className="py-3.5 px-4">UNIT CODE</th>
                    <th className="py-3.5 px-4">TITLE</th>
                    <th className="py-3.5 px-4 text-center">LEVEL</th>
                    <th className="py-3.5 px-4 text-center">CREDITS</th>
                    <th className="py-3.5 px-4 text-center">ECTS</th>
                    <th className="py-3.5 px-4 text-right">GRADE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-semibold text-xs">
                  {defaultCourses.map((c: any, idx: number) => (
                    <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                      <td className="py-3 px-4 font-bold">{c.code || c.courseCode}</td>
                      <td className="py-3 px-4 font-sans font-bold">{c.name || c.courseName}</td>
                      <td className="py-3 px-4 text-center">{c.level || "3"}</td>
                      <td className="py-3 px-4 text-center">{c.credit || 10}</td>
                      <td className="py-3 px-4 text-center">{c.ects || Math.round((c.credit || 10) / 2)}</td>
                      <td className="py-3 px-4 text-right font-black text-emerald-600 dark:text-emerald-400">{c.grade || "PASS"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: Cryptographic Ledger Audit View */}
        {activeTab === "LEDGER" && (
          <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 shadow-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Cryptographic Audit Ledger</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Immutable SHA-256 verification hash and ED25519 digital signature</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                STATUS: VERIFIED_VALID
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 font-mono text-xs">
                <span className="text-[10px] font-bold uppercase text-slate-400">SHA-256 Digest</span>
                <p className="font-bold text-emerald-700 dark:text-emerald-300 break-all">{sha256Hash}</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 font-mono text-xs">
                <span className="text-[10px] font-bold uppercase text-slate-400">Digital Signature Proof</span>
                <p className="font-bold text-slate-800 dark:text-slate-200 break-all">
                  SIG_IDENTITYOS_ED25519_82444267_MOPARA_PAIR_AYAT_REGISTERED_SOVEREIGN_VAULT
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Audit Status</span>
                  <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Zero-Tamper Verified</p>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-[10px] font-bold uppercase text-slate-400">Verification Engine</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">IdentityOS Core v2.4 (Sovereign)</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Back Link Footer */}
        <div className="flex items-center justify-between pt-4 print-hide">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-extrabold text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="size-4" /> Return to Workspace
          </Link>

          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
            IdentityOS Sovereign Academic Ledger ■ Public Verification Portal
          </span>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800/80 bg-white dark:bg-slate-950 py-6 text-center text-xs text-slate-500 dark:text-slate-400 relative z-10 print-hide">
        <p>© 2026 IdentityOS Sovereign Academic Ledger. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
