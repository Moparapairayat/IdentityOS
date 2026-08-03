"use client";

import {
  Archive,
  BarChart3,
  Brain,
  Grid,
  LockKeyhole,
  RotateCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type VaultViewType = "grid" | "analytics" | "intelligence" | "audit";

interface VaultFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: string;
  onCategoryChange: (value: string) => void;
  securityLevel: string;
  onSecurityLevelChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: VaultViewType;
  onViewChange: (view: VaultViewType) => void;
  onResetFilters: () => void;
}

const CATEGORY_OPTIONS = [
  { label: "All Categories", value: "" },
  { label: "Identity", value: "IDENTITY" },
  { label: "Passport", value: "PASSPORT" },
  { label: "National ID", value: "NATIONAL_ID" },
  { label: "Driving License", value: "DRIVING_LICENSE" },
  { label: "Education", value: "EDUCATION" },
  { label: "Financial", value: "FINANCIAL" },
  { label: "Medical", value: "MEDICAL" },
  { label: "Professional", value: "PROFESSIONAL" },
  { label: "Legal", value: "LEGAL" },
  { label: "Technical", value: "TECHNICAL" },
  { label: "Custom", value: "CUSTOM" },
];

const SECURITY_OPTIONS = [
  { label: "All Security Levels", value: "" },
  { label: "Public", value: "PUBLIC" },
  { label: "Internal", value: "INTERNAL" },
  { label: "Confidential", value: "CONFIDENTIAL" },
  { label: "Secret", value: "SECRET" },
  { label: "Top Secret", value: "TOP_SECRET" },
];

const SORT_OPTIONS = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Name (A-Z)", value: "name" },
  { label: "Expiry Date", value: "expiry" },
  { label: "File Size", value: "size" },
];

export function VaultFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  securityLevel,
  onSecurityLevelChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: VaultFiltersProps) {
  const hasActiveFilters = Boolean(search || category || securityLevel || sortBy !== "newest");

  return (
    <div className="space-y-3 rounded-2xl border border-border bg-card p-4 shadow-sm">
      {/* Search & View Switcher Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search documents by name, issuer, document number, or tags..."
            className="pl-9 h-9 text-xs"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-muted/40 p-1">
          <Button
            variant={activeView === "grid" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("grid")}
            className="h-7 text-xs gap-1.5 px-2.5 font-semibold"
          >
            <Grid className="size-3.5" />
            Documents
          </Button>
          <Button
            variant={activeView === "analytics" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("analytics")}
            className="h-7 text-xs gap-1.5 px-2.5 font-semibold"
          >
            <BarChart3 className="size-3.5" />
            Analytics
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
          <Button
            variant={activeView === "audit" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("audit")}
            className="h-7 text-xs gap-1.5 px-2.5 font-semibold"
          >
            <ShieldCheck className="size-3.5 text-emerald-500" />
            Zero Trust Audit
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div>
          <Select value={category} onChange={(e) => onCategoryChange(e.target.value)} options={CATEGORY_OPTIONS} />
        </div>
        <div>
          <Select value={securityLevel} onChange={(e) => onSecurityLevelChange(e.target.value)} options={SECURITY_OPTIONS} />
        </div>
        <div>
          <Select value={sortBy} onChange={(e) => onSortByChange(e.target.value)} options={SORT_OPTIONS} />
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
          {isArchived ? "Archived Vault" : "Active Vault Library"}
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
