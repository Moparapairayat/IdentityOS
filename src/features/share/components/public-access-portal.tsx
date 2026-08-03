"use client";

import { useState } from "react";
import { Lock, ShieldCheck, ShieldAlert, FileText, Download, ExternalLink, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { IdentityOSMark } from "@/components/brand/identityos-mark";
import { unlockPublicShareWithPasswordAction } from "@/features/share/actions/share-actions";

interface PublicAccessPortalProps {
  initialResult: any;
  token: string;
}

export function PublicAccessPortal({ initialResult, token }: PublicAccessPortalProps) {
  const [result, setResult] = useState<any>(initialResult);
  const [passwordInput, setPasswordInput] = useState("");
  const [unlockError, setUnlockError] = useState<string | null>(null);
  const [isUnlocking, setIsUnlocking] = useState(false);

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

  return (
    <main className="min-h-screen bg-background p-4 sm:p-8 space-y-6 max-w-5xl mx-auto">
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
          <Badge variant="default" className="bg-emerald-600 text-white gap-1 text-xs py-1">
            <ShieldCheck className="size-3.5" /> Integrity Verified
          </Badge>
          {link.verificationId && (
            <Badge variant="outline" className="font-mono text-xs">
              ID: {link.verificationId}
            </Badge>
          )}
        </div>
      </header>

      {/* Custom Welcome Message */}
      {link.customMessage && (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-4 text-xs text-foreground leading-relaxed">
          <span className="font-bold text-primary block mb-0.5">Message from Owner:</span>
          {link.customMessage}
        </div>
      )}

      {/* Owner Profile Banner */}
      <div className="rounded-2xl border border-border/80 bg-card p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-foreground">{data.ownerName}</h2>
          <p className="text-xs text-muted-foreground">{data.ownerEmail}</p>
          {data.profile?.headline && <p className="text-xs font-semibold text-primary mt-1">{data.profile.headline}</p>}
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <Badge variant="secondary" className="font-mono text-xs">
            {data.certificates?.length || 0} Verified Certs
          </Badge>
          <Badge variant="secondary" className="font-mono text-xs">
            {data.projects?.length || 0} Engineering Projects
          </Badge>
        </div>
      </div>

      {/* Identity Modules Render */}
      <div className="space-y-6">
        {/* Resumes */}
        {data.resumes && data.resumes.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <FileText className="size-5 text-primary" /> Verified Resumes & CVs
            </h3>
            <div className="space-y-3">
              {data.resumes.slice(0, 2).map((r: any) => (
                <div key={r.id} className="rounded-xl border border-border/60 p-4 bg-muted/20 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-sm text-foreground">{r.title}</h4>
                    <Badge variant="outline" className="text-[10px] font-mono">
                      {r.atsScore}% ATS Score
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{r.summary || "Verified executive resume representation."}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certificates */}
        {data.certificates && data.certificates.length > 0 && (
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="size-5 text-emerald-500" /> Professional Certificates ({data.certificates.length})
            </h3>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {data.certificates.map((c: any) => (
                <div key={c.id} className="rounded-xl border border-border/60 p-3 bg-muted/20">
                  <h4 className="font-bold text-xs text-foreground">{c.title}</h4>
                  <p className="text-[11px] text-muted-foreground">Issued by {c.issuer}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <footer className="border-t border-border/60 pt-4 text-center text-xs text-muted-foreground">
        IdentityOS Platform — Verified Identity & Permissioned Access Control Matrix
      </footer>
    </main>
  );
}
