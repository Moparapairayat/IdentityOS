"use client";

import { useState, useEffect } from "react";
import { FileText, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ResumeValues, resumeSchema } from "../schemas/career-schema";

interface CareerRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ResumeValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const typeOptions = [
  { value: "ATS_RESUME", label: "ATS-Optimized Resume" },
  { value: "ACADEMIC_RESUME", label: "Academic Curriculum Vitae" },
  { value: "RESEARCH_RESUME", label: "Research & Publication CV" },
  { value: "INDUSTRY_RESUME", label: "Industry Tech Resume" },
  { value: "SCHOLARSHIP_RESUME", label: "Scholarship & Fellowship" },
  { value: "INTERNSHIP_RESUME", label: "Internship Resume" },
  { value: "CUSTOM_RESUME", label: "Custom Resume" },
];

const templateOptions = [
  { value: "MODERN", label: "Modern Clean" },
  { value: "MINIMAL", label: "Minimalist Executive" },
  { value: "PROFESSIONAL", label: "Professional Corporate" },
  { value: "ACADEMIC", label: "Academic CV" },
  { value: "RESEARCH", label: "Research Publication" },
  { value: "CORPORATE", label: "Enterprise Corporate" },
  { value: "CREATIVE", label: "Creative Showcase" },
];

export function CareerRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: CareerRecordFormDialogProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [resumeTitle, setResumeTitle] = useState("");
  const [targetRole, setTargetRole] = useState("");
  const [targetCompany, setTargetCompany] = useState("");
  const [resumeType, setResumeType] = useState<any>("ATS_RESUME");
  const [template, setTemplate] = useState<any>("MODERN");
  const [summary, setSummary] = useState("");
  const [version, setVersion] = useState("1.0");

  useEffect(() => {
    if (initialData) {
      setResumeTitle(initialData.title || "");
      setTargetRole(initialData.targetRole || "");
      setTargetCompany(initialData.targetCompany || "");
      setResumeType(initialData.resumeType || "ATS_RESUME");
      setTemplate(initialData.template || "MODERN");
      setSummary(initialData.summary || "");
      setVersion(initialData.version || "1.0");
    } else {
      setResumeTitle("");
      setTargetRole("");
      setTargetCompany("");
      setResumeType("ATS_RESUME");
      setTemplate("MODERN");
      setSummary("");
      setVersion("1.0");
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsed = resumeSchema.parse({
        title: resumeTitle,
        targetRole: targetRole || undefined,
        targetCompany: targetCompany || undefined,
        resumeType,
        template,
        summary: summary || undefined,
        version,
        atsScore: 88,
        isPrimary: false,
        isFeatured: false,
        visibility: "PUBLIC",
        skills: [],
        isArchived: false,
      });

      await onSubmit(parsed);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save resume");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-xl overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <FileText className="size-6 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Resume Title *</label>
            <Input placeholder="e.g. Senior Software Architect - Google 2026" value={resumeTitle} onChange={(e) => setResumeTitle(e.target.value)} required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Target Position / Role</label>
              <Input placeholder="e.g. Principal Architect" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Target Company / Org</label>
              <Input placeholder="e.g. OpenAI / Stanford" value={targetCompany} onChange={(e) => setTargetCompany(e.target.value)} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Resume Type *</label>
              <Select value={resumeType} onChange={(e) => setResumeType(e.target.value)} options={typeOptions} />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Design Template *</label>
              <Select value={template} onChange={(e) => setTemplate(e.target.value)} options={templateOptions} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Executive Summary</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
              placeholder="High-level career overview tailored to target role..."
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
            />
          </div>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Resume"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
