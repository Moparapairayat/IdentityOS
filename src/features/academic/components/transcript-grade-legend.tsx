"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GradeEntry {
  grade: string;
  label: string;
  points?: string;
  color: string;
  bg: string;
  border: string;
}

interface GradeSystem {
  id: string;
  name: string;
  flag?: string;
  description: string;
  grades: GradeEntry[];
}

// ─── Grade Systems ────────────────────────────────────────────────────────────

const GRADE_SYSTEMS: GradeSystem[] = [
  {
    id: "othm_uk",
    name: "OTHM UK",
    flag: "🇬🇧",
    description: "UK regulated qualifications — Level 3 to 7",
    grades: [
      {
        grade: "D",
        label: "Distinction",
        color: "text-emerald-700 dark:text-emerald-400",
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/20",
      },
      {
        grade: "M",
        label: "Merit",
        color: "text-sky-700 dark:text-sky-400",
        bg: "bg-sky-500/10",
        border: "border-sky-500/20",
      },
      {
        grade: "P",
        label: "Pass",
        color: "text-slate-700 dark:text-slate-300",
        bg: "bg-slate-100 dark:bg-slate-800",
        border: "border-slate-200 dark:border-slate-700",
      },
      {
        grade: "F",
        label: "Fail",
        color: "text-rose-600 dark:text-rose-400",
        bg: "bg-rose-500/10",
        border: "border-rose-500/20",
      },
    ],
  },
  {
    id: "bd_letter",
    name: "Bangladesh Letter",
    flag: "🇧🇩",
    description: "Bangladeshi university standard (HSC, Degree, Honours, Masters)",
    grades: [
      { grade: "A+", label: "Outstanding", points: "4.00", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
      { grade: "A", label: "Excellent", points: "3.75", color: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/8", border: "border-emerald-500/15" },
      { grade: "A-", label: "Very Good", points: "3.50", color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-500/10", border: "border-teal-500/20" },
      { grade: "B+", label: "Good", points: "3.25", color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20" },
      { grade: "B", label: "Satisfactory", points: "3.00", color: "text-sky-500 dark:text-sky-300", bg: "bg-sky-500/8", border: "border-sky-500/15" },
      { grade: "B-", label: "Above Average", points: "2.75", color: "text-blue-500 dark:text-blue-400", bg: "bg-blue-500/8", border: "border-blue-500/15" },
      { grade: "C+", label: "Average", points: "2.50", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
      { grade: "C", label: "Below Average", points: "2.25", color: "text-amber-500 dark:text-amber-300", bg: "bg-amber-500/8", border: "border-amber-500/15" },
      { grade: "D", label: "Pass (Marginal)", points: "2.00", color: "text-orange-500 dark:text-orange-400", bg: "bg-orange-500/8", border: "border-orange-500/15" },
      { grade: "F", label: "Fail", points: "0.00", color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
    ],
  },
  {
    id: "us_gpa",
    name: "US GPA",
    flag: "🇺🇸",
    description: "Standard US 4.0 GPA scale",
    grades: [
      { grade: "A", label: "Excellent (90–100%)", points: "4.0", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
      { grade: "A-", label: "Near Excellent (87–89%)", points: "3.7", color: "text-emerald-600 dark:text-emerald-300", bg: "bg-emerald-500/8", border: "border-emerald-500/15" },
      { grade: "B+", label: "Very Good (83–86%)", points: "3.3", color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20" },
      { grade: "B", label: "Good (80–82%)", points: "3.0", color: "text-sky-500 dark:text-sky-300", bg: "bg-sky-500/8", border: "border-sky-500/15" },
      { grade: "B-", label: "Above Average (77–79%)", points: "2.7", color: "text-blue-500 dark:text-blue-400", bg: "bg-blue-500/8", border: "border-blue-500/15" },
      { grade: "C+", label: "Average (73–76%)", points: "2.3", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
      { grade: "C", label: "Satisfactory (70–72%)", points: "2.0", color: "text-amber-500 dark:text-amber-300", bg: "bg-amber-500/8", border: "border-amber-500/15" },
      { grade: "C-", label: "Minimum (67–69%)", points: "1.7", color: "text-orange-500 dark:text-orange-400", bg: "bg-orange-500/8", border: "border-orange-500/15" },
      { grade: "D", label: "Pass (Marginal, 60–66%)", points: "1.0", color: "text-orange-600 dark:text-orange-300", bg: "bg-orange-500/10", border: "border-orange-500/20" },
      { grade: "F", label: "Fail (< 60%)", points: "0.0", color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
    ],
  },
  {
    id: "percentage",
    name: "Percentage",
    flag: "📊",
    description: "Numeric percentage-based grading (common in South Asian institutions)",
    grades: [
      { grade: "80–100%", label: "Distinction / First Class", color: "text-emerald-700 dark:text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
      { grade: "65–79%", label: "Upper Second Class (Merit)", color: "text-sky-600 dark:text-sky-400", bg: "bg-sky-500/10", border: "border-sky-500/20" },
      { grade: "50–64%", label: "Second Class (Pass)", color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" },
      { grade: "40–49%", label: "Third Class (Marginal Pass)", color: "text-orange-500 dark:text-orange-400", bg: "bg-orange-500/8", border: "border-orange-500/15" },
      { grade: "< 40%", label: "Fail", color: "text-rose-600 dark:text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20" },
    ],
  },
];

// ─── Props ─────────────────────────────────────────────────────────────────────

interface TranscriptGradeLegendProps {
  /** Pre-select a specific grade system. If not provided, shows all tabs. */
  defaultSystem?: "othm_uk" | "bd_letter" | "us_gpa" | "percentage";
  /** Compact mode — only show selected system, no tabs */
  compact?: boolean;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function TranscriptGradeLegend({
  defaultSystem = "othm_uk",
  compact = false,
}: TranscriptGradeLegendProps) {
  type GradeSystemId = "othm_uk" | "bd_letter" | "us_gpa" | "percentage";
  const [activeId, setActiveId] = useState<GradeSystemId>(defaultSystem);
  const [isOpen, setIsOpen] = useState(!compact);

  const activeSystem = GRADE_SYSTEMS.find((s) => s.id === activeId) ?? GRADE_SYSTEMS[0];

  return (
    <div className="rounded-2xl border border-border/80 bg-card shadow-sm overflow-hidden">
      {/* Header */}
      <button
        type="button"
        onClick={() => setIsOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-900/60 hover:bg-slate-100 dark:hover:bg-slate-800/50 transition-colors text-left"
      >
        <div className="flex items-center gap-2">
          <Info className="size-4 text-primary shrink-0" />
          <span className="text-xs font-extrabold uppercase tracking-wider text-foreground">
            Grade Legend
          </span>
          <span className="text-[10px] text-muted-foreground font-normal">
            — {activeSystem.flag} {activeSystem.name}
          </span>
        </div>
        {isOpen ? (
          <ChevronUp className="size-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="size-4 text-muted-foreground shrink-0" />
        )}
      </button>

      {isOpen && (
        <div className="p-4 space-y-3">
          {/* System Tabs */}
          {!compact && (
            <div className="flex flex-wrap gap-1.5">
              {GRADE_SYSTEMS.map((sys) => (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => setActiveId(sys.id as GradeSystemId)}
                  className={`px-3 py-1 rounded-xl text-[11px] font-bold transition-all border ${
                    activeId === sys.id
                      ? "bg-primary text-primary-foreground border-primary shadow-sm"
                      : "bg-transparent border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {sys.flag} {sys.name}
                </button>
              ))}
            </div>
          )}

          {/* Description */}
          <p className="text-[11px] text-muted-foreground">{activeSystem.description}</p>

          {/* Grade Pills Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {activeSystem.grades.map((entry) => (
              <div
                key={entry.grade}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl border ${entry.bg} ${entry.border}`}
              >
                <span
                  className={`font-extrabold text-sm w-12 shrink-0 text-center ${entry.color}`}
                >
                  {entry.grade}
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-semibold text-foreground leading-tight truncate">
                    {entry.label}
                  </span>
                  {entry.points && (
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {entry.points} pts
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
