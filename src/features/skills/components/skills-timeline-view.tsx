"use client";

import { Calendar, Sparkles, FileCheck, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface LearningTimelineItem {
  id: string;
  name: string;
  category: string;
  level: string;
  confidenceScore: number;
  yearsOfExperience: number;
  createdAtFormatted: string;
  evidencesCount: number;
  verificationStatus: string;
}

interface SkillsTimelineViewProps {
  timelineItems: LearningTimelineItem[];
  onView: (record: any) => void;
}

export function SkillsTimelineView({ timelineItems, onView }: SkillsTimelineViewProps) {
  if (timelineItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Sparkles className="size-8 text-muted-foreground mb-2" />
        <h3 className="text-lg font-semibold">No Skill Acquisition Milestones</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Catalog skills and learning activities to build your evidence-based skill evolution timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Sparkles className="size-5 text-primary" />
            Learning Acquisition & Skill Evolution Timeline
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Chronological growth roadmap of verified capabilities and technical proficiencies
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {timelineItems.length} Milestones
        </Badge>
      </div>

      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary/80 before:via-primary/30 before:to-border">
        {timelineItems.map((item) => (
          <div key={item.id} className="group relative mb-8 last:mb-0">
            <div className="absolute -left-6 sm:-left-8 top-1 flex size-7 items-center justify-center rounded-full border-2 bg-background border-primary text-primary shadow-sm shadow-primary/20 transition-transform group-hover:scale-110">
              <Sparkles className="size-3.5" />
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:border-primary/40 hover:bg-card hover:shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                  <Calendar className="size-3" />
                  Acquired: {item.createdAtFormatted}
                </span>
                <div className="flex items-center gap-1.5">
                  <Badge variant="secondary" className="uppercase font-bold text-[10px]">
                    {item.category}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {item.level}
                  </Badge>
                </div>
              </div>

              <h4 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                {item.name}
              </h4>

              <div className="mt-2.5 flex items-center justify-between">
                <div className="flex items-center gap-3 text-xs font-semibold">
                  <span className="text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1">
                    <FileCheck className="size-3.5" /> {item.evidencesCount} Evidence Links
                  </span>
                  <span className="text-primary font-mono">{item.confidenceScore}% Confidence</span>
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onView(item)}
                  className="h-7 text-xs text-primary hover:text-primary hover:bg-primary/10 px-2.5"
                >
                  Inspect Evidence →
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
