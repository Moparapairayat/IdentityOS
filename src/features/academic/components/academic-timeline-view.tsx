"use client";

import { Calendar, GraduationCap, Trophy, CheckCircle, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface AcademicTimelineItem {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  status: string;
  graduated: boolean;
  cgpa?: string;
}

interface AcademicTimelineViewProps {
  timelineItems: AcademicTimelineItem[];
  onView: (id: string) => void;
}

export function AcademicTimelineView({ timelineItems, onView }: AcademicTimelineViewProps) {
  if (timelineItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
          <GraduationCap className="size-7" />
        </div>
        <h3 className="text-lg font-semibold">No Education Journey Yet</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add your academic qualifications to visualize your lifetime educational journey chronologically.
        </p>
      </div>
    );
  }

  return (
    <div className="relative rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <GraduationCap className="size-5 text-primary" />
            Lifetime Academic Journey
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Chronological education milestones and completed qualifications
          </p>
        </div>
        <Badge variant="outline" className="font-mono">
          {timelineItems.length} Milestones
        </Badge>
      </div>

      <div className="relative pl-6 sm:pl-8 before:absolute before:left-3.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-primary/80 before:via-primary/30 before:to-border">
        {timelineItems.map((item, index) => {
          const isGraduated = item.graduated || item.status === "GRADUATED";

          return (
            <div key={item.id || index} className="group relative mb-8 last:mb-0">
              {/* Dot Icon */}
              <div
                className={`absolute -left-6 sm:-left-8 top-1 flex size-7 items-center justify-center rounded-full border-2 bg-background transition-transform group-hover:scale-110 ${
                  isGraduated
                    ? "border-primary text-primary shadow-sm shadow-primary/20"
                    : "border-muted-foreground text-muted-foreground"
                }`}
              >
                {isGraduated ? (
                  <CheckCircle className="size-3.5" />
                ) : (
                  <Award className="size-3.5" />
                )}
              </div>

              {/* Content Card */}
              <div className="rounded-xl border border-border/70 bg-card/60 p-4 transition-all hover:border-primary/40 hover:bg-card hover:shadow-md">
                <div className="flex flex-wrap items-start justify-between gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-md">
                    <Calendar className="size-3" />
                    {item.year}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Badge variant={isGraduated ? "default" : "secondary"}>
                      {item.status.replace(/_/g, " ")}
                    </Badge>
                    {item.cgpa && (
                      <Badge variant="outline" className="flex items-center gap-1">
                        <Trophy className="size-3 text-amber-500" /> {item.cgpa}
                      </Badge>
                    )}
                  </div>
                </div>

                <h4 className="text-base font-semibold leading-snug text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-sm font-medium text-muted-foreground">{item.subtitle}</p>

                {item.description && (
                  <p className="text-xs text-muted-foreground/90 mt-2 line-clamp-2">
                    {item.description}
                  </p>
                )}

                <div className="mt-3 flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onView(item.id)}
                    className="h-7 text-xs text-primary hover:text-primary hover:bg-primary/10 px-2.5"
                  >
                    View Milestone Details →
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
