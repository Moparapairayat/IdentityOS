"use client";

import { Lightbulb, TrendingUp, Award, Brain } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface InsightItem {
  id: string;
  insightCategory: string;
  title: string;
  summary: string;
  impactScore: number;
}

interface AiInsightsViewProps {
  insights: InsightItem[];
}

export function AiInsightsView({ insights }: AiInsightsViewProps) {
  return (
    <div className="space-y-4">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Lightbulb className="size-5 text-primary" />
          Insight Center & Growth Analysis
        </h3>
        <p className="text-xs text-muted-foreground">
          Synthesized trends and impact scores evaluated across academic, research, and technical achievements
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {insights.map((ins) => (
          <div key={ins.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary">
                {ins.insightCategory} INSIGHT
              </Badge>
              <span className="text-xs font-mono font-extrabold text-primary">
                {ins.impactScore}% Impact
              </span>
            </div>

            <h4 className="text-base font-bold text-foreground">{ins.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{ins.summary}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
