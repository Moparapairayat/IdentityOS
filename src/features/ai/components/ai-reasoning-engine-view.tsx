"use client";

import { useState } from "react";
import { Lightbulb, Network, ShieldCheck, Zap, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { runReasoningEngineAction } from "@/features/ai/actions/ai-actions";

export function AiReasoningEngineView() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData]           = useState<any | null>(null);

  const handleRunReasoning = async () => {
    setIsLoading(true);
    try {
      const res = await runReasoningEngineAction();
      setData(res);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="border-b border-border/60 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Lightbulb className="size-5 text-emerald-500" />
            AI Reasoning & Relationship Discovery Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            Multi-node Dependency Analysis · Evidence Ranking · Root Cause Analysis
          </p>
        </div>
        <Button onClick={handleRunReasoning} disabled={isLoading} size="sm" className="gap-1.5 font-semibold text-xs bg-emerald-600 hover:bg-emerald-700 text-white">
          <Zap className="size-3.5" />
          {isLoading ? "Reasoning..." : "Execute Reasoning Engine"}
        </Button>
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-14 rounded-2xl border border-dashed border-border bg-card text-center">
          <Lightbulb className="size-12 text-emerald-500/40 mb-3" />
          <p className="text-sm font-bold text-foreground">AI Reasoning Engine</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Click "Execute Reasoning Engine" to discover hidden cross-module dependencies, rank evidence density, and run root cause analysis.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Reasoning Summary Banner */}
          <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 flex items-start gap-3">
            <ShieldCheck className="size-5 text-emerald-500 mt-0.5 shrink-0" />
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300">{data.reasoningSummary}</p>
          </div>

          {/* Relationships Discovered */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <Network className="size-4 text-purple-500" />
              Discovered Cross-Module Relationships ({data.relationshipsDiscovered.length})
            </h4>
            <div className="space-y-2.5">
              {data.relationshipsDiscovered.map((rel: any, i: number) => (
                <div key={i} className="p-3.5 rounded-xl border border-border/60 bg-muted/20 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-bold">
                      <span className="text-foreground">{rel.source}</span>
                      <ArrowRight className="size-3.5 text-primary shrink-0" />
                      <span className="text-primary">{rel.target}</span>
                    </div>
                    <Badge variant="outline" className="text-[9px] font-mono font-bold text-emerald-500 border-emerald-500/20 bg-emerald-500/10">
                      STRENGTH: {rel.strength}%
                    </Badge>
                  </div>
                  <p className="text-[11px] text-muted-foreground">{rel.explanation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Root Cause & Impact Analysis */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <CheckCircle2 className="size-4 text-amber-500" />
              Root Cause & Evidence Density Analysis
            </h4>
            <ul className="space-y-2">
              {data.rootCauseAnalysis.map((rc: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                  <span className="text-amber-500 font-bold">→</span> {rc}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
