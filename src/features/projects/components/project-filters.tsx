"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Cpu,
  Grid,
  History,
  Image as ImageIcon,
  Layers,
  List,
  RotateCcw,
  Search,
  Star,
} from "lucide-react";

export type ProjectViewType =
  | "grid"
  | "table"
  | "portfolio"
  | "tech"
  | "gallery"
  | "timeline"
  | "analytics"
  | "ai"
  | "engineering";

interface ProjectFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  projectType: string;
  onProjectTypeChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: ProjectViewType;
  onViewChange: (view: ProjectViewType) => void;
  onResetFilters: () => void;
}

const PROJECT_TYPE_OPTIONS = [
  { value: "ALL", label: "All Project Types" },
  { value: "SOFTWARE", label: "Software Projects" },
  { value: "ACADEMIC", label: "Academic Projects" },
  { value: "RESEARCH", label: "Research Projects" },
  { value: "PROFESSIONAL", label: "Professional Projects" },
  { value: "OPEN_SOURCE", label: "Open Source Projects" },
  { value: "CLIENT", label: "Client Projects" },
  { value: "PERSONAL", label: "Personal Projects" },
];

const CATEGORY_OPTIONS = [
  { value: "ALL", label: "All Tech Categories" },
  { value: "WEB", label: "Web Development" },
  { value: "MOBILE", label: "Mobile Apps" },
  { value: "AI_ML", label: "AI / Machine Learning" },
  { value: "SYSTEMS", label: "Systems & Cloud" },
  { value: "CYBERSECURITY", label: "Cybersecurity" },
  { value: "DATA", label: "Data Engineering" },
];

const STATUS_OPTIONS = [
  { value: "ALL", label: "All Statuses" },
  { value: "COMPLETED", label: "Completed" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "MAINTENANCE", label: "Maintenance" },
  { value: "PLANNED", label: "Planned" },
];

const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "title", label: "Project Title (A-Z)" },
  { value: "stars", label: "Most Starred" },
];

export function ProjectFilters({
  search,
  onSearchChange,
  projectType,
  onProjectTypeChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: ProjectFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    projectType !== "ALL" ||
    category !== "ALL" ||
    status !== "ALL" ||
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
            placeholder="Search projects by title, tech stack, repository..."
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
            onClick={() => onViewChange("portfolio")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "portfolio"
                ? "bg-card text-emerald-600 dark:text-emerald-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Star className="size-3.5" /> Portfolio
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
            onClick={() => onViewChange("tech")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "tech"
                ? "bg-card text-teal-600 dark:text-teal-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Cpu className="size-3.5" /> Tech Stack
          </button>

          <button
            onClick={() => onViewChange("gallery")}
            className={`h-7 px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeView === "gallery"
                ? "bg-card text-indigo-600 dark:text-indigo-400 shadow-xs border border-border/60"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <ImageIcon className="size-3.5" /> Gallery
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
          {/* Project Type Dropdown Pill */}
          <div className="relative inline-flex items-center">
            <select
              value={projectType}
              onChange={(e) => onProjectTypeChange(e.target.value)}
              className="h-8 pl-3 pr-7 text-xs rounded-xl border border-border/60 bg-card hover:border-border focus:outline-none focus:ring-1 focus:ring-emerald-500/30 text-foreground font-medium appearance-none cursor-pointer shadow-2xs"
            >
              {PROJECT_TYPE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
            <span className="pointer-events-none absolute right-2.5 text-muted-foreground/70 text-[10px]">▼</span>
          </div>

          {/* Tech Category Dropdown Pill */}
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
            {isArchived ? "Archived Projects" : "Active Portfolio Catalog"}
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
