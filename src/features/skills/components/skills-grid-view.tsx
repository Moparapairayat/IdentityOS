"use client";

import {
  Archive,
  Brain,
  Copy,
  Edit,
  Eye,
  FileCheck,
  MoreVertical,
  Pin,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface SkillItem {
  id: string;
  name: string;
  category: string;
  subcategory?: string | null;
  description?: string | null;
  level: string;
  yearsOfExperience: number;
  confidenceScore: number;
  verificationStatus: string;
  isFeatured: boolean;
  isPinned: boolean;
  isArchived: boolean;
  evidences: any[];
}

interface SkillsGridViewProps {
  records: SkillItem[];
  onView: (record: SkillItem) => void;
  onEdit: (record: SkillItem) => void;
  onAddEvidence: (record: SkillItem) => void;
  onDuplicate: (id: string) => void;
  onTogglePinned: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function SkillsGridView({
  records,
  onView,
  onEdit,
  onAddEvidence,
  onDuplicate,
  onTogglePinned,
  onToggleFeatured,
  onArchive,
  onDelete,
}: SkillsGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Sparkles className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Skills Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Catalog programming languages, frameworks, AI models, and software engineering capabilities backed by real evidence.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const evidenceCount = record.evidences?.length || 0;

        return (
          <div
            key={record.id}
            className={`group relative flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md ${
              record.isFeatured
                ? "border-amber-500/40 bg-gradient-to-b from-amber-500/5 via-card to-card"
                : "border-border/80"
            }`}
          >
            <div>
              {/* Badges Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                    {record.category.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {record.level}
                  </Badge>
                  {record.verificationStatus === "VERIFIED" && (
                    <Badge variant="default" className="bg-emerald-600 text-white text-[10px] gap-1">
                      <ShieldCheck className="size-2.5" /> Verified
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
                    <Eye className="size-3.5 mr-1" /> View Evidence & Graph
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onAddEvidence(record)}>
                    <Plus className="size-3.5 mr-1 text-emerald-500" /> Attach Evidence
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Skill
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                    <Pin className="size-3.5 mr-1 text-primary" />
                    {record.isPinned ? "Unpin" : "Pin Skill"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                    <Star className="size-3.5 mr-1 text-amber-500" />
                    {record.isFeatured ? "Unfeature" : "Feature Skill"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                    <Copy className="size-3.5 mr-1" /> Duplicate Skill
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

              {/* Title */}
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                {record.name}
                <span className="text-xs font-mono font-normal text-muted-foreground">{record.yearsOfExperience} yrs exp</span>
              </h3>

              {record.subcategory && (
                <span className="text-[10px] uppercase font-bold text-primary block mt-0.5">
                  {record.subcategory}
                </span>
              )}

              {record.description && (
                <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {record.description}
                </p>
              )}

              {/* Confidence Score Bar */}
              <div className="mt-4 space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground font-semibold flex items-center gap-1">
                    <Brain className="size-3.5 text-primary" /> AI Confidence Score
                  </span>
                  <span className="font-extrabold font-mono text-primary">{record.confidenceScore}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary/70 to-primary transition-all duration-500"
                    style={{ width: `${record.confidenceScore}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Footer Evidence Count */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs">
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                <FileCheck className="size-3.5" />
                {evidenceCount} Evidence Link{evidenceCount === 1 ? "" : "s"}
              </span>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => onAddEvidence(record)}
                className="h-7 text-[11px] font-semibold text-primary hover:bg-primary/10 px-2"
              >
                + Evidence
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
