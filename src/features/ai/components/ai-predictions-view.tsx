"use client";

import { useState } from "react";
import { Sparkles, TrendingUp, Calendar, Zap, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { generateAiPredictionsAction } from "@/features/ai/actions/ai-actions";

export function AiPredictionsView() {
  const [isLoading, setIsLoading] = useState(false);
  const [data, setData]           = useState<any | null>(null);

  const handleGenerate = async () => {
    setIsLoading(true);
    try {
      const res = await generateAiPredictionsAction();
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
            <Sparkles className="size-5 text-rose-500" />
            AI Predictive Intelligence Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            Predict Career Growth · Learning Progress Velocity · Research Opportunities · Scholarship Readiness
          </p>
        </div>
        <Button onClick={handleGenerate} disabled={isLoading} size="sm" className="gap-1.5 font-semibold text-xs bg-rose-600 hover:bg-rose-700 text-white">
          <Zap className="size-3.5" />
          {isLoading ? "Predicting..." : "Generate AI Predictions"}
        </Button>
      </div>

      {!data ? (
        <div className="flex flex-col items-center justify-center py-14 rounded-2xl border border-dashed border-border bg-card text-center">
          <Sparkles className="size-12 text-rose-500/40 mb-3" />
          <p className="text-sm font-bold text-foreground">AI Predictive Intelligence</p>
          <p className="text-xs text-muted-foreground mt-1 max-w-xs">
            Click "Generate AI Predictions" to forecast career trajectory, learning velocity, and scholarship eligibility.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Probability Cards */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Career Growth",       value: `${data.careerGrowthProbability}%`,        color: "text-emerald-500" },
              { label: "Learning Velocity",   value: `${data.learningVelocityScore}%`,          color: "text-blue-500"    },
              { label: "Research Rating",     value: `${data.researchOpportunityRating}%`,      color: "text-purple-500"  },
              { label: "Scholarship Ready",   value: `${data.scholarshipReadinessProbability}%`,color: "text-rose-500"    },
            ].map((card) => (
              <div key={card.label} className="rounded-2xl border border-border bg-card p-4 shadow-sm text-center">
                <p className={`text-2xl font-extrabold ${card.color}`}>{card.value}</p>
                <span className="text-[10px] font-semibold text-muted-foreground">{card.label}</span>
              </div>
            ))}
          </div>

          {/* Timeframe Predictions */}
          <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-foreground flex items-center gap-2">
              <Calendar className="size-4 text-rose-500" />
              Predicted Timeframe Milestones
            </h4>
            <div className="space-y-2.5">
              {[
                { label: "30-Day Forecast", text: data.timeframe30Days, color: "border-blue-500/20 bg-blue-500/5 text-blue-700 dark:text-blue-300" },
                { label: "90-Day Forecast", text: data.timeframe90Days, color: "border-emerald-500/20 bg-emerald-500/5 text-emerald-700 dark:text-emerald-300" },
                { label: "1-Year Forecast", text: data.timeframe1Year,  color: "border-purple-500/20 bg-purple-500/5 text-purple-700 dark:text-purple-300" },
              ].map((m) => (
                <div key={m.label} className={`p-3.5 rounded-xl border space-y-1 ${m.color}`}>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">{m.label}</span>
                  <p className="text-xs font-bold">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
