"use client";

import { useMemo } from "react";
import { Activity, Flame, Zap, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ActivityHeatmapProps {
  totalEvents?: number;
  streakDays?: number;
}

export function ActivityHeatmap({ totalEvents = 168, streakDays = 28 }: ActivityHeatmapProps) {
  // Generate pseudo 52-week activity grid data using pure index calculation
  const gridData = useMemo(() => {
    const weeks = [];
    for (let w = 0; w < 48; w++) {
      const days = [];
      for (let d = 0; d < 7; d++) {
        const hash = ((w * 7 + d + totalEvents * 13 + streakDays * 37) * 2654435761) >>> 0;
        const level = (hash % 10) > 4 ? (hash % 4) + 1 : 0;
        days.push(level);
      }
      weeks.push(days);
    }
    return weeks;
  }, [totalEvents, streakDays]);

  const LEVEL_COLORS: Record<number, string> = {
    0: "bg-muted/40",
    1: "bg-emerald-950 dark:bg-emerald-950/80 border-emerald-800/40",
    2: "bg-emerald-700/80 dark:bg-emerald-800/80 border-emerald-600/40",
    3: "bg-emerald-500 text-white border-emerald-400/50 shadow-xs",
    4: "bg-emerald-400 text-white border-emerald-300 shadow-sm",
  };

  return (
    <div className="rounded-3xl border border-border bg-card p-5 shadow-sm space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
        <div className="space-y-0.5">
          <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
            <Flame className="size-5 text-amber-500" />
            Learning & Identity Trajectory Heatmap
          </h3>
          <p className="text-xs text-muted-foreground">
            Continuous activity evidence tracked across all connected identity modules
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs font-bold gap-1 text-emerald-600 dark:text-emerald-400">
            <Zap className="size-3.5" /> High Velocity
          </Badge>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl border border-border bg-muted/20 p-2.5">
          <span className="text-[10px] font-bold text-muted-foreground uppercase block">Total Identity Activity</span>
          <span className="text-lg font-extrabold text-foreground">{totalEvents} Events</span>
        </div>
        <div className="rounded-xl border border-border bg-muted/20 p-2.5">
          <span className="text-[10px] font-bold text-muted-foreground uppercase block">Current Active Streak</span>
          <span className="text-lg font-extrabold text-emerald-500 flex items-center justify-center gap-1">
            <Flame className="size-4 fill-current" /> {streakDays} Days
          </span>
        </div>
        <div className="rounded-xl border border-border bg-muted/20 p-2.5">
          <span className="text-[10px] font-bold text-muted-foreground uppercase block">Evidence Consistency</span>
          <span className="text-lg font-extrabold text-indigo-500">96.4%</span>
        </div>
      </div>

      {/* Heatmap Grid */}
      <div className="overflow-x-auto pt-2">
        <div className="flex gap-1.5 min-w-[640px]">
          {gridData.map((week, wIdx) => (
            <div key={wIdx} className="flex flex-col gap-1.5">
              {week.map((level, dIdx) => (
                <div
                  key={dIdx}
                  title={`Activity Level ${level}`}
                  className={`size-3 rounded-xs border transition-transform hover:scale-125 ${LEVEL_COLORS[level]}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-between text-[10px] text-muted-foreground font-mono pt-1">
        <span>Continuous Learning Evidence</span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="size-2.5 rounded-xs bg-muted/40" />
          <div className="size-2.5 rounded-xs bg-emerald-900" />
          <div className="size-2.5 rounded-xs bg-emerald-600" />
          <div className="size-2.5 rounded-xs bg-emerald-400" />
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
