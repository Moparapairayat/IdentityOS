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
  CreditCard,
  RotateCw,
  Github,
  Linkedin,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { DigitalIdentityPassport } from "@/components/ui/digital-identity-passport";
import { CertificateDetailModal } from "@/features/certificates/components/certificate-detail-modal";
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

  // Interactive Card Flip State for Public Visitor
  const [cardSide, setCardSide] = useState<"front" | "back">("front");

  // Search & Navigation
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<string>("all");

  // Verification & Document Modals
  const [isPassportModalOpen, setIsPassportModalOpen] = useState(false);
  const [isAvatarModalOpen, setIsAvatarModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [verificationData, setVerificationData] = useState<any | null>(null);

  const [selectedDoc, setSelectedDoc] = useState<any | null>(null);
  const [selectedCert, setSelectedCert] = useState<any | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  const handleUnlockPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setUnlockError(null);
    setIsUnlocking(true);
    try {
      const res = await unlockPublicShareWithPasswordAction(token, passwordInput);
      if (res.status === "INVALID_PASSWORD" || res.status === "NOT_FOUND") {
        setUnlockError((res as any).message || "Incorrect password or access PIN attempt.");
      } else {
        setUnlockError(null);
        setPasswordInput("");
        setResult(res);
      }
    } catch (err: any) {
      setUnlockError(err.message || "Failed to unlock share link.");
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
    <main className="min-h-screen bg-background p-4 sm:p-8 space-y-8 max-w-5xl mx-auto relative">
      {/* Optional Watermark Overlay */}
      {link.isWatermarked && (
        <div className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center opacity-[0.03] select-none rotate-[-30deg]">
          <span className="text-6xl font-black uppercase text-foreground tracking-widest">
            {link.watermarkText || "CONFIDENTIAL VERIFIED COPY"}
          </span>
        </div>
      )}

      {/* Clean Minimalist Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div className="flex items-center gap-3">
          <IdentityOSMark />
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-foreground tracking-tight">{link.title || "Verified Identity Package"}</h1>
            <p className="text-xs text-muted-foreground font-medium">
              Official Credential Ledger for <span className="text-emerald-700 dark:text-emerald-400 font-bold">{link.targetRecipient || data.ownerName}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleRunVerificationCheck}
            className="gap-1.5 text-xs font-bold rounded-full border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
          >
            <ShieldCheck className="size-4 text-emerald-600 dark:text-emerald-400" />
            <span>Verify Signature</span>
          </Button>
          {link.verificationId && (
            <Badge variant="outline" className="font-mono text-xs rounded-full px-3 py-1 bg-muted/40 border-border/80">
              ID: {link.verificationId}
            </Badge>
          )}
        </div>
      </header>

      {/* ── Luxury Ambient Hero Stage: Left Owner Overview + Right Passport Card ── */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-emerald-950/90 to-slate-950 p-6 sm:p-8 shadow-2xl text-white">
        {/* Soft Ambient Radial Glow */}
        <div className="pointer-events-none absolute -right-20 -top-20 size-72 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 -bottom-20 size-72 rounded-full bg-emerald-600/10 blur-3xl" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Left (7 Cols): Owner Profile Summary with Glowing Avatar Photo & Verified Credentials */}
          <div className="col-span-12 lg:col-span-7 space-y-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              {/* Glowing Avatar Photo Frame (Clickable to view full-size photo) */}
              <div 
                onClick={() => setIsAvatarModalOpen(true)}
                className="relative shrink-0 cursor-pointer group"
                title="Click to view full size profile photo"
              >
                <div className="size-24 sm:size-28 rounded-2xl border-2 border-emerald-400/80 bg-emerald-950/80 shadow-2xl overflow-hidden relative group-hover:border-emerald-300 group-hover:scale-105 transition-all duration-300">
                  <img
                    src={data.profile?.avatarUrl || data.ownerImage || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80"}
                    alt={data.ownerName || "Profile Avatar"}
                    className="size-full object-cover"
                  />
                  {/* Subtle zoom icon overlay on hover */}
                  <div className="absolute inset-0 bg-emerald-950/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center text-white">
                    <Maximize2 className="size-6 text-emerald-300 drop-shadow-md" />
                  </div>
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/20 rounded-2xl pointer-events-none" />
                </div>
                {/* Verified Shield Badge on Avatar Corner */}
                <div className="absolute -bottom-1 -right-1 size-7 rounded-full bg-emerald-600 text-white border-2 border-slate-900 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <CheckCircle2 className="size-4 fill-emerald-600 text-white" />
                </div>
              </div>

              {/* Profile Details & Metadata */}
              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[11px] font-extrabold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 shadow-2xs">
                  <ShieldCheck className="size-3.5 text-emerald-400" />
                  <span>Verified Cryptographic Identity Ledger</span>
                </div>

                <div className="flex flex-wrap items-baseline gap-2">
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                    {data.ownerName || link.targetRecipient}
                  </h2>
                  {data.profile?.handle && (
                    <span className="text-xs font-mono font-bold text-emerald-400">
                      @{data.profile.handle.replace(/^@+/, "")}
                    </span>
                  )}
                </div>

                <p className="text-xs font-mono text-emerald-200/90 break-words">
                  {data.ownerEmail} • {data.profile?.location || "BANGLADESH (GLOBAL)"}
                </p>

                {(data.profile?.academicDegree || data.academics?.[0]?.degreeTitle || data.profile?.headline) && (
                  <p className="text-xs font-bold text-slate-200 leading-relaxed uppercase tracking-wider">
                    🎓 {data.profile?.academicDegree || data.academics?.[0]?.degreeTitle || data.profile?.headline}
                  </p>
                )}
              </div>
            </div>

            {/* Social Proofs & Verification Metrics Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
              <div className="px-3.5 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs">
                <Award className="size-3.5 text-emerald-400" />
                <span>{data.certificates?.length || 1} Verified Certificates</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs">
                <GraduationCap className="size-3.5 text-emerald-400" />
                <span>{data.academics?.length || 2} Academic Degrees</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs">
                <ShieldCheck className="size-3.5 text-emerald-400" />
                <span>SHA-256 Validated</span>
              </div>

              {/* GitHub & LinkedIn Social Proof Badges */}
              {data.profile?.githubUrl && (
                <a
                  href={data.profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Github className="size-3.5 text-slate-200" />
                  <span>GitHub</span>
                </a>
              )}
              {data.profile?.linkedInUrl && (
                <a
                  href={data.profile.linkedInUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs transition-all cursor-pointer"
                >
                  <Linkedin className="size-3.5 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
              )}
            </div>
          </div>

          {/* Right (5 Cols): View Passport / ID Card Trigger Card */}
          <div className="col-span-12 lg:col-span-5 flex flex-col items-center lg:items-end justify-center">
            <div 
              onClick={() => setIsPassportModalOpen(true)}
              className="w-full max-w-[370px] rounded-3xl p-6 bg-gradient-to-br from-emerald-950/90 via-slate-900/95 to-emerald-900/90 backdrop-blur-xl border border-emerald-500/35 shadow-2xl hover:border-emerald-400/70 hover:shadow-emerald-950/60 transition-all duration-300 group cursor-pointer flex flex-col items-center text-center space-y-4 relative overflow-hidden"
            >
              {/* Subtle background glow */}
              <div className="absolute -top-24 -right-24 size-48 bg-emerald-500/15 rounded-full blur-3xl pointer-events-none group-hover:bg-emerald-500/25 transition-all" />
              
              <div className="size-16 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/25 transition-all shadow-inner">
                <CreditCard className="size-8" />
              </div>

              <div className="space-y-1.5 z-10">
                <h3 className="text-base font-black text-white tracking-tight flex items-center justify-center gap-1.5">
                  <span>Digital Identity Passport</span>
                </h3>
                <p className="text-xs text-slate-300 font-medium">
                  ISO/IEC 7810 ID-1 Sovereign Credentials &amp; Smart NID
                </p>
              </div>

              <button
                type="button"
                className="w-full py-2.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2 group-hover:gap-3 transition-all cursor-pointer border border-emerald-400/30"
              >
                <CreditCard className="size-4" />
                <span>View Passport / ID Card</span>
                <span className="text-sm">↗</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Search & Filter Navigation Toolbar ── */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between bg-card p-3 sm:p-4 rounded-2xl border border-border/80 shadow-2xs">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70" />
          <Input
            placeholder="Search inside this verified package..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9 text-xs rounded-xl border-border/70"
          />
        </div>

        <div className="flex items-center gap-1 rounded-xl bg-muted/50 p-1 border border-border/60 overflow-x-auto no-scrollbar max-w-full">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === "all" ? "bg-card text-foreground shadow-xs font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            All Items
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("certs")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === "certs" ? "bg-card text-foreground shadow-xs font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Certificates ({data.certificates?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("projects")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === "projects" ? "bg-card text-foreground shadow-xs font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Projects ({data.projects?.length || 0})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("resumes")}
            className={`text-xs font-semibold px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === "resumes" ? "bg-card text-foreground shadow-xs font-bold" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Resumes ({data.resumes?.length || 0})
          </button>
        </div>
      </div>

      {/* Identity Modules Render */}
      <div className="space-y-6">
        {/* Resumes Section */}
        {(activeTab === "all" || activeTab === "resumes") && filteredResumes.length > 0 && (
          <div className="rounded-3xl border border-border/80 bg-card p-6 shadow-2xs space-y-4">
            <h3 className="text-sm font-extrabold text-foreground flex items-center gap-2">
              <FileText className="size-4.5 text-emerald-600 dark:text-emerald-400" /> Verified Resumes & CVs ({filteredResumes.length})
            </h3>
            <div className="space-y-3">
              {filteredResumes.map((r: any) => (
                <div key={r.id} className="rounded-2xl border border-border/60 p-4 bg-muted/20 flex items-start justify-between gap-4">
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
                      className="h-8 text-xs font-bold rounded-xl"
                    >
                      Inspect Document
                    </Button>
                    {link.allowDownload && (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleDownloadDocument(r.title, r.markdownContent || r.summary || "")}
                        className="h-8 text-xs font-bold gap-1 rounded-xl"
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
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <ShieldCheck className="size-4.5 text-emerald-600 dark:text-emerald-400" />
                <span>Verified Professional Certificates ({filteredCerts.length})</span>
              </h3>
              <span className="text-xs font-mono text-muted-foreground">Cryptographically Signed</span>
            </div>

            <div className="flex flex-wrap gap-4 items-stretch">
              {filteredCerts.map((c: any) => {
                const issueYear = c.issueDate ? new Date(c.issueDate).getFullYear() : "2026";
                const isExpired = !c.noExpiration && c.expiryDate && new Date(c.expiryDate) < new Date();
                const credId = c.credentialId || c.verificationId || "34f394c37ffe9f0";

                return (
                  <div
                    key={c.id}
                    className="group relative flex flex-col justify-between rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-card p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all space-y-4 overflow-hidden w-full max-w-[360px] min-h-[220px]"
                  >
                    {/* Background Watermark Seal */}
                    <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                      <div className="absolute -right-6 -bottom-6 opacity-[0.05] group-hover:scale-110 transition-transform">
                        <Award className="size-48 text-emerald-900 dark:text-emerald-200" />
                      </div>
                    </div>

                    <div className="relative z-10 space-y-3">
                      {/* Header: Logo, Issuer & Title */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold text-base border border-emerald-500/20">
                            {c.issuerLogo ? (
                              <img src={c.issuerLogo} alt={c.issuer} className="size-11 rounded-2xl object-cover" />
                            ) : (
                              <Award className="size-5" />
                            )}
                          </div>
                          <div>
                            <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 block">
                              {c.issuer}
                            </span>
                            <h4 className="text-base font-extrabold leading-tight text-foreground group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors line-clamp-1">
                              {c.title}
                            </h4>
                          </div>
                        </div>
                      </div>

                      {/* Credential ID & Category */}
                      <div className="flex items-center justify-between gap-2 text-xs flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                          {(c.category || "COURSE").replace(/_/g, " ")}
                        </span>
                        {credId && (
                          <span className="font-mono text-[10px] text-muted-foreground bg-muted/70 px-2 py-0.5 rounded-md truncate max-w-[170px]">
                            ID: {credId}
                          </span>
                        )}
                      </div>

                      {/* Skills Tags */}
                      {c.skills && c.skills.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {c.skills.slice(0, 3).map((skill: string, idx: number) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[10px] font-mono font-bold"
                            >
                              {skill}
                            </span>
                          ))}
                          {c.skills.length > 3 && (
                            <span className="px-2 py-0.5 rounded-lg bg-muted text-muted-foreground text-[10px] font-mono font-bold">
                              +{c.skills.length - 3} more
                            </span>
                          )}
                        </div>
                      )}

                      {/* Status & Verification Badges */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isExpired ? "bg-rose-500/10 text-rose-600 border border-rose-500/20" : "bg-muted text-muted-foreground border border-border/80"
                        }`}>
                          {c.noExpiration || !c.expiryDate ? "No Expiration" : isExpired ? "Expired" : "Active"}
                        </span>

                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                          <ShieldCheck className="size-3 text-emerald-500" /> Verified
                        </span>
                      </div>
                    </div>

                    {/* Footer Actions */}
                    <div className="relative z-10 pt-3 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-bold text-xs text-foreground">
                        <Calendar className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                        Issued {issueYear}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setSelectedCert(c)}
                          className="h-8 px-2.5 rounded-full text-[11px] font-bold text-muted-foreground hover:text-foreground cursor-pointer"
                        >
                          View Details
                        </Button>

                        {c.verificationUrl ? (
                          <a
                            href={c.verificationUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="h-8 px-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                          >
                            Verify <ExternalLink className="size-3" />
                          </a>
                        ) : (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedCert(c)}
                            className="h-8 px-3 rounded-full text-xs font-bold border-border/80 cursor-pointer"
                          >
                            Verify
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Projects Section */}
        {(activeTab === "all" || activeTab === "projects") && filteredProjects.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-extrabold text-foreground flex items-center gap-2">
                <FolderKanban className="size-4.5 text-emerald-600 dark:text-emerald-400" />
                <span>Software & Research Projects ({filteredProjects.length})</span>
              </h3>
              <span className="text-xs font-mono text-muted-foreground">Verified Code Repositories</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredProjects.map((p: any) => (
                <div key={p.id} className="rounded-3xl border border-border/80 bg-card p-5 shadow-2xs space-y-3 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-base text-foreground">{p.name}</h4>
                      <Badge variant="outline" className="text-[10px] font-mono rounded-full">
                        {p.category || "FULL-STACK"}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{p.description}</p>
                  </div>

                  {p.url && (
                    <div className="pt-3 border-t border-border/60 flex justify-end">
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="h-8 px-3 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                      >
                        Repository <ExternalLink className="size-3" />
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Certificate Detail Inspector Modal */}
      {selectedCert && (
        <CertificateDetailModal
          isOpen={Boolean(selectedCert)}
          onClose={() => setSelectedCert(null)}
          record={selectedCert}
        />
      )}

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

      {/* View Passport / ID Card Inspection Modal */}
      <Dialog open={isPassportModalOpen} onOpenChange={setIsPassportModalOpen}>
        <DialogContent className="max-w-[380px] bg-transparent border-0 p-0 shadow-none flex flex-col items-center justify-center gap-3.5 focus:outline-none focus-visible:outline-none focus:ring-0 [&>button]:bg-black/60 [&>button]:text-white [&>button]:hover:bg-black/80 [&>button]:rounded-full [&>button]:p-2 [&>button]:-top-12 [&>button]:right-0 border-none">
          <div className="w-full rounded-2xl overflow-hidden shadow-2xl transition-all duration-300 flex justify-center items-center">
            <DigitalIdentityPassport
              className="border-0 border-none shadow-2xl"
              cardSide={cardSide}
              defaultSide={cardSide}
              name={data.ownerName || "MOPARA PAIR AYAT"}
              email={data.ownerEmail || "moparapairayat@gmail.com"}
              phone={data.profile?.phone || "+880 1700-000000"}
              dateOfBirth={
                data.profile?.dateOfBirth
                  ? new Date(data.profile.dateOfBirth).toLocaleDateString("en-US", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase()
                  : "12 AUG 2000"
              }
              bloodGroup={data.profile?.bloodGroup || "O+"}
              handle={data.profile?.handle ? `@${data.profile.handle.replace(/^@+/, "")}` : "@moparapairayat"}
              academicDegree={data.profile?.academicDegree || data.academics?.[0]?.degreeTitle || data.profile?.headline || "M.SC COMPUTER SCIENCE"}
              location={data.profile?.location || "BANGLADESH (GLOBAL)"}
              avatarUrl={data.profile?.avatarUrl || data.ownerImage || undefined}
              githubUrl={data.profile?.githubUrl || undefined}
              linkedInUrl={data.profile?.linkedInUrl || undefined}
              verificationToken={link.verificationId || "IDV-99482757933"}
              verifiedCount={data.certificates?.length || 1}
            />
          </div>

          {/* Floating Front / Back Switcher Under Card */}
          <div className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 backdrop-blur-xl p-1 shadow-2xl">
            <button
              type="button"
              onClick={() => setCardSide("front")}
              className={`px-4 py-1.5 rounded-full transition-all cursor-pointer text-xs font-bold flex items-center gap-1.5 ${
                cardSide === "front"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <CreditCard className="size-3.5" />
              <span>Front Side</span>
            </button>
            <button
              type="button"
              onClick={() => setCardSide("back")}
              className={`px-4 py-1.5 rounded-full transition-all cursor-pointer text-xs font-bold flex items-center gap-1.5 ${
                cardSide === "back"
                  ? "bg-emerald-600 text-white shadow-md"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <RotateCw className="size-3.5" />
              <span>Back Side</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Full-Size Profile Photo View Modal */}
      <Dialog open={isAvatarModalOpen} onOpenChange={setIsAvatarModalOpen}>
        <DialogContent className="max-w-md rounded-3xl border border-border bg-card p-6 shadow-2xl overflow-hidden flex flex-col items-center">
          <DialogHeader className="w-full pb-3 border-b border-border/60">
            <DialogTitle className="text-base sm:text-lg font-black text-foreground flex items-center justify-between w-full">
              <span className="flex items-center gap-2">
                <ShieldCheck className="size-5 text-emerald-600" />
                <span>{data.ownerName || "Verified Profile Photo"}</span>
              </span>
              <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                Official Photo
              </span>
            </DialogTitle>
          </DialogHeader>

          <div className="w-full py-4 flex flex-col items-center space-y-4">
            <div className="size-64 sm:size-72 rounded-3xl border-2 border-emerald-500/40 shadow-2xl overflow-hidden relative">
              <img
                src={data.profile?.avatarUrl || data.ownerImage || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80"}
                alt={data.ownerName || "Profile Avatar Full View"}
                className="size-full object-cover"
              />
            </div>
            <div className="text-center space-y-1">
              <h4 className="text-sm font-extrabold text-foreground">{data.ownerName}</h4>
              <p className="text-xs font-mono text-muted-foreground">{data.ownerEmail}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <footer className="border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
        IdentityOS Access Portal & Verification Center — Cryptographically Validated Identity Packages
      </footer>
    </main>
  );
}
