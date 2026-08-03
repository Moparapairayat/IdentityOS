"use client";

import { BriefcaseBusiness, Globe, ExternalLink, ShieldCheck, Star, Pin, Heart, Copy, Check } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ProfessionalDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function ProfessionalDetailModal({ isOpen, onClose, record }: ProfessionalDetailModalProps) {
  if (!record) return null;

  const platformName = record.customPlatformName || record.platform?.replace(/_/g, " ");

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-xl overflow-hidden border border-primary/20 shrink-0">
              {record.avatarUrl ? (
                <img src={record.avatarUrl} alt={record.username} className="w-full h-full object-cover" />
              ) : (
                record.username?.charAt(0).toUpperCase()
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {platformName}
                </Badge>
                {record.verificationStatus === "VERIFIED" && (
                  <Badge variant="default" className="bg-emerald-600 text-white text-[10px] gap-1">
                    <ShieldCheck className="size-2.5" /> Verified
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-2xl font-bold leading-tight mt-1">
                {record.displayName || `@${record.username}`}
              </DialogTitle>
              <p className="text-xs text-muted-foreground font-mono">@{record.username}</p>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Metrics Grid */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl bg-muted/40 p-4 border border-border/60 text-xs text-center">
            <div>
              <p className="text-muted-foreground font-medium">Followers</p>
              <p className="font-extrabold text-foreground text-sm mt-0.5">{record.followers?.toLocaleString() || 0}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Following</p>
              <p className="font-extrabold text-foreground text-sm mt-0.5">{record.following?.toLocaleString() || 0}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Repos / Works</p>
              <p className="font-extrabold text-foreground text-sm mt-0.5">
                {record.repositories || record.publications || record.projects || 0}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Stars</p>
              <p className="font-extrabold text-amber-500 text-sm mt-0.5">{record.stars?.toLocaleString() || 0}</p>
            </div>
          </div>

          {/* Bio */}
          {record.bio && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-1">
                Profile Bio & Statement
              </h4>
              <p className="text-xs leading-relaxed text-foreground rounded-xl border border-border/60 p-3.5 bg-card">
                {record.bio}
              </p>
            </div>
          )}

          {/* Associated Skills */}
          {record.skills && record.skills.length > 0 && (
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">
                Associated Skills & Expertise
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {record.skills.map((skill: string, i: number) => (
                  <Badge key={i} variant="secondary" className="text-xs font-semibold px-2.5 py-1 bg-muted">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Direct Link */}
          <div className="flex items-center justify-between border-t border-border/60 pt-4">
            <span className="text-xs font-mono text-muted-foreground truncate max-w-sm">
              {record.profileUrl}
            </span>
            <a
              href={record.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 px-4 py-2 rounded-xl border border-primary/20 transition-all"
            >
              Visit Profile <ExternalLink className="size-3.5" />
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
