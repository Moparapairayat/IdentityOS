"use client";

import { Award, BookOpen, CheckCircle, GraduationCap, Percent, Trophy } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface AcademicStatsProps {
  stats: {
    totalDegrees: number;
    currentEducation: number;
    graduatedPrograms: number;
    averageCGPA: number;
    creditsEarned: number;
    academicProgress: number;
  };
}

export function AcademicStats({ stats }: AcademicStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Qualifications"
        value={stats.totalDegrees}
        detail="Lifetime academic degrees"
        icon={GraduationCap}
      />
      <StatCard
        label="Currently Enrolled"
        value={stats.currentEducation}
        detail="Active education programs"
        icon={BookOpen}
      />
      <StatCard
        label="Graduated Programs"
        value={stats.graduatedPrograms}
        detail="Completed qualifications"
        icon={Award}
      />
      <StatCard
        label="Average CGPA"
        value={stats.averageCGPA > 0 ? stats.averageCGPA.toFixed(2) : "N/A"}
        detail="Normalized cumulative GPA"
        icon={Trophy}
      />
      <StatCard
        label="Earned Credits"
        value={stats.creditsEarned}
        detail="Completed academic credits"
        icon={CheckCircle}
      />
      <StatCard
        label="Academic Progress"
        value={`${stats.academicProgress}%`}
        detail="Completion benchmark"
        icon={Percent}
      />
    </div>
  );
}
