"use client";

import {
  Archive,
  Award,
  BarChart3,
  Grid,
  History,
  List,
  RotateCcw,
  Search,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type CertificateViewType = "grid" | "table" | "timeline" | "analytics" | "intelligence";

interface CertificateFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  issuer: string;
  onIssuerChange: (value: string) => void;
  level: string;
  onLevelChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
  verificationStatus: string;
  onVerificationStatusChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: CertificateViewType;
  onViewChange: (view: CertificateViewType) => void;
  onResetFilters: () => void;
}

const categoryOptions = [
  { value: "ALL", label: "All Categories" },
  { value: "PROFESSIONAL", label: "Professional Certification" },
  { value: "COURSE", label: "Course Certificate" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "TRAINING", label: "Training Program" },
  { value: "BOOTCAMP", label: "Bootcamp Certificate" },
  { value: "COMPETITION", label: "Competition / Contest" },
  { value: "HACKATHON", label: "Hackathon Award" },
  { value: "SEMINAR", label: "Seminar Certificate" },
  { value: "WEBINAR", label: "Webinar Certificate" },
  { value: "LICENSE", label: "Professional License" },
  { value: "CUSTOM", label: "Custom Certificate" },
];

const issuerOptions = [
  { value: "ALL", label: "All Issuers" },
  { value: "Google", label: "Google" },
  { value: "Microsoft", label: "Microsoft" },
  { value: "AWS", label: "Amazon Web Services (AWS)" },
  { value: "Cisco", label: "Cisco" },
  { value: "IBM", label: "IBM" },
  { value: "Oracle", label: "Oracle" },
  { value: "Meta", label: "Meta" },
  { value: "Coursera", label: "Coursera" },
  { value: "edX", label: "edX" },
  { value: "Udemy", label: "Udemy" },
  { value: "DataCamp", label: "DataCamp" },
  { value: "LinkedIn Learning", label: "LinkedIn Learning" },
  { value: "FutureLearn", label: "FutureLearn" },
  { value: "Codecademy", label: "Codecademy" },
];

const levelOptions = [
  { value: "ALL", label: "All Levels" },
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
];

const statusOptions = [
  { value: "ALL", label: "All Statuses" },
  { value: "ACTIVE", label: "Active / Valid" },
  { value: "EXPIRED", label: "Expired" },
  { value: "REVOKED", label: "Revoked" },
  { value: "PENDING", label: "Pending" },
];

const verificationOptions = [
  { value: "ALL", label: "All Verifications" },
  { value: "VERIFIED", label: "Verified Credentials" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "UNVERIFIED", label: "Unverified" },
  { value: "REJECTED", label: "Rejected" },
];

const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "issuer", label: "Issuer Name" },
  { value: "title", label: "Title" },
  { value: "issueDate", label: "Issue Date" },
  { value: "expiryDate", label: "Expiry Date" },
];

export function CertificateFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  issuer,
  onIssuerChange,
  level,
  onLevelChange,
  status,
  onStatusChange,
  verificationStatus,
  onVerificationStatusChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: CertificateFiltersProps) {
  const hasActiveFilters =
    search !== "" ||
    category !== "ALL" ||
    issuer !== "ALL" ||
    level !== "ALL" ||
    status !== "ALL" ||
    verificationStatus !== "ALL" ||
    isArchived;

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, issuer, credential ID, skills, tags..."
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
            variant={activeView === "intelligence" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("intelligence")}
            className="h-7 text-xs gap-1.5 px-2.5 text-purple-500 font-semibold"
          >
            <Award className="size-3.5 text-purple-500" />
            AI Intelligence
          </Button>
        </div>
      </div>

      {/* Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
        <div>
          <Select value={category} onChange={(e) => onCategoryChange(e.target.value)} options={categoryOptions} />
        </div>
        <div>
          <Select value={issuer} onChange={(e) => onIssuerChange(e.target.value)} options={issuerOptions} />
        </div>
        <div>
          <Select value={level} onChange={(e) => onLevelChange(e.target.value)} options={levelOptions} />
        </div>
        <div>
          <Select value={status} onChange={(e) => onStatusChange(e.target.value)} options={statusOptions} />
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
          {isArchived ? "Archived Certificates" : "Active Certificates"}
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
