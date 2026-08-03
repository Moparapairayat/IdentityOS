"use client";

import { useState } from "react";
import { Image as ImageIcon, ExternalLink, Eye, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface GalleryItem {
  id: string;
  projectId: string;
  projectName: string;
  type: string;
  url: string;
}

interface ProjectGalleryViewProps {
  items: GalleryItem[];
}

export function ProjectGalleryView({ items }: ProjectGalleryViewProps) {
  const [selectedMedia, setSelectedMedia] = useState<GalleryItem | null>(null);

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <ImageIcon className="size-8 text-muted-foreground mb-2" />
        <h3 className="text-lg font-semibold">No Project Screenshots or Diagrams</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add screenshots and architecture diagrams to your projects to automatically populate this visual media gallery.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <ImageIcon className="size-5 text-primary" />
          Project Media & Architecture Gallery
        </h3>
        <p className="text-xs text-muted-foreground">
          Visual showcase of screenshots, architecture diagrams, UI mockups, and technical blueprints
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedMedia(item)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-border/80 bg-card transition-all hover:border-primary/50 hover:shadow-md"
          >
            <div className="aspect-video w-full bg-muted/40 relative overflow-hidden flex items-center justify-center">
              <img
                src={item.url}
                alt={item.projectName}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  (e.target as any).src = "https://placehold.co/600x400/0f172a/38bdf8?text=Project+Diagram";
                }}
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white gap-2 font-semibold text-xs">
                <Eye className="size-4" /> Expand Media
              </div>
            </div>

            <div className="p-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-foreground line-clamp-1">{item.projectName}</span>
                <Badge variant="outline" className="text-[9px] uppercase mt-0.5">
                  {item.type}
                </Badge>
              </div>
              <ExternalLink className="size-3.5 text-muted-foreground group-hover:text-primary transition-colors" />
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Dialog */}
      <Dialog open={Boolean(selectedMedia)} onOpenChange={(open) => !open && setSelectedMedia(null)}>
        <DialogContent className="max-w-4xl p-2 rounded-2xl overflow-hidden bg-card">
          {selectedMedia && (
            <div className="space-y-3">
              <div className="aspect-video w-full bg-black rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.projectName}
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div className="p-2 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-foreground text-sm">{selectedMedia.projectName}</h4>
                  <p className="text-muted-foreground">{selectedMedia.type}</p>
                </div>
                <a
                  href={selectedMedia.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  Open Original Image <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
