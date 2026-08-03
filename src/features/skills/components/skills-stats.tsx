"use client";

import { Sparkles, ShieldCheck, FileCheck, Brain, Layers, Activity } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface SkillsStatsProps {
  stats: {
    totalSkills: number;
    verifiedSkills: number;
    totalEvidenceCount: number;
    avgConfidence: number;
    topCategory: string;
    learningProgress: number;
  };
}

export function SkillsStats({ stats }: SkillsStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Skills"
        value={stats.totalSkills}
        detail="Cataloged capabilities"
        icon={Sparkles}
      />
      <StatCard
        label="Verified Skills"
        value={stats.verifiedSkills}
        detail="Substantiated by evidence"
        icon={ShieldCheck}
      />
      <StatCard
        label="Evidence Links"
        value={stats.totalEvidenceCount}
        detail="Projects, certs & papers"
        icon={FileCheck}
      />
      <StatCard
        label="AI Confidence"
        value={`${stats.avgConfidence}%`}
        detail="Average evidence score"
        icon={Brain}
      />
      <StatCard
        label="Primary Domain"
        value={stats.topCategory}
        detail="Highest concentration"
        icon={Layers}
      />
      <StatCard
        label="Learning Progress"
        value={`${stats.learningProgress}%`}
        detail="Evidence-backed completion"
        icon={Activity}
      />
    </div>
  );
}
