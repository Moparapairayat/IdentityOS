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
  level: string;
  yearsOfExperience: number;
  confidenceScore: number;
  verificationStatus: string;
  isFeatured: boolean;
  isPinned: boolean;
  isArchived: boolean;
  evidences: any[];
}

interface SkillsTableViewProps {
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

export function SkillsTableView({
  records,
  onView,
  onEdit,
  onAddEvidence,
  onDuplicate,
  onTogglePinned,
  onToggleFeatured,
  onArchive,
  onDelete,
}: SkillsTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Sparkles className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No skills found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Skill Name</th>
            <th className="px-4 py-3.5">Category & Level</th>
            <th className="px-4 py-3.5">Confidence Score</th>
            <th className="px-4 py-3.5">Evidence Items</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const evidenceCount = record.evidences?.length || 0;

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground max-w-xs">
                  <div>
                    <span className="font-semibold line-clamp-1 flex items-center gap-1.5">
                      {record.name}
                      {record.isPinned && <Pin className="size-3 text-primary shrink-0" />}
                      {record.isFeatured && <Star className="size-3 text-amber-500 fill-current shrink-0" />}
                    </span>
                    <span className="text-[10px] text-muted-foreground block font-mono">
                      {record.yearsOfExperience} years experience
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant="secondary" className="text-[10px] uppercase font-semibold block w-fit mb-0.5">
                    {record.category.replace(/_/g, " ")}
                  </Badge>
                  <span className="text-[10px] font-bold text-primary">{record.level}</span>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-extrabold text-primary">{record.confidenceScore}%</span>
                    <div className="h-1.5 w-16 rounded-full bg-muted overflow-hidden">
                      <div className="h-full bg-primary" style={{ width: `${record.confidenceScore}%` }} />
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant="outline" className="text-[10px] font-semibold">
                    <FileCheck className="size-3 mr-1 text-emerald-500" />
                    {evidenceCount} Evidence Link{evidenceCount === 1 ? "" : "s"}
                  </Badge>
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
                    <DropdownMenuItem onClick={() => onAddEvidence(record)}>
                      <Plus className="size-3.5 mr-1 text-emerald-500" /> Attach Evidence
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(record)}>
                      <Edit className="size-3.5 mr-1" /> Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                      <Pin className="size-3.5 mr-1 text-primary" />
                      {record.isPinned ? "Unpin" : "Pin"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                      <Star className="size-3.5 mr-1 text-amber-500" />
                      {record.isFeatured ? "Unfeature" : "Feature"}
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
