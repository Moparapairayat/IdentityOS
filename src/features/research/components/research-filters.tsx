"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Brain,
  Grid,
  History,
  List,
  RotateCcw,
  Search,
} from "lucide-react";

export type ResearchViewType = "grid" | "table" | "timeline" | "analytics" | "ai" | "intelligence";

interface ResearchFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  publicationType: string;
  onPublicationTypeChange: (value: string) => void;
  publicationStatus: string;
  onPublicationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: ResearchViewType;
  onViewChange: (view: ResearchViewType) => void;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS = [
  { value: "ALL", label: "All Research Areas" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "MACHINE_LEARNING", label: "Machine Learning" },
  { value: "COMPUTER_SCIENCE", label: "Computer Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "SOFTWARE_ENGINEERING", label: "Software Engineering" },
  { value: "MATHEMATICS", label: "Mathematics" },
  { value: "PHYSICS", label: "Physics" },
];

const PUBLICATION_TYPE_OPTIONS = [
  { value: "ALL", label: "All Output Types" },
  { value: "JOURNAL_PUBLICATION", label: "Journal Article" },
  { value: "CONFERENCE_PUBLICATION", label: "Conference Paper" },
  { value: "BOOK_CHAPTER", label: "Book Chapter" },
  { value: "TECHNICAL_REPORT", label: "Technical Report" },
  { value: "WHITE_PAPER", label: "White Paper" },
  { value: "PREPRINT", label: "Preprint" },
  { value: "PATENT", label: "Patent" },
];

const PUBLICATION_STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "SUBMITTED", label: "Submitted" },
  { value: "PREPARATION", label: "In Preparation" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "citations", label: "Most Citations" },
  { value: "impact", label: "Impact Factor" },
  { value: "title", label: "Title (A-Z)" },
];

export function ResearchFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  publicationType,
  onPublicationTypeChange,
  publicationStatus,
  onPublicationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: ResearchFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    category !== "ALL" ||
    publicationType !== "ALL" ||
    publicationStatus !== "ALL" ||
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
            placeholder="Search papers by title, DOI, co-authors, publisher, keywords..."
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

          <button
            onClick={() => onViewChange("ai")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "ai"
                ? "bg-card text-rose-600 dark:text-rose-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Bot className="size-3.5" /> AI Assistant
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

          {/* Publication Type Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={publicationType}
              onChange={(e) => onPublicationTypeChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {PUBLICATION_TYPE_OPTIONS.map((opt) => (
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
              value={publicationStatus}
              onChange={(e) => onPublicationStatusChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {PUBLICATION_STATUS_OPTIONS.map((opt) => (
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
            {isArchived ? "Archived Research" : "Active Publications"}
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
