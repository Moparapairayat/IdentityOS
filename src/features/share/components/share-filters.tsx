"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Grid,
  Package,
  QrCode,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";

export type ShareViewType =
  | "grid"
  | "package"
  | "qr"
  | "logs"
  | "analytics"
  | "ai";

interface ShareFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  recipientType: string;
  onRecipientTypeChange: (value: string) => void;
  permissionType: string;
  onPermissionTypeChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: ShareViewType;
  onViewChange: (view: ShareViewType) => void;
  onResetFilters: () => void;
}

const RECIPIENT_OPTIONS = [
  { value: "ALL", label: "All Recipient Types" },
  { value: "EMPLOYER", label: "Employer / Company" },
  { value: "UNIVERSITY", label: "University Admissions" },
  { value: "SCHOLARSHIP_COMMITTEE", label: "Scholarship Committee" },
  { value: "RECRUITER", label: "Headhunter / Recruiter" },
  { value: "RESEARCH_SUPERVISOR", label: "Research Supervisor" },
  { value: "GOVERNMENT", label: "Government Authority" },
  { value: "IMMIGRATION", label: "Immigration Officer" },
  { value: "CLIENT", label: "Freelance Client" },
];

const PERMISSION_OPTIONS = [
  { value: "ALL", label: "All Permission Types" },
  { value: "VIEW_ONLY", label: "View Only" },
  { value: "DOWNLOAD", label: "Download Permitted" },
  { value: "WATERMARKED_VIEW", label: "Watermarked View" },
  { value: "PASSWORD_PROTECTED", label: "Password Protected" },
  { value: "TEMPORARY_ACCESS", label: "Temporary Access" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest Links First" },
  { value: "views", label: "Most Viewed Links" },
  { value: "title", label: "Title (A-Z)" },
  { value: "oldest", label: "Oldest Links First" },
];

export function ShareFilters({
  search,
  onSearchChange,
  recipientType,
  onRecipientTypeChange,
  permissionType,
  onPermissionTypeChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: ShareFiltersProps) {
  const hasActiveFilters =
    search !== "" || recipientType !== "ALL" || permissionType !== "ALL" || isArchived;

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
            placeholder="Search share links by title, target recipient, token, slug..."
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
            <Grid className="size-3.5" /> Share Links
          </button>

          <button
            onClick={() => onViewChange("package")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "package"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Package className="size-3.5" /> Package Builder
          </button>

          <button
            onClick={() => onViewChange("qr")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "qr"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <QrCode className="size-3.5" /> QR Center
          </button>

          <button
            onClick={() => onViewChange("logs")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "logs"
                ? "bg-card text-amber-600 dark:text-amber-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ShieldAlert className="size-3.5" /> Audit Logs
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
            onClick={() => onViewChange("ai")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "ai"
                ? "bg-card text-purple-600 dark:text-purple-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Bot className="size-3.5" /> AI Privacy Suite
          </button>
        </div>
      </div>

      {/* Secondary Natural Filter Pills Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex flex-wrap items-center gap-2 flex-1">
          {/* Recipient Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={recipientType}
              onChange={(e) => onRecipientTypeChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {RECIPIENT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>

          {/* Permission Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={permissionType}
              onChange={(e) => onPermissionTypeChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {PERMISSION_OPTIONS.map((opt) => (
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
            {isArchived ? "Archived Catalog" : "Active Share Catalog"}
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
