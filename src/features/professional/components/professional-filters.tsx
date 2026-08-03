"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Grid,
  Link,
  List,
  RotateCcw,
  Search,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type ProfessionalViewType =
  | "grid"
  | "table"
  | "links"
  | "verification"
  | "analytics"
  | "ai"
  | "identity";

interface ProfessionalFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  platform: string;
  onPlatformChange: (value: string) => void;
  group: string;
  onGroupChange: (value: string) => void;
  verificationStatus: string;
  onVerificationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: ProfessionalViewType;
  onViewChange: (view: ProfessionalViewType) => void;
  onResetFilters: () => void;
}

const platformOptions = [
  { value: "ALL", label: "All Platforms" },
  { value: "GITHUB", label: "GitHub" },
  { value: "LINKEDIN", label: "LinkedIn" },
  { value: "GOOGLE_SCHOLAR", label: "Google Scholar" },
  { value: "RESEARCHGATE", label: "ResearchGate" },
  { value: "ORCID", label: "ORCID" },
  { value: "KAGGLE", label: "Kaggle" },
  { value: "HUGGING_FACE", label: "Hugging Face" },
  { value: "STACK_OVERFLOW", label: "Stack Overflow" },
  { value: "MEDIUM", label: "Medium" },
  { value: "DEV_TO", label: "Dev.to" },
  { value: "HASHNODE", label: "Hashnode" },
  { value: "FIGMA", label: "Figma" },
  { value: "BEHANCE", label: "Behance" },
  { value: "X_TWITTER", label: "X (Twitter)" },
  { value: "PERSONAL_WEBSITE", label: "Personal Website" },
  { value: "CUSTOM", label: "Custom Platform" },
];

const groupOptions = [
  { value: "ALL", label: "All Profile Groups" },
  { value: "DEVELOPMENT", label: "Development & Engineering" },
  { value: "RESEARCH", label: "Academic & Research" },
  { value: "DESIGN", label: "Design & UX" },
  { value: "LEARNING", label: "Learning & Education" },
  { value: "COMMUNITY", label: "Community & Writing" },
  { value: "CAREER", label: "Career & Resume" },
  { value: "BUSINESS", label: "Business & Enterprise" },
];

const verificationOptions = [
  { value: "ALL", label: "All Verification States" },
  { value: "VERIFIED", label: "Verified Only" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "UNVERIFIED", label: "Unverified" },
];

const sortOptions = [
  { value: "order", label: "Custom Sort Order" },
  { value: "followers", label: "Most Followers" },
  { value: "stars", label: "Most Stars / Impact" },
  { value: "platform", label: "Platform Name" },
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
];

export function ProfessionalFilters({
  search,
  onSearchChange,
  platform,
  onPlatformChange,
  group,
  onGroupChange,
  verificationStatus,
  onVerificationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: ProfessionalFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    platform !== "ALL" ||
    group !== "ALL" ||
    verificationStatus !== "ALL" ||
    isArchived;

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search profiles by username, display name, platform, skills, bio, tags..."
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
            variant={activeView === "links" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("links")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <Link className="size-3.5" />
            Link Manager
          </Button>
          <Button
            variant={activeView === "verification" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("verification")}
            className="h-7 text-xs gap-1.5 px-2.5 text-emerald-500 font-semibold"
          >
            <ShieldCheck className="size-3.5" />
            Verification Center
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
            variant={activeView === "identity" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("identity")}
            className="h-7 text-xs gap-1.5 px-2.5 text-indigo-500 font-semibold"
          >
            <UserCheck className="size-3.5 text-indigo-500" />
            AI Identity
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Select value={platform} onChange={(e) => onPlatformChange(e.target.value)} options={platformOptions} />
        </div>
        <div>
          <Select value={group} onChange={(e) => onGroupChange(e.target.value)} options={groupOptions} />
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
          {isArchived ? "Archived Profiles" : "Active Identity Profiles"}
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
