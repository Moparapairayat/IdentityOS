"use client";

import { useState, useEffect, useCallback } from "react";
import { BookOpenCheck, Sparkles, Globe, Search, BookOpen, Layers, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  analyzeResearchImpactAction,
  generateAiLiteratureReviewAction,
  parseResearchMetadataByDoiAction,
} from "@/features/research/actions/research-actions";

export function ResearchIntelligenceView() {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [impactData, setImpactData] = useState<any | null>(null);
  const [litReview, setLitReview] = useState<any | null>(null);
  const [doiQuery, setDoiQuery] = useState("");
  const [parsedDoi, setParsedDoi] = useState<any | null>(null);

  const handleRunImpactAudit = useCallback(async () => {
    setIsAnalyzing(true);
    try {
      const [resImpact, resLit] = await Promise.all([
        analyzeResearchImpactAction(),
        generateAiLiteratureReviewAction(),
      ]);
      setImpactData(resImpact);
      setLitReview(resLit);
    } catch (err) {
      console.error("Impact analysis failed", err);
    } finally {
      setIsAnalyzing(false);
    }
  }, []);

  useEffect(() => {
    handleRunImpactAudit();
  }, [handleRunImpactAudit]);

  const handleFetchDoi = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!doiQuery.trim()) return;

    try {
      const res = await parseResearchMetadataByDoiAction(doiQuery);
      setParsedDoi(res);
    } catch (err) {
      console.error("Fetch DOI failed", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <BookOpenCheck className="size-5 text-amber-500" />
            AI Research Intelligence & Literature Review Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            DOI metadata auto-fetching, citation metrics (h-index, i10-index), literature gaps, and research trend synthesis
          </p>
        </div>

        <Button onClick={handleRunImpactAudit} disabled={isAnalyzing} size="sm" className="gap-1.5 font-semibold text-xs">
          <Sparkles className="size-3.5" /> {isAnalyzing ? "Analyzing Research Impact..." : "Run AI Research Audit"}
        </Button>
      </div>

      {/* DOI Auto-Fetch Bar */}
      <form onSubmit={handleFetchDoi} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
        <h4 className="font-bold text-sm text-foreground">Auto-Fetch Paper via DOI or arXiv ID</h4>
        <div className="flex items-center gap-3">
          <Input
            placeholder="Enter DOI (e.g. 10.1016/j.ai.2026.104201) or arXiv ID..."
            value={doiQuery}
            onChange={(e) => setDoiQuery(e.target.value)}
            className="text-xs h-9"
          />
          <Button type="submit" size="sm" className="gap-1.5 font-semibold shrink-0">
            <Globe className="size-3.5" /> Fetch Metadata
          </Button>
        </div>
      </form>

      {/* DOI Output */}
      {parsedDoi && (
        <div className="rounded-2xl border border-amber-500/30 bg-amber-500/5 p-5 shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="default" className="bg-amber-600 text-white text-[10px]">
              DOI METADATA AUTO-PARSER ({parsedDoi.confidenceScore}% Confidence)
            </Badge>
            <span className="text-xs font-mono font-bold text-amber-500">DOI: {parsedDoi.parsedDoi}</span>
          </div>

          <div>
            <h4 className="font-bold text-sm text-foreground">{parsedDoi.parsedTitle}</h4>
            <p className="text-xs text-muted-foreground">{parsedDoi.parsedJournal} • {parsedDoi.parsedPublisher}</p>
          </div>

          <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed">{parsedDoi.parsedAbstract}</p>
        </div>
      )}

      {/* Impact Audit Output */}
      {impactData ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Research Impact Score</span>
              <p className="text-2xl font-extrabold text-amber-500 mt-1">{impactData.researchImpactScore}%</p>
              <p className="text-[11px] text-muted-foreground">Peer-reviewed excellence</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">Total Citations</span>
              <p className="text-2xl font-extrabold text-primary mt-1">{impactData.totalCitations}</p>
              <p className="text-[11px] text-muted-foreground">Crossref / Google Scholar</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">h-index</span>
              <p className="text-2xl font-extrabold text-emerald-600 dark:text-emerald-400 mt-1">{impactData.hIndex}</p>
              <p className="text-[11px] text-muted-foreground">Academic productivity</p>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
              <span className="text-xs font-semibold text-muted-foreground">i10-index</span>
              <p className="text-2xl font-extrabold text-purple-500 mt-1">{impactData.i10Index}</p>
              <p className="text-[11px] text-muted-foreground">Papers with ≥10 citations</p>
            </div>
          </div>

          {/* AI Literature Review synthesis */}
          {litReview && (
            <div className="rounded-2xl border border-border bg-card p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-base text-foreground flex items-center gap-2">
                <Sparkles className="size-4 text-amber-500" />
                AI Generated Literature Review & Gaps
              </h4>
              <p className="text-xs text-muted-foreground">{litReview.surveyTitle}</p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-2">
                  <span className="text-xs font-bold text-primary block uppercase">Detected Research Trends</span>
                  <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                    {litReview.trends.map((t: string, i: number) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-xl border border-border/80 bg-muted/20 space-y-2">
                  <span className="text-xs font-bold text-amber-500 block uppercase">Identified Research Gaps</span>
                  <ul className="space-y-1 text-xs text-muted-foreground list-disc pl-4">
                    {litReview.researchGaps.map((g: string, i: number) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 rounded-2xl border border-dashed border-border bg-card text-center">
          <BookOpenCheck className="size-8 text-amber-500/60 mb-2" />
          <p className="text-sm font-medium">Click "Run AI Research Audit" to calculate citation metrics, h-index, and literature gaps</p>
        </div>
      )}
    </div>
  );
}
