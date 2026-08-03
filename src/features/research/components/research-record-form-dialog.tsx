"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, BookOpenCheck, Calendar, Users, Link2, Sparkles, FileText } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AuthorValues, ResearchPaperValues, researchPaperSchema } from "../schemas/research-schema";

interface ResearchRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ResearchPaperValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const categoryOptions = [
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "MACHINE_LEARNING", label: "Machine Learning" },
  { value: "COMPUTER_SCIENCE", label: "Computer Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "SOFTWARE_ENGINEERING", label: "Software Engineering" },
  { value: "ELECTRICAL_ENGINEERING", label: "Electrical Engineering" },
  { value: "CIVIL_ENGINEERING", label: "Civil Engineering" },
  { value: "MECHANICAL_ENGINEERING", label: "Mechanical Engineering" },
  { value: "MATHEMATICS", label: "Mathematics" },
  { value: "PHYSICS", label: "Physics" },
  { value: "CUSTOM", label: "Custom Category" },
];

const publicationTypeOptions = [
  { value: "JOURNAL_PUBLICATION", label: "Journal Article" },
  { value: "CONFERENCE_PUBLICATION", label: "Conference Paper" },
  { value: "BOOK_CHAPTER", label: "Book Chapter" },
  { value: "BOOK", label: "Book" },
  { value: "TECHNICAL_REPORT", label: "Technical Report" },
  { value: "WHITE_PAPER", label: "White Paper" },
  { value: "PREPRINT", label: "Preprint (arXiv/bioRxiv)" },
  { value: "DATASET", label: "Dataset" },
  { value: "POSTER", label: "Research Poster" },
  { value: "PRESENTATION_SLIDES", label: "Presentation Slides" },
  { value: "RESEARCH_NOTE", label: "Research Note" },
];

const publicationStatusOptions = [
  { value: "PUBLISHED", label: "Published" },
  { value: "ACCEPTED", label: "Accepted" },
  { value: "UNDER_REVIEW", label: "Under Review" },
  { value: "SUBMITTED", label: "Submitted" },
  { value: "DRAFT", label: "Draft" },
  { value: "REJECTED", label: "Rejected" },
  { value: "WITHDRAWN", label: "Withdrawn" },
];

const visibilityOptions = [
  { value: "PUBLIC", label: "Public" },
  { value: "PRIVATE", label: "Private" },
  { value: "UNLISTED", label: "Unlisted" },
];

export function ResearchRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: ResearchRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [paperTitle, setPaperTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [category, setCategory] = useState<any>("ARTIFICIAL_INTELLIGENCE");
  const [publicationType, setPublicationType] = useState<any>("JOURNAL_PUBLICATION");
  const [publicationStatus, setPublicationStatus] = useState<any>("PUBLISHED");
  const [publicationDate, setPublicationDate] = useState("");

  const [journal, setJournal] = useState("");
  const [conference, setConference] = useState("");
  const [publisher, setPublisher] = useState("");
  const [volume, setVolume] = useState("");
  const [issue, setIssue] = useState("");
  const [pages, setPages] = useState("");
  const [doi, setDoi] = useState("");
  const [isbn, setIsbn] = useState("");
  const [issn, setIssn] = useState("");
  const [language, setLanguage] = useState("English");
  const [license, setLicense] = useState("CC BY 4.0");
  const [citationCount, setCitationCount] = useState(0);

  const [funding, setFunding] = useState("");
  const [grant, setGrant] = useState("");
  const [notes, setNotes] = useState("");

  const [pdfUrl, setPdfUrl] = useState("");
  const [datasetUrl, setDatasetUrl] = useState("");
  const [sourceCodeUrl, setSourceCodeUrl] = useState("");
  const [presentationUrl, setPresentationUrl] = useState("");
  const [posterUrl, setPosterUrl] = useState("");

  const [keywords, setKeywords] = useState<string[]>([]);
  const [newKeyword, setNewKeyword] = useState("");

  const [authors, setAuthors] = useState<AuthorValues[]>([
    { name: "Principal Owner", affiliation: "IdentityOS Research", isCorresponding: true, authorOrder: 1 },
  ]);

  const [supplementaryFiles, setSupplementaryFiles] = useState<any[]>([]);
  const [externalLinks, setExternalLinks] = useState<any[]>([]);

  const [visibility, setVisibility] = useState<any>("PUBLIC");

  useEffect(() => {
    if (initialData) {
      setPaperTitle(initialData.title || "");
      setSubtitle(initialData.subtitle || "");
      setAbstract(initialData.abstract || "");
      setCategory(initialData.category || "ARTIFICIAL_INTELLIGENCE");
      setPublicationType(initialData.publicationType || "JOURNAL_PUBLICATION");
      setPublicationStatus(initialData.publicationStatus || "PUBLISHED");
      setPublicationDate(
        initialData.publicationDate
          ? new Date(initialData.publicationDate).toISOString().split("T")[0]
          : ""
      );
      setJournal(initialData.journal || "");
      setConference(initialData.conference || "");
      setPublisher(initialData.publisher || "");
      setVolume(initialData.volume || "");
      setIssue(initialData.issue || "");
      setPages(initialData.pages || "");
      setDoi(initialData.doi || "");
      setIsbn(initialData.isbn || "");
      setIssn(initialData.issn || "");
      setLanguage(initialData.language || "English");
      setLicense(initialData.license || "CC BY 4.0");
      setCitationCount(initialData.citationCount || 0);
      setFunding(initialData.funding || "");
      setGrant(initialData.grant || "");
      setNotes(initialData.notes || "");
      setPdfUrl(initialData.pdfUrl || "");
      setDatasetUrl(initialData.datasetUrl || "");
      setSourceCodeUrl(initialData.sourceCodeUrl || "");
      setPresentationUrl(initialData.presentationUrl || "");
      setPosterUrl(initialData.posterUrl || "");
      setKeywords(initialData.keywords || []);
      setAuthors(
        Array.isArray(initialData.authors) && initialData.authors.length > 0
          ? initialData.authors
          : [{ name: "Principal Owner", affiliation: "IdentityOS Research", isCorresponding: true, authorOrder: 1 }]
      );
      setSupplementaryFiles(Array.isArray(initialData.supplementaryFiles) ? initialData.supplementaryFiles : []);
      setExternalLinks(Array.isArray(initialData.externalLinks) ? initialData.externalLinks : []);
      setVisibility(initialData.visibility || "PUBLIC");
    } else {
      setPaperTitle("");
      setSubtitle("");
      setAbstract("");
      setCategory("ARTIFICIAL_INTELLIGENCE");
      setPublicationType("JOURNAL_PUBLICATION");
      setPublicationStatus("PUBLISHED");
      setPublicationDate(new Date().toISOString().split("T")[0]);
      setJournal("");
      setConference("");
      setPublisher("");
      setVolume("");
      setIssue("");
      setPages("");
      setDoi("");
      setIsbn("");
      setIssn("");
      setLanguage("English");
      setLicense("CC BY 4.0");
      setCitationCount(0);
      setFunding("");
      setGrant("");
      setNotes("");
      setPdfUrl("");
      setDatasetUrl("");
      setSourceCodeUrl("");
      setPresentationUrl("");
      setPosterUrl("");
      setKeywords([]);
      setAuthors([{ name: "Principal Owner", affiliation: "IdentityOS Research", isCorresponding: true, authorOrder: 1 }]);
      setSupplementaryFiles([]);
      setExternalLinks([]);
      setVisibility("PUBLIC");
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const handleAddAuthor = () => {
    setAuthors((prev) => [
      ...prev,
      { name: "", affiliation: "", email: "", orcid: "", isCorresponding: false, authorOrder: prev.length + 1 },
    ]);
  };

  const handleRemoveAuthor = (index: number) => {
    if (authors.length === 1) return;
    setAuthors((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAuthorChange = (index: number, field: keyof AuthorValues, value: any) => {
    setAuthors((prev) => {
      const copy = [...prev];
      copy[index] = { ...copy[index], [field]: value };
      return copy;
    });
  };

  const handleAddKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords((prev) => [...prev, newKeyword.trim()]);
      setNewKeyword("");
    }
  };

  const handleRemoveKeyword = (kwToRemove: string) => {
    setKeywords((prev) => prev.filter((k) => k !== kwToRemove));
  };

  const handleAddSupplementaryFile = () => {
    setSupplementaryFiles((prev) => [
      ...prev,
      { title: "Supplementary Appendix", url: "https://", fileType: "PDF", fileSize: 1024000 },
    ]);
  };

  const handleRemoveSupplementaryFile = (index: number) => {
    setSupplementaryFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleAddExternalLink = () => {
    setExternalLinks((prev) => [
      ...prev,
      { label: "Google Scholar Profile", url: "https://scholar.google.com", platform: "GOOGLE_SCHOLAR" },
    ]);
  };

  const handleRemoveExternalLink = (index: number) => {
    setExternalLinks((prev) => prev.filter((_, i) => i !== index));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsedValues = researchPaperSchema.parse({
        title: paperTitle,
        subtitle: subtitle || undefined,
        abstract: abstract || undefined,
        keywords,
        category,
        publicationType,
        publicationStatus,
        publicationDate: publicationDate ? new Date(publicationDate) : undefined,
        journal: journal || undefined,
        conference: conference || undefined,
        publisher: publisher || undefined,
        volume: volume || undefined,
        issue: issue || undefined,
        pages: pages || undefined,
        doi: doi || undefined,
        isbn: isbn || undefined,
        issn: issn || undefined,
        language: language || "English",
        license: license || undefined,
        funding: funding || undefined,
        grant: grant || undefined,
        notes: notes || undefined,
        citationCount: Number(citationCount),
        pdfUrl: pdfUrl || undefined,
        datasetUrl: datasetUrl || undefined,
        sourceCodeUrl: sourceCodeUrl || undefined,
        presentationUrl: presentationUrl || undefined,
        posterUrl: posterUrl || undefined,
        authors,
        supplementaryFiles,
        externalLinks,
        visibility,
      });

      await onSubmit(parsedValues);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save paper");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <BookOpenCheck className="size-6 text-primary" />
            {title}
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleFormSubmit} className="space-y-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid grid-cols-5 w-full rounded-xl bg-muted/60 p-1">
              <TabsTrigger value="basic" className="text-xs">
                Output Info
              </TabsTrigger>
              <TabsTrigger value="authors" className="text-xs">
                Authors ({authors.length})
              </TabsTrigger>
              <TabsTrigger value="venue" className="text-xs">
                Venue & Identifiers
              </TabsTrigger>
              <TabsTrigger value="abstract" className="text-xs">
                Abstract & Links
              </TabsTrigger>
              <TabsTrigger value="funding" className="text-xs">
                Funding & Files
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: BASIC INFO */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Research Title *
                </label>
                <Input
                  placeholder="e.g. Attention Is All You Need"
                  value={paperTitle}
                  onChange={(e) => setPaperTitle(e.target.value)}
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Subtitle / Extended Header
                </label>
                <Input
                  placeholder="e.g. Transformer Architecture for Sequence Models"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Publication Type *
                  </label>
                  <Select
                    value={publicationType}
                    onChange={(e) => setPublicationType(e.target.value)}
                    options={publicationTypeOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Research Area *
                  </label>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    options={categoryOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Publication Status *
                  </label>
                  <Select
                    value={publicationStatus}
                    onChange={(e) => setPublicationStatus(e.target.value)}
                    options={publicationStatusOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Language
                  </label>
                  <Input
                    placeholder="e.g. English"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: AUTHORS */}
            <TabsContent value="authors" className="space-y-3 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  Author Order, Affiliations & Profiles
                </span>
                <Button type="button" variant="outline" size="sm" onClick={handleAddAuthor} className="h-7 text-xs gap-1">
                  <Plus className="size-3.5" /> Add Co-Author
                </Button>
              </div>

              {authors.map((author, index) => (
                <div key={index} className="rounded-xl border border-border bg-muted/20 p-3 space-y-2 relative">
                  <div className="flex items-center justify-between border-b border-border/40 pb-2">
                    <span className="text-xs font-bold text-primary">
                      Author #{index + 1} {author.isCorresponding && "• Corresponding Author"}
                    </span>
                    {authors.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => handleRemoveAuthor(index)}
                        className="size-6 text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <Input
                      placeholder="Author Full Name *"
                      value={author.name}
                      onChange={(e) => handleAuthorChange(index, "name", e.target.value)}
                      required
                    />
                    <Input
                      placeholder="Affiliation / Institute"
                      value={author.affiliation || ""}
                      onChange={(e) => handleAuthorChange(index, "affiliation", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <Input
                      placeholder="ORCID iD (0000-0000-0000-0000)"
                      value={author.orcid || ""}
                      onChange={(e) => handleAuthorChange(index, "orcid", e.target.value)}
                    />
                    <Input
                      placeholder="Email Address"
                      value={author.email || ""}
                      onChange={(e) => handleAuthorChange(index, "email", e.target.value)}
                    />
                    <Input
                      placeholder="Contribution (e.g. CReDiT role)"
                      value={author.contribution || ""}
                      onChange={(e) => handleAuthorChange(index, "contribution", e.target.value)}
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id={`corr-check-${index}`}
                      checked={Boolean(author.isCorresponding)}
                      onChange={(e) => handleAuthorChange(index, "isCorresponding", e.target.checked)}
                      className="size-3.5 rounded border-border text-primary"
                    />
                    <label htmlFor={`corr-check-${index}`} className="text-xs cursor-pointer font-medium">
                      Corresponding Author
                    </label>
                  </div>
                </div>
              ))}
            </TabsContent>

            {/* TAB 3: VENUE & IDENTIFIERS */}
            <TabsContent value="venue" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Journal Name
                  </label>
                  <Input
                    placeholder="e.g. Nature Machine Intelligence"
                    value={journal}
                    onChange={(e) => setJournal(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Conference Proceeding
                  </label>
                  <Input
                    placeholder="e.g. NeurIPS 2024 / CVPR 2024"
                    value={conference}
                    onChange={(e) => setConference(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Publisher / Institution
                  </label>
                  <Input
                    placeholder="e.g. IEEE / ACM / Elsevier / arXiv"
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    DOI (Digital Object Identifier)
                  </label>
                  <Input
                    placeholder="e.g. 10.1038/s42256-024-00000-0"
                    value={doi}
                    onChange={(e) => setDoi(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    ISBN / ISSN
                  </label>
                  <div className="flex gap-2">
                    <Input
                      placeholder="ISBN"
                      value={isbn}
                      onChange={(e) => setIsbn(e.target.value)}
                    />
                    <Input
                      placeholder="ISSN"
                      value={issn}
                      onChange={(e) => setIssn(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Volume
                  </label>
                  <Input
                    placeholder="e.g. 42"
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Issue
                  </label>
                  <Input
                    placeholder="e.g. 3"
                    value={issue}
                    onChange={(e) => setIssue(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Pages
                  </label>
                  <Input
                    placeholder="e.g. 102-115"
                    value={pages}
                    onChange={(e) => setPages(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Publication Date
                  </label>
                  <Input
                    type="date"
                    value={publicationDate}
                    onChange={(e) => setPublicationDate(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Citations Count
                  </label>
                  <Input
                    type="number"
                    min={0}
                    value={citationCount}
                    onChange={(e) => setCitationCount(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Open Access License
                  </label>
                  <Input
                    placeholder="e.g. CC BY 4.0 / MIT"
                    value={license}
                    onChange={(e) => setLicense(e.target.value)}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 4: ABSTRACT & LINKS */}
            <TabsContent value="abstract" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Paper Abstract
                </label>
                <textarea
                  rows={3}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Summary of research problem, methods, experiments, and conclusion..."
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Keywords / Research Tags
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. Neural Networks, Computer Vision..."
                    value={newKeyword}
                    onChange={(e) => setNewKeyword(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddKeyword();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleAddKeyword}>
                    Add Keyword
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] rounded-xl border border-border bg-muted/20 p-2">
                  {keywords.length === 0 && (
                    <span className="text-xs text-muted-foreground italic">No keywords added</span>
                  )}
                  {keywords.map((kw, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-md"
                    >
                      #{kw}
                      <button
                        type="button"
                        onClick={() => handleRemoveKeyword(kw)}
                        className="hover:text-destructive text-primary/70"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Full Text PDF URL
                  </label>
                  <Input
                    placeholder="https://..."
                    value={pdfUrl}
                    onChange={(e) => setPdfUrl(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Source Code URL (GitHub/GitLab)
                  </label>
                  <Input
                    placeholder="https://github.com/..."
                    value={sourceCodeUrl}
                    onChange={(e) => setSourceCodeUrl(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Dataset Repository URL
                  </label>
                  <Input
                    placeholder="https://zenodo.org/..."
                    value={datasetUrl}
                    onChange={(e) => setDatasetUrl(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Presentation Slides URL
                  </label>
                  <Input
                    placeholder="https://..."
                    value={presentationUrl}
                    onChange={(e) => setPresentationUrl(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Poster URL
                  </label>
                  <Input
                    placeholder="https://..."
                    value={posterUrl}
                    onChange={(e) => setPosterUrl(e.target.value)}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 5: FUNDING & FILES */}
            <TabsContent value="funding" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Funding Agency / Organization
                  </label>
                  <Input
                    placeholder="e.g. National Science Foundation (NSF)"
                    value={funding}
                    onChange={(e) => setFunding(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Grant Number / ID
                  </label>
                  <Input
                    placeholder="e.g. Grant #NSF-2024-8849"
                    value={grant}
                    onChange={(e) => setGrant(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Internal Research Notes
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Private notes, peer review history, revisions list..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Visibility
                </label>
                <Select
                  value={visibility}
                  onChange={(e) => setVisibility(e.target.value)}
                  options={visibilityOptions}
                />
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Research Output"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
