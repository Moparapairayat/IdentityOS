"use client";

import { useState } from "react";
import { Bot, Sparkles, Activity, ShieldAlert, Plus, Check, FileText, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { generateAiProfileSummaryAction } from "@/features/professional/actions/professional-actions";

export function ProfessionalAiAssistantView() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiData, setAiData] = useState<any | null>(null);

  const handleRunDiagnostic = async () => {
    setIsAnalyzing(true);
    try {
      const res = await generateAiProfileSummaryAction();
      setAiData(res);
    } catch (err) {
      console.error("AI Analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Digital Identity Suite & Health Score Diagnostic
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Automated skill extraction, missing platform recommendations, duplicate link detection, and health score audit
          </p>
        </div>

        <Button onClick={handleRunDiagnostic} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold">
          <Sparkles className="size-3.5" />
          {isAnalyzing ? "Analyzing Footprint..." : "Run AI Identity Audit"}
        </Button>
      </div>

      {aiData ? (
        <div className="space-y-5">
          {/* Health Score Banner */}
          <div className="flex items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500 font-extrabold text-lg">
                {aiData.healthScore}%
              </div>
              <div>
                <h4 className="font-bold text-foreground text-sm">Digital Footprint Health Score</h4>
                <p className="text-xs text-muted-foreground">
                  Consolidated across {aiData.connectedPlatformsCount} connected profiles
                </p>
              </div>
            </div>
            <Badge variant="default" className="bg-emerald-600 text-white font-semibold">
              Excellent Completeness
            </Badge>
          </div>

          {/* AI Summary */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-1.5">
            <h5 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <FileText className="size-4" /> AI Digital Presence Synthesis
            </h5>
            <p className="text-xs leading-relaxed text-foreground">{aiData.summary}</p>
          </div>

          {/* Extracted Skills */}
          {aiData.extractedSkills && aiData.extractedSkills.length > 0 && (
            <div className="space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Extracted Professional Skills & Expertise
              </h5>
              <div className="flex flex-wrap gap-1.5">
                {aiData.extractedSkills.map((skill: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs font-semibold px-2.5 py-1 bg-muted">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Missing Platform Suggestions */}
          {aiData.missingPlatforms && aiData.missingPlatforms.length > 0 && (
            <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Globe className="size-4 text-amber-500" /> Recommended Platform Integrations
              </h5>
              <p className="text-xs text-muted-foreground">
                Connecting these core profiles will maximize your professional verification score:
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {aiData.missingPlatforms.map((plat: string, i: number) => (
                  <span
                    key={i}
                    className="text-xs font-semibold text-foreground bg-card border border-border/80 px-2.5 py-1 rounded-lg flex items-center gap-1"
                  >
                    <Plus className="size-3 text-primary" /> {plat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Sparkles className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Click "Run AI Identity Audit" above to analyze your digital footprint</p>
        </div>
      )}
    </div>
  );
}
