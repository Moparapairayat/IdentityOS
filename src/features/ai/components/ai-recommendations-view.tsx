"use client";

import { Sparkles, CheckCircle2, AlertTriangle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface RecommendationItem {
  id: string;
  recommendationType: string;
  title: string;
  description: string;
  priority: string;
}

interface AiRecommendationsViewProps {
  recommendations: RecommendationItem[];
}

export function AiRecommendationsView({ recommendations }: AiRecommendationsViewProps) {
  if (recommendations.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Sparkles className="size-8 text-amber-500 mb-2" />
        <h3 className="text-lg font-semibold">No AI Recommendations</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Your IdentityOS profile and evidence coverage are optimal.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Sparkles className="size-5 text-amber-500" />
          AI Actionable Recommendations & Gap Analysis
        </h3>
        <p className="text-xs text-muted-foreground">
          Tailored recommendations to strengthen evidence proof, resume ATS scores, and certification coverage
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {recommendations.map((rec) => (
          <div key={rec.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <div className="flex items-start justify-between">
              <Badge variant="secondary" className="text-[10px] uppercase font-bold text-amber-500">
                {rec.recommendationType.replace(/_/g, " ")}
              </Badge>
              <Badge variant={rec.priority === "HIGH" ? "destructive" : "outline"} className="text-[10px]">
                {rec.priority} PRIORITY
              </Badge>
            </div>

            <h4 className="text-base font-bold text-foreground">{rec.title}</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
