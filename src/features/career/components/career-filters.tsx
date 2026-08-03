"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  FileCheck,
  FileText,
  Grid,
  PenTool,
  RotateCcw,
  Search,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type CareerViewType =
  | "grid"
  | "builder"
  | "cover"
  | "experience"
  | "reference"
  | "analytics"
  | "ai"
  | "intelligence";

interface CareerFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  resumeType: string;
  onResumeTypeChange: (value: string) => void;
  template: string;
  onTemplateChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: CareerViewType;
  onViewChange: (view: CareerViewType) => void;
  onResetFilters: () => void;
}

const resumeTypeOptions = [
  { value: "ALL", label: "All Resume Versions" },
  { value: "ATS_RESUME", label: "ATS-Optimized Resume" },
  { value: "ACADEMIC_RESUME", label: "Academic Curriculum Vitae" },
  { value: "RESEARCH_RESUME", label: "Research & Publication CV" },
  { value: "INDUSTRY_RESUME", label: "Industry & Tech Resume" },
  { value: "SCHOLARSHIP_RESUME", label: "Scholarship & Fellowship" },
  { value: "INTERNSHIP_RESUME", label: "Internship Resume" },
];

const templateOptions = [
  { value: "ALL", label: "All Templates" },
  { value: "MODERN", label: "Modern Clean" },
  { value: "MINIMAL", label: "Minimalist Executive" },
  { value: "PROFESSIONAL", label: "Professional Corporate" },
  { value: "ACADEMIC", label: "Academic CV Template" },
  { value: "RESEARCH", label: "Research Paper Template" },
  { value: "CORPORATE", label: "Enterprise Corporate" },
  { value: "CREATIVE", label: "Creative Showcase" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "atsScore", label: "Highest ATS Score" },
  { value: "title", label: "Title (A-Z)" },
  { value: "oldest", label: "Oldest First" },
];

export function CareerFilters({
  search,
  onSearchChange,
  resumeType,
  onResumeTypeChange,
  template,
  onTemplateChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: CareerFiltersProps) {
  const hasActiveFilters =
    search !== "" || resumeType !== "ALL" || template !== "ALL" || isArchived;

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search resumes by title, target role, target company, skills..."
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
            Library
          </Button>
          <Button
            variant={activeView === "builder" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("builder")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary font-semibold"
          >
            <PenTool className="size-3.5" />
            Resume Builder
          </Button>
          <Button
            variant={activeView === "cover" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("cover")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <FileText className="size-3.5" />
            Cover Letters
          </Button>
          <Button
            variant={activeView === "experience" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("experience")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Briefcase className="size-3.5" />
            Experiences
          </Button>
          <Button
            variant={activeView === "reference" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("reference")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Users className="size-3.5" />
            References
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
            className="h-7 text-xs gap-1.5 px-2.5 text-primary font-semibold"
          >
            <Bot className="size-3.5" />
            AI Career Suite
          </Button>
          <Button
            variant={activeView === "intelligence" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("intelligence")}
            className="h-7 text-xs gap-1.5 px-2.5 text-indigo-500 font-semibold"
          >
            <Brain className="size-3.5 text-indigo-500" />
            AI Intelligence
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div>
          <Select value={resumeType} onChange={(e) => onResumeTypeChange(e.target.value)} options={resumeTypeOptions} />
        </div>
        <div>
          <Select value={template} onChange={(e) => onTemplateChange(e.target.value)} options={templateOptions} />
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
          {isArchived ? "Archived Resumes" : "Active Resume Library"}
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
