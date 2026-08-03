"use client";

import { useState } from "react";
import { Link as LinkIcon, Copy, Check, ExternalLink, ArrowUp, ArrowDown, Pin, Heart, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface LinkItem {
  id: string;
  platform: string;
  customPlatformName?: string | null;
  username: string;
  displayName?: string | null;
  profileUrl: string;
  group: string;
  isPinned: boolean;
  isFavorite: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

interface ProfessionalLinkManagerProps {
  records: LinkItem[];
  onReorder: (items: { id: string; sortOrder: number }[]) => Promise<void>;
  onTogglePinned: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}

export function ProfessionalLinkManager({
  records,
  onReorder,
  onTogglePinned,
  onToggleFavorite,
}: ProfessionalLinkManagerProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= records.length) return;

    const newRecords = [...records];
    const temp = newRecords[index];
    newRecords[index] = newRecords[targetIndex];
    newRecords[targetIndex] = temp;

    const updatedOrders = newRecords.map((r, i) => ({ id: r.id, sortOrder: i + 1 }));
    await onReorder(updatedOrders);
  };

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <LinkIcon className="size-8 text-primary mb-2" />
        <h3 className="text-lg font-semibold">No Links Available in Manager</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add professional profiles to manage links, copy direct URLs, and adjust link display order.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <LinkIcon className="size-5 text-primary" />
            Central Digital Identity Link Manager
          </h3>
          <p className="text-xs text-muted-foreground">
            Reorder, pin, copy, and manage all verified profile links across developer, research, and social platforms
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {records.length} Total Links
        </Badge>
      </div>

      <div className="space-y-2">
        {records.map((record, index) => {
          const platformName = record.customPlatformName || record.platform.replace(/_/g, " ");

          return (
            <div
              key={record.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/60 p-3.5 transition-all hover:border-primary/40 hover:bg-card hover:shadow-sm"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex flex-col gap-0.5 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={index === 0}
                    onClick={() => handleMove(index, "up")}
                    className="size-5 rounded"
                  >
                    <ArrowUp className="size-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    disabled={index === records.length - 1}
                    onClick={() => handleMove(index, "down")}
                    className="size-5 rounded"
                  >
                    <ArrowDown className="size-3" />
                  </Button>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground truncate">
                      {record.displayName || `@${record.username}`}
                    </span>
                    <Badge variant="secondary" className="text-[10px] uppercase font-semibold">
                      {platformName}
                    </Badge>
                    {record.isPinned && <Pin className="size-3 text-primary shrink-0" />}
                    {record.isFavorite && <Heart className="size-3 text-rose-500 fill-current shrink-0" />}
                  </div>
                  <span className="text-xs text-muted-foreground font-mono truncate block mt-0.5">
                    {record.profileUrl}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onTogglePinned(record.id)}
                  className="h-8 text-xs gap-1"
                >
                  <Pin className="size-3" /> {record.isPinned ? "Unpin" : "Pin"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onToggleFavorite(record.id)}
                  className="h-8 text-xs gap-1 text-rose-500 hover:text-rose-600"
                >
                  <Heart className="size-3" /> {record.isFavorite ? "Saved" : "Favorite"}
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleCopyLink(record.profileUrl, record.id)}
                  className="h-8 text-xs gap-1 font-semibold"
                >
                  {copiedId === record.id ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
                  {copiedId === record.id ? "Copied" : "Copy URL"}
                </Button>
                <a
                  href={record.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="size-4" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
