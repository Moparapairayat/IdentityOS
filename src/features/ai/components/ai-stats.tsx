"use client";

import { Brain, Network, Sparkles, Lightbulb, Activity, Layers } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface AiStatsProps {
  stats: {
    totalNodes: number;
    totalEdges: number;
    avgConfidence: number;
    totalInsights: number;
    totalRecommendations: number;
    aiHealthScore: number;
  };
}

export function AiStats({ stats }: AiStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Knowledge Nodes"
        value={stats.totalNodes}
        detail="Cataloged identity entities"
        icon={Network}
      />
      <StatCard
        label="Graph Edges"
        value={stats.totalEdges}
        detail="Cross-module relationships"
        icon={Layers}
      />
      <StatCard
        label="AI Confidence"
        value={`${stats.avgConfidence}%`}
        detail="Semantic accuracy score"
        icon={Brain}
      />
      <StatCard
        label="AI Insights"
        value={stats.totalInsights}
        detail="Career & growth trends"
        icon={Lightbulb}
      />
      <StatCard
        label="Recommendations"
        value={stats.totalRecommendations}
        detail="Actionable gap suggestions"
        icon={Sparkles}
      />
      <StatCard
        label="AI Health Index"
        value={`${stats.aiHealthScore}%`}
        detail="Personal Intelligence status"
        icon={Activity}
      />
    </div>
  );
}
