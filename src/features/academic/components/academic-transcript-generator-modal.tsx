"use client";

import { useRef, useState, useEffect } from "react";
import { createPortal } from "react-dom";
import {
  Printer,
  Download,
  FileBadge,
  X,
  ShieldCheck,
  Award,
  Palette,
  ChevronDown,
  Check,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

interface AcademicTranscriptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

type TemplateTheme = "OTHM_UK" | "IVY_CLASSIC" | "TECH_STEM" | "SOVEREIGN_MINIMAL";

// OTHM UK Security Pattern
const GuillocheFinePattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-25" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="guilloche-fine" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 0,10 Q 5,0 10,10 Q 15,20 20,10 Q 15,0 10,10 Q 5,20 0,10 Z" fill="none" stroke="#0284c7" strokeWidth="0.4" />
        <circle cx="10" cy="10" r="5" fill="none" stroke="#0369a1" strokeWidth="0.3" strokeDasharray="1 1" />
        <path d="M 10,0 L 10,20 M 0,10 L 20,10" fill="none" stroke="#38bdf8" strokeWidth="0.25" opacity="0.6" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#guilloche-fine)" />
  </svg>
);

// Ivy Classic Filigree Royal Pattern
const IvyClassicPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="ivy-classic" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 14,0 L 28,14 L 14,28 L 0,14 Z" fill="none" stroke="#1e3a8a" strokeWidth="0.5" />
        <circle cx="14" cy="14" r="7" fill="none" stroke="#b45309" strokeWidth="0.35" />
        <path d="M 0,0 L 28,28 M 28,0 L 0,28" fill="none" stroke="#1d4ed8" strokeWidth="0.2" opacity="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#ivy-classic)" />
  </svg>
);

// Silicon Valley Tech STEM Cyber Grid Pattern
const TechStemPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-20" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="tech-stem" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="none" stroke="#059669" strokeWidth="0.3" />
        <circle cx="8" cy="8" r="2" fill="none" stroke="#10b981" strokeWidth="0.4" />
        <path d="M 8,0 L 8,16 M 0,8 L 16,8" fill="none" stroke="#34d399" strokeWidth="0.2" opacity="0.4" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#tech-stem)" />
  </svg>
);

export function AcademicTranscriptGeneratorModal({
  isOpen,
  onClose,
  record,
}: AcademicTranscriptGeneratorModalProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const [activeTemplate, setActiveTemplate] = useState<TemplateTheme>("OTHM_UK");
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [dropdownCoords, setDropdownCoords] = useState({ top: 0, left: 0 });

  // Close on outside click
  useEffect(() => {
    if (!themeDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const trigger = triggerRef.current;
      const panel = document.getElementById("theme-dropdown-portal");
      if (trigger && !trigger.contains(target) && panel && !panel.contains(target)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [themeDropdownOpen]);

  const openDropdown = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownCoords({ top: rect.bottom + 8, left: rect.left });
    }
    setThemeDropdownOpen((p) => !p);
  };

  // Inject A4 print styles on mount
  useEffect(() => {
    const style = document.createElement("style");
    style.id = "transcript-print-style";
    style.innerHTML = `
      @media print {
        body, body * { visibility: hidden !important; }
        #transcript-paper, #transcript-paper * { visibility: visible !important; }
        #transcript-paper {
          position: fixed !important;
          top: 0 !important;
          left: 0 !important;
          width: 210mm !important;
          min-height: 297mm !important;
          padding: 16mm !important;
          margin: 0 !important;
          box-shadow: none !important;
          border: none !important;
          border-radius: 0 !important;
          background: white !important;
          overflow: visible !important;
        }
        .print-hide { visibility: hidden !important; }
        @page { size: A4 portrait; margin: 0; }
      }
    `;
    document.head.appendChild(style);
    return () => { document.getElementById("transcript-print-style")?.remove(); };
  }, []);

  const THEMES: { key: TemplateTheme; label: string; accent: string }[] = [
    { key: "OTHM_UK", label: "🇬🇧 OTHM UK Security", accent: "text-emerald-600" },
    { key: "IVY_CLASSIC", label: "🏛️ Ivy Classic Crest", accent: "text-amber-600" },
    { key: "TECH_STEM", label: "⚡ Tech STEM Matrix", accent: "text-sky-600" },
    { key: "SOVEREIGN_MINIMAL", label: "🛡️ Identity Minimal", accent: "text-slate-600" },
  ];

  const activeTheme = THEMES.find((t) => t.key === activeTemplate)!;

  if (!record) return null;

  const verificationId = `ID-TRANSCRIPT-${record.id.substring(0, 8).toUpperCase()}`;
  const serialNumber = `82444267-01-BZGC`;
  const rawDate = record.endDate || record.startDate || record.updatedAt || record.createdAt || "2026-01-01";
  const issueDate = new Date(rawDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const studentName = (record.studentName || record.ownerName || "MOPARA PAIR AYAT").toUpperCase();
  const programTitle = (record.program || "OTHM LEVEL 3 FOUNDATION DIPLOMA IN INFORMATION TECHNOLOGY").toUpperCase();
  const institutionName = (record.institution || "BITHM COLLEGE OF PROFESSIONALS").toUpperCase();
  const issuingAuthority = (record.issuingAuthority || "IdentityOS Registrar & Head").toUpperCase();
  const signatoryName = record.signature || studentName;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = () => {
    window.print();
  };

  const baseUrl = typeof window !== "undefined"
    ? window.location.origin
    : (process.env.NEXT_PUBLIC_APP_URL || "https://identityos.org");
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`${baseUrl}/access/${verificationId}`)}`;

  // Process courses/units list
  const allCourses = record.semesters && record.semesters.length > 0
    ? record.semesters.flatMap((s: any) =>
        (s.courses || []).map((c: any) => ({
          courseCode: c.courseCode || "L/618/6090",
          courseName: c.courseName || "COMPUTER SYSTEMS",
          level: "3",
          credit: c.credit || 10,
          ects: 5,
          grade: c.grade || "PASS",
        }))
      )
    : [
        { courseCode: "L/618/6090", courseName: "COMPUTER SYSTEMS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "Y/618/6092", courseName: "NETWORKS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "M/618/6096", courseName: "MOBILE COMMUNICATIONS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "T/618/6097", courseName: "CYBER SECURITY", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "R/618/6091", courseName: "CODING AND WEBSITE DEVELOPMENT", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "A/618/6098", courseName: "SOCIAL MEDIA FOR BUSINESS", level: "3", credit: 10, ects: 5, grade: "PASS" },
      ];

  const totalCredits = record.credits || allCourses.reduce((acc: number, c: any) => acc + (c.credit || 10), 0);

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent id="transcript-print-root" className="max-w-4xl max-h-[96vh] overflow-y-auto rounded-3xl border-none bg-transparent p-2 sm:p-4 shadow-none space-y-3">
        {/* Floating Top Control Action Bar — hidden on print */}
        <div className="print-hide flex items-center justify-between gap-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800/80 px-4 py-2 rounded-full shadow-2xl">
          {/* Left Title Badge */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FileBadge className="size-4" />
            </div>
            <span className="text-xs font-black tracking-tight text-slate-900 dark:text-slate-100 hidden sm:inline">
              Academic Transcript
            </span>
          </div>

          {/* Center Dropdown Template Switcher — Portal rendered to escape overflow stacking context */}
          <div className="relative">
            <button
              ref={triggerRef}
              onClick={openDropdown}
              className="flex h-8 items-center gap-1.5 px-3 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 cursor-pointer shadow-2xs transition-all"
            >
              <Palette className="size-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{activeTheme.label}</span>
              <ChevronDown className={`size-3 text-slate-400 transition-transform duration-200 ${themeDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {themeDropdownOpen && typeof window !== "undefined" && createPortal(
              <div
                id="theme-dropdown-portal"
                style={{ top: dropdownCoords.top, left: dropdownCoords.left }}
                className="fixed z-[99999] min-w-[220px] rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-white dark:bg-slate-900 shadow-2xl p-1.5 animate-in fade-in-0 zoom-in-95 duration-150"
              >
                {THEMES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => { setActiveTemplate(t.key); setThemeDropdownOpen(false); }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-bold text-left whitespace-nowrap transition-colors cursor-pointer ${
                      activeTemplate === t.key
                        ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                    }`}
                  >
                    <span>{t.label}</span>
                    {activeTemplate === t.key && <Check className="size-3.5 text-emerald-500" />}
                  </button>
                ))}
              </div>,
              document.body
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadPdf}
              className="h-8 px-3 rounded-full text-xs font-bold gap-1.5 border-slate-200 dark:border-slate-700 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
            >
              <Download className="size-3.5" /> <span className="hidden sm:inline">Save PDF</span>
            </Button>
            <Button
              size="sm"
              onClick={handlePrint}
              className="h-8 px-3.5 rounded-full text-xs font-bold gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
            >
              <Printer className="size-3.5" /> <span className="hidden sm:inline">Print</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="size-8 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Printable Paper Sheet */}
        <div
          id="transcript-paper"
          ref={printRef}
          className={`bg-white p-6 sm:p-8 shadow-2xl text-slate-900 relative overflow-hidden print:p-0 print:border-none print:shadow-none font-sans border rounded-none max-w-[794px] w-full mx-auto flex flex-col ${
            activeTemplate === "IVY_CLASSIC"
              ? "border-amber-700/40"
              : activeTemplate === "TECH_STEM"
              ? "border-emerald-600/40"
              : activeTemplate === "SOVEREIGN_MINIMAL"
              ? "border-slate-400"
              : "border-slate-300"
          }`}
        >
          {/* Background Security Pattern per Active Template */}
          <div className="absolute inset-0 pointer-events-none">
            {activeTemplate === "OTHM_UK" && <div className="size-full bg-sky-50/30"><GuillocheFinePattern /></div>}
            {activeTemplate === "IVY_CLASSIC" && <div className="size-full bg-amber-50/20"><IvyClassicPattern /></div>}
            {activeTemplate === "TECH_STEM" && <div className="size-full bg-emerald-50/20"><TechStemPattern /></div>}
            {activeTemplate === "SOVEREIGN_MINIMAL" && <div className="size-full bg-slate-50/50" />}
          </div>

          {/* Inner Border Line Frame per Active Template */}
          {activeTemplate === "OTHM_UK" && (
            <>
              <div className="absolute inset-3 sm:inset-4 border border-cyan-800/30 pointer-events-none" />
              <div className="absolute inset-4 sm:inset-5 border border-cyan-600/20 pointer-events-none" />
            </>
          )}
          {activeTemplate === "IVY_CLASSIC" && (
            <>
              <div className="absolute inset-3 sm:inset-4 border-2 border-amber-900/60 pointer-events-none" />
              <div className="absolute inset-5 sm:inset-6 border border-blue-900/40 pointer-events-none" />
            </>
          )}
          {activeTemplate === "TECH_STEM" && (
            <>
              <div className="absolute inset-3 sm:inset-4 border border-emerald-600/40 pointer-events-none" />
              <div className="absolute inset-4 sm:inset-5 border border-emerald-500/20 pointer-events-none" />
            </>
          )}
          {activeTemplate === "SOVEREIGN_MINIMAL" && (
            <div className="absolute inset-4 sm:inset-5 border border-slate-300 pointer-events-none" />
          )}

          {/* Document Content Box */}
          <div className="relative z-10 space-y-6">
            {/* Top Right Institution Logo Banner */}
            <div className="flex justify-end relative z-10 pb-2">
              {record.institutionLogo && !record.institutionLogo.includes("unsplash.com") ? (
                <img
                  src={record.institutionLogo}
                  alt={record.institution}
                  className="h-14 max-w-[200px] object-contain"
                />
              ) : (
                <div className="flex flex-col items-end text-right">
                  <div className={`flex items-center gap-1 font-black text-2xl tracking-tighter uppercase ${
                    activeTemplate === "IVY_CLASSIC"
                      ? "text-blue-950 font-serif"
                      : activeTemplate === "TECH_STEM"
                      ? "text-emerald-900 font-mono"
                      : "text-cyan-800"
                  }`}>
                    {activeTemplate === "IVY_CLASSIC" ? institutionName.split(" ")[0] : "othm"}
                    <span className="text-xs text-amber-600 font-bold ml-0.5">®</span>
                  </div>
                  <span className="text-[9px] font-extrabold tracking-widest text-slate-500 uppercase">
                    qualifications ■■■■
                  </span>
                </div>
              )}
            </div>

            {/* Document Title & Learner Information Starting Below Logo */}
            <div className="space-y-4 relative z-10 pt-2">
              <h1 className={`text-xl font-extrabold tracking-tight uppercase ${
                activeTemplate === "IVY_CLASSIC"
                  ? "text-blue-950 font-serif"
                  : activeTemplate === "TECH_STEM"
                  ? "text-emerald-950 font-mono"
                  : "text-slate-900"
              }`}>
                TRANSCRIPT OF ACADEMIC RECORD
              </h1>

              <div className="space-y-1">
                <h2 className="text-lg font-black uppercase text-slate-900 tracking-wide">
                  {studentName}
                </h2>
                <p className={`text-xs font-bold uppercase ${
                  activeTemplate === "IVY_CLASSIC"
                    ? "text-blue-900"
                    : activeTemplate === "TECH_STEM"
                    ? "text-emerald-800 font-mono"
                    : "text-slate-800"
                }`}>
                  {programTitle}
                </p>
                <p className="text-[11px] text-slate-600 max-w-xl leading-relaxed pt-1">
                  The learner has been awarded the following credits for achieving the required learning outcomes of the unit(s) listed
                </p>
                <p className="text-xs font-black uppercase text-slate-900 pt-2">
                  {institutionName}
                </p>
              </div>
            </div>

            {/* Units / Courses Results Table */}
            <div className="relative z-10 pt-2">
              <table className="w-full text-left text-xs font-mono">
                <thead className={`border-y text-[11px] font-bold text-slate-900 ${
                  activeTemplate === "IVY_CLASSIC"
                    ? "border-amber-800/60 bg-amber-50/40"
                    : activeTemplate === "TECH_STEM"
                    ? "border-emerald-600/60 bg-emerald-50/40"
                    : "border-slate-400"
                }`}>
                  <tr>
                    <th className="py-2 px-1">UNIT REF</th>
                    <th className="py-2 px-2">TITLE</th>
                    <th className="py-2 px-2 text-center">LEVEL</th>
                    <th className="py-2 px-2 text-center">CREDIT</th>
                    <th className="py-2 px-2 text-center">ECTS</th>
                    <th className="py-2 px-2 text-right">GRADE</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-[11px] font-semibold text-slate-800">
                  {allCourses.map((c: any, idx: number) => (
                    <tr key={idx} className="hover:bg-slate-50/60">
                      <td className="py-1.5 px-1 font-bold">{c.courseCode}</td>
                      <td className="py-1.5 px-2 font-sans font-bold">{c.courseName}</td>
                      <td className="py-1.5 px-2 text-center">{c.level}</td>
                      <td className="py-1.5 px-2 text-center">{c.credit}</td>
                      <td className="py-1.5 px-2 text-center">{c.ects}</td>
                      <td className="py-1.5 px-2 text-right font-black text-slate-900">{c.grade}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className={`border-t pt-2 text-[10px] font-bold uppercase tracking-tight ${
                activeTemplate === "IVY_CLASSIC"
                  ? "border-amber-800/60 text-blue-950"
                  : activeTemplate === "TECH_STEM"
                  ? "border-emerald-600/60 text-emerald-950 font-mono"
                  : "border-slate-400 text-slate-800"
              }`}>
                TOTAL CREDITS ACHIEVED: {totalCredits} | TOTAL ECTS CREDITS ACHIEVED: {Math.round(totalCredits / 2)} | GRADING TYPE: PASS / FAIL
              </div>
            </div>

            {/* Assessment & Framework Metadata Details */}
            <div className="relative z-10 space-y-1 text-[11px] text-slate-700 font-medium pt-2">
              <p><span className="font-semibold text-slate-900">Language of assessment:</span> {record.language || "English"}</p>
              <p><span className="font-semibold text-slate-900">European Qualifications Framework (EQF) Level 4</span></p>
              <p className="font-mono text-[10px]">LRN: 260216030 | 270205 | DC1801234 | QAN: 603/7029/4</p>
              <p>The learner has qualified for the above award on {issueDate}</p>
              <p className="pt-2"><span className="font-semibold text-slate-900">Issued on {issueDate}</span></p>
            </div>

            {/* Official Signature Block */}
            <div className="relative z-10 pt-4 space-y-1">
              <div className="flex flex-col">
                {/* Authentic Sovereign Ink Signature Vector SVG (Matches ID Card) */}
                <div className="h-12 w-52 text-slate-900 select-none">
                  <svg viewBox="0 0 190 70" className="w-44 h-12 text-slate-900 opacity-95">
                    <path d="M 8 28 L 78 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                    <path d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M 43 38 L 138 38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 L 108 26 C 112 18 118 18 136 24 C 140 18 146 18 150 25 L 184 25" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M 104 15 L 116 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                <p className="text-xs font-extrabold text-slate-900 leading-none pt-1">{studentName}</p>
                <p className="text-[11px] text-slate-600 font-medium">Author Signature &amp; Seal</p>
                <p className="text-[11px] font-bold text-slate-800">{issuingAuthority}</p>
              </div>
            </div>

            {/* Footer Seals, QR Code, and Watermark per Active Template */}
            <div className="relative z-10 pt-8 border-t border-slate-200 flex items-end justify-between">
              {/* Left Watermark Text & Serial */}
              <div className="space-y-2">
                <div className="text-xl font-black uppercase text-slate-300 tracking-wider leading-none select-none">
                  ELECTRONIC<br />DOCUMENT
                </div>
                <p className="font-mono text-[10px] font-bold text-slate-600">
                  {serialNumber}
                </p>
              </div>

              {/* Right QR Code & Regulator / Crest Seal */}
              <div className="text-right space-y-2">
                <div className="inline-flex items-center gap-3">
                  {/* QR Code */}
                  <div className="text-center">
                    <span className="text-[8px] font-bold tracking-widest text-slate-500 uppercase block mb-1">
                      SCAN TO VERIFY
                    </span>
                    <img src={qrUrl} alt="Verify QR Code" className="size-16 object-contain mix-blend-multiply" />
                  </div>

                  {/* Regulator / Crest Seal Badge per Active Template */}
                  {activeTemplate === "IVY_CLASSIC" ? (
                    <div className="text-left border-l border-amber-800/40 pl-3">
                      <div className="flex items-center gap-1 text-blue-950 font-serif font-black text-sm tracking-tight">
                        <Award className="size-4 text-amber-700" /> IVY CREST
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-amber-800">
                        OFFICIAL SEAL
                      </div>
                      <div className="text-[8px] text-slate-500 font-mono">
                        registry.academic.edu
                      </div>
                    </div>
                  ) : activeTemplate === "TECH_STEM" ? (
                    <div className="text-left border-l border-emerald-600/40 pl-3">
                      <div className="flex items-center gap-1 text-emerald-950 font-mono font-black text-sm tracking-tight">
                        <ShieldCheck className="size-4 text-emerald-600" /> VERIFIED
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-emerald-800 font-mono">
                        ZERO-TRUST
                      </div>
                      <div className="text-[8px] text-slate-500 font-mono">
                        identityos.org/verify
                      </div>
                    </div>
                  ) : (
                    <div className="text-left border-l border-slate-300 pl-3">
                      <div className="text-lg font-black text-slate-800 leading-none tracking-tight">
                        ofqual
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-slate-600">
                        REGULATED
                      </div>
                      <div className="text-[8px] text-slate-500 font-mono">
                        register.ofqual.gov.uk
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[9px] font-semibold text-slate-500 pt-1">
                  Only valid when viewed on verification.othm.org.uk
                </p>
                <p className="text-[8px] text-slate-400 font-mono">
                  OTHM Qualifications is a company limited by guarantee, registered in England & Wales. Company No. 04930176
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
