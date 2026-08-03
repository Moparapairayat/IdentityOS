"use client";

import { History, Sparkles, GraduationCap, Award, Briefcase } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface TimelineItem {
  id: string;
  title: string;
  category: string;
  formattedDate: string;
}

interface AiTimelineIntelligenceViewProps {
  timelineItems: TimelineItem[];
}

export function AiTimelineIntelligenceView({ timelineItems }: AiTimelineIntelligenceViewProps) {
  if (timelineItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <History className="size-8 text-muted-foreground mb-2" />
        <h3 className="text-lg font-semibold">No Timeline Intelligence Generated</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Catalog academic records, certificates, and work experience to build your unified journey timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="border-b border-border/60 pb-3 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <History className="size-5 text-primary" />
            Unified Timeline Intelligence & Evolution Roadmap
          </h3>
          <p className="text-xs text-muted-foreground">
            Chronological fusion of Academic Degrees, Certifications, Research, and Career Experiences
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {timelineItems.length} Milestones
        </Badge>
      </div>

      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary/80 before:via-primary/30 before:to-border">
        {timelineItems.map((item) => (
          <div key={item.id} className="group relative mb-6 last:mb-0">
            <div className="absolute -left-6 sm:-left-8 top-1 flex size-7 items-center justify-center rounded-full border-2 bg-background border-primary text-primary shadow-xs transition-transform group-hover:scale-110">
              {item.category === "ACADEMIC" ? (
                <GraduationCap className="size-3.5" />
              ) : item.category === "CERTIFICATE" ? (
                <Award className="size-3.5" />
              ) : (
                <Briefcase className="size-3.5" />
              )}
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:border-primary/40 hover:bg-card">
              <div className="flex items-center justify-between gap-2 mb-1">
                <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary">
                  {item.category}
                </Badge>
                <span className="text-xs font-mono font-semibold text-muted-foreground">{item.formattedDate}</span>
              </div>
              <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
