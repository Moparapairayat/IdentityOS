"use client";

import { Award, CheckCircle, Clock, ShieldCheck, Sparkles, ShieldAlert } from "lucide-react";
import { StatCard } from "@/components/ui/stat-card";

interface CertificateStatsProps {
  stats: {
    totalCertificates: number;
    activeCertificates: number;
    expiredCertificates: number;
    expiringSoon: number;
    verifiedCertificates: number;
    totalSkillsVerified: number;
  };
}

export function CertificateStats({ stats }: CertificateStatsProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      <StatCard
        label="Total Certifications"
        value={stats.totalCertificates}
        detail="Lifetime earned certificates"
        icon={Award}
      />
      <StatCard
        label="Active Credentials"
        value={stats.activeCertificates}
        detail="Valid non-expired certifications"
        icon={CheckCircle}
      />
      <StatCard
        label="Cryptographically Verified"
        value={stats.verifiedCertificates}
        detail="Verified issuer signatures"
        icon={ShieldCheck}
      />
      <StatCard
        label="Expiring Soon"
        value={stats.expiringSoon}
        detail="Renewal needed in 30 days"
        icon={Clock}
      />
      <StatCard
        label="Expired Credentials"
        value={stats.expiredCertificates}
        detail="Historical certifications"
        icon={ShieldAlert}
      />
      <StatCard
        label="Skills Verified"
        value={stats.totalSkillsVerified}
        detail="Unique capabilities proven"
        icon={Sparkles}
      />
    </div>
  );
}
