"use client";

import { Code, Database, Cloud, Cpu, Layers, Sparkles, Server } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TechLibraryData {
  languages: { name: string; count: number }[];
  frameworks: { name: string; count: number }[];
  databases: { name: string; count: number }[];
  cloudPlatforms: { name: string; count: number }[];
  devopsTools: { name: string; count: number }[];
  aiModels: { name: string; count: number }[];
}

interface ProjectTechLibraryProps {
  data: TechLibraryData;
}

export function ProjectTechLibrary({ data }: ProjectTechLibraryProps) {
  const sections = [
    { title: "Programming Languages", icon: Code, color: "text-blue-500", items: data.languages },
    { title: "Frameworks & Libraries", icon: Layers, color: "text-purple-500", items: data.frameworks },
    { title: "Databases & Storage", icon: Database, color: "text-emerald-500", items: data.databases },
    { title: "Cloud Platforms & Hosting", icon: Cloud, color: "text-amber-500", items: data.cloudPlatforms },
    { title: "DevOps & Infrastructure", icon: Server, color: "text-cyan-500", items: data.devopsTools },
    { title: "AI Models & ML Tools", icon: Sparkles, color: "text-pink-500", items: data.aiModels },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <Layers className="size-5 text-primary" />
          Technology Stack & Architecture Library
        </h3>
        <p className="text-xs text-muted-foreground">
          Centralized matrix of languages, frameworks, cloud infrastructures, databases, and AI models across all projects
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sections.map((section, idx) => {
          const Icon = section.icon;
          return (
            <Card key={idx} className="rounded-2xl border border-border/80 bg-card shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Icon className={`size-4 ${section.color}`} />
                  {section.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {section.items.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic">No tools recorded in this layer</p>
                ) : (
                  <div className="flex flex-wrap gap-1.5">
                    {section.items.map((item, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="text-xs font-semibold px-2.5 py-1 flex items-center gap-1.5 bg-muted/60 border border-border/50"
                      >
                        <span>{item.name}</span>
                        <span className="rounded-full bg-primary/20 px-1.5 py-0.2 text-[9px] text-primary font-mono">
                          {item.count}
                        </span>
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
