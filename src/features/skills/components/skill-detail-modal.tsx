"use client";

import { Sparkles, FileCheck, ShieldCheck, ExternalLink, Brain, Layers } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";

interface SkillDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function SkillDetailModal({ isOpen, onClose, record }: SkillDetailModalProps) {
  if (!record) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {record.category?.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {record.level}
                </Badge>
                {record.verificationStatus === "VERIFIED" && (
                  <Badge variant="default" className="bg-emerald-600 text-white text-[10px] gap-1">
                    <ShieldCheck className="size-2.5" /> Verified
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-2xl font-bold leading-tight">
                {record.name}
              </DialogTitle>
              {record.subcategory && (
                <p className="text-xs text-primary font-bold uppercase mt-0.5">{record.subcategory}</p>
              )}
            </div>

            <div className="flex flex-col items-end gap-1">
              <span className="text-xs font-mono text-muted-foreground">{record.yearsOfExperience} yrs experience</span>
              <span className="text-xs font-mono font-extrabold text-primary">{record.confidenceScore}% Confidence</span>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {record.description && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Capability Overview
              </h4>
              <p className="text-xs leading-relaxed text-foreground rounded-xl border border-border/60 p-3.5 bg-card">
                {record.description}
              </p>
            </div>
          )}

          {/* Evidence List */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2 flex items-center gap-1.5">
              <FileCheck className="size-4 text-emerald-500" /> Attached Proof & Evidence Links ({record.evidences?.length || 0})
            </h4>

            {(!record.evidences || record.evidences.length === 0) ? (
              <p className="text-xs text-muted-foreground italic bg-muted/20 p-3 rounded-xl">
                No evidence attached yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {record.evidences.map((ev: any) => (
                  <div key={ev.id} className="rounded-xl border border-border/70 bg-card p-3 space-y-1">
                    <Badge variant="default" className="bg-emerald-600 text-white text-[9px] uppercase font-bold">
                      {ev.evidenceType?.replace(/_/g, " ")}
                    </Badge>
                    <h5 className="font-bold text-xs text-foreground line-clamp-1">{ev.title}</h5>
                    {ev.description && <p className="text-[11px] text-muted-foreground line-clamp-2">{ev.description}</p>}
                    {ev.url && (
                      <a
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-primary hover:underline font-semibold inline-flex items-center gap-1 mt-1 block"
                      >
                        View Source <ExternalLink className="size-2.5" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
