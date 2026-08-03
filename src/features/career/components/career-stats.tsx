"use client";

import { FileText, Award, Briefcase, Users, Building, Brain } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface CareerStatsProps {
  stats: {
    totalResumes: number;
    avgAtsScore: number;
    totalExperiences: number;
    totalReferences: number;
    totalCoverLetters: number;
    targetCompaniesCount: number;
  };
}

export function CareerStats({ stats }: CareerStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Resumes"
        value={stats.totalResumes}
        detail="ATS, Academic & Industry"
        icon={FileText}
      />
      <StatCard
        label="Average ATS Score"
        value={`${stats.avgAtsScore}%`}
        detail="Keyword & formatting score"
        icon={Brain}
      />
      <StatCard
        label="Work Experience"
        value={stats.totalExperiences}
        detail="Employment & internships"
        icon={Briefcase}
      />
      <StatCard
        label="Career References"
        value={stats.totalReferences}
        detail="Academic & professional"
        icon={Users}
      />
      <StatCard
        label="Cover Letters"
        value={stats.totalCoverLetters}
        detail="Tailored job letters"
        icon={Award}
      />
      <StatCard
        label="Target Companies"
        value={stats.targetCompaniesCount}
        detail="Applications in pipeline"
        icon={Building}
      />
    </div>
  );
}
