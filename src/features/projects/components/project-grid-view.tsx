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
  shortName?: string | null;
  description: string;
  projectType: string;
  category: string;
  status: string;
  version?: string | null;
  difficulty: string;
  teamSize: number;
  programmingLanguages: string[];
  frameworks: string[];
  databases: string[];
  repositoryUrl?: string | null;
  liveDemoUrl?: string | null;
  productionUrl?: string | null;
  isFeatured: boolean;
  isPinned: boolean;
  isArchived: boolean;
}

interface ProjectGridViewProps {
  records: ProjectItem[];
  onView: (record: ProjectItem) => void;
  onEdit: (record: ProjectItem) => void;
  onDuplicate: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onTogglePinned: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ProjectGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onToggleFeatured,
  onTogglePinned,
  onArchive,
  onDelete,
}: ProjectGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <FolderKanban className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Projects Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Catalog software applications, research codebases, academic projects, and client deliverables.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const techStack = [
          ...record.programmingLanguages,
          ...record.frameworks,
          ...record.databases,
        ].slice(0, 4);

        const liveUrl = record.liveDemoUrl || record.productionUrl;

        return (
          <div
            key={record.id}
            className={`group relative flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md ${
              record.isFeatured ? "border-amber-500/40 bg-gradient-to-b from-amber-500/5 via-card to-card" : "border-border/80"
            }`}
          >
            <div>
              {/* Header Badges */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                    {record.projectType.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {record.status.replace(/_/g, " ")}
                  </Badge>
                  {record.isFeatured && (
                    <Badge variant="default" className="bg-amber-500 text-white text-[10px] gap-1">
                      <Star className="size-2.5 fill-current" /> Featured
                    </Badge>
                  )}
                  {record.isPinned && (
                    <Badge variant="outline" className="border-primary/40 text-primary text-[10px] gap-1">
                      <Pin className="size-2.5" /> Pinned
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
                    <Eye className="size-3.5 mr-1" /> View Case Study & Specs
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Project
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                    <Star className="size-3.5 mr-1 text-amber-500" />
                    {record.isFeatured ? "Unfeature" : "Feature in Portfolio"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                    <Pin className="size-3.5 mr-1 text-primary" />
                    {record.isPinned ? "Unpin" : "Pin Project"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                    <Copy className="size-3.5 mr-1" /> Duplicate Project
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

              {/* Title & Description */}
              <h3 className="text-base font-bold leading-snug line-clamp-1 group-hover:text-primary transition-colors">
                {record.name}
              </h3>
              <span className="text-[10px] uppercase font-bold text-primary block mt-0.5">
                {record.category.replace(/_/g, " ")} • v{record.version || "1.0.0"}
              </span>

              <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                {record.description}
              </p>

              {/* Tech Stack Pills */}
              {techStack.length > 0 && (
                <div className="flex flex-wrap gap-1 my-3">
                  {techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold bg-muted text-foreground px-2 py-0.5 rounded border border-border/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Links */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs">
              <div className="flex items-center gap-2">
                {record.repositoryUrl && (
                  <a
                    href={record.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-foreground hover:text-primary transition-colors"
                  >
                    <Code className="size-3.5" /> Repository
                  </a>
                )}
              </div>

              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                >
                  <Globe className="size-3.5" /> Live Demo <ExternalLink className="size-3" />
                </a>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
