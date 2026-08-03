"use client";

import { useState } from "react";
import {
  FolderKanban,
  Globe,
  Code,
  ExternalLink,
  Star,
  Pin,
  Calendar,
  Layers,
  Sparkles,
  FileText,
  Copy,
  Check,
  Cpu,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProjectDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function ProjectDetailModal({ isOpen, onClose, record }: ProjectDetailModalProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  if (!record) return null;

  const liveUrl = record.liveDemoUrl || record.productionUrl;
  const techStack = [
    ...(record.programmingLanguages || []),
    ...(record.frameworks || []),
    ...(record.databases || []),
    ...(record.cloudPlatforms || []),
    ...(record.devopsTools || []),
  ];

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {record.projectType?.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {record.status?.replace(/_/g, " ")}
                </Badge>
                <span className="text-xs font-bold uppercase text-primary">
                  {record.category?.replace(/_/g, " ")}
                </span>
                {record.isFeatured && (
                  <Badge variant="default" className="bg-amber-500 text-white text-[10px] gap-1">
                    <Star className="size-2.5 fill-current" /> Featured
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-2xl font-bold leading-tight">
                {record.name}
              </DialogTitle>
              {record.shortName && (
                <p className="text-xs text-muted-foreground mt-0.5 font-medium">{record.shortName}</p>
              )}
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
              <Badge variant="outline" className="font-mono text-xs">
                v{record.version || "1.0.0"}
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Metadata Bar */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl bg-muted/40 p-4 border border-border/60 text-xs">
            <div>
              <p className="text-muted-foreground font-medium">Difficulty Level</p>
              <p className="font-bold text-foreground mt-0.5">{record.difficulty || "Intermediate"}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Team Size</p>
              <p className="font-bold text-foreground mt-0.5">{record.teamSize || 1} Member(s)</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Hosting Platform</p>
              <p className="font-bold text-foreground mt-0.5 truncate">{record.hosting || "Vercel / AWS"}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">License</p>
              <p className="font-bold text-foreground mt-0.5">{record.license || "MIT"}</p>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Project Overview & Architecture
            </h4>
            <p className="text-xs leading-relaxed text-foreground rounded-xl border border-border/60 p-3.5 bg-card">
              {record.description}
            </p>
            {record.longDescription && (
              <p className="text-xs leading-relaxed text-muted-foreground rounded-xl border border-border/40 p-3.5 bg-muted/10 mt-2">
                {record.longDescription}
              </p>
            )}
          </div>

          {/* Tech Stack */}
          {techStack.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Layers className="size-4 text-primary" /> Integrated Tech Stack ({techStack.length})
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs font-semibold px-2.5 py-1 bg-muted border border-border/60">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Links & Source Control */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Deployments & Repositories
            </h4>
            <div className="flex flex-wrap gap-2">
              {liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-3 py-1.5 rounded-xl border border-emerald-500/20"
                >
                  <Globe className="size-3.5" /> Production Live Demo <ExternalLink className="size-3" />
                </a>
              )}
              {record.repositoryUrl && (
                <a
                  href={record.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <Code className="size-3.5 text-primary" /> GitHub Repository
                </a>
              )}
              {record.documentationUrl && (
                <a
                  href={record.documentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <FileText className="size-3.5 text-purple-500" /> Documentation
                </a>
              )}
              {record.figmaUrl && (
                <a
                  href={record.figmaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <Sparkles className="size-3.5 text-pink-500" /> Figma Design
                </a>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
