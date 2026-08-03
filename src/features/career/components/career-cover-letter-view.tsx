"use client";

import { useState } from "react";
import { FileText, Plus, ExternalLink, Trash2, Sparkles, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { createCoverLetterAction } from "@/features/career/actions/career-actions";

interface CoverLetterItem {
  id: string;
  title: string;
  recipientName?: string | null;
  recipientRole?: string | null;
  companyName?: string | null;
  jobTitle?: string | null;
  coverLetterType: string;
  body: string;
}

interface CareerCoverLetterViewProps {
  coverLetters: CoverLetterItem[];
  onRefresh: () => void;
  onDelete: (id: string) => void;
}

export function CareerCoverLetterView({
  coverLetters,
  onRefresh,
  onDelete,
}: CareerCoverLetterViewProps) {
  const [isCreating, setIsCreating] = useState(false);
  const [title, setTitle] = useState("Targeted Cover Letter");
  const [jobTitle, setJobTitle] = useState("Senior Software Architect");
  const [companyName, setCompanyName] = useState("Enterprise AI Corp");
  const [recipientName, setRecipientName] = useState("Hiring Committee");
  const [body, setBody] = useState("");

  const handleGenerateAiBody = () => {
    setBody(
      `Dear ${recipientName || "Hiring Team"},\n\nI am writing to express my strong enthusiasm for the ${jobTitle || "Software Engineer"} position at ${companyName || "your organization"}. With my background in principal platform architecture, distributed microservices, and AI evidence management, I am confident in my ability to make an immediate impact on your team.\n\nThroughout my career, I have designed and deployed high-availability systems with 99.99% uptime, managed complex PostgreSQL database schemas, and authored peer-reviewed technical publications. I look forward to bringing my technical expertise to ${companyName || "the team"}.\n\nSincerely,\nIdentityOS Platform Owner`
    );
  };

  const handleSaveCoverLetter = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createCoverLetterAction({
        title,
        jobTitle,
        companyName,
        recipientName,
        coverLetterType: "JOB_SPECIFIC",
        body,
        isArchived: false,
      });
      setIsCreating(false);
      onRefresh();
    } catch (err) {
      console.error("Failed to save cover letter", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <FileText className="size-5 text-primary" />
            Tailored Cover Letter Library & Application Engine
          </h3>
          <p className="text-xs text-muted-foreground">
            Generate and manage custom cover letters for job applications, scholarship submissions, and research positions
          </p>
        </div>
        <Button onClick={() => setIsCreating(true)} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Create Cover Letter
        </Button>
      </div>

      {isCreating && (
        <form onSubmit={handleSaveCoverLetter} className="rounded-2xl border border-primary/40 bg-card p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between border-b border-border/60 pb-2">
            <span className="text-sm font-bold text-primary">New Cover Letter Draft</span>
            <Button type="button" variant="outline" size="sm" onClick={handleGenerateAiBody} className="h-7 text-xs gap-1 text-amber-500 font-semibold">
              <Sparkles className="size-3.5" /> AI Draft Letter
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Letter Title *</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Target Job Title</label>
              <Input value={jobTitle} onChange={(e) => setJobTitle(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Company Name</label>
              <Input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Recipient / Hiring Manager</label>
              <Input value={recipientName} onChange={(e) => setRecipientName(e.target.value)} className="h-8 text-xs" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Letter Body Content *</label>
            <textarea
              rows={6}
              className="w-full rounded-xl border border-border bg-background p-3 text-xs leading-relaxed focus:ring-1 focus:ring-primary"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsCreating(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" className="font-semibold">
              Save Cover Letter
            </Button>
          </div>
        </form>
      )}

      {coverLetters.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
          <FileText className="size-8 text-muted-foreground mb-2" />
          <h3 className="text-base font-semibold">No Cover Letters Created</h3>
          <p className="text-xs text-muted-foreground max-w-xs mt-0.5">
            Draft job-specific cover letters and application letters tailored to target roles.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {coverLetters.map((letter) => (
            <div key={letter.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary mb-1">
                    {letter.coverLetterType.replace(/_/g, " ")}
                  </Badge>
                  <h4 className="text-base font-bold text-foreground">{letter.title}</h4>
                  {(letter.jobTitle || letter.companyName) && (
                    <p className="text-xs font-semibold text-primary">
                      {letter.jobTitle} {letter.companyName ? `@ ${letter.companyName}` : ""}
                    </p>
                  )}
                </div>

                <Button variant="ghost" size="icon" onClick={() => onDelete(letter.id)} className="size-8 text-destructive">
                  <Trash2 className="size-4" />
                </Button>
              </div>

              <p className="text-xs text-muted-foreground line-clamp-3 leading-relaxed whitespace-pre-wrap rounded-xl border border-border/60 bg-muted/20 p-3">
                {letter.body}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
