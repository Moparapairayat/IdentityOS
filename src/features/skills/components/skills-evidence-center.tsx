"use client";

import { FileCheck, ExternalLink, ShieldCheck, Plus, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface SkillWithEvidence {
  id: string;
  name: string;
  category: string;
  level: string;
  confidenceScore: number;
  evidences: {
    id: string;
    evidenceType: string;
    title: string;
    description?: string | null;
    url?: string | null;
    issuer?: string | null;
    relationshipStrength: number;
  }[];
}

interface SkillsEvidenceCenterProps {
  skills: SkillWithEvidence[];
  onAddEvidence: (skill: SkillWithEvidence) => void;
}

export function SkillsEvidenceCenter({ skills, onAddEvidence }: SkillsEvidenceCenterProps) {
  const skillsWithEvidence = skills.filter((s) => s.evidences && s.evidences.length > 0);

  if (skillsWithEvidence.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <FileCheck className="size-8 text-emerald-500 mb-2" />
        <h3 className="text-lg font-semibold">No Skill Evidence Attached</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Attach projects, certificates, research papers, and academic transcripts to back every skill with verifiable proof.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <FileCheck className="size-5 text-emerald-500" />
            Evidence Center & Substantiated Proof Matrix
          </h3>
          <p className="text-xs text-muted-foreground">
            Verifiable evidence items backing each skill with projects, research publications, and professional certificates
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {skillsWithEvidence.length} Skills Substantiated
        </Badge>
      </div>

      <div className="space-y-4">
        {skillsWithEvidence.map((skill) => (
          <div
            key={skill.id}
            className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-3"
          >
            <div className="flex items-center justify-between border-b border-border/60 pb-3">
              <div className="flex items-center gap-3">
                <h4 className="text-base font-bold text-foreground">{skill.name}</h4>
                <Badge variant="secondary" className="text-[10px] uppercase font-semibold">
                  {skill.category.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {skill.level}
                </Badge>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-primary">
                  {skill.confidenceScore}% Confidence
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onAddEvidence(skill)}
                  className="h-7 text-xs gap-1"
                >
                  <Plus className="size-3 text-emerald-500" /> Add Evidence
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3 pt-1">
              {skill.evidences.map((ev) => (
                <div
                  key={ev.id}
                  className="rounded-xl border border-border/60 bg-muted/20 p-3 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <Badge variant="default" className="bg-emerald-600 text-white text-[9px] uppercase font-bold">
                        {ev.evidenceType.replace(/_/g, " ")}
                      </Badge>
                      <span className="text-[9px] font-mono text-muted-foreground font-semibold">
                        {ev.relationshipStrength}% Strength
                      </span>
                    </div>

                    <h5 className="font-bold text-xs text-foreground line-clamp-1">{ev.title}</h5>
                    {ev.description && (
                      <p className="text-[11px] text-muted-foreground line-clamp-2 mt-0.5">
                        {ev.description}
                      </p>
                    )}
                  </div>

                  {ev.url && (
                    <a
                      href={ev.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-semibold text-primary hover:underline inline-flex items-center gap-1 mt-2"
                    >
                      View Source Proof <ExternalLink className="size-2.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
