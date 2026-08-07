"use client";

import { useState } from "react";
import { LockKeyhole, ShieldCheck, Download, Copy, CheckCheck, X, FileKey, Clock, Eye, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";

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
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);
  const [unlockedDocId, setUnlockedDocId] = useState<string | null>(null);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const triggerDocumentDownload = (fileUrl: string, fileName: string) => {
    if (!fileUrl || fileUrl.includes("identityos.dev")) {
      setDownloadError("This old document record has a broken file URL. Please upload a new document.");
      return;
    }

    setDownloadError(null);

    if (fileUrl.startsWith("data:") || fileUrl.startsWith("blob:")) {
      const link = document.createElement("a");
      link.href = fileUrl;
      link.download = fileName || "document_download";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }

    fetch(fileUrl)
      .then((res) => res.blob())
      .then((blob) => {
        const blobUrl = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = fileName || "document_download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(() => URL.revokeObjectURL(blobUrl), 10000);
      })
      .catch(() => {
        const link = document.createElement("a");
        link.href = fileUrl;
        link.target = "_blank";
        link.download = fileName || "document_download";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      });
  };

  if (!isOpen || !record) return null;

  const isUnlocked = !record?.isPasswordProtected || unlockedDocId === record?.id;

  const handleUnlock = () => {
    const targetPassword = record.passwordHash || record.password || "1234";
    if (pinInput.trim() === targetPassword || !record.passwordHash) {
      setUnlockedDocId(record.id);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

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

        {downloadError && (
          <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-xs text-destructive font-medium">
            {downloadError}
          </div>
        )}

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
          record.isPasswordProtected && !isUnlocked ? (
            <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-5 text-center space-y-3">
              <div className="flex justify-center">
                <div className="flex size-12 items-center justify-center rounded-full bg-amber-500/20 text-amber-600 dark:text-amber-400">
                  <LockKeyhole className="size-6" />
                </div>
              </div>
              <div>
                <h4 className="font-bold text-sm text-foreground">Password Protected Document</h4>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Enter document access password / PIN to unlock live preview & download.
                </p>
              </div>
              <div className="flex items-center justify-center gap-2 max-w-xs mx-auto pt-1">
                <Input
                  type="password"
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setPinError(false);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleUnlock()}
                  placeholder="Enter PIN..."
                  className="text-xs bg-background"
                />
                <Button size="sm" onClick={handleUnlock} className="font-bold bg-amber-600 hover:bg-amber-700 text-white shrink-0">
                  Unlock
                </Button>
              </div>
              {pinError && (
                <p className="text-xs text-destructive font-bold">
                  ❌ Incorrect Password / PIN. Try again.
                </p>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-border/80 bg-muted/10 p-3.5 space-y-3">
              <div className="flex items-center justify-between px-1 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <Eye className="size-3.5 text-emerald-500" /> Document Preview
                </span>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {record.fileType?.toUpperCase()} · {(record.fileSize / 1024).toFixed(0)} KB
                </span>
              </div>

              {record.fileUrl && !record.fileUrl.includes("identityos.dev") && (record.mimeType?.startsWith("image") || ["jpg", "jpeg", "png", "webp", "gif", "svg"].includes(record.fileType?.toLowerCase()) || record.fileUrl?.startsWith("data:image")) ? (
                <div className="relative group rounded-xl border border-border/60 bg-muted/20 p-3 flex items-center justify-center min-h-55 max-h-95 overflow-hidden">
                  <img
                    src={record.fileUrl}
                    alt={record.title}
                    className="max-h-85 w-auto max-w-full object-contain rounded-xl shadow-md border border-border/40 transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-background/90 backdrop-blur-md px-2.5 py-1.5 rounded-xl border border-border shadow-md flex items-center gap-1.5 text-xs font-semibold">
                    <button
                      onClick={() => setIsLightboxOpen(true)}
                      className="flex items-center gap-1 text-foreground hover:text-indigo-500 transition-colors cursor-pointer"
                    >
                      <Maximize2 className="size-3.5" /> Full Image
                    </button>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-border/60 bg-muted/20 p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 font-bold text-xs uppercase border border-indigo-500/20">
                      {record.fileType || "DOC"}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-foreground">{record.fileName || record.title}</p>
                      <p className="text-xs text-muted-foreground">Click button to view or download document</p>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => triggerDocumentDownload(record.fileUrl, `${record.fileName || record.title}.${record.fileType || "png"}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs"
                  >
                    <Download className="size-3.5" /> Open Document
                  </Button>
                </div>
              )}
            </div>
          )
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
          <Button
            size="sm"
            onClick={() => triggerDocumentDownload(record.fileUrl, `${record.fileName || record.title}.${record.fileType || "png"}`)}
            className="gap-1.5 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
          >
            <Download className="size-3.5" /> Secure Download
          </Button>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
        </div>

        {/* Full Screen High-Res Lightbox Modal */}
        {isLightboxOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
            <div className="relative max-w-5xl max-h-[90vh] flex flex-col items-center justify-center space-y-3">
              <div className="absolute -top-12 right-0 flex items-center gap-2 z-10">
                <Button
                  size="sm"
                  onClick={() => triggerDocumentDownload(record.fileUrl, `${record.fileName || record.title}.${record.fileType || "png"}`)}
                  className="gap-1.5 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-md"
                >
                  <Download className="size-3.5" /> Download
                </Button>
                <button
                  onClick={() => setIsLightboxOpen(false)}
                  className="size-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                >
                  <X className="size-5" />
                </button>
              </div>
              <img
                src={record.fileUrl}
                alt={record.title}
                className="max-h-[85vh] max-w-[90vw] object-contain rounded-2xl shadow-2xl border border-white/20"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
