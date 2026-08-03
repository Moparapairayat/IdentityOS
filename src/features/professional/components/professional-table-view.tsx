"use client";

import {
  Archive,
  BriefcaseBusiness,
  Copy,
  Edit,
  ExternalLink,
  Eye,
  Heart,
  MoreVertical,
  Pin,
  RotateCcw,
  ShieldCheck,
  Star,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface ProfileItem {
  id: string;
  platform: string;
  customPlatformName?: string | null;
  username: string;
  displayName?: string | null;
  profileUrl: string;
  group: string;
  followers: number;
  repositories: number;
  stars: number;
  verificationStatus: string;
  isFeatured: boolean;
  isPinned: boolean;
  isFavorite: boolean;
  isArchived: boolean;
}

interface ProfessionalTableViewProps {
  records: ProfileItem[];
  onView: (record: ProfileItem) => void;
  onEdit: (record: ProfileItem) => void;
  onDuplicate: (id: string) => void;
  onTogglePinned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
  onToggleFeatured: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ProfessionalTableView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onTogglePinned,
  onToggleFavorite,
  onToggleFeatured,
  onArchive,
  onDelete,
}: ProfessionalTableViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <BriefcaseBusiness className="size-8 text-muted-foreground mb-2" />
        <p className="text-sm font-medium">No professional profiles found</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-sm">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border bg-muted/50 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <tr>
            <th className="px-4 py-3.5">Platform & Identity</th>
            <th className="px-4 py-3.5">Group / Category</th>
            <th className="px-4 py-3.5">Metrics (Followers / Stars)</th>
            <th className="px-4 py-3.5">Verification</th>
            <th className="px-4 py-3.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border/60">
          {records.map((record) => {
            const platformName = record.customPlatformName || record.platform.replace(/_/g, " ");

            return (
              <tr key={record.id} className="transition-colors hover:bg-accent/40">
                <td className="px-4 py-3 font-semibold text-foreground max-w-xs">
                  <div>
                    <span className="font-semibold line-clamp-1 flex items-center gap-1.5">
                      {record.displayName || `@${record.username}`}
                      {record.isPinned && <Pin className="size-3 text-primary shrink-0" />}
                      {record.isFavorite && <Heart className="size-3 text-rose-500 fill-current shrink-0" />}
                    </span>
                    <span className="text-[10px] text-muted-foreground block font-mono">
                      {platformName} • @{record.username}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  <Badge variant="secondary" className="text-[10px] uppercase font-semibold">
                    {record.group.replace(/_/g, " ")}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap font-mono">
                  <span className="font-semibold text-foreground">{record.followers.toLocaleString()}</span> followers •{" "}
                  <span className="font-semibold text-amber-500">{record.stars.toLocaleString()}</span> stars
                </td>
                <td className="px-4 py-3 text-xs whitespace-nowrap">
                  {record.verificationStatus === "VERIFIED" ? (
                    <Badge variant="default" className="bg-emerald-600 text-white text-[10px] gap-1">
                      <ShieldCheck className="size-3" /> Verified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-[10px]">
                      {record.verificationStatus}
                    </Badge>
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
                      <Eye className="size-3.5 mr-1" /> View Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onEdit(record)}>
                      <Edit className="size-3.5 mr-1" /> Edit Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                      <Pin className="size-3.5 mr-1 text-primary" />
                      {record.isPinned ? "Unpin" : "Pin"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onToggleFavorite(record.id)}>
                      <Heart className="size-3.5 mr-1 text-rose-500" />
                      {record.isFavorite ? "Unfavorite" : "Favorite"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                      <Star className="size-3.5 mr-1 text-amber-500" />
                      {record.isFeatured ? "Unfeature" : "Feature"}
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => onDuplicate(record.id)}>
                      <Copy className="size-3.5 mr-1" /> Duplicate Link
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
