"use client";

import {
  Award,
  Calendar,
  ShieldCheck,
  ShieldAlert,
  ExternalLink,
  QrCode,
  FileText,
  Building,
  CheckCircle,
  Clock,
  Share2,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CertificateDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function CertificateDetailModal({
  isOpen,
  onClose,
  record,
}: CertificateDetailModalProps) {
  if (!record) return null;

  const issueStr = new Date(record.issueDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const isExpired = !record.noExpiration && record.expiryDate && new Date(record.expiryDate) < new Date();
  const expiryStr = record.noExpiration
    ? "Does Not Expire"
    : record.expiryDate
    ? new Date(record.expiryDate).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })
    : "N/A";

  const qrValue = record.verificationUrl || `https://identityos.app/verify/${record.verificationId || record.id}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
            <div className="flex items-start sm:items-center gap-3 min-w-0">
              <div className="flex size-12 sm:size-14 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-lg">
                {record.issuerLogo ? (
                  <img
                    src={record.issuerLogo}
                    alt={record.issuer}
                    className="size-12 sm:size-14 rounded-2xl object-cover"
                  />
                ) : (
                  <Award className="size-6 sm:size-8" />
                )}
              </div>
              <div className="min-w-0">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-primary block truncate">
                  {record.issuer} — {record.category.replace(/_/g, " ")}
                </span>
                <DialogTitle className="text-lg sm:text-xl font-bold leading-tight break-words">
                  {record.title}
                </DialogTitle>
                <p className="text-xs text-muted-foreground mt-0.5 font-medium">
                  Difficulty Level: <span className="font-semibold text-foreground">{record.level}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-1.5 shrink-0">
              <Badge variant={isExpired ? "destructive" : "default"}>
                {record.noExpiration ? "No Expiration" : isExpired ? "Expired" : "Active"}
              </Badge>
              {record.verificationStatus === "VERIFIED" ? (
                <Badge variant="default" className="bg-emerald-600 text-white flex items-center gap-1">
                  <ShieldCheck className="size-3" /> Verified Credential
                </Badge>
              ) : (
                <Badge variant="outline" className="text-muted-foreground flex items-center gap-1">
                  <ShieldAlert className="size-3" /> {record.verificationStatus}
                </Badge>
              )}
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Metadata Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl bg-muted/40 p-4 border border-border/60">
            <div>
              <p className="text-xs text-muted-foreground font-medium">Issue Date</p>
              <p className="text-sm font-bold text-foreground mt-0.5">{issueStr}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Expiry Status</p>
              <p className="text-sm font-bold text-foreground mt-0.5">{expiryStr}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Credential ID</p>
              <p className="text-xs font-mono font-bold text-foreground mt-0.5 truncate">
                {record.credentialId || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-medium">Serial No.</p>
              <p className="text-xs font-mono font-bold text-foreground mt-0.5 truncate">
                {record.certificateNumber || "N/A"}
              </p>
            </div>
          </div>

          {/* Verification & QR Code Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 p-4">
            <div className="space-y-1">
              <span className="text-[10px] uppercase font-bold text-primary tracking-wider flex items-center gap-1">
                <ShieldCheck className="size-3" /> Cryptographic Verification ID
              </span>
              <p className="text-sm font-mono font-bold text-foreground">
                {record.verificationId || `ID-CERT-${record.id.substring(0, 10).toUpperCase()}`}
              </p>
              <p className="text-xs text-muted-foreground">
                SHA-256 Signature Ready • Verified by {record.issuer}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {/* Clean QR Code with SCAN & VERIFY text (No outer box) */}
              <div className="flex flex-col items-center justify-center text-center space-y-0.5">
                <QrCode className="size-9 text-slate-800 dark:text-slate-200 shrink-0" />
                <span className="text-[7.5px] font-mono font-bold text-muted-foreground uppercase tracking-wider leading-none whitespace-nowrap">
                  SCAN &amp; VERIFY
                </span>
              </div>

              {record.verificationUrl && (
                <a
                  href={record.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-extrabold text-primary-foreground bg-primary hover:bg-primary/90 px-3.5 py-2.5 rounded-xl shadow-xs transition-all"
                >
                  <ExternalLink className="size-3.5" /> Verify Online
                </a>
              )}
            </div>
          </div>

          {/* Skills Linked */}
          {record.skills && record.skills.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Proven Capabilities & Linked Skills ({record.skills.length})
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {record.skills.map((s: string, idx: number) => (
                  <span
                    key={idx}
                    className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-lg border border-primary/20"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Description */}
          {record.description && (
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Curriculum & Description
              </h4>
              <p className="text-xs text-foreground leading-relaxed rounded-xl border border-border/60 p-3 bg-muted/20">
                {record.description}
              </p>
            </div>
          )}

          {/* Document & Image Links */}
          {(record.certificatePdf || record.certificateImage) && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Document Files
              </h4>
              <div className="flex flex-wrap gap-2">
                {record.certificatePdf && (
                  <a
                    href={record.certificatePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-2 rounded-xl border border-border"
                  >
                    <FileText className="size-4 text-primary" /> Certificate PDF
                  </a>
                )}
                {record.certificateImage && (
                  <a
                    href={record.certificateImage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-2 rounded-xl border border-border"
                  >
                    <FileText className="size-4 text-primary" /> Certificate Image
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
