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
  Users,
  Code,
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
  avatarUrl?: string | null;
  bio?: string | null;
  group: string;
  followers: number;
  following: number;
  repositories: number;
  stars: number;
  publications: number;
  projects: number;
  skills: string[];
  verificationStatus: string;
  verificationBadge?: string | null;
  isFeatured: boolean;
  isPinned: boolean;
  isFavorite: boolean;
  isArchived: boolean;
}

interface ProfessionalGridViewProps {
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

export function ProfessionalGridView({
  records,
  onView,
  onEdit,
  onDuplicate,
  onTogglePinned,
  onToggleFavorite,
  onToggleFeatured,
  onArchive,
  onDelete,
}: ProfessionalGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <BriefcaseBusiness className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Professional Profiles Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Catalog GitHub, LinkedIn, Google Scholar, ORCID, Kaggle, and personal portfolio links.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const platformName = record.customPlatformName || record.platform.replace(/_/g, " ");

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
              {/* Header Badges */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                    {platformName}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {record.group.replace(/_/g, " ")}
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
                  {record.isFavorite && (
                    <Heart className="size-3.5 text-rose-500 fill-current shrink-0" />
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
                    <Eye className="size-3.5 mr-1" /> Inspect Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onEdit(record)}>
                    <Edit className="size-3.5 mr-1" /> Edit Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onTogglePinned(record.id)}>
                    <Pin className="size-3.5 mr-1 text-primary" />
                    {record.isPinned ? "Unpin Profile" : "Pin Profile"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onToggleFavorite(record.id)}>
                    <Heart className="size-3.5 mr-1 text-rose-500" />
                    {record.isFavorite ? "Remove Favorite" : "Mark as Favorite"}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onToggleFeatured(record.id)}>
                    <Star className="size-3.5 mr-1 text-amber-500" />
                    {record.isFeatured ? "Unfeature" : "Feature in Hub"}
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
              </div>

              {/* Profile Main Info */}
              <div className="flex items-center gap-3 my-2">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary font-bold text-base shrink-0 overflow-hidden border border-primary/20">
                  {record.avatarUrl ? (
                    <img
                      src={record.avatarUrl}
                      alt={record.username}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // BUG-009 FIX: Graceful fallback on broken avatar image
                        const target = e.currentTarget;
                        target.style.display = "none";
                        if (target.parentElement) {
                          target.parentElement.textContent = record.username.charAt(0).toUpperCase();
                        }
                      }}
                    />
                  ) : (
                    record.username.charAt(0).toUpperCase()
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-bold leading-snug truncate group-hover:text-primary transition-colors">
                    {record.displayName || `@${record.username}`}
                  </h3>
                  <span className="text-xs text-muted-foreground font-mono truncate block">
                    @{record.username}
                  </span>
                </div>
              </div>

              {record.bio && (
                <p className="mt-2 text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                  {record.bio}
                </p>
              )}

              {/* Metrics Row */}
              <div className="grid grid-cols-3 gap-2 my-3 rounded-xl bg-muted/40 p-2 text-center text-[10px]">
                <div>
                  <span className="text-muted-foreground block font-medium">Followers</span>
                  <span className="font-bold text-foreground">{record.followers.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block font-medium">Repos/Works</span>
                  <span className="font-bold text-foreground">
                    {record.repositories || record.publications || record.projects || 0}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block font-medium">Stars</span>
                  <span className="font-bold text-foreground">{record.stars.toLocaleString()}</span>
                </div>
              </div>

              {/* Skills Chips */}
              {record.skills.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {record.skills.slice(0, 4).map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold bg-muted text-foreground px-2 py-0.5 rounded border border-border/50"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Direct Link */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs">
              <span className="text-[10px] text-muted-foreground font-mono truncate max-w-[180px]">
                {record.profileUrl}
              </span>
              <a
                href={record.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-primary hover:underline"
              >
                Visit Profile <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
