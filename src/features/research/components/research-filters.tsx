"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Grid,
  History,
  List,
  RotateCcw,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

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

const categoryOptions = [
  { value: "ALL", label: "All Research Areas" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "MACHINE_LEARNING", label: "Machine Learning" },
  { value: "COMPUTER_SCIENCE", label: "Computer Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "SOFTWARE_ENGINEERING", label: "Software Engineering" },
  { value: "ELECTRICAL_ENGINEERING", label: "Electrical Engineering" },
  { value: "CIVIL_ENGINEERING", label: "Civil Engineering" },
  { value: "MECHANICAL_ENGINEERING", label: "Mechanical Engineering" },
  { value: "MATHEMATICS", label: "Mathematics" },
  { value: "PHYSICS", label: "Physics" },
  { value: "CUSTOM", label: "Custom Category" },
];

const publicationTypeOptions = [
  { value: "ALL", label: "All Output Types" },
  { value: "JOURNAL_PUBLICATION", label: "Journal Article" },
  { value: "CONFERENCE_PUBLICATION", label: "Conference Paper" },
  { value: "BOOK_CHAPTER", label: "Book Chapter" },
  { value: "BOOK", label: "Book" },
  { value: "TECHNICAL_REPORT", label: "Technical Report" },
  { value: "WHITE_PAPER", label: "White Paper" },
  { value: "PREPRINT", label: "Preprint (arXiv/bioRxiv)" },
  { value: "DATASET", label: "Dataset" },
  { value: "POSTER", label: "Research Poster" },
  { value: "PRESENTATION_SLIDES", label: "Presentation Slides" },
  { value: "RESEARCH_NOTE", label: "Research Note" },
];

const publicationStatusOptions = [
  { value: "ALL", label: "All Publication Statuses" },
  { value: "PUBLISHED", label: "Published" },
  { value: "ACCEPTED", label: "Accepted for Publication" },
  { value: "UNDER_REVIEW", label: "Under Peer Review" },
  { value: "SUBMITTED", label: "Submitted" },
  { value: "DRAFT", label: "Draft / Working Paper" },
  { value: "REJECTED", label: "Rejected" },
  { value: "WITHDRAWN", label: "Withdrawn" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "citationCount", label: "Most Cited" },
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
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search papers by title, DOI, journal, conference, keywords, authors..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="pl-9 h-9 text-sm"
          />
        </div>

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
            variant={activeView === "ai" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("ai")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary"
          >
            <Bot className="size-3.5" />
            AI Workspace
          </Button>
          <Button
            variant={activeView === "intelligence" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("intelligence")}
            className="h-7 text-xs gap-1.5 px-2.5 text-amber-500 font-semibold"
          >
            <BarChart3 className="size-3.5 text-amber-500" />
            Literature Intelligence
          </Button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Select value={category} onChange={(e) => onCategoryChange(e.target.value)} options={categoryOptions} />
        </div>
        <div>
          <Select value={publicationType} onChange={(e) => onPublicationTypeChange(e.target.value)} options={publicationTypeOptions} />
        </div>
        <div>
          <Select value={publicationStatus} onChange={(e) => onPublicationStatusChange(e.target.value)} options={publicationStatusOptions} />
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
          {isArchived ? "Archived Papers" : "Active Research"}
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
