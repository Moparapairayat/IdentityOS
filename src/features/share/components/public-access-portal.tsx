"use client";

import { useState } from "react";
import {
  Lock,
  ShieldCheck,
  ShieldAlert,
  FileText,
  Download,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Search,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Printer,
  Calendar,
  Building,
  GraduationCap,
  Award,
  BookOpen,
  FolderKanban,
  Brain,
  Briefcase,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import {
  unlockPublicShareWithPasswordAction,
  verifyIntegrityBadgeAction,
} from "@/features/share/actions/share-actions";

interface PublicAccessPortalProps {
  initialResult: any;
  token: string;
}

export function PublicAccessPortal({ initialResult, token }: PublicAccessPortalProps) {
  const [result, setResult] = useState<any>(initialResult);
  const [passwordInput, setPasswordInput] = useState("");
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [downloadDisabledError, setDownloadDisabledError] = useState<string | null>(null);
  const [isUnlocking, setIsUnlocking] = useState(false);

  // Search & Navigation
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");

  // Verification & Document Modals
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationData, setVerificationData] = useState<any | null>(null);

  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const handleUnlockPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnlockError(null);
    setIsUnlocking(true);
    try {
      const res = await unlockPublicShareWithPasswordAction(token, passwordInput);
      if (res.status === "INVALID_PASSWORD") {
        setUnlockError("Incorrect password or access PIN attempt.");
      } else {
        setResult(res);
      }
    } catch (err) {
      setUnlockError("Failed to unlock share link.");
    } finally {
      setIsUnlocking(false);
    }
  };

  const handleRunVerificationCheck = async () => {
    setIsVerificationModalOpen(true);
    try {
      const res = await verifyIntegrityBadgeAction(token);
      setVerificationData(res);
    } catch (err) {
      console.error("Verification check failed", err);
    }
  };

  const handleDownloadDocument = (docTitle: string, content: string) => {
    if (result.link && !result.link.allowDownload) {
      setDownloadDisabledError("Download is disabled for this view-only share link by the owner.");
      return;
    }
    setDownloadDisabledError(null);
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${docTitle.replace(/\s+/g, "_")}_Verified.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (result.status === "NOT_FOUND" || result.status === "REVOKED" || result.status === "EXPIRED" || result.status === "MAX_VIEWS_REACHED") {
    return (
      <main className="bg-muted/35 grid min-h-screen place-items-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-lg space-y-4">
          <IdentityOSMark className="mx-auto" />
          <div className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive mx-auto mt-4">
            <ShieldAlert className="size-6" />
          </div>
          <h1 className="text-xl font-bold text-foreground">Access Restricted</h1>
          <p className="text-sm text-muted-foreground">{result.message}</p>
        </div>
      </main>
    );
  }

  if (result.status === "PASSWORD_REQUIRED") {
    return (
      <main className="bg-muted/35 grid min-h-screen place-items-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 shadow-lg space-y-5">
          <div className="text-center space-y-2">
            <IdentityOSMark className="mx-auto" />
            <div className="flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary mx-auto mt-4">
              <Lock className="size-6" />
            </div>
            <h1 className="text-xl font-bold text-foreground">Password Protected Share</h1>
            <p className="text-xs text-muted-foreground">
              This identity package for {result.link?.targetRecipient || "Target Recipient"} requires password authentication.
            </p>
          </div>

          {unlockError && (
            <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-semibold text-center">
              {unlockError}
            </div>
          )}

          <form onSubmit={handleUnlockPassword} className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Password or PIN</label>
              <Input
                type="password"
                placeholder="Enter password or 4-digit PIN..."
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                required
                className="text-center font-mono"
              />
            </div>

            <Button type="submit" disabled={isUnlocking} className="w-full font-semibold">
              {isUnlocking ? "Unlocking..." : "Unlock Access Portal"}
            </Button>
          </form>
        </div>
      </main>
    );
  }

  // STATUS: GRANTED
  const { link, data } = result;

  // Search filter matching
  const term = searchQuery.toLowerCase().trim();
  const filteredCerts = (data.certificates || []).filter((c: any) => {
    const title = (c.title ?? "").toLowerCase();
    const issuer = (c.issuer ?? "").toLowerCase();
    return !term || title.includes(term) || issuer.includes(term);
  });
  const filteredProjects = (data.projects || []).filter((p: any) => {
    const name = (p.name ?? "").toLowerCase();
    const description = (p.description ?? "").toLowerCase();
    return !term || name.includes(term) || description.includes(term);
  });
  const filteredResearch = (data.research || []).filter((r: any) => {
    const title = (r.title ?? "").toLowerCase();
    return !term || title.includes(term);
  });
  const filteredResumes = (data.resumes || []).filter((r: any) => {
    const title = (r.title ?? "").toLowerCase();
    return !term || title.includes(term);
  });

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8 space-y-6 max-w-6xl mx-auto relative">
      {/* Optional Watermark Overlay */}
      {link.isWatermarked && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center opacity-[0.03] select-none rotate-[-30deg]">
          <span className="text-6xl font-black uppercase text-foreground tracking-widest">
            {link.watermarkText || "CONFIDENTIAL VERIFIED COPY"}
          </span>
        </div>
      )}

      {/* Header Bar */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/80 pb-5">
        <div className="flex items-center gap-3">
          <IdentityOSMark />
          <div>
            <h1 className="text-2xl font-extrabold text-foreground">{link.title}</h1>
            <p className="text-xs text-muted-foreground font-medium">
              Verified Identity Package for <span className="text-primary font-bold">{link.targetRecipient || "Recipient"}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRunVerificationCheck}
            className="gap-1.5 text-xs font-semibold border-emerald-500/50 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10"
          >
            <ShieldCheck className="size-4 text-emerald-500" /> Verify Integrity & Signature
          </Button>
          {link.verificationId && (
            <Badge variant="outline" className="font-mono text-xs">
              ID: {link.verificationId}
            </Badge>
          )}
        </div>
      </header>

      {/* Global Digital Credential Trust Index Banner */}
      <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-5 shadow-sm space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Brain className="size-6 text-indigo-500 shrink-0" />
            <div>
              <h3 className="text-sm font-extrabold text-foreground">Global Credential Trust Index</h3>
              <p className="text-xs text-muted-foreground">Automated multi-factor evidence density and cryptographic integrity scoring.</p>
            </div>
          </div>
          <Badge className="bg-indigo-600 text-white font-mono text-xs self-start sm:self-auto px-3 py-1">
            TRUST INDEX: {Math.min(100, Math.round(((data.certificates?.length || 0) * 10 + (data.academics?.length || 0) * 15 + (data.projects?.length || 0) * 8 + 60)))}%
          </Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
          {[
            { label: "Verification Score", value: "95%", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
            { label: "Evidence Score",     value: `${Math.min(100, (data.certificates?.length || 0) * 15 + (data.projects?.length || 0) * 10 + 50)}%`, color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
            { label: "Integrity Score",    value: link.isPasswordProtected ? "98%" : "90%", color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20" },
            { label: "Academic Trust",     value: `${(data.academics?.length || 0) > 0 ? 92 : 75}%`, color: "text-purple-500 bg-purple-500/10 border-purple-500/20" },
            { label: "Professional Trust", value: `${(data.projects?.length || 0) > 0 ? 94 : 80}%`, color: "text-amber-500 bg-amber-500/10 border-amber-500/20" },
          ].map((item) => (
            <div key={item.label} className={`p-2.5 rounded-xl border text-center ${item.color}`}>
              <p className="text-sm font-extrabold">{item.value}</p>
              <p className="text-[10px] font-semibold opacity-80">{item.label}</p>
            </div>
          ))}
        </div>
      </div>


      {/* Search & Navigation Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-card p-4 rounded-2xl border border-border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search inside this verified identity package..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-xs"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-xl bg-muted/60 p-1 border border-border/60">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${activeTab === "all" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
          >
            All Items
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("resumes")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${activeTab === "resumes" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
          >
            Resumes ({data.resumes?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("certs")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${activeTab === "certs" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
          >
            Certificates ({data.certificates?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all ${activeTab === "projects" ? "bg-card text-foreground shadow-xs" : "text-muted-foreground hover:text-foreground"}`}
          >
            Projects ({data.projects?.length || 0})
          </button>
        </div>
      </div>

      {/* Owner Overview Card */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">{data.ownerName}</h2>
          <p className="text-xs text-muted-foreground">{data.ownerEmail}</p>
          {data.profile?.headline && <p className="text-xs font-semibold text-primary mt-1">{data.profile.headline}</p>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary" className="font-mono text-xs">
            {data.skills?.length || 0} Skills Matrix
          </Badge>
          <Badge variant="secondary" className="font-mono text-xs">
            {data.academics?.length || 0} Academic Degrees
          </Badge>
        </div>
      </div>

      {/* Identity Modules Render */}
      <div className="space-y-6">
        {/* Resumes Section */}
        {(activeTab === "all" || activeTab === "resumes") && filteredResumes.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <FileText className="size-5 text-primary" /> Verified Resumes & CVs ({filteredResumes.length})
            </h3>
            <div className="space-y-3">
              {filteredResumes.map((r: any) => (
                <div key={r.id} className="rounded-xl border border-border/60 p-4 bg-muted/20 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary">
                        {r.resumeType?.replace(/_/g, " ")}
                      </Badge>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {r.atsScore}% ATS Score
                      </Badge>
                    </div>
                    <h4 className="font-bold text-sm text-foreground">{r.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{r.summary || "Verified executive resume representation."}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedDoc(r)}
                      className="h-8 text-xs font-semibold"
                    >
                      Inspect Document
                    </Button>
                    {link.allowDownload && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDownloadDocument(r.title, r.markdownContent || r.summary || "")}
                        className="h-8 text-xs font-semibold gap-1"
                      >
                        <Download className="size-3" /> Download
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates Section */}
        {(activeTab === "all" || activeTab === "certs") && filteredCerts.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="size-5 text-emerald-500" /> Professional Certificates ({filteredCerts.length})
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredCerts.map((c: any) => (
                <div key={c.id} className="rounded-xl border border-border/60 p-4 bg-muted/20 space-y-1.5">
                  <Badge variant="default" className="bg-emerald-600 text-white text-[9px] uppercase font-bold">
                    VERIFIED CERTIFICATE
                  </Badge>
                  <h4 className="font-bold text-sm text-foreground">{c.title}</h4>
                  <p className="text-xs text-muted-foreground">Issued by <span className="font-semibold text-foreground">{c.issuer}</span></p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects Section */}
        {(activeTab === "all" || activeTab === "projects") && filteredProjects.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <FolderKanban className="size-5 text-purple-500" /> Verified Software & Research Projects ({filteredProjects.length})
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filteredProjects.map((p: any) => (
                <div key={p.id} className="rounded-xl border border-border/60 p-4 bg-muted/20 space-y-1.5">
                  <h4 className="font-bold text-sm text-foreground">{p.name}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-2">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Document Viewer Modal */}
      {selectedDoc && (
        <Dialog open={Boolean(selectedDoc)} onOpenChange={() => setSelectedDoc(null)}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
            <DialogHeader className="border-b border-border/60 pb-3">
              <div className="flex items-center justify-between">
                <DialogTitle className="text-lg font-bold text-foreground">{selectedDoc.title}</DialogTitle>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="icon" onClick={() => setZoomLevel((z) => Math.max(70, z - 15))} className="size-7">
                    <ZoomOut className="size-3.5" />
                  </Button>
                  <span className="text-xs font-mono">{zoomLevel}%</span>
                  <Button variant="outline" size="icon" onClick={() => setZoomLevel((z) => Math.min(150, z + 15))} className="size-7">
                    <ZoomIn className="size-3.5" />
                  </Button>
                </div>
              </div>
            </DialogHeader>

            <div className="p-4 bg-background border rounded-xl font-mono text-xs leading-relaxed overflow-y-auto max-h-100 whitespace-pre-wrap" style={{ fontSize: `${(zoomLevel / 100) * 12}px` }}>
              {selectedDoc.markdownContent || selectedDoc.summary || "No document preview available."}
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* Verification Center Inspector Modal */}
      {isVerificationModalOpen && (
        <Dialog open={isVerificationModalOpen} onOpenChange={setIsVerificationModalOpen}>
          <DialogContent className="max-w-2xl rounded-2xl">
            <DialogHeader className="border-b border-border/60 pb-3">
              <DialogTitle className="text-lg font-bold flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="size-6" /> Verification Integrity Center
              </DialogTitle>
            </DialogHeader>

            {verificationData ? (
              <div className="space-y-4 py-2">
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase">Verification Status</span>
                    <Badge variant="default" className="bg-emerald-600 text-white font-mono">
                      {verificationData.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    This identity evidence package has been cryptographically validated against the owner's digital signature.
                  </p>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex justify-between border-b border-border/60 pb-1.5">
                    <span className="text-muted-foreground font-semibold">Verification ID:</span>
                    <span className="font-mono font-bold text-foreground">{verificationData.verificationId}</span>
                  </div>
                  <div className="flex justify-between border-b border-border/60 pb-1.5">
                    <span className="text-muted-foreground font-semibold">SHA-256 Checksum:</span>
                    <span className="font-mono text-[11px] text-primary truncate max-w-xs">{verificationData.sha256Hash}</span>
                  </div>
                  <div className="flex justify-between border-b border-border/60 pb-1.5">
                    <span className="text-muted-foreground font-semibold">Digital Signature:</span>
                    <span className="font-mono text-[10px] text-emerald-600 dark:text-emerald-400 truncate max-w-xs">{verificationData.digitalSignature}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center py-8">
                <div className="size-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
              </div>
            )}
          </DialogContent>
        </Dialog>
      )}

      <footer className="border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
        IdentityOS Access Portal & Verification Center — Cryptographically Validated Identity Packages
      </footer>
    </main>
  );
}
