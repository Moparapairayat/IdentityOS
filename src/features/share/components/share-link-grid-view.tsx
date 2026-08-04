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
  RotateCcw,
  ShieldCheck,
  Share2,
  Trash2,
} from "lucide-react";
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
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <Share2 className="size-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Share Links Generated</h3>
        <p className="text-xs text-muted-foreground max-w-sm">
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
            className={`group relative flex flex-col justify-between rounded-3xl border bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md transition-all space-y-4 ${
              !record.isActive
                ? "border-rose-500/40 bg-rose-500/5 opacity-80"
                : "border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-500/40"
            }`}
          >
            {/* Background Watermark SVG clipped inside rounded card container */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
              <div className="absolute -right-6 -bottom-6 opacity-[0.03] group-hover:scale-110 transition-transform">
                <Share2 className="size-48 text-emerald-900 dark:text-emerald-200" />
              </div>
            </div>

            <div className="relative z-10 space-y-3">
              {/* Badges Header */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    {record.recipientType.replace(/_/g, " ")}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                    {record.permissionType.replace(/_/g, " ")}
                  </span>
                  {record.isPasswordProtected && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 flex items-center gap-1">
                      <Lock className="size-2.5" /> Locked
                    </span>
                  )}
                  {!record.isActive && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-600 border border-rose-500/20">
                      Revoked
                    </span>
                  )}
                </div>

                <DropdownMenu
                  trigger={
                    <Button variant="ghost" size="icon" className="size-8 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer">
                      <MoreVertical className="size-4" />
                    </Button>
                  }
                >
                  <DropdownMenuItem onClick={() => onView(record)}>
                    <Eye className="size-3.5 mr-1.5 shrink-0" /> Inspect & Test Link
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => handleCopyLink(record.token)}>
                    <Copy className="size-3.5 mr-1.5 shrink-0" /> Copy Shareable URL
                  </DropdownMenuItem>
                  {record.isActive && (
                    <DropdownMenuItem onClick={() => onRevoke(record.id)} className="text-rose-600 font-bold">
                      <Ban className="size-3.5 mr-1.5 shrink-0" /> Revoke Access Now
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => onArchive(record.id, record.isArchived)}>
                    {record.isArchived ? (
                      <>
                        <RotateCcw className="size-3.5 mr-1.5 shrink-0" /> Unarchive
                      </>
                    ) : (
                      <>
                        <Archive className="size-3.5 mr-1.5 shrink-0" /> Archive
                      </>
                    )}
                  </DropdownMenuItem>
                  <DropdownMenuItem destructive onClick={() => onDelete(record.id)}>
                    <Trash2 className="size-3.5 mr-1.5 shrink-0" /> Delete Permanently
                  </DropdownMenuItem>
                </DropdownMenu>
              </div>

              {/* Title & Target */}
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {record.title}
                  </h3>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 shrink-0">
                    {record.currentViews} Views
                  </span>
                </div>

                {record.targetRecipient && (
                  <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Target: {record.targetRecipient}
                  </p>
                )}
              </div>

              {/* Integrity ID Code Block */}
              {record.verificationId && (
                <div className="flex items-center gap-1.5 bg-slate-100/80 dark:bg-slate-950/70 px-2.5 py-1.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 text-[10px] font-mono text-slate-600 dark:text-slate-400">
                  <ShieldCheck className="size-3.5 text-emerald-500 shrink-0" />
                  <span>Integrity ID: {record.verificationId}</span>
                </div>
              )}

              {/* Permitted Modules Pills */}
              <div className="flex flex-wrap gap-1 pt-1">
                {record.allowedModules.slice(0, 4).map((mod, i) => (
                  <span
                    key={i}
                    className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold"
                  >
                    {mod}
                  </span>
                ))}
                {record.allowedModules.length > 4 && (
                  <span className="px-2 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-bold">
                    +{record.allowedModules.length - 4} more
                  </span>
                )}
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="pt-3 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleCopyLink(record.token)}
                className="h-8 text-xs font-bold px-3 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
              >
                {isCopied ? (
                  <>
                    <Check className="size-3.5 text-emerald-500 mr-1" /> Copied!
                  </>
                ) : (
                  <>
                    <Copy className="size-3.5 mr-1" /> Copy Link
                  </>
                )}
              </Button>

              <a
                href={publicUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-8 px-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-colors"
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
