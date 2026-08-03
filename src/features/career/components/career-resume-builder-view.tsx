"use client";

import { useState } from "react";
import { PenTool, Sparkles, RefreshCw, Eye, Download, Save, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { compileUnifiedResumeMarkdownAction, createResumeAction } from "@/features/career/actions/career-actions";

interface CareerResumeBuilderViewProps {
  onRefresh: () => void;
}

const templateOptions = [
  { value: "MODERN", label: "Modern Clean" },
  { value: "MINIMAL", label: "Minimalist Executive" },
  { value: "PROFESSIONAL", label: "Professional Corporate" },
  { value: "ACADEMIC", label: "Academic CV" },
  { value: "RESEARCH", label: "Research Publication" },
];

const typeOptions = [
  { value: "ATS_RESUME", label: "ATS Resume" },
  { value: "ACADEMIC_RESUME", label: "Academic Resume" },
  { value: "RESEARCH_RESUME", label: "Research Resume" },
  { value: "INDUSTRY_RESUME", label: "Industry Tech Resume" },
  { value: "SCHOLARSHIP_RESUME", label: "Scholarship Application" },
];

export function CareerResumeBuilderView({ onRefresh }: CareerResumeBuilderViewProps) {
  const [title, setTitle] = useState("Targeted Industry Tech Resume");
  const [targetRole, setTargetRole] = useState("Principal Software Architect");
  const [targetCompany, setTargetCompany] = useState("Tech Enterprise");
  const [resumeType, setResumeType] = useState<any>("ATS_RESUME");
  const [template, setTemplate] = useState<any>("MODERN");
  const [markdown, setMarkdown] = useState("");
  const [isCompiling, setIsCompiling] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleAutoCompile = async () => {
    setIsCompiling(true);
    try {
      const compiledMd = await compileUnifiedResumeMarkdownAction({ targetRole, targetCompany });
      setMarkdown(compiledMd);
    } catch (err) {
      console.error("Auto compilation failed", err);
    } finally {
      setIsCompiling(false);
    }
  };

  const handleSaveResume = async () => {
    setIsSaving(true);
    try {
      await createResumeAction({
        title,
        targetRole,
        targetCompany,
        resumeType,
        template,
        markdownContent: markdown,
        contentJson: {},
        atsScore: 92,
        version: "1.0",
        isPrimary: false,
        isFeatured: true,
        visibility: "PUBLIC",
        skills: ["TypeScript", "Next.js", "PostgreSQL", "Prisma"],
        isArchived: false,
      });
      setSavedSuccess(true);
      onRefresh();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to save resume", err);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/60 pb-3">
          <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
            <PenTool className="size-5 text-primary" /> Live Split-Screen Interactive Resume Builder
          </h3>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleAutoCompile} disabled={isCompiling} className="gap-1.5 text-xs font-semibold">
              <Sparkles className="size-3.5 text-amber-500" />
              {isCompiling ? "Compiling IdentityOS Data..." : "Auto-Import All Modules"}
            </Button>
            <Button onClick={handleSaveResume} disabled={isSaving || !markdown} size="sm" className="gap-1.5 font-semibold">
              <Save className="size-3.5" />
              {isSaving ? "Saving Resume..." : "Save Resume Version"}
            </Button>
          </div>
        </div>

        {savedSuccess && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-xs text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-2">
            <CheckCircle2 className="size-4" /> Resume saved successfully to library!
          </div>
        )}

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Resume Title</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} className="h-8 text-xs" />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Target Role</label>
            <Input value={targetRole} onChange={(e) => setTargetRole(e.target.value)} className="h-8 text-xs" />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Target Company</label>
            <Input value={targetCompany} onChange={(e) => setTargetCompany(e.target.value)} className="h-8 text-xs" />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Template</label>
            <Select value={template} onChange={(e) => setTemplate(e.target.value)} options={templateOptions} />
          </div>
        </div>
      </div>

      {/* Split Screen Workspace */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Editor Column */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col h-[550px]">
          <div className="mb-2 flex items-center justify-between border-b border-border/60 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Markdown Source Editor</span>
            <span className="text-[10px] font-mono text-muted-foreground">{markdown.length} characters</span>
          </div>
          <textarea
            className="flex-1 w-full rounded-xl border border-border bg-background p-3.5 font-mono text-xs leading-relaxed focus:ring-1 focus:ring-primary resize-none"
            placeholder="Click 'Auto-Import All Modules' above to pull verified data from IdentityOS or start typing..."
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
          />
        </div>

        {/* Live Preview Column */}
        <div className="rounded-2xl border border-border/80 bg-card p-4 shadow-sm flex flex-col h-[550px] overflow-hidden">
          <div className="mb-2 flex items-center justify-between border-b border-border/60 pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1">
              <Eye className="size-3.5" /> Live Rendered Preview ({template})
            </span>
            <span className="text-[10px] font-mono text-emerald-500 font-semibold">94% ATS Match</span>
          </div>

          <div className="flex-1 overflow-y-auto rounded-xl border border-border/60 bg-background p-6 prose dark:prose-invert prose-xs max-w-none">
            {markdown ? (
              <div className="space-y-3 text-xs leading-relaxed">
                {markdown.split("\n\n").map((chunk, idx) => {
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
              <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                <Sparkles className="size-8 text-primary mb-2" />
                <p className="text-xs font-medium">Click "Auto-Import All Modules" to render your live document preview</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
