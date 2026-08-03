"use client";

import {
  Archive,
  BarChart3,
  Brain,
  Grid,
  LockKeyhole,
  RotateCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type VaultViewType = "grid" | "analytics" | "intelligence" | "audit";

interface VaultFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  securityLevel: string;
  onSecurityLevelChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: VaultViewType;
  onViewChange: (view: VaultViewType) => void;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS = [
  { label: "All Categories", value: "" },
  { label: "Identity", value: "IDENTITY" },
  { label: "Passport", value: "PASSPORT" },
  { label: "National ID", value: "NATIONAL_ID" },
  { label: "Driving License", value: "DRIVING_LICENSE" },
  { label: "Education", value: "EDUCATION" },
  { label: "Financial", value: "FINANCIAL" },
  { label: "Medical", value: "MEDICAL" },
  { label: "Professional", value: "PROFESSIONAL" },
  { label: "Legal", value: "LEGAL" },
  { label: "Technical", value: "TECHNICAL" },
  { label: "Custom", value: "CUSTOM" },
];

const SECURITY_OPTIONS = [
  { label: "All Security Levels", value: "" },
  { label: "Public", value: "PUBLIC" },
  { label: "Internal", value: "INTERNAL" },
  { label: "Confidential", value: "CONFIDENTIAL" },
  { label: "Secret", value: "SECRET" },
  { label: "Top Secret", value: "TOP_SECRET" },
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Name (A-Z)", value: "name" },
  { label: "Expiry Date", value: "expiry" },
  { label: "File Size", value: "size" },
];

export function VaultFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  securityLevel,
  onSecurityLevelChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: VaultFiltersProps) {
  const hasActiveFilters = Boolean(search || category || securityLevel || sortBy !== "newest");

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
            placeholder="Search documents by name, issuer, tags..."
            className="w-full h-9 pl-9 pr-4 text-xs rounded-xl border border-border/70 bg-card hover:border-border focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500/50 transition-all shadow-2xs text-foreground placeholder:text-muted-foreground/60"
          />
        </div>

        {/* View Mode Segmented Control */}
        <div className="flex items-center gap-0.5 rounded-xl bg-muted/40 p-1 border border-border/40 shrink-0">
          <button
            onClick={() => onViewChange("grid")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === "grid"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Grid className="size-3.5" /> Documents
          </button>

          <button
            onClick={() => onViewChange("analytics")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === "analytics"
                ? "bg-card text-indigo-600 dark:text-indigo-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <BarChart3 className="size-3.5" /> Analytics
          </button>

          <button
            onClick={() => onViewChange("intelligence")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === "intelligence"
                ? "bg-card text-purple-600 dark:text-purple-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Brain className="size-3.5" /> AI Insights
          </button>

          <button
            onClick={() => onViewChange("audit")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all ${
              activeView === "audit"
                ? "bg-card text-teal-600 dark:text-teal-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShieldCheck className="size-3.5" /> Security Audit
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

          {/* Security Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={securityLevel}
              onChange={(e) => onSecurityLevelChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {SECURITY_OPTIONS.map((opt) => (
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
            {isArchived ? "Archived Vault" : "Active Vault"}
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
