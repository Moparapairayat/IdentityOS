"use client";

import { ShieldCheck, CheckCircle2, Clock, XCircle, AlertCircle, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface VerificationItem {
  id: string;
  platform: string;
  username: string;
  displayName?: string | null;
  profileUrl: string;
  verificationStatus: string;
  verificationBadge?: string | null;
}

interface ProfessionalVerificationCenterProps {
  records: VerificationItem[];
  onVerify: (id: string, status: "UNVERIFIED" | "PENDING" | "VERIFIED" | "REJECTED", badge?: string) => Promise<void>;
}

export function ProfessionalVerificationCenter({
  records,
  onVerify,
}: ProfessionalVerificationCenterProps) {
  const verifiedList = records.filter((r) => r.verificationStatus === "VERIFIED");
  const pendingList = records.filter((r) => r.verificationStatus === "PENDING");
  const unverifiedList = records.filter((r) => r.verificationStatus === "UNVERIFIED" || r.verificationStatus === "REJECTED");

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="size-5" />
            Digital Identity Verification Center
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Verify ownership of GitHub, LinkedIn, Google Scholar, ORCID, and developer profiles to issue immutable trust badges
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="default" className="bg-emerald-600 text-white font-semibold">
            {verifiedList.length} Verified Presences
          </Badge>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <CheckCircle2 className="size-4 text-emerald-500" /> Verified Accounts & Badges ({verifiedList.length})
        </h4>

        {verifiedList.length === 0 ? (
          <p className="text-xs text-muted-foreground italic bg-muted/20 p-3 rounded-xl">
            No profiles verified yet. Request verification below to add trusted badges to your digital identity.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {verifiedList.map((item) => (
              <div key={item.id} className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-foreground">{item.displayName || `@${item.username}`}</span>
                    <Badge variant="secondary" className="text-[10px] uppercase">
                      {item.platform.replace(/_/g, " ")}
                    </Badge>
                  </div>
                  <p className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1 flex items-center gap-1">
                    <ShieldCheck className="size-3.5" /> {item.verificationBadge || "Verified Digital Identity"}
                  </p>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onVerify(item.id, "UNVERIFIED")}
                  className="h-7 text-[11px] text-destructive hover:bg-destructive/10"
                >
                  Revoke
                </Button>
              </div>
            ))}
          </div>
        )}

        {/* Unverified & Pending List */}
        <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 pt-4">
          <AlertCircle className="size-4 text-amber-500" /> Accounts Pending Verification ({unverifiedList.length + pendingList.length})
        </h4>

        <div className="space-y-2">
          {[...pendingList, ...unverifiedList].map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/60 p-3.5"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm text-foreground">{item.displayName || `@${item.username}`}</span>
                  <Badge variant="outline" className="text-[10px] uppercase">
                    {item.platform.replace(/_/g, " ")}
                  </Badge>
                  <span className="text-xs text-muted-foreground font-mono">@{item.username}</span>
                </div>
                <a
                  href={item.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline inline-flex items-center gap-1 mt-0.5"
                >
                  {item.profileUrl} <ExternalLink className="size-3" />
                </a>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <Button
                  variant="default"
                  size="sm"
                  onClick={() => onVerify(item.id, "VERIFIED", "Verified Digital Identity")}
                  className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 font-semibold gap-1"
                >
                  <ShieldCheck className="size-3.5" /> Approve Verification
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
