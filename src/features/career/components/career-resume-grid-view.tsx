"use client";

import {
  Archive,
  Brain,
  Copy,
  Download,
  Edit,
  Eye,
  FileText,
  MoreVertical,
  RotateCcw,
  Star,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface ResumeItem {
  id: string;
  title: string;
  targetRole?: string | null;
  targetCompany?: string | null;
  resumeType: string;
  template: string;
  summary?: string | null;
  skills: string[];
  atsScore: number;
  version: string;
  isPrimary: boolean;
  isFeatured: boolean;
  isArchived: boolean;
  markdownContent?: string | null;
}

interface CareerResumeGridViewProps {
  records: ResumeItem[];
  onView: (record: ResumeItem) => void;
  onEdit: (record: ResumeItem) => void;
  onDuplicate: (id: string) => void;
  onSetPrimary: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
  onExport: (record: ResumeItem, format: "pdf" | "md" | "json") => void;
}

export function CareerResumeGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onSetPrimary,
  onArchive,
  onDelete,
  onExport,
}: CareerResumeGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <FileText className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Resumes in Library</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Create job-targeted ATS resumes, academic CVs, and research profiles populated automatically from IdentityOS.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => (
        <div
          key={record.id}
          className={`group relative flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md ${
            record.isPrimary
              ? "border-primary/50 bg-gradient-to-b from-primary/5 via-card to-card"
              : "border-border/80"
          }`}
        >
          <div>
            {/* Header Badges */}
            <div className="flex items-start justify-between gap-2 mb-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {record.resumeType.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {record.template}
                </Badge>
                {record.isPrimary && (
                  <Badge variant="default" className="bg-primary text-primary-foreground text-[10px] font-bold">
                    Primary CV
                  </Badge>
                )}
              </div>

              <DropdownMenu
                trigger={
                  <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                    <MoreVertical className="size-4" />
                  </Button>
                }
              >
                <DropdownMenuItem onClick={() => onView(record)}>
                  <Eye className="size-3.5 mr-1" /> Live Preview & Export
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit(record)}>
                  <Edit className="size-3.5 mr-1" /> Edit Resume
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onSetPrimary(record.id)}>
                  <Star className="size-3.5 mr-1 text-amber-500" /> Set as Primary Resume
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                  <Copy className="size-3.5 mr-1" /> Duplicate Version
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onExport(record, "md")}>
                  <Download className="size-3.5 mr-1" /> Export Markdown (.md)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onArchive(record.id, record.isArchived)}>
                  {record.isArchived ? (
                    <>
                      <RotateCcw className="size-3.5 mr-1" /> Unarchive
                    </>
                  ) : (
                    <>
                      <Archive className="size-3.5 mr-1" /> Archive
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem destructive onClick={() => onDelete(record.id)}>
                  <Trash2 className="size-3.5 mr-1" /> Delete
                </DropdownMenuItem>
              </DropdownMenu>
            </div>

            {/* Title & Target Role */}
            <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
              {record.title}
              <span className="text-xs font-mono text-muted-foreground">v{record.version}</span>
            </h3>

            {(record.targetRole || record.targetCompany) && (
              <p className="text-xs font-semibold text-primary mt-0.5">
                Target: {record.targetRole || "Software Position"} {record.targetCompany ? `@ ${record.targetCompany}` : ""}
              </p>
            )}

            {record.summary && (
              <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {record.summary}
              </p>
            )}

            {/* ATS Score Meter */}
            <div className="mt-4 rounded-xl bg-muted/40 p-3 border border-border/60 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Brain className="size-4 text-emerald-500" />
                <span className="text-xs font-semibold text-foreground">ATS Match Score</span>
              </div>
              <span className="text-sm font-extrabold font-mono text-emerald-600 dark:text-emerald-400">
                {record.atsScore}%
              </span>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onView(record)}
              className="h-8 text-xs font-semibold gap-1"
            >
              <Eye className="size-3.5" /> Preview & Print
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => onExport(record, "md")}
              className="h-8 text-xs font-semibold gap-1"
            >
              <Download className="size-3.5" /> Export .MD
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
}
