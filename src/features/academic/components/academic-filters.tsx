"use client";

import {
  Archive,
  BarChart3,
  CheckCircle2,
  Filter,
  Grid,
  History,
  List,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type AcademicViewType = "grid" | "table" | "timeline" | "analytics" | "analyzer";

interface AcademicFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  educationLevel: string;
  onEducationLevelChange: (value: string) => void;
  currentStatus: string;
  onCurrentStatusChange: (value: string) => void;
  verificationStatus: string;
  onVerificationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: AcademicViewType;
  onViewChange: (view: AcademicViewType) => void;
  onResetFilters: () => void;
}

const educationLevelOptions = [
  { value: "ALL", label: "All Education Levels" },
  { value: "PRIMARY", label: "Primary" },
  { value: "SECONDARY", label: "Secondary" },
  { value: "SSC", label: "SSC (Secondary School)" },
  { value: "HSC", label: "HSC (Higher Secondary)" },
  { value: "DIPLOMA", label: "Diploma" },
  { value: "ASSOCIATE_DEGREE", label: "Associate Degree" },
  { value: "BACHELOR", label: "Bachelor's Degree" },
  { value: "MASTER", label: "Master's Degree" },
  { value: "PHD", label: "PhD / Doctorate" },
  { value: "POST_DOCTORATE", label: "Post Doctorate" },
  { value: "PROFESSIONAL_PROGRAMS", label: "Professional Programs" },
  { value: "CUSTOM", label: "Custom Qualification" },
];

const statusOptions = [
  { value: "ALL", label: "All Statuses" },
  { value: "ENROLLED", label: "Currently Enrolled" },
  { value: "GRADUATED", label: "Graduated" },
  { value: "EXPECTED_GRADUATION", label: "Expected Graduation" },
  { value: "ON_LEAVE", label: "On Leave" },
  { value: "DROPPED", label: "Dropped" },
];

const verificationOptions = [
  { value: "ALL", label: "All Verifications" },
  { value: "VERIFIED", label: "Verified Only" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "UNVERIFIED", label: "Unverified" },
  { value: "REJECTED", label: "Rejected" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "institution", label: "Institution Name" },
  { value: "educationLevel", label: "Education Level" },
  { value: "cgpa", label: "Highest CGPA" },
];

export function AcademicFilters({
  search,
  onSearchChange,
  educationLevel,
  onEducationLevelChange,
  currentStatus,
  onCurrentStatusChange,
  verificationStatus,
  onVerificationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: AcademicFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    educationLevel !== "ALL" ||
    currentStatus !== "ALL" ||
    verificationStatus !== "ALL" ||
    isArchived;

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Top bar: Search + View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by institution, degree, program, major, country..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>

        {/* View switcher buttons */}
        <div className="flex items-center gap-1 rounded-xl bg-muted/60 p-1 border border-border/60">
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
            variant={activeView === "analyzer" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("analyzer")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary font-semibold"
          >
            <CheckCircle2 className="size-3.5 text-primary" />
            AI Transcript Analyzer
          </Button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
        {/* Education Level */}
        <div>
          <Select
            value={educationLevel}
            onChange={(e) => onEducationLevelChange(e.target.value)}
            options={educationLevelOptions}
          />
        </div>

        {/* Current Status */}
        <div>
          <Select
            value={currentStatus}
            onChange={(e) => onCurrentStatusChange(e.target.value)}
            options={statusOptions}
          />
        </div>

        {/* Verification */}
        <div>
          <Select
            value={verificationStatus}
            onChange={(e) => onVerificationStatusChange(e.target.value)}
            options={verificationOptions}
          />
        </div>

        {/* Sorting */}
        <div>
          <Select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value)}
            options={sortOptions}
          />
        </div>

        {/* Actions: Archive Toggle & Reset */}
        <div className="flex items-center gap-2">
          <Button
            variant={isArchived ? "secondary" : "outline"}
            size="sm"
            onClick={() => onIsArchivedChange(!isArchived)}
            className="h-9 w-full text-xs gap-1.5"
          >
            <Archive className="size-3.5" />
            {isArchived ? "Archived Records" : "Active Records"}
          </Button>

          {hasActiveFilters && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onResetFilters}
              className="h-9 text-xs text-muted-foreground hover:text-foreground shrink-0 px-2"
              title="Reset all filters"
            >
              <RotateCcw className="size-3.5" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
