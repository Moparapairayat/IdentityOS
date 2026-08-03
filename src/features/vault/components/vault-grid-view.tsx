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
  PUBLIC:       "border-slate-500/20 bg-slate-500/10 text-slate-500",
  INTERNAL:     "border-blue-500/20 bg-blue-500/10 text-blue-500",
  CONFIDENTIAL: "border-indigo-500/20 bg-indigo-500/10 text-indigo-500",
  SECRET:       "border-amber-500/20 bg-amber-500/10 text-amber-500",
  TOP_SECRET:   "border-rose-500/20 bg-rose-500/10 text-rose-500",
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
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {records.map((doc) => {
        const secColor = SECURITY_LEVEL_COLORS[doc.securityLevel] ?? "border-muted bg-muted text-muted-foreground";
        const isExpired = doc.hasExpiry && doc.expiryDate && new Date(doc.expiryDate) < new Date();
        const isExpiringSoon = doc.daysUntilExpiry !== null && doc.daysUntilExpiry >= 0 && doc.daysUntilExpiry <= 30;

        return (
          <div
            key={doc.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-sm transition-all hover:border-indigo-500/40 hover:shadow-md"
          >
            <div className="space-y-3">
              {/* Header Badge Row */}
              <div className="flex items-center justify-between gap-2">
                <Badge variant="outline" className={`text-[10px] font-bold ${secColor}`}>
                  {doc.securityLevel}
                </Badge>
                <div className="flex items-center gap-1.5">
                  {doc.integrityStatus === "VERIFIED" ? (
                    <Badge variant="secondary" className="text-[9px] gap-1 text-emerald-600 bg-emerald-500/10">
                      <CheckCircle2 className="size-2.5" /> Hash Verified
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-[9px] gap-1 text-amber-600 bg-amber-500/10">
                      <AlertTriangle className="size-2.5" /> Unverified
                    </Badge>
                  )}
                  {doc.isPasswordProtected && (
                    <Badge variant="secondary" className="text-[9px] gap-1 text-indigo-600 bg-indigo-500/10">
                      <LockKeyhole className="size-2.5" /> Protected
                    </Badge>
                  )}
                </div>
              </div>

              {/* Title & Description */}
              <div>
                <h4
                  onClick={() => onView(doc)}
                  className="text-sm font-bold text-foreground hover:text-indigo-500 cursor-pointer transition-colors line-clamp-1"
                >
                  {doc.title}
                </h4>
                {doc.issuer && (
                  <p className="text-[11px] text-muted-foreground mt-0.5">
                    Issued by <span className="font-semibold text-foreground">{doc.issuer}</span>
                    {doc.issuingCountry && ` · ${doc.issuingCountry}`}
                  </p>
                )}
                {doc.description && (
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{doc.description}</p>
                )}
              </div>

              {/* Expiry & Metadata */}
              <div className="space-y-1 pt-1">
                {doc.hasExpiry && (
                  <div className="flex items-center gap-1.5 text-[10px]">
                    <Clock className="size-3 text-muted-foreground" />
                    <span className={isExpired ? "font-bold text-rose-500" : isExpiringSoon ? "font-bold text-amber-500" : "text-muted-foreground"}>
                      {isExpired
                        ? "EXPIRED"
                        : `Expires: ${new Date(doc.expiryDate).toLocaleDateString()} (${doc.daysUntilExpiry}d left)`}
                    </span>
                  </div>
                )}
                <div className="flex flex-wrap gap-1 text-[10px] text-muted-foreground">
                  <span>Type: {doc.fileType?.toUpperCase()}</span>
                  <span>·</span>
                  <span>Size: {(doc.fileSize / 1024).toFixed(0)} KB</span>
                  <span>·</span>
                  <span className="font-bold text-indigo-500">Security Score: {doc.securityScore}%</span>
                </div>
              </div>
            </div>

            {/* Actions Row */}
            <div className="flex items-center justify-between border-t border-border/60 pt-3 mt-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onView(doc)}
                className="h-7 text-xs gap-1 px-2 text-indigo-500 hover:text-indigo-600 font-semibold"
              >
                <Eye className="size-3.5" /> View
              </Button>

              <div className="flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onVerify(doc.id)}
                  title="Verify SHA-256 Hash Integrity"
                  className="h-7 size-7 p-0 text-emerald-500 hover:text-emerald-600"
                >
                  <ShieldCheck className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(doc)}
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
                    className="h-7 size-7 p-0 text-muted-foreground hover:text-foreground"
                  >
                    <Archive className="size-3.5" />
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(doc.id)}
                  className="h-7 size-7 p-0 text-rose-500 hover:text-rose-600"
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
