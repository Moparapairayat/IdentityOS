"use client";

import { Calendar, FolderKanban, Globe, Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface TimelineItem {
  id: string;
  name: string;
  shortName: string;
  projectType: string;
  category: string;
  status: string;
  startDateFormatted: string;
  endDateFormatted: string;
  techStack: string[];
  repositoryUrl?: string | null;
  liveDemoUrl?: string | null;
  isFeatured: boolean;
}

interface ProjectTimelineViewProps {
  timelineItems: TimelineItem[];
  onView: (id: string) => void;
}

export function ProjectTimelineView({ timelineItems, onView }: ProjectTimelineViewProps) {
  if (timelineItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <FolderKanban className="size-8 text-muted-foreground mb-2" />
        <h3 className="text-lg font-semibold">No Timeline Milestones Recorded</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add project start dates and completion milestones to visualize your software development lifecycle.
        </p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <FolderKanban className="size-5 text-primary" />
            Project Lifecycle & Evolution Timeline
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Chronological engineering milestones from Planning, Development, Testing, to Production Deployment
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {timelineItems.length} Milestones
        </Badge>
      </div>

      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary/80 before:via-primary/30 before:to-border">
        {timelineItems.map((item, index) => (
          <div key={item.id || index} className="group relative mb-8 last:mb-0">
            <div className="absolute -left-6 sm:-left-8 top-1 flex size-7 items-center justify-center rounded-full border-2 bg-background border-primary text-primary shadow-sm shadow-primary/20 transition-transform group-hover:scale-110">
              <FolderKanban className="size-3.5" />
            </div>

            <div className="rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:border-primary/40 hover:bg-card hover:shadow-md">
              <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                  <Calendar className="size-3" />
                  {item.startDateFormatted} — {item.endDateFormatted}
                </span>
                <div className="flex items-center gap-1.5">
                  <Badge variant="secondary" className="uppercase font-bold text-[10px]">
                    {item.projectType}
                  </Badge>
                  <Badge variant="outline" className="text-[10px]">
                    {item.status}
                  </Badge>
                </div>
              </div>

              <h4 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                {item.name}
              </h4>
              <p className="text-xs font-bold uppercase text-primary mt-0.5">{item.category}</p>

              {item.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1 mt-2.5">
                  {item.techStack.map((tech, tIdx) => (
                    <span key={tIdx} className="text-[10px] font-semibold bg-muted px-2 py-0.5 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {item.repositoryUrl && (
                    <a
                      href={item.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
                    >
                      <Code className="size-3" /> Repo
                    </a>
                  )}
                  {item.liveDemoUrl && (
                    <a
                      href={item.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                    >
                      <Globe className="size-3" /> Live Demo
                    </a>
                  )}
                </div>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onView(item.id)}
                  className="h-7 text-xs text-primary hover:text-primary hover:bg-primary/10 px-2.5"
                >
                  Inspect Case Study →
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
