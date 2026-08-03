"use client";

import { useState } from "react";
import { LockKeyhole, ShieldCheck, Download, Copy, CheckCheck, X, FileKey, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface VaultDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any;
  onVerifyIntegrity: (id: string) => void;
}

export function VaultDetailModal({
  isOpen,
  onClose,
  record,
  onVerifyIntegrity,
}: VaultDetailModalProps) {
  const [copiedHash, setCopiedHash] = useState(false);

  if (!isOpen || !record) return null;

  const handleCopyHash = () => {
    if (record.sha256Hash) {
      navigator.clipboard.writeText(record.sha256Hash);
      setCopiedHash(true);
      setTimeout(() => setCopiedHash(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl border border-border bg-card p-6 shadow-xl space-y-5 my-8">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-border/60 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] font-bold text-indigo-500 border-indigo-500/20 bg-indigo-500/10">
                {record.securityLevel}
              </Badge>
              <Badge variant="secondary" className="text-[10px]">
                {record.category}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-foreground">{record.title}</h3>
            {record.issuer && (
              <p className="text-xs text-muted-foreground">
                Issued by <span className="font-semibold text-foreground">{record.issuer}</span>
                {record.issuingCountry && ` (${record.issuingCountry})`}
              </p>
            )}
          </div>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="size-5" />
          </button>
        </div>

        {/* Zero Trust Security Banner */}
        <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 flex items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold text-muted-foreground uppercase">Zero Trust Security Score</span>
            <p className="text-2xl font-extrabold text-indigo-500">{record.securityScore}%</p>
            <p className="text-[11px] text-muted-foreground">SHA-256 Hash: {record.integrityStatus}</p>
          </div>
          <Button
            size="sm"
            onClick={() => onVerifyIntegrity(record.id)}
            className="gap-1.5 font-semibold text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            <ShieldCheck className="size-3.5" /> Re-Verify SHA-256
          </Button>
        </div>

        {/* Live Image / Document Preview Box */}
        {record.fileUrl && (
          <div className="rounded-2xl border border-border bg-muted/20 p-3 space-y-2">
            <span className="text-[10px] font-bold text-muted-foreground uppercase block">Live Document Preview</span>
            {record.mimeType?.startsWith("image") || ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(record.fileType?.toLowerCase()) ? (
              <div className="rounded-xl border border-border/80 bg-background/60 p-2 flex items-center justify-center max-h-64 overflow-hidden">
                <img
                  src={record.fileUrl}
                  alt={record.title}
                  className="max-h-60 object-contain rounded-lg shadow-sm"
                />
              </div>
            ) : (
              <div className="rounded-xl border border-border/80 bg-background/60 p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex size-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500 font-bold text-xs uppercase">
                    {record.fileType || "DOC"}
                  </div>
                  <div>
                    <p className="font-bold text-xs text-foreground">{record.fileName || record.title}</p>
                    <p className="text-[10px] text-muted-foreground">Click Secure Download below to open full document</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Metadata Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground block">Document Number</span>
            <p className="font-bold text-foreground mt-0.5">{record.documentNumber || "N/A"}</p>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground block">Expiry Date</span>
            <p className="font-bold text-foreground mt-0.5">
              {record.expiryDate ? new Date(record.expiryDate).toLocaleDateString() : "No Expiry"}
            </p>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground block">File Type / Size</span>
            <p className="font-bold text-foreground mt-0.5">
              {record.fileType?.toUpperCase()} · {(record.fileSize / 1024).toFixed(0)} KB
            </p>
          </div>
          <div className="p-3 rounded-xl bg-muted/30 border border-border/60">
            <span className="text-[10px] font-bold text-muted-foreground block">Password Protection</span>
            <p className="font-bold text-foreground mt-0.5">
              {record.isPasswordProtected ? "Enabled" : "Disabled"}
            </p>
          </div>
        </div>

        {/* SHA-256 Hash Display */}
        {record.sha256Hash && (
          <div className="rounded-xl border border-border bg-muted/20 p-3 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-muted-foreground uppercase">SHA-256 Hash Fingerprint</span>
              <button onClick={handleCopyHash} className="text-[10px] text-indigo-500 font-semibold flex items-center gap-1 hover:underline">
                {copiedHash ? <CheckCheck className="size-3" /> : <Copy className="size-3" />}
                {copiedHash ? "Copied" : "Copy Hash"}
              </button>
            </div>
            <p className="font-mono text-[10px] text-foreground break-all">{record.sha256Hash}</p>
          </div>
        )}

        {/* Audit Log Preview */}
        {record.auditLogs && record.auditLogs.length > 0 && (
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
              <Clock className="size-3.5 text-indigo-500" /> Recent Security Audit Trail
            </h4>
            <div className="max-h-36 overflow-y-auto space-y-1 rounded-xl border border-border bg-muted/10 p-2.5">
              {record.auditLogs.map((log: any) => (
                <div key={log.id} className="flex items-center justify-between text-[10px] py-1 border-b border-border/40 last:border-0">
                  <span className="font-semibold text-foreground">{log.action.replace(/_/g, " ")}</span>
                  <span className="text-muted-foreground">{new Date(log.createdAt).toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border/60 pt-4">
          <a
            href={record.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-semibold hover:bg-primary/90 transition-colors"
          >
            <Download className="size-3.5" /> Secure Download
          </a>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </div>
  );
}
