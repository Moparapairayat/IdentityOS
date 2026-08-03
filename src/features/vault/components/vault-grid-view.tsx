"use client";

import { useState } from "react";
import {
  FileKey,
  ShieldCheck,
  ShieldAlert,
  LockKeyhole,
  Eye,
  Edit,
  Trash2,
  Archive,
  RotateCcw,
  Clock,
  Download,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface VaultGridViewProps {
  records: any[];
  onView: (record: any) => void;
  onEdit: (record: any) => void;
  onVerify: (id: string) => void;
  onArchive: (id: string) => void;
  onRestore?: (id: string) => void;
  onDelete: (id: string) => void;
}

const SECURITY_LEVEL_COLORS: Record<string, string> = {
  PUBLIC:       "border-sky-500/50 bg-sky-500/20 text-sky-700 dark:text-sky-300 font-extrabold",
  INTERNAL:     "border-blue-500/50 bg-blue-500/20 text-blue-700 dark:text-blue-300 font-extrabold",
  CONFIDENTIAL: "border-indigo-500/50 bg-indigo-500/20 text-indigo-700 dark:text-indigo-300 font-extrabold",
  SECRET:       "border-amber-500/50 bg-amber-500/20 text-amber-700 dark:text-amber-300 font-extrabold",
  TOP_SECRET:   "border-rose-500/50 bg-rose-500/20 text-rose-700 dark:text-rose-300 font-extrabold",
};

export function VaultGridView({
  records,
  onView,
  onEdit,
  onVerify,
  onArchive,
  onRestore,
  onDelete,
}: VaultGridViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed border-border bg-card text-center">
        <LockKeyhole className="size-12 text-indigo-500/40 mb-3" />
        <p className="text-sm font-bold text-foreground">No Vault Documents Found</p>
        <p className="text-xs text-muted-foreground mt-1 max-w-xs">
          Upload sensitive identity evidence, passports, degrees, or keys to keep them encrypted and zero-trust protected.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {records.map((doc) => {
        const secColor = SECURITY_LEVEL_COLORS[doc.securityLevel] ?? "border-muted bg-muted text-muted-foreground";
        const isExpired = doc.hasExpiry && doc.expiryDate && new Date(doc.expiryDate) < new Date();
        const isExpiringSoon = doc.daysUntilExpiry !== null && doc.daysUntilExpiry >= 0 && doc.daysUntilExpiry <= 30;

        const isImage =
          doc.fileUrl &&
          !doc.fileUrl.includes("identityos.dev") &&
          (doc.mimeType?.startsWith("image") ||
            ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(doc.fileType?.toLowerCase()) ||
            doc.fileUrl.startsWith("data:image"));

        return (
          <div
            key={doc.id}
            className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all hover:border-emerald-500/40 hover:shadow-md"
          >
            {/* Top Live Image / Cover Preview Header */}
            <div className="relative h-32 w-full overflow-hidden bg-muted/40 border-b border-border/60">
              {isImage ? (
                doc.isPasswordProtected ? (
                  <div className="relative h-full w-full flex flex-col items-center justify-center bg-amber-500/10 backdrop-blur-md p-3 text-center">
                    <div className="flex size-9 items-center justify-center rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400 mb-1">
                      <LockKeyhole className="size-4" />
                    </div>
                    <span className="text-[11px] font-bold text-amber-600 dark:text-amber-400">Password Protected</span>
                  </div>
                ) : (
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src={doc.fileUrl}
                      alt={doc.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-80" />
                    <button
                      onClick={() => onView(doc)}
                      className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-[2px] text-white font-bold text-xs gap-1.5"
                    >
                      <Eye className="size-4" /> Quick View
                    </button>
                  </div>
                )
              ) : (
                <div className="relative h-full w-full flex items-center justify-between p-4 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white">
                  <div className="space-y-1 z-10">
                    <span className="text-[10px] font-bold tracking-wider uppercase opacity-80 text-emerald-400">
                      {doc.category || "Vault Record"}
                    </span>
                    <h5 className="font-bold text-xs line-clamp-1 text-white">{doc.title}</h5>
                  </div>
                  <div className="flex size-11 items-center justify-center rounded-xl bg-white/10 backdrop-blur-md text-white font-bold text-xs uppercase z-10 border border-white/20">
                    {doc.fileType || "DOC"}
                  </div>
                </div>
              )}

              {/* Floating Status Badges over Header */}
              <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none z-20">
                <Badge variant="outline" className={`text-[10px] font-extrabold backdrop-blur-md shadow-xs bg-card/95 dark:bg-slate-900/95 border px-2.5 py-0.5 ${secColor}`}>
                  {doc.securityLevel}
                </Badge>

                <div className="flex items-center gap-1">
                  {doc.integrityStatus === "VERIFIED" ? (
                    <Badge variant="secondary" className="text-[9px] font-bold gap-1 text-emerald-600 dark:text-emerald-400 bg-card/95 dark:bg-slate-900/95 border border-emerald-500/30 backdrop-blur-md shadow-2xs px-2 py-0.5">
                      <CheckCircle2 className="size-2.5 text-emerald-500" /> Hash Verified
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-[9px] font-bold gap-1 text-amber-600 dark:text-amber-400 bg-card/95 dark:bg-slate-900/95 border border-amber-500/30 backdrop-blur-md shadow-2xs px-2 py-0.5">
                      <AlertTriangle className="size-2.5 text-amber-500" /> Unverified
                    </Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Main Content Body */}
            <div className="p-4 space-y-2.5 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <div>
                  <h4
                    onClick={() => onView(doc)}
                    className="text-sm font-bold text-foreground hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer transition-colors line-clamp-1"
                  >
                    {doc.title}
                  </h4>
                  {doc.issuer && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-1">
                      Issued by <span className="font-semibold text-foreground">{doc.issuer}</span>
                      {doc.issuingCountry && ` · ${doc.issuingCountry}`}
                    </p>
                  )}
                </div>

                {doc.description && (
                  <p className="text-xs text-muted-foreground/80 line-clamp-1">
                    {doc.description}
                  </p>
                )}
              </div>

              {/* Natural Micro Pills */}
              <div className="space-y-1.5 pt-2 border-t border-border/40">
                <div className="flex flex-wrap items-center gap-1.5 text-[10px]">
                  {doc.hasExpiry && (
                    <span
                      className={`inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-lg border ${
                        isExpired
                          ? "bg-rose-500/10 text-rose-600 border-rose-500/20"
                          : isExpiringSoon
                          ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
                          : "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                      }`}
                    >
                      <Clock className="size-2.5" />
                      {isExpired ? "EXPIRED" : `Exp: ${new Date(doc.expiryDate).toLocaleDateString()} (${doc.daysUntilExpiry}d)`}
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                    <ShieldCheck className="size-2.5" /> {doc.securityScore || 85}% Zero-Trust
                  </span>

                  <span className="inline-flex items-center gap-1 font-medium px-2 py-0.5 rounded-lg bg-muted text-muted-foreground border border-border">
                    {doc.fileType?.toUpperCase()} · {(doc.fileSize / 1024).toFixed(0)} KB
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-muted/20 border-t border-border/60">
              <Button
                variant="default"
                size="sm"
                onClick={() => onView(doc)}
                className="h-7 text-xs font-semibold gap-1 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg shadow-2xs"
              >
                <Eye className="size-3.5" /> View
              </Button>

              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onVerify(doc.id)}
                  title="Verify SHA-256 Hash Integrity"
                  className="h-7 size-7 p-0 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
                >
                  <ShieldCheck className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(doc)}
                  title="Edit Record"
                  className="h-7 size-7 p-0 text-muted-foreground hover:text-foreground"
                >
                  <Edit className="size-3.5" />
                </Button>
                {doc.isArchived ? (
                  onRestore && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onRestore(doc.id)}
                      title="Restore Record"
                      className="h-7 size-7 p-0 text-muted-foreground hover:text-foreground"
                    >
                      <RotateCcw className="size-3.5" />
                    </Button>
                  )
                ) : (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onArchive(doc.id)}
                    title="Archive Record"
                    className="h-7 size-7 p-0 text-muted-foreground hover:text-foreground"
                  >
                    <Archive className="size-3.5" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(doc.id)}
                  title="Delete Record"
                  className="h-7 size-7 p-0 text-rose-500 hover:text-rose-600 hover:bg-rose-500/10"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
