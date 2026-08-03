"use client";

import { useState } from "react";
import { UserCheck, Sparkles, ShieldCheck, FileText, Copy, CheckCheck, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  analyzeProfessionalIdentityScoreAction,
  generateAiProfessionalBioAction,
  verifyProfessionalLinksAndHealthAction,
} from "@/features/professional/actions/professional-actions";

export function ProfessionalIdentityView() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [identityData, setIdentityData] = useState<any | null>(null);
  const [bioData, setBioData] = useState<any | null>(null);
  const [healthData, setHealthData] = useState<any | null>(null);
  const [copiedBio, setCopiedBio] = useState<string | null>(null);

  const handleRunIdentityAudit = async () => {
    setIsAnalyzing(true);
    try {
      const [resIdentity, resBio, resHealth] = await Promise.all([
        analyzeProfessionalIdentityScoreAction(),
        generateAiProfessionalBioAction("PROFESSIONAL"),
        verifyProfessionalLinksAndHealthAction(),
      ]);
      setIdentityData(resIdentity);
      setBioData(resBio);
      setHealthData(resHealth);
    } catch (err) {
      console.error("Identity audit failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyBio = (type: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedBio(type);
    setTimeout(() => setCopiedBio(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <UserCheck className="size-5 text-indigo-500" />
            AI Professional Identity & Digital Presence Platform
          </h3>
          <p className="text-xs text-muted-foreground">
            Identity Score, Developer/Research/Community Rankings, AI Bio Generator, Link Health Monitor & Integration Status
          </p>
        </div>

        <Button onClick={handleRunIdentityAudit} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold text-xs">
          <Sparkles className="size-3.5" />
          {isAnalyzing ? "Auditing Digital Identity..." : "Run Identity Audit"}
        </Button>
      </div>

      {/* Identity Scores */}
      {identityData ? (
        <div className="space-y-6">
          {/* Score Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: "Overall Identity", value: identityData.overallScore, color: "text-indigo-500" },
              { label: "Developer Score", value: identityData.developerScore, color: "text-blue-500" },
              { label: "Open Source", value: identityData.openSourceScore, color: "text-emerald-600 dark:text-emerald-400" },
              { label: "Research Score", value: identityData.researchScore, color: "text-amber-500" },
              { label: "Community", value: identityData.communityScore, color: "text-purple-500" },
              { label: "Completeness", value: identityData.identityCompleteness, color: "text-primary" },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm text-center">
                <p className={`text-2xl font-extrabold mt-1 ${card.color}`}>{card.value}%</p>
                <span className="text-[10px] font-semibold text-muted-foreground">{card.label}</span>
              </div>
            ))}
          </div>

          {/* Link Health + Integrations */}
          {healthData && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
              <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                <ShieldCheck className="size-4 text-emerald-500" />
                Link Health & Integration Status
              </h4>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                  <span className="text-[10px] font-bold text-muted-foreground block uppercase">Verified Profiles</span>
                  <p className="text-xl font-extrabold text-emerald-500">{healthData.verifiedProfilesCount}</p>
                </div>
                <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                  <span className="text-[10px] font-bold text-muted-foreground block uppercase">Broken Links</span>
                  <p className="text-xl font-extrabold text-emerald-500">{healthData.brokenLinksCount} Found</p>
                </div>
                <div className="p-3 rounded-xl border border-border/60 bg-muted/20">
                  <span className="text-[10px] font-bold text-muted-foreground block uppercase">System Status</span>
                  <Badge className="bg-emerald-600 text-white text-[9px] mt-1">{healthData.healthStatus}</Badge>
                </div>
              </div>

              <div className="border-t border-border/60 pt-3 space-y-1">
                <span className="text-[10px] font-bold text-muted-foreground uppercase block">Active Integrations</span>
                <div className="flex flex-wrap gap-1.5">
                  {healthData.activeIntegrations.map((integration: string) => (
                    <Badge key={integration} variant="secondary" className="text-[9px]">
                      {integration}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI Recommendations */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
              <Sparkles className="size-4 text-indigo-500" />
              AI Identity Enhancement Recommendations
            </h4>
            <ul className="space-y-1.5 text-xs text-muted-foreground list-disc pl-4">
              {identityData.recommendations.map((r: string, i: number) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          </div>

          {/* AI Bio Generator */}
          {bioData && (
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
              <h4 className="font-bold text-sm text-foreground flex items-center gap-2">
                <FileText className="size-4 text-indigo-500" />
                AI Professional Bio Generator
              </h4>

              {[
                { label: "Professional Biography", key: "professionalBio", text: bioData.professionalBio, color: "border-indigo-500/30 bg-indigo-500/5" },
                { label: "Research Biography", key: "researchBio", text: bioData.researchBio, color: "border-amber-500/30 bg-amber-500/5" },
                { label: "Conference Speaker Bio", key: "speakerBio", text: bioData.speakerBio, color: "border-purple-500/30 bg-purple-500/5" },
                { label: "Short Bio", key: "shortBio", text: bioData.shortBio, color: "border-emerald-500/30 bg-emerald-500/5" },
              ].map((bio) => (
                <div key={bio.key} className={`rounded-xl border p-4 space-y-2 ${bio.color}`}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">{bio.label}</span>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 text-[10px] px-2 gap-1"
                      onClick={() => handleCopyBio(bio.key, bio.text)}
                    >
                      {copiedBio === bio.key ? (
                        <><CheckCheck className="size-3 text-emerald-500" /> Copied!</>
                      ) : (
                        <><Copy className="size-3" /> Copy</>
                      )}
                    </Button>
                  </div>
                  <p className="text-xs text-foreground leading-relaxed">{bio.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-12 rounded-2xl border border-dashed border-border bg-card text-center">
          <UserCheck className="size-10 text-indigo-500/50 mb-3" />
          <p className="text-sm font-semibold text-foreground">AI Digital Identity Platform</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-sm">
            Click "Run Identity Audit" to compute your Professional, Developer, Research & Community scores, generate AI bios, and verify all linked profiles
          </p>
        </div>
      )}
    </div>
  );
}
