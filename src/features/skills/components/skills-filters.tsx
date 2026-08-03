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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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

const categoryOptions = [
  { value: "ALL", label: "All Skill Categories" },
  { value: "PROGRAMMING", label: "Programming Languages" },
  { value: "FRAMEWORKS", label: "Frameworks & Engines" },
  { value: "LIBRARIES", label: "Libraries & SDKs" },
  { value: "DATABASES", label: "Databases & Storage" },
  { value: "CLOUD", label: "Cloud Platforms" },
  { value: "DEVOPS", label: "DevOps & Infrastructure" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "MACHINE_LEARNING", label: "Machine Learning" },
  { value: "DEEP_LEARNING", label: "Deep Learning" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "SOFTWARE_ENGINEERING", label: "Software Engineering" },
  { value: "UI_UX", label: "UI / UX Design" },
  { value: "RESEARCH", label: "Scientific Research" },
];

const levelOptions = [
  { value: "ALL", label: "All Skill Levels" },
  { value: "EXPERT", label: "Expert" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "BEGINNER", label: "Beginner" },
];

const verificationOptions = [
  { value: "ALL", label: "All Verification States" },
  { value: "VERIFIED", label: "Verified Evidence Only" },
  { value: "UNVERIFIED", label: "Unverified" },
];

const sortOptions = [
  { value: "confidence", label: "Highest Confidence Score" },
  { value: "evidenceCount", label: "Highest Evidence Count" },
  { value: "name", label: "Alphabetical (A-Z)" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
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
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search skills by name, technology, category, subcategory, tags..."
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
            variant={activeView === "evidence" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("evidence")}
            className="h-7 text-xs gap-1.5 px-2.5 text-emerald-500 font-semibold"
          >
            <FileCheck className="size-3.5" />
            Evidence Center
          </Button>
          <Button
            variant={activeView === "graph" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("graph")}
            className="h-7 text-xs gap-1.5 px-2.5 text-purple-500 font-semibold"
          >
            <Network className="size-3.5" />
            Skill Graph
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
            AI Intelligence
          </Button>
          <Button
            variant={activeView === "intelligence" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("intelligence")}
            className="h-7 text-xs gap-1.5 px-2.5 text-indigo-500 font-semibold"
          >
            <Brain className="size-3.5 text-indigo-500" />
            AI Skills Platform
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Select value={category} onChange={(e) => onCategoryChange(e.target.value)} options={categoryOptions} />
        </div>
        <div>
          <Select value={level} onChange={(e) => onLevelChange(e.target.value)} options={levelOptions} />
        </div>
        <div>
          <Select value={verificationStatus} onChange={(e) => onVerificationStatusChange(e.target.value)} options={verificationOptions} />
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
          {isArchived ? "Archived Skills" : "Active Skills Catalog"}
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
