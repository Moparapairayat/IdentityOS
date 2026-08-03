"use client";

import { useState } from "react";
import {
  Archive,
  Ban,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Lock,
  MoreVertical,
  QrCode,
  RotateCcw,
  ShieldCheck,
  Share2,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuItem } from "@/components/ui/dropdown-menu";

interface ShareLinkItem {
  id: string;
  token: string;
  slug?: string | null;
  title: string;
  description?: string | null;
  targetRecipient?: string | null;
  recipientType: string;
  permissionType: string;
  isPasswordProtected: boolean;
  expiresAt?: Date | null;
  maxViews?: number | null;
  currentViews: number;
  isActive: boolean;
  isArchived: boolean;
  qrCodeUrl?: string | null;
  verificationId?: string | null;
  allowedModules: string[];
}

interface ShareLinkGridViewProps {
  records: ShareLinkItem[];
  onView: (record: ShareLinkItem) => void;
  onRevoke: (id: string) => void;
  onArchive: (id: string, isArchived: boolean) => void;
  onDelete: (id: string) => void;
}

export function ShareLinkGridView({
  records,
  onView,
  onRevoke,
  onArchive,
  onDelete,
}: ShareLinkGridViewProps) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const handleCopyLink = (token: string) => {
    const fullUrl = `${window.location.origin}/access/${token}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedToken(token);
    setTimeout(() => setCopiedToken(null), 2500);
  };

  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <Share2 className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Share Links Generated</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Create permissioned share links to grant secure, revocable access to specific people or organizations.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((record) => {
        const isCopied = copiedToken === record.token;
        const publicUrl = `/access/${record.token}`;

        return (
          <div
            key={record.id}
            className={`group relative flex flex-col justify-between rounded-2xl border bg-card p-5 shadow-sm transition-all hover:border-primary/40 hover:shadow-md ${
              !record.isActive
                ? "border-destructive/40 bg-muted/20 opacity-75"
                : "border-border/80"
            }`}
          >
            <div>
              {/* Badges Header */}
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                    {record.recipientType.replace(/_/g, " ")}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {record.permissionType.replace(/_/g, " ")}
                  </Badge>
                  {record.isPasswordProtected && (
                    <Badge variant="default" className="bg-amber-600 text-white text-[10px] gap-1">
                      <Lock className="size-2.5" /> Locked
                    </Badge>
                  )}
                  {!record.isActive && (
                    <Badge variant="destructive" className="text-[10px]">
                      Revoked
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
                    <Eye className="size-3.5 mr-1" /> Inspect & Test Link
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleCopyLink(record.token)}>
                    <Copy className="size-3.5 mr-1" /> Copy Shareable URL
                  </DropdownMenuItem>
                  {record.isActive && (
                    <DropdownMenuItem onClick={() => onRevoke(record.id)} className="text-destructive font-semibold">
                      <Ban className="size-3.5 mr-1" /> Revoke Access Now
                    </DropdownMenuItem>
                  )}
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
                    <Trash2 className="size-3.5 mr-1" /> Delete Permanently
                  </DropdownMenuItem>
                </DropdownMenu>
              </div>

              {/* Title & Target */}
              <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                {record.title}
                <span className="text-xs font-mono font-normal text-muted-foreground">{record.currentViews} Views</span>
              </h3>

              {record.targetRecipient && (
                <p className="text-xs font-semibold text-primary mt-0.5">
                  Target: {record.targetRecipient}
                </p>
              )}

              {record.verificationId && (
                <div className="mt-2 flex items-center gap-1.5 text-[10px] font-mono text-muted-foreground">
                  <ShieldCheck className="size-3 text-emerald-500 shrink-0" />
                  <span>Integrity ID: {record.verificationId}</span>
                </div>
              )}

              {/* Permitted Modules Pills */}
              <div className="mt-3.5 flex flex-wrap gap-1">
                {record.allowedModules.slice(0, 4).map((mod, i) => (
                  <span key={i} className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground font-semibold">
                    {mod}
                  </span>
                ))}
                {record.allowedModules.length > 4 && (
                  <span className="rounded-md bg-muted px-2 py-0.5 text-[10px] font-mono text-muted-foreground">
                    +{record.allowedModules.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-3 text-xs">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyLink(record.token)}
                className="h-8 text-xs font-semibold gap-1.5"
              >
                {isCopied ? (
                  <>
                    <Check className="size-3.5 text-emerald-500" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5" /> Copy Link
                  </>
                )}
              </Button>

              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Open Portal <ExternalLink className="size-3" />
              </a>
            </div>
          </div>
        );
      })}
    </div>
  );
}
