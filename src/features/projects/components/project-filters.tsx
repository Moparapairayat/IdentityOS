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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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

const projectTypeOptions = [
  { value: "ALL", label: "All Project Types" },
  { value: "SOFTWARE", label: "Software Projects" },
  { value: "ACADEMIC", label: "Academic Projects" },
  { value: "RESEARCH", label: "Research Projects" },
  { value: "PROFESSIONAL", label: "Professional Projects" },
  { value: "OPEN_SOURCE", label: "Open Source Projects" },
  { value: "CLIENT", label: "Client Projects" },
  { value: "PERSONAL", label: "Personal Projects" },
];

const categoryOptions = [
  { value: "ALL", label: "All Categories" },
  { value: "WEB_APPLICATION", label: "Web Application" },
  { value: "MOBILE_APPLICATION", label: "Mobile Application" },
  { value: "DESKTOP_APPLICATION", label: "Desktop Application" },
  { value: "AI_PROJECT", label: "AI & Machine Learning" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "CLOUD", label: "Cloud & Infrastructure" },
  { value: "DEVOPS", label: "DevOps & Automation" },
  { value: "IOT", label: "IoT & Embedded" },
  { value: "BLOCKCHAIN", label: "Blockchain" },
  { value: "GAME_DEVELOPMENT", label: "Game Development" },
];

const statusOptions = [
  { value: "ALL", label: "All Statuses" },
  { value: "COMPLETED", label: "Completed" },
  { value: "DEVELOPMENT", label: "In Development" },
  { value: "TESTING", label: "In Testing" },
  { value: "DEPLOYMENT", label: "Deployed" },
  { value: "MAINTENANCE", label: "In Maintenance" },
  { value: "PLANNING", label: "Planning" },
  { value: "ON_HOLD", label: "On Hold" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "recentlyUpdated", label: "Recently Updated" },
  { value: "name", label: "Alphabetical (A-Z)" },
  { value: "complexity", label: "Team Size / Complexity" },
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
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search projects by name, technology, category, status, repository, tags..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/60 p-1 border border-border/60">
          <Button
            variant={activeView === "grid" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("grid")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Grid className="size-3.5" />
            Grid
          </Button>
          <Button
            variant={activeView === "table" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("table")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <List className="size-3.5" />
            Table
          </Button>
          <Button
            variant={activeView === "portfolio" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("portfolio")}
            className="h-7 text-xs gap-1.5 px-2.5 text-amber-500 font-semibold"
          >
            <Star className="size-3.5 fill-amber-500/20" />
            Portfolio Showcase
          </Button>
          <Button
            variant={activeView === "tech" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("tech")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Layers className="size-3.5" />
            Tech Library
          </Button>
          <Button
            variant={activeView === "gallery" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("gallery")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <ImageIcon className="size-3.5" />
            Gallery
          </Button>
          <Button
            variant={activeView === "timeline" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("timeline")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <History className="size-3.5" />
            Timeline
          </Button>
          <Button
            variant={activeView === "analytics" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("analytics")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <BarChart3 className="size-3.5" />
            Analytics
          </Button>
          <Button
            variant={activeView === "ai" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("ai")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary"
          >
            <Bot className="size-3.5" />
            AI Workspace
          </Button>
          <Button
            variant={activeView === "engineering" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("engineering")}
            className="h-7 text-xs gap-1.5 px-2.5 text-blue-500 font-semibold"
          >
            <Cpu className="size-3.5 text-blue-500" />
            AI Engineering
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Select value={projectType} onChange={(e) => onProjectTypeChange(e.target.value)} options={projectTypeOptions} />
        </div>
        <div>
          <Select value={category} onChange={(e) => onCategoryChange(e.target.value)} options={categoryOptions} />
        </div>
        <div>
          <Select value={status} onChange={(e) => onStatusChange(e.target.value)} options={statusOptions} />
        </div>
        <div>
          <Select value={sortBy} onChange={(e) => onSortByChange(e.target.value)} options={sortOptions} />
        </div>
      </div>

      <div className="flex items-center justify-between pt-1">
        <Button
          variant={isArchived ? "secondary" : "outline"}
          size="sm"
          onClick={() => onIsArchivedChange(!isArchived)}
          className="h-8 text-xs gap-1.5"
        >
          <Archive className="size-3.5" />
          {isArchived ? "Archived Projects" : "Active Portfolio"}
        </Button>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onResetFilters}
            className="h-8 text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <RotateCcw className="size-3.5" /> Reset Filters
          </Button>
        )}
      </div>
    </div>
  );
}
