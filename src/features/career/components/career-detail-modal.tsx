"use client";

import { FileText, Download, Eye, Brain, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface CareerDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
  onExport?: (record: any, format: "pdf" | "md" | "json") => void;
}

export function CareerDetailModal({ isOpen, onClose, record, onExport }: CareerDetailModalProps) {
  if (!record) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {record.resumeType?.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {record.template} Template
                </Badge>
              </div>
              <DialogTitle className="text-2xl font-bold leading-tight">
                {record.title}
              </DialogTitle>
              {(record.targetRole || record.targetCompany) && (
                <p className="text-xs text-primary font-bold mt-0.5">
                  Target: {record.targetRole} {record.targetCompany ? `@ ${record.targetCompany}` : ""}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2">
              {onExport && (
                <Button variant="secondary" size="sm" onClick={() => onExport(record, "md")} className="gap-1 text-xs">
                  <Download className="size-3.5" /> Export .MD
                </Button>
              )}
            </div>
          </div>
        </DialogHeader>

        {/* Rendered Document View */}
        <div className="py-3">
          <div className="rounded-xl border border-border/80 bg-background p-6 prose dark:prose-invert prose-xs max-w-none shadow-inner">
            {record.markdownContent ? (
              <div className="space-y-3 text-xs leading-relaxed">
                {record.markdownContent.split("\n\n").map((chunk: string, idx: number) => {
                  if (chunk.startsWith("# ")) {
                    return <h1 key={idx} className="text-xl font-extrabold text-foreground border-b border-border pb-1">{chunk.replace("# ", "")}</h1>;
                  }
                  if (chunk.startsWith("## ")) {
                    return <h2 key={idx} className="text-base font-bold text-primary border-b border-border/40 pb-0.5 mt-3">{chunk.replace("## ", "")}</h2>;
                  }
                  return <p key={idx} className="text-muted-foreground whitespace-pre-wrap">{chunk}</p>;
                })}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground italic">No rendered document content stored.</p>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
