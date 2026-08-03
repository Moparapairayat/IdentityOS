"use client";

import { useState } from "react";
import {
  BookOpenCheck,
  Calendar,
  ExternalLink,
  Quote,
  FileText,
  Code,
  Database,
  Copy,
  Check,
  Users,
  Award,
  BookmarkCheck,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ResearchDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

export function ResearchDetailModal({
  isOpen,
  onClose,
  record,
}: ResearchDetailModalProps) {
  const [copiedType, setCopiedType] = useState<string | null>(null);
  const [citationFormat, setCitationFormat] = useState<"apa" | "bibtex" | "ieee" | "mla">("apa");

  if (!record) return null;

  const pubDateStr = record.publicationDate
    ? new Date(record.publicationDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Draft / Working Paper";

  const authorsList = Array.isArray(record.authors)
    ? record.authors
    : [];

  const authorsNamesStr = authorsList.map((a: any) => a.name).join(", ");
  const firstAuthorLastName = authorsList[0]?.name ? authorsList[0].name.split(" ").pop() : "author";
  const pubYear = record.publicationDate ? new Date(record.publicationDate).getFullYear() : new Date().getFullYear();
  const venue = record.journal || record.conference || record.publisher || "Research Archive";

  const apaCitation = `${authorsNamesStr} (${pubYear}). ${record.title}. ${venue}.${record.doi ? ` https://doi.org/${record.doi}` : ""}`;
  const bibtexCitation = `@article{${firstAuthorLastName?.toLowerCase()}${pubYear}${record.title.split(" ")[0].toLowerCase()},\n  title={${record.title}},\n  author={${authorsNamesStr}},\n  journal={${venue}},\n  year={${pubYear}}\n}`;
  const ieeeCitation = `${authorsNamesStr}, "${record.title}," ${venue}, ${pubYear}.${record.doi ? ` doi: ${record.doi}.` : ""}`;
  const mlaCitation = `${authorsNamesStr}. "${record.title}." ${venue}, ${pubYear}.`;

  const citationMap = {
    apa: apaCitation,
    bibtex: bibtexCitation,
    ieee: ieeeCitation,
    mla: mlaCitation,
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader className="border-b border-border/60 pb-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                <Badge variant="secondary" className="font-semibold uppercase text-[10px] text-primary">
                  {record.publicationType.replace(/_/g, " ")}
                </Badge>
                <Badge variant="outline" className="text-[10px]">
                  {record.publicationStatus}
                </Badge>
                <span className="text-xs font-bold uppercase text-primary">
                  {record.category.replace(/_/g, " ")}
                </span>
                {record.verificationStatus && (
                  <Badge
                    variant="outline"
                    className={`text-[10px] ${
                      record.verificationStatus === "VERIFIED"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        : "text-muted-foreground"
                    }`}
                  >
                    {record.verificationStatus}
                  </Badge>
                )}
              </div>
              <DialogTitle className="text-xl font-bold leading-tight">
                {record.title}
              </DialogTitle>
              {record.subtitle && (
                <p className="text-xs text-muted-foreground mt-1 font-medium">{record.subtitle}</p>
              )}
            </div>

            <div className="flex flex-col items-end gap-1 shrink-0">
              <Badge variant="default" className="bg-primary text-primary-foreground flex items-center gap-1">
                <Quote className="size-3" /> {record.citationCount} Citations
              </Badge>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-2">
          {/* Authors Card */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1">
              <Users className="size-3.5" /> Authors & Affiliations ({authorsList.length})
            </h4>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {authorsList.map((author: any, idx: number) => (
                <div key={idx} className="rounded-xl border border-border/60 bg-muted/20 p-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">
                      {idx + 1}. {author.name}
                    </span>
                    {author.isCorresponding && (
                      <Badge variant="outline" className="text-[9px] bg-primary/10 text-primary border-primary/20">
                        Corresponding
                      </Badge>
                    )}
                  </div>
                  {author.affiliation && (
                    <p className="text-muted-foreground text-[11px] mt-0.5">{author.affiliation}</p>
                  )}
                  {author.orcid && (
                    <a
                      href={`https://orcid.org/${author.orcid}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-mono text-emerald-600 hover:underline mt-0.5 block"
                    >
                      ORCID: {author.orcid}
                    </a>
                  )}
                  {author.contribution && (
                    <p className="text-[10px] text-muted-foreground mt-0.5 italic">
                      Role: {author.contribution}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Metadata Bar */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-xl bg-muted/40 p-4 border border-border/60 text-xs">
            <div>
              <p className="text-muted-foreground font-medium">Publication Venue</p>
              <p className="font-bold text-foreground mt-0.5 truncate">{venue}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Publication Date</p>
              <p className="font-bold text-foreground mt-0.5">{pubDateStr}</p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">DOI</p>
              <p className="font-mono font-bold text-foreground mt-0.5 truncate">
                {record.doi || "N/A"}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground font-medium">Language & License</p>
              <p className="font-bold text-foreground mt-0.5">
                {record.language || "English"} ({record.license || "CC BY 4.0"})
              </p>
            </div>
          </div>

          {/* Funding & Grant */}
          {(record.funding || record.grant) && (
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs flex items-center justify-between">
              <div>
                <span className="font-bold text-primary block">Funding & Sponsorship</span>
                <span className="text-muted-foreground">
                  {record.funding || "Research Grant"} {record.grant ? `(${record.grant})` : ""}
                </span>
              </div>
              <Award className="size-5 text-primary" />
            </div>
          )}

          {/* Abstract */}
          {record.abstract && (
            <div className="space-y-1">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Abstract
              </h4>
              <p className="text-xs leading-relaxed text-foreground rounded-xl border border-border/60 p-3 bg-muted/10">
                {record.abstract}
              </p>
            </div>
          )}

          {/* Keywords */}
          {Array.isArray(record.keywords) && record.keywords.length > 0 && (
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Keywords & Research Tags
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {record.keywords.map((kw: string, i: number) => (
                  <Badge key={i} variant="outline" className="text-xs bg-primary/5 text-primary">
                    #{kw}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Links & Source Artifacts */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Research Artifacts & External Links
            </h4>
            <div className="flex flex-wrap gap-2">
              {record.doi && (
                <a
                  href={`https://doi.org/${record.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/20 px-3 py-1.5 rounded-xl border border-primary/20"
                >
                  <ExternalLink className="size-3.5" /> Publisher DOI
                </a>
              )}
              {record.pdfUrl && (
                <a
                  href={record.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <FileText className="size-3.5 text-primary" /> Full Text PDF
                </a>
              )}
              {record.sourceCodeUrl && (
                <a
                  href={record.sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <Code className="size-3.5 text-primary" /> Source Code (GitHub/GitLab)
                </a>
              )}
              {record.datasetUrl && (
                <a
                  href={record.datasetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <Database className="size-3.5 text-emerald-600" /> Dataset Repository
                </a>
              )}
              {record.presentationUrl && (
                <a
                  href={record.presentationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <BookmarkCheck className="size-3.5 text-amber-500" /> Presentation Slides
                </a>
              )}
              {record.posterUrl && (
                <a
                  href={record.posterUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-foreground bg-muted hover:bg-accent px-3 py-1.5 rounded-xl border border-border"
                >
                  <BookmarkCheck className="size-3.5 text-purple-500" /> Research Poster
                </a>
              )}
            </div>
          </div>

          {/* Citation Generator */}
          <div className="rounded-xl border border-border bg-muted/20 p-3 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase text-muted-foreground flex items-center gap-1">
                  <Quote className="size-3.5 text-primary" /> Citation Generator
                </span>
                <div className="flex items-center gap-1 bg-background rounded-lg p-0.5 border border-border/60">
                  {(["apa", "bibtex", "ieee", "mla"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => setCitationFormat(fmt)}
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${
                        citationFormat === fmt
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleCopy(citationMap[citationFormat], citationFormat)}
                className="h-6 text-xs gap-1"
              >
                {copiedType === citationFormat ? <Check className="size-3 text-emerald-500" /> : <Copy className="size-3" />}
                {copiedType === citationFormat ? "Copied" : "Copy"}
              </Button>
            </div>
            <pre className="text-xs font-mono bg-background p-2.5 rounded-lg border border-border/60 text-foreground whitespace-pre-wrap select-all overflow-x-auto">
              {citationMap[citationFormat]}
            </pre>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
