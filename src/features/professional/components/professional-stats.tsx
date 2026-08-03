"use client";

import { BriefcaseBusiness, ShieldCheck, Star, Users, Code, Activity } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface ProfessionalStatsProps {
  stats: {
    totalProfiles: number;
    verifiedCount: number;
    featuredCount: number;
    devProfilesCount: number;
    researchProfilesCount: number;
    totalFollowers: number;
    totalStars: number;
    healthScore: number;
  };
}

export function ProfessionalStats({ stats }: ProfessionalStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Profiles"
        value={stats.totalProfiles}
        detail="Connected digital presences"
        icon={BriefcaseBusiness}
      />
      <StatCard
        label="Verified Accounts"
        value={stats.verifiedCount}
        detail="Identity verified presences"
        icon={ShieldCheck}
      />
      <StatCard
        label="Health Score"
        value={`${stats.healthScore}%`}
        detail="Digital footprint completeness"
        icon={Activity}
      />
      <StatCard
        label="Developer Hubs"
        value={stats.devProfilesCount}
        detail="GitHub, GitLab & Kaggle"
        icon={Code}
      />
      <StatCard
        label="Total Followers"
        value={stats.totalFollowers.toLocaleString()}
        detail="Across connected networks"
        icon={Users}
      />
      <StatCard
        label="Stars & Impact"
        value={stats.totalStars.toLocaleString()}
        detail="Repository & work stars"
        icon={Star}
      />
    </div>
  );
}
