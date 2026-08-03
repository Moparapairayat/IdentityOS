import { useState } from "react";
import { Bot, Copy, Check, Sparkles, BookOpen, Quote, FileText, Layers, AlertTriangle, Link2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  generateAiResearchSummaryAction,
  detectDuplicatePapersAction,
  detectRelatedPapersAction,
} from "@/features/research/actions/research-actions";

interface PaperOption {
  id: string;
  title: string;
}

interface ResearchAiAssistantViewProps {
  papers: PaperOption[];
}

export function ResearchAiAssistantView({ papers }: ResearchAiAssistantViewProps) {
  const [selectedPaperId, setSelectedPaperId] = useState<string>(papers[0]?.id || "");
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [duplicates, setDuplicates] = useState<any[]>([]);
  const [relatedPapers, setRelatedPapers] = useState<any[]>([]);
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const paperOptions = papers.map((p) => ({
    value: p.id,
    label: p.title,
  }));

  const handleGenerateSummary = async () => {
    if (!selectedPaperId) return;
    setIsGenerating(true);
    try {
      const selectedObj = papers.find((p) => p.id === selectedPaperId);
      const [res, dups, rel] = await Promise.all([
        generateAiResearchSummaryAction(selectedPaperId),
        selectedObj ? detectDuplicatePapersAction(selectedObj.title) : Promise.resolve([]),
        detectRelatedPapersAction(selectedPaperId),
      ]);
      setAiResult(res);
      setDuplicates(dups.filter((d: any) => d.paper.id !== selectedPaperId));
      setRelatedPapers(rel);
    } catch (err) {
      console.error("Failed to generate AI summary", err);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  if (papers.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <Bot className="size-8 text-primary mb-2" />
        <h3 className="text-lg font-semibold">No Research Papers Available for AI Analysis</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Add research publications to your workspace to enable AI-powered abstract summarizing, category detection, and duplicate checking.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-2xl border border-border/80 bg-card p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border/60 pb-4">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2 text-primary">
            <Bot className="size-5" />
            AI Research Assistant Suite
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Automated abstract summarization, keyword extraction, auto-category detection, duplicate checking, and citation builder
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-64">
            <Select
              value={selectedPaperId}
              onChange={(e) => setSelectedPaperId(e.target.value)}
              options={paperOptions}
            />
          </div>
          <Button onClick={handleGenerateSummary} disabled={isGenerating} size="sm" className="gap-1.5 font-semibold">
            <Sparkles className="size-3.5" />
            {isGenerating ? "Analyzing..." : "Analyze Paper"}
          </Button>
        </div>
      </div>

      {aiResult ? (
        <div className="space-y-5">
          {/* Paper Header */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/40 pb-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary">Selected Paper</span>
              <h4 className="text-lg font-bold text-foreground mt-0.5">{aiResult.title}</h4>
              {aiResult.subtitle && <p className="text-xs text-muted-foreground">{aiResult.subtitle}</p>}
            </div>
            <div className="flex items-center gap-1.5">
              <Badge variant="secondary" className="font-semibold text-xs text-primary uppercase">
                {aiResult.category}
              </Badge>
              <Badge variant="outline" className="text-xs uppercase">
                {aiResult.publicationType}
              </Badge>
            </div>
          </div>

          {/* Abstract Summary */}
          <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5">
              <FileText className="size-4" /> Executive Abstract Summary
            </h5>
            <p className="text-xs leading-relaxed text-foreground">{aiResult.abstractSummary}</p>
          </div>

          {/* Key Insights */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <Sparkles className="size-4 text-amber-500" /> Key Research Contributions & Insights
            </h5>
            <ul className="space-y-1.5">
              {aiResult.aiInsights.map((insight: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-foreground bg-muted/30 p-2.5 rounded-lg border border-border/50">
                  <span className="font-bold text-primary shrink-0">{idx + 1}.</span>
                  <span>{insight}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Extracted Keywords */}
          <div className="space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Extracted Keywords & Domain Tags
            </h5>
            <div className="flex flex-wrap gap-1.5">
              {aiResult.suggestedKeywords.map((kw: string, idx: number) => (
                <span key={idx} className="text-xs font-semibold bg-primary/10 text-primary px-3 py-1 rounded-md">
                  #{kw}
                </span>
              ))}
            </div>
          </div>

          {/* Duplicate Detection Alert */}
          <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
            <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
              <AlertTriangle className="size-4 text-amber-500" /> Repository Duplicate Detection
            </h5>
            {duplicates.length > 0 ? (
              <div className="space-y-1.5">
                {duplicates.map((dup, i) => (
                  <div key={i} className="flex items-center justify-between bg-amber-500/10 border border-amber-500/20 p-2.5 rounded-lg text-xs">
                    <span className="font-semibold text-amber-700 dark:text-amber-300">
                      Potential Duplicate: {dup.paper.title}
                    </span>
                    <Badge variant="outline" className="text-[10px] bg-background">
                      {dup.reason}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-emerald-600 font-medium">✓ No duplicate papers detected in your repository.</p>
            )}
          </div>

          {/* Related Papers */}
          {relatedPapers.length > 0 && (
            <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
              <h5 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                <Link2 className="size-4 text-primary" /> Related Research In Your Platform
              </h5>
              <div className="space-y-1.5">
                {relatedPapers.map((relItem, i) => (
                  <div key={i} className="flex items-center justify-between bg-card p-2.5 rounded-lg border border-border/60 text-xs">
                    <div>
                      <span className="font-bold text-foreground block">{relItem.paper.title}</span>
                      <span className="text-[10px] text-muted-foreground">{relItem.paper.category.replace(/_/g, " ")}</span>
                    </div>
                    <Badge variant="secondary" className="text-[10px]">
                      Relevance Score: {relItem.score}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Multi Citation Format */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 pt-2">
            {/* APA */}
            <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Quote className="size-3.5 text-primary" /> APA Citation Format
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(aiResult.citations?.apa || aiResult.apaCitation, "apa")}
                  className="h-7 text-xs gap-1"
                >
                  {copiedType === "apa" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                  {copiedType === "apa" ? "Copied" : "Copy APA"}
                </Button>
              </div>
              <p className="text-xs font-mono bg-background p-2.5 rounded-lg border border-border/60 leading-relaxed text-foreground select-all">
                {aiResult.citations?.apa || aiResult.apaCitation}
              </p>
            </div>

            {/* BibTeX */}
            <div className="rounded-xl border border-border bg-muted/20 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <Quote className="size-3.5 text-emerald-500" /> BibTeX Citation Format
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleCopy(aiResult.citations?.bibtex || aiResult.bibtexCitation, "bibtex")}
                  className="h-7 text-xs gap-1"
                >
                  {copiedType === "bibtex" ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                  {copiedType === "bibtex" ? "Copied" : "Copy BibTeX"}
                </Button>
              </div>
              <pre className="text-[11px] font-mono bg-background p-2.5 rounded-lg border border-border/60 leading-relaxed text-foreground overflow-x-auto whitespace-pre-wrap select-all">
                {aiResult.citations?.bibtex || aiResult.bibtexCitation}
              </pre>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-10 text-center">
          <Sparkles className="size-8 text-primary/60 mb-2" />
          <p className="text-sm font-medium">Select a research paper above and click "Analyze Paper"</p>
        </div>
      )}
    </div>
  );
}
