import { Award, Trophy, Star, ShieldCheck } from "lucide-react";
import { IdentityModulePage } from "@/features/identity/components/identity-module-page";

export default function AchievementsPage() {
  return (
    <IdentityModulePage
      eyebrow="IdentityOS Recognized Excellence Matrix"
      title="Achievements & Honors"
      description="Cryptographically verifiable awards, hackathon recognitions, and professional milestones anchored to your identity profile."
      icon={Award}
      moduleKey="achievements"
      stats={[
        {
          label: "Total Honors & Awards",
          value: 12,
          badge: "Cryptographic Proofs",
          subtext: "Verified Milestone Proofs",
          icon: Award,
        },
        {
          label: "Global Ranking",
          value: "TOP 1%",
          badge: "Elite Level",
          subtext: "Competitive Benchmarks",
          icon: Trophy,
        },
        {
          label: "Peer Recognitions",
          value: 28,
          badge: "Endorsed",
          subtext: "Community Ledger Seals",
          icon: Star,
        },
        {
          label: "Verification Status",
          value: "100%",
          badge: "Root Signed",
          subtext: "AES-256 Encrypted",
          icon: ShieldCheck,
        },
      ]}
      initialRecords={[
        {
          id: "ach-1",
          title: "Global AI Systems Hackathon First Prize",
          subtitle: "Recognized for building autonomous zero-knowledge identity verification protocols",
          category: "HACKATHON",
          date: "14 NOV 2026",
          status: "VERIFIED",
          hash: "0xa8c9b2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9",
          issuer: "IEEE Computer Society & IdentityOS",
          details: {
            "AWARD TYPE": "FIRST PLACE GRAND PRIZE",
            "RECOGNITION SEAL": "SEAL-994821-AI",
            "PRIZE POOL": "$25,000 USD",
          },
        },
        {
          id: "ach-2",
          title: "Outstanding Research Fellow Honor",
          subtitle: "Awarded for contributions to decentralized key infrastructure and verifiable credentials",
          category: "ACADEMIC HONORS",
          date: "28 OCT 2026",
          status: "VERIFIED",
          hash: "0x1f2e3d4c5b6a7f8e9d0c1b2a3f4e5d6c7b8a9f0e",
          issuer: "University Senate & Research Council",
          details: {
            "HONOR TITLE": "FELLOWSHIP MEDAL OF EXCELLENCE",
            "VERIFICATION NO.": "HON-883920-CS",
            "CITATION": "DISTINGUISHED SCIENTIFIC IMPACT",
          },
        },
      ]}
    />
  );
}
