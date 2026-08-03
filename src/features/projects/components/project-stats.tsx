"use client";

import { FolderKanban, Globe, Star, Code, Layers, Sparkles } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface ProjectStatsProps {
  stats: {
    totalProjects: number;
    liveDeployments: number;
    featuredCount: number;
    repositoriesCount: number;
    totalTechItems: number;
    topLanguage: string;
  };
}

export function ProjectStats({ stats }: ProjectStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Projects"
        value={stats.totalProjects}
        detail="Software, Research & Academic"
        icon={FolderKanban}
      />
      <StatCard
        label="Live Deployments"
        value={stats.liveDeployments}
        detail="Production & Demo URLs"
        icon={Globe}
      />
      <StatCard
        label="Featured Showcase"
        value={stats.featuredCount}
        detail="Flagship portfolio work"
        icon={Star}
      />
      <StatCard
        label="Code Repositories"
        value={stats.repositoriesCount}
        detail="GitHub / GitLab repos"
        icon={Code}
      />
      <StatCard
        label="Tech Stack Count"
        value={stats.totalTechItems}
        detail="Languages, frameworks & DBs"
        icon={Layers}
      />
      <StatCard
        label="Primary Language"
        value={stats.topLanguage}
        detail="Most used programming language"
        icon={Sparkles}
      />
    </div>
  );
}
