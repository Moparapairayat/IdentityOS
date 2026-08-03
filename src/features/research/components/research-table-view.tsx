"use client";

import {
  Archive,
  BookOpenCheck,
  Copy,
  Edit,
  ExternalLink,
  Eye,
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
  category: string;
  publicationType: string;
  publicationStatus: string;
  publicationDate?: string | Date | null;
  journal?: string | null;
  conference?: string | null;
  publisher?: string | null;
  doi?: string | null;
  citationCount: number;
  authors: any[];
  isArchived: boolean;
}

interface ResearchTableViewProps {
  records: ResearchPaperItem[];
  onView: (record: ResearchPaperItem) => void;
  onEdit: (record: ResearchPaperItem) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ResearchTableView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onArchive,
  onDelete,
}: ResearchTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <BookOpenCheck className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No research papers found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Research Title</th>
            <th className="px-4 py-3.5">Authors & Venue</th>
            <th className="px-4 py-3.5">Type & Status</th>
            <th className="px-4 py-3.5">DOI / Citations</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const authorNames = Array.isArray(record.authors)
              ? record.authors.map((a: any) => a.name).join(", ")
              : "N/A";

            const venue = record.journal || record.conference || record.publisher || "Preprint Repository";
            const yearStr = record.publicationDate
              ? new Date(record.publicationDate).getFullYear().toString()
              : "Draft";

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground max-w-xs">
                  <div>
                    <span className="font-semibold line-clamp-1">{record.title}</span>
                    <span className="text-[10px] uppercase font-bold text-primary block">
                      {record.category.replace(/_/g, " ")}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs">
                  <span className="line-clamp-1 font-medium text-foreground">{authorNames}</span>
                  <span className="text-[11px] text-muted-foreground block line-clamp-1">
                    {venue} ({yearStr})
                  </span>
                </td>
                <td className="px-4 py-3 whitespace-nowrap">
                  <div className="flex flex-col gap-1">
                    <Badge variant="secondary" className="text-[10px] uppercase font-semibold">
                      {record.publicationType.replace(/_/g, " ")}
                    </Badge>
                    <Badge variant="outline" className="text-[10px]">
                      {record.publicationStatus}
                    </Badge>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  {record.doi ? (
                    <a
                      href={`https://doi.org/${record.doi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-primary hover:underline block truncate max-w-[150px]"
                    >
                      doi:{record.doi}
                    </a>
                  ) : (
                    <span className="text-muted-foreground block">No DOI</span>
                  )}
                  <span className="inline-flex items-center gap-1 font-semibold text-foreground mt-0.5 text-[11px]">
                    <Quote className="size-3 text-primary" /> {record.citationCount} Citations
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <DropdownMenu
                    trigger={
                      <Button variant="ghost" size="icon" className="size-8 rounded-lg">
                        <MoreVertical className="size-4" />
                      </Button>
                    }
                  >
                    <DropdownMenuItem onClick={() => onView(record)}>
                      <Eye className="size-3.5 mr-1" /> View Details
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(record)}>
                      <Edit className="size-3.5 mr-1" /> Edit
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
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
