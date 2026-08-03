"use client";

import {
  Archive,
  BarChart3,
  Bot,
  Grid,
  Lock,
  Package,
  QrCode,
  RotateCcw,
  Search,
  ShieldAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";

export type ShareViewType =
  | "grid"
  | "package"
  | "qr"
  | "logs"
  | "analytics"
  | "ai";

interface ShareFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  recipientType: string;
  onRecipientTypeChange: (value: string) => void;
  permissionType: string;
  onPermissionTypeChange: (value: string) => void;
  sortBy: string;
  onSortByChange: (value: string) => void;
  isArchived: boolean;
  onIsArchivedChange: (value: boolean) => void;
  activeView: ShareViewType;
  onViewChange: (view: ShareViewType) => void;
  onResetFilters: () => void;
}

const recipientOptions = [
  { value: "ALL", label: "All Recipient Types" },
  { value: "EMPLOYER", label: "Employer / Company" },
  { value: "UNIVERSITY", label: "University Admissions" },
  { value: "SCHOLARSHIP_COMMITTEE", label: "Scholarship Committee" },
  { value: "RECRUITER", label: "Headhunter / Recruiter" },
  { value: "RESEARCH_SUPERVISOR", label: "Research Supervisor" },
  { value: "GOVERNMENT", label: "Government Authority" },
  { value: "IMMIGRATION", label: "Immigration Officer" },
  { value: "CLIENT", label: "Freelance Client" },
];

const permissionOptions = [
  { value: "ALL", label: "All Permission Types" },
  { value: "VIEW_ONLY", label: "View Only" },
  { value: "DOWNLOAD", label: "Download Permitted" },
  { value: "WATERMARKED_VIEW", label: "Watermarked View" },
  { value: "PASSWORD_PROTECTED", label: "Password Protected" },
  { value: "TEMPORARY_ACCESS", label: "Temporary Access" },
];

const sortOptions = [
  { value: "newest", label: "Newest Links First" },
  { value: "views", label: "Most Viewed Links" },
  { value: "title", label: "Title (A-Z)" },
  { value: "oldest", label: "Oldest Links First" },
];

export function ShareFilters({
  search,
  onSearchChange,
  recipientType,
  onRecipientTypeChange,
  permissionType,
  onPermissionTypeChange,
  sortBy,
  onSortByChange,
  isArchived,
  onIsArchivedChange,
  activeView,
  onViewChange,
  onResetFilters,
}: ShareFiltersProps) {
  const hasActiveFilters =
    search !== "" || recipientType !== "ALL" || permissionType !== "ALL" || isArchived;

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-4 shadow-sm">
      {/* Search & View Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search share links by title, target recipient, token, slug..."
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
            Share Links
          </Button>
          <Button
            variant={activeView === "package" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("package")}
            className="h-7 text-xs gap-1.5 px-2.5 text-primary font-semibold"
          >
            <Package className="size-3.5" />
            Package Builder
          </Button>
          <Button
            variant={activeView === "qr" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("qr")}
            className="h-7 text-xs gap-1.5 px-2.5"
          >
            <QrCode className="size-3.5" />
            QR Center
          </Button>
          <Button
            variant={activeView === "logs" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onViewChange("logs")}
            className="h-7 text-xs gap-1.5 px-2.5 text-amber-500 font-semibold"
          >
            <ShieldAlert className="size-3.5" />
            Audit Logs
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
            AI Privacy Suite
          </Button>
        </div>
      </div>

      {/* Select Filter Row */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div>
          <Select value={recipientType} onChange={(e) => onRecipientTypeChange(e.target.value)} options={recipientOptions} />
        </div>
        <div>
          <Select value={permissionType} onChange={(e) => onPermissionTypeChange(e.target.value)} options={permissionOptions} />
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
          {isArchived ? "Archived Links" : "Active Share Catalog"}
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
