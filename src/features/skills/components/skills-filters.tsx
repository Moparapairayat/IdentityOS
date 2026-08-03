"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Brain,
  FileCheck,
  Grid,
  History,
  List,
  Network,
  RotateCcw,
  Search,
} from "lucide-react";

export type SkillViewType =
  | "grid"
  | "table"
  | "evidence"
  | "graph"
  | "timeline"
  | "analytics"
  | "ai"
  | "intelligence";

interface SkillsFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  level: string;
  onLevelChange: (value: string) => void;
  verificationStatus: string;
  onVerificationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: SkillViewType;
  onViewChange: (view: SkillViewType) => void;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS = [
  { value: "ALL", label: "All Skill Categories" },
  { value: "PROGRAMMING", label: "Programming Languages" },
  { value: "FRAMEWORKS", label: "Frameworks & Engines" },
  { value: "DATABASES", label: "Databases & Storage" },
  { value: "CLOUD", label: "Cloud Platforms" },
  { value: "DEVOPS", label: "DevOps & Infrastructure" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
];

const LEVEL_OPTIONS = [
  { value: "ALL", label: "All Proficiency Levels" },
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
  { value: "MASTER", label: "Master" },
];

const VERIFICATION_OPTIONS = [
  { value: "ALL", label: "All Verifications" },
  { value: "VERIFIED", label: "Evidence-Backed Verified" },
  { value: "PENDING", label: "Pending Proofs" },
  { value: "UNVERIFIED", label: "Self-Assessed" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "name", label: "Skill Name (A-Z)" },
  { value: "confidence", label: "Highest Confidence" },
];

export function SkillsFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  level,
  onLevelChange,
  verificationStatus,
  onVerificationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: SkillsFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    category !== "ALL" ||
    level !== "ALL" ||
    verificationStatus !== "ALL" ||
    isArchived;

  return (
    <div className="flex flex-col gap-2.5">
      {/* Primary Toolbar Row */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Natural Search Input */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search skills by name, framework, keywords, evidence..."
            className="w-full h-9 pl-9 pr-4 text-xs rounded-xl border border-border/70 bg-card hover:border-border focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50 transition-all shadow-2xs text-foreground placeholder:text-muted-foreground/60"
          />
        </div>

        {/* View Mode Segmented Control */}
        <div className="flex flex-wrap items-center gap-0.5 rounded-xl bg-muted/40 p-1 border border-border/40 shrink-0">
          <button
            onClick={() => onViewChange("grid")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "grid"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Grid className="size-3.5" /> All Skills
          </button>

          <button
            onClick={() => onViewChange("evidence")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "evidence"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <FileCheck className="size-3.5" /> Evidence Center
          </button>

          <button
            onClick={() => onViewChange("graph")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "graph"
                ? "bg-card text-teal-600 dark:text-teal-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Network className="size-3.5" /> Skill Graph
          </button>

          <button
            onClick={() => onViewChange("table")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "table"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <List className="size-3.5" /> Table
          </button>

          <button
            onClick={() => onViewChange("analytics")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "analytics"
                ? "bg-card text-indigo-600 dark:text-indigo-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BarChart3 className="size-3.5" /> Analytics
          </button>
        </div>
      </div>

      {/* Secondary Natural Filter Pills Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {/* Category Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={category}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>

          {/* Level Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={level}
              onChange={(e) => onLevelChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {LEVEL_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>

          {/* Verification Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={verificationStatus}
              onChange={(e) => onVerificationStatusChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {VERIFICATION_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>

          {/* Sort Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>
        </div>

        {/* Action Toggle Pills */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onIsArchivedChange(!isArchived)}
            className={`h-8 px-3 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all shadow-2xs cursor-pointer ${
              isArchived
                ? "bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400"
                : "bg-card border-border/60 text-foreground hover:bg-muted/30"
            }`}
          >
            <Archive className="size-3.5" />
            {isArchived ? "Archived Skills" : "Active Skill Matrix"}
          </button>

          {hasActiveFilters && (
            <button
              onClick={onResetFilters}
              className="h-8 px-2.5 rounded-xl border border-border/50 bg-card text-muted-foreground hover:text-foreground text-xs font-medium flex items-center gap-1 transition-all shadow-2xs cursor-pointer"
            >
              <RotateCcw className="size-3.5" /> Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
