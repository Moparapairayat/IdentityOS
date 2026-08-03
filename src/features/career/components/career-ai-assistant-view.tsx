"use client";

import { useState } from "react";
import { Bot, Sparkles, Brain, CheckCircle2, FileText, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { generateAiResumeSummaryAction } from "@/features/career/actions/career-actions";

export function CareerAiAssistantView() {
  const [targetRole, setTargetRole] = useState("Principal Software Architect");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);

  const handleGenerateSummary = async () => {
    setIsGenerating(true);
    try {
      const res = await generateAiResumeSummaryAction(targetRole);
      setAiResult(res);
    } catch (err) {
      console.error("AI Summary generation failed", err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Career Suite & ATS Optimization Engine
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Generates tailored executive summaries, optimizes resumes for ATS scanners, and recommends keywords
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Input
            placeholder="Target role (e.g. Principal Architect)"
            value={targetRole}
            onChange={(e) => setTargetRole(e.target.value)}
            className="h-8 text-xs w-48 sm:w-56"
          />
          <Button onClick={handleGenerateSummary} disabled={isGenerating} size="sm" className="gap-1.5 font-semibold shrink-0">
            <Sparkles className="size-3.5" />
            {isGenerating ? "Generating..." : "Generate AI Summary"}
          </Button>
        </div>
      </div>

      {aiResult ? (
        <div className="space-y-4">
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase flex items-center gap-1">
                <CheckCircle2 className="size-4" /> AI Generated Executive Summary ({aiResult.role})
              </span>
              <Badge variant="default" className="bg-emerald-600 text-white font-mono">
                {aiResult.atsScore}% Estimated ATS Match
              </Badge>
            </div>

            <p className="text-xs leading-relaxed text-foreground rounded-lg border border-border/60 bg-background p-3.5">
              {aiResult.summary}
            </p>

            <div className="pt-1">
              <span className="text-xs font-bold text-muted-foreground block mb-1">Recommended ATS Keywords:</span>
              <div className="flex flex-wrap gap-1.5">
                {aiResult.keywords.map((kw: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-[10px] font-mono">
                    {kw}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Brain className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Enter a target role and click "Generate AI Summary" to run career AI intelligence</p>
        </div>
      )}
    </div>
  );
}
