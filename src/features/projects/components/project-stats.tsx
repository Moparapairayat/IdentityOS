"use client";

import { FolderKanban, Globe, Star, Code, Layers, Sparkles, ArrowUpRight } from "lucide-react";

interface ProjectStatsProps {
  stats: {
    totalProjects: number;
    liveDeployments: number;
    featuredCount: number;
    repositoriesCount: number;
    totalTechItems: number;
    topLanguage: string;
  };
}

export function ProjectStats({ stats }: ProjectStatsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Donezo Highlight Card 1 */}
      <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 shadow-lg flex flex-col justify-between space-y-4 relative overflow-hidden group">
        <div className="flex items-start justify-between">
          <span className="text-xs font-semibold text-emerald-100/80">Total Engineering Projects</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-white/10 text-white group-hover:scale-110 transition-transform">
            <ArrowUpRight className="size-4" />
          </div>
        </div>
        <div>
          <span className="text-4xl font-extrabold text-white tracking-tight">{stats.totalProjects}</span>
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-emerald-200">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-700/80 px-2 py-0.5 font-bold text-white">
              Software & AI
            </span>
            <span>Documented Repositories</span>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
        <div className="flex items-start justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Live Deployments</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
            <Globe className="size-4 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <div>
          <span className="text-4xl font-extrabold text-foreground tracking-tight">{stats.liveDeployments}</span>
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 font-bold">
              Production URLs
            </span>
            <span>Live Showcase</span>
          </div>
        </div>
      </div>

      {/* Card 3 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
        <div className="flex items-start justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Code Repositories</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
            <Code className="size-4 text-indigo-500" />
          </div>
        </div>
        <div>
          <span className="text-4xl font-extrabold text-foreground tracking-tight">{stats.repositoriesCount}</span>
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 font-bold">
              GitHub Sync
            </span>
            <span>Primary: {stats.topLanguage}</span>
          </div>
        </div>
      </div>

      {/* Card 4 */}
      <div className="rounded-3xl border border-border/80 bg-card p-5 shadow-sm flex flex-col justify-between space-y-4 relative group hover:border-emerald-600/40 transition-colors">
        <div className="flex items-start justify-between">
          <span className="text-xs font-semibold text-muted-foreground">Featured Work</span>
          <div className="flex size-8 items-center justify-center rounded-full bg-muted text-foreground group-hover:scale-110 transition-transform">
            <Star className="size-4 text-amber-500" />
          </div>
        </div>
        <div>
          <span className="text-4xl font-extrabold text-foreground tracking-tight">{stats.featuredCount}</span>
          <div className="flex items-center gap-1.5 mt-2 text-[10px] text-muted-foreground">
            <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 font-bold">
              {stats.totalTechItems} Tech Stack
            </span>
            <span>Flagship Showcase</span>
          </div>
        </div>
      </div>
    </div>
  );
}
