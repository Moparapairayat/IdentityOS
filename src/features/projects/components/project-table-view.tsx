"use client";

import {
  Archive,
  Code,
  Copy,
  Edit,
  ExternalLink,
  Eye,
  FolderKanban,
  Globe,
  MoreVertical,
  Pin,
  RotateCcw,
  Star,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface ProjectItem {
  id: string;
  name: string;
  category: string;
  projectType: string;
  status: string;
  difficulty: string;
  programmingLanguages: string[];
  frameworks: string[];
  repositoryUrl?: string | null;
  liveDemoUrl?: string | null;
  productionUrl?: string | null;
  isFeatured: boolean;
  isPinned: boolean;
  isArchived: boolean;
}

interface ProjectTableViewProps {
  records: ProjectItem[];
  onView: (record: ProjectItem) => void;
  onEdit: (record: ProjectItem) => void;
  onDuplicate: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onTogglePinned: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ProjectTableView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onToggleFeatured,
  onTogglePinned,
  onArchive,
  onDelete,
}: ProjectTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <FolderKanban className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No projects found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Project Name</th>
            <th className="px-4 py-3.5">Type & Category</th>
            <th className="px-4 py-3.5">Tech Stack</th>
            <th className="px-4 py-3.5">Status & Demo</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const techPills = [...record.programmingLanguages, ...record.frameworks].slice(0, 3);
            const liveUrl = record.liveDemoUrl || record.productionUrl;

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground max-w-xs">
                  <div>
                    <span className="font-semibold line-clamp-1 flex items-center gap-1.5">
                      {record.name}
                      {record.isFeatured && <Star className="size-3 text-amber-500 fill-current shrink-0" />}
                      {record.isPinned && <Pin className="size-3 text-primary shrink-0" />}
                    </span>
                    <span className="text-[10px] text-muted-foreground block truncate">
                      {record.difficulty} Difficulty
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant="secondary" className="text-[10px] uppercase font-semibold block w-fit mb-0.5">
                    {record.projectType.replace(/_/g, " ")}
                  </Badge>
                  <span className="text-[10px] font-bold uppercase text-primary">
                    {record.category.replace(/_/g, " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs">
                  <div className="flex flex-wrap gap-1">
                    {techPills.map((tech, i) => (
                      <span key={i} className="text-[10px] font-semibold bg-muted px-1.5 py-0.5 rounded border border-border/40">
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant="outline" className="text-[10px] mb-1 block w-fit">
                    {record.status.replace(/_/g, " ")}
                  </Badge>
                  {liveUrl ? (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-600 font-semibold text-[11px] hover:underline inline-flex items-center gap-1"
                    >
                      <Globe className="size-3" /> Live Demo
                    </a>
                  ) : (
                    record.repositoryUrl && (
                      <a
                        href={record.repositoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-mono text-[11px] hover:underline inline-flex items-center gap-1"
                      >
                        <Code className="size-3" /> Repo
                      </a>
                    )
                  )}
                </td>
                <td className="px-4 py-3 text-right whitespace-nowrap">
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
                    <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                      <Star className="size-3.5 mr-1 text-amber-500" />
                      {record.isFeatured ? "Unfeature" : "Feature"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                      <Pin className="size-3.5 mr-1 text-primary" />
                      {record.isPinned ? "Unpin" : "Pin"}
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
