"use client";

import {
  Archive,
  BarChart3,
  Brain,
  Grid,
  History,
  List,
  RotateCcw,
  Search,
} from "lucide-react";

export type CertificateViewType = "grid" | "table" | "timeline" | "analytics" | "intelligence";

interface CertificateFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  issuer: string;
  onIssuerChange: (value: string) => void;
  level: string;
  onLevelChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  verificationStatus: string;
  onVerificationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: CertificateViewType;
  onViewChange: (view: CertificateViewType) => void;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS = [
  { value: "ALL", label: "All Categories" },
  { value: "PROFESSIONAL", label: "Professional Certification" },
  { value: "COURSE", label: "Course Certificate" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "TRAINING", label: "Training Program" },
  { value: "BOOTCAMP", label: "Bootcamp Certificate" },
  { value: "COMPETITION", label: "Competition / Contest" },
  { value: "HACKATHON", label: "Hackathon Award" },
  { value: "SEMINAR", label: "Seminar Certificate" },
  { value: "WEBINAR", label: "Webinar Certificate" },
  { value: "LICENSE", label: "Professional License" },
  { value: "CUSTOM", label: "Custom Certificate" },
];

const ISSUER_OPTIONS = [
  { value: "ALL", label: "All Issuers" },
  { value: "Google", label: "Google" },
  { value: "Microsoft", label: "Microsoft" },
  { value: "AWS", label: "Amazon Web Services (AWS)" },
  { value: "Cisco", label: "Cisco" },
  { value: "IBM", label: "IBM" },
  { value: "Oracle", label: "Oracle" },
  { value: "Meta", label: "Meta" },
  { value: "Coursera", label: "Coursera" },
  { value: "edX", label: "edX" },
  { value: "Udemy", label: "Udemy" },
  { value: "DataCamp", label: "DataCamp" },
  { value: "LinkedIn Learning", label: "LinkedIn Learning" },
];

const LEVEL_OPTIONS = [
  { value: "ALL", label: "All Levels" },
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
];

const STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "ACTIVE", label: "Active / Valid" },
  { value: "EXPIRED", label: "Expired" },
  { value: "REVOKED", label: "Revoked" },
  { value: "PENDING", label: "Pending" },
];

const VERIFICATION_OPTIONS = [
  { value: "ALL", label: "All Verifications" },
  { value: "VERIFIED", label: "Verified Credentials" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "UNVERIFIED", label: "Unverified" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "issuer", label: "Issuer Name" },
  { value: "title", label: "Title (A-Z)" },
];

export function CertificateFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  issuer,
  onIssuerChange,
  level,
  onLevelChange,
  status,
  onStatusChange,
  verificationStatus,
  onVerificationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: CertificateFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    category !== "ALL" ||
    issuer !== "ALL" ||
    level !== "ALL" ||
    status !== "ALL" ||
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
            placeholder="Search by title, issuer, credential ID, skills, tags..."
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
            <Grid className="size-3.5" /> Grid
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
            onClick={() => onViewChange("timeline")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "timeline"
                ? "bg-card text-teal-600 dark:text-teal-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <History className="size-3.5" /> Timeline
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

          <button
            onClick={() => onViewChange("intelligence")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "intelligence"
                ? "bg-card text-purple-600 dark:text-purple-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Brain className="size-3.5" /> Intelligence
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

          {/* Issuer Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={issuer}
              onChange={(e) => onIssuerChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {ISSUER_OPTIONS.map((opt) => (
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

          {/* Status Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {STATUS_OPTIONS.map((opt) => (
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
            {isArchived ? "Archived Certs" : "Active Catalog"}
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
