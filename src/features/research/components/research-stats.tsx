"use client";

import { BookOpenCheck, FileText, Quote, Sparkles, Database, BookmarkCheck } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface ResearchStatsProps {
  stats: {
    totalPublications: number;
    publishedCount: number;
    inReviewOrDraftCount: number;
    totalCitations: number;
    datasetsAndCodeCount: number;
    topArea: string;
  };
}

export function ResearchStats({ stats }: ResearchStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Publications"
        value={stats.totalPublications}
        detail="Lifetime research outputs"
        icon={BookOpenCheck}
      />
      <StatCard
        label="Peer-Reviewed Published"
        value={stats.publishedCount}
        detail="Journals & conferences"
        icon={BookmarkCheck}
      />
      <StatCard
        label="Total Citations"
        value={stats.totalCitations}
        detail="Scholar citation impact"
        icon={Quote}
      />
      <StatCard
        label="In Review & Drafts"
        value={stats.inReviewOrDraftCount}
        detail="Active work in progress"
        icon={FileText}
      />
      <StatCard
        label="Code & Datasets"
        value={stats.datasetsAndCodeCount}
        detail="Open research artifacts"
        icon={Database}
      />
      <StatCard
        label="Primary Focus Area"
        value={stats.topArea}
        detail="Top research category"
        icon={Sparkles}
      />
    </div>
  );
}
