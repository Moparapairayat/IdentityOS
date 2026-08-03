"use client";

import { Star, Globe, Code, ExternalLink, Sparkles, Layers, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ShowcaseProject {
  id: string;
  name: string;
  shortName?: string | null;
  description: string;
  longDescription?: string | null;
  category: string;
  projectType: string;
  version?: string | null;
  difficulty: string;
  programmingLanguages: string[];
  frameworks: string[];
  databases: string[];
  cloudPlatforms: string[];
  repositoryUrl?: string | null;
  liveDemoUrl?: string | null;
  productionUrl?: string | null;
  documentationUrl?: string | null;
  isFeatured: boolean;
}

interface ProjectPortfolioShowcaseProps {
  records: ShowcaseProject[];
  onView: (record: ShowcaseProject) => void;
}

export function ProjectPortfolioShowcase({ records, onView }: ProjectPortfolioShowcaseProps) {
  const featuredList = records.filter((r) => r.isFeatured);
  const displayList = featuredList.length > 0 ? featuredList : records;

  if (displayList.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Star className="size-8 text-amber-500 mb-2" />
        <h3 className="text-lg font-semibold">No Portfolio Showcase Projects</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Feature flagship projects from your project catalog to generate an interactive portfolio showcase.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Star className="size-5 text-amber-500 fill-current" />
            Interactive Portfolio Case Study Showcase
          </h3>
          <p className="text-xs text-muted-foreground">
            Curated flagship applications, open-source repositories, and verified engineering case studies
          </p>
        </div>
        <Badge variant="outline" className="text-xs font-mono">
          {displayList.length} Flagship Works
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {displayList.map((project) => {
          const liveUrl = project.liveDemoUrl || project.productionUrl;
          const techList = [
            ...project.programmingLanguages,
            ...project.frameworks,
            ...project.databases,
            ...project.cloudPlatforms,
          ].slice(0, 6);

          return (
            <div
              key={project.id}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-border/80 bg-card p-6 shadow-sm transition-all hover:border-primary/50 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="default" className="bg-primary text-primary-foreground text-[10px] uppercase font-bold">
                      {project.projectType.replace(/_/g, " ")}
                    </Badge>
                    <Badge variant="outline" className="text-[10px] uppercase font-semibold">
                      {project.category.replace(/_/g, " ")}
                    </Badge>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">v{project.version || "1.0.0"}</span>
                </div>

                <h4 className="text-xl font-extrabold text-foreground group-hover:text-primary transition-colors flex items-center justify-between">
                  {project.name}
                  <ArrowUpRight className="size-5 opacity-0 group-hover:opacity-100 transition-opacity text-primary" />
                </h4>

                <p className="text-xs text-muted-foreground mt-2 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-1.5 my-4">
                  {techList.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-semibold bg-muted/80 text-foreground px-2.5 py-1 rounded-md border border-border/60"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-border/60 pt-4 mt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onView(project)}
                  className="h-8 text-xs font-semibold gap-1.5"
                >
                  <Sparkles className="size-3.5 text-primary" /> Inspect Case Study
                </Button>

                <div className="flex items-center gap-2">
                  {project.repositoryUrl && (
                    <a
                      href={project.repositoryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors"
                      title="GitHub Repository"
                    >
                      <Code className="size-4" />
                    </a>
                  )}
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-lg border border-emerald-500/20 transition-all"
                    >
                      <Globe className="size-3.5" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
