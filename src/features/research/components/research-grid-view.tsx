"use client";

import {
  Archive,
  BookOpenCheck,
  Calendar,
  Code,
  Copy,
  Database,
  Edit,
  ExternalLink,
  Eye,
  FileText,
  MoreVertical,
  Quote,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface ResearchPaperItem {
  id: string;
  title: string;
  subtitle?: string | null;
  abstract?: string | null;
  keywords: string[];
  category: string;
  publicationType: string;
  publicationStatus: string;
  publicationDate?: string | Date | null;
  journal?: string | null;
  conference?: string | null;
  publisher?: string | null;
  doi?: string | null;
  pdfUrl?: string | null;
  datasetUrl?: string | null;
  sourceCodeUrl?: string | null;
  citationCount: number;
  authors: any[];
  isArchived: boolean;
}

interface ResearchGridViewProps {
  records: ResearchPaperItem[];
  onView: (record: ResearchPaperItem) => void;
  onEdit: (record: ResearchPaperItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ResearchGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: ResearchGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <BookOpenCheck className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Research Output Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Store your journal publications, conference proceedings, preprints, datasets, and patents.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const pubYear = record.publicationDate
          ? new Date(record.publicationDate).getFullYear()
          : "Draft";

        const authorNames = Array.isArray(record.authors)
          ? record.authors.map((a: any) => a.name).join(", ")
          : "";

        const venue = record.journal || record.conference || record.publisher || "Preprint Repository";

        return (
          <div
            key={record.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-border/80 bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md"
          >
            <div>
              {/* Header Badge */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                    {record.publicationType.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {record.publicationStatus}
                  </Badge>
                </div>

                <DropdownMenu
                  trigger={
                    <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                >
                  <DropdownMenuItem onClick={() => onView(record)}>
                    <Eye className="size-3.5 mr-1" /> View Abstract & Citations
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Paper
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                    <Copy className="size-3.5 mr-1" /> Duplicate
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

              {/* Title & Subtitle */}
              <h3 className="text-base font-bold leading-snug line-clamp-2 group-hover:text-primary transition-colors">
                {record.title}
              </h3>

              {/* Authors List */}
              {authorNames && (
                <p className="mt-1.5 text-xs text-muted-foreground font-medium line-clamp-1">
                  By {authorNames}
                </p>
              )}

              {/* Venue */}
              <p className="mt-1 text-xs font-semibold text-foreground/80 line-clamp-1">
                {venue} ({pubYear})
              </p>

              {/* Keywords */}
              {record.keywords && record.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 my-3">
                  {record.keywords.slice(0, 3).map((kw, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              )}

              {/* Badges for Dataset & Code */}
              <div className="flex flex-wrap items-center gap-2 my-2">
                {record.sourceCodeUrl && (
                  <a
                    href={record.sourceCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold bg-primary/10 text-primary px-2 py-0.5 rounded hover:underline"
                  >
                    <Code className="size-3" /> Code
                  </a>
                )}
                {record.datasetUrl && (
                  <a
                    href={record.datasetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-500/10 text-emerald-600 px-2 py-0.5 rounded hover:underline"
                  >
                    <Database className="size-3" /> Dataset
                  </a>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1 font-medium">
                <Quote className="size-3.5 text-primary" />
                {record.citationCount} Citations
              </span>

              {record.doi ? (
                <a
                  href={`https://doi.org/${record.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-mono text-[11px] text-primary hover:underline"
                >
                  doi:{record.doi} <ExternalLink className="size-3" />
                </a>
              ) : (
                record.pdfUrl && (
                  <a
                    href={record.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-primary hover:underline font-semibold"
                  >
                    <FileText className="size-3" /> PDF Paper
                  </a>
                )
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
