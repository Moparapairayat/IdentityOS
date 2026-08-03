"use client";

import { BookOpenCheck, Calendar, Quote } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TimelineResearchItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  type: string;
  doi?: string | null;
  citationCount: number;
  keywords: string[];
}

interface ResearchTimelineViewProps {
  timelineItems: TimelineResearchItem[];
  onView: (id: string) => void;
}

export function ResearchTimelineView({ timelineItems, onView }: ResearchTimelineViewProps) {
  if (timelineItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <BookOpenCheck className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Research Timeline Available</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add your research papers and publications to generate your chronological research timeline.
        </p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <BookOpenCheck className="size-5 text-primary" />
            Research Chronology
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Chronological timeline of peer-reviewed papers, book chapters, and datasets published
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {timelineItems.length} Papers
        </Badge>
      </div>

      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary/80 before:via-primary/30 before:to-border">
        {timelineItems.map((item, index) => (
          <div key={item.id || index} className="group relative mb-8 last:mb-0">
            <div className="absolute -left-6 sm:-left-8 top-1 flex size-7 items-center justify-center rounded-full border-2 bg-background border-primary text-primary shadow-sm shadow-primary/20 transition-transform group-hover:scale-110">
              <BookOpenCheck className="size-3.5" />
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:border-primary/40 hover:bg-card hover:shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                  <Calendar className="size-3" />
                  {item.year}
                </span>
                <div className="flex items-center gap-1.5">
                  <Badge variant="outline" className="uppercase font-bold text-[10px]">
                    {item.type}
                  </Badge>
                  <Badge variant="secondary" className="text-[10px] gap-1">
                    <Quote className="size-3 text-primary" /> {item.citationCount} Citations
                  </Badge>
                </div>
              </div>

              <h4 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                {item.title}
              </h4>
              <p className="text-sm font-medium text-muted-foreground">{item.subtitle}</p>

              {item.keywords && item.keywords.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {item.keywords.map((kw, kIdx) => (
                    <span key={kIdx} className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded">
                      #{kw}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-3 flex justify-end">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onView(item.id)}
                  className="h-7 text-xs text-primary hover:text-primary hover:bg-primary/10 px-2.5"
                >
                  Inspect Research Paper →
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
