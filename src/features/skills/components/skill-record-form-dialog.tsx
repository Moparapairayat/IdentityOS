"use client";

import { useState, useEffect } from "react";
import { Sparkles, FileCheck, Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SkillValues, skillSchema } from "../schemas/skill-schema";

interface SkillRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: SkillValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const categoryOptions = [
  { value: "PROGRAMMING", label: "Programming Languages" },
  { value: "FRAMEWORKS", label: "Frameworks & Engines" },
  { value: "LIBRARIES", label: "Libraries & SDKs" },
  { value: "DATABASES", label: "Databases & Storage" },
  { value: "CLOUD", label: "Cloud Platforms" },
  { value: "DEVOPS", label: "DevOps & Infrastructure" },
  { value: "ARTIFICIAL_INTELLIGENCE", label: "Artificial Intelligence" },
  { value: "MACHINE_LEARNING", label: "Machine Learning" },
  { value: "DEEP_LEARNING", label: "Deep Learning" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "SOFTWARE_ENGINEERING", label: "Software Engineering" },
  { value: "UI_UX", label: "UI / UX Design" },
  { value: "RESEARCH", label: "Scientific Research" },
  { value: "LANGUAGES", label: "Human Languages" },
  { value: "CUSTOM", label: "Custom Skill Category" },
];

const levelOptions = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
  { value: "PROFESSIONAL", label: "Professional" },
];

const evidenceTypeOptions = [
  { value: "PROJECT", label: "Software Project" },
  { value: "CERTIFICATE", label: "Professional Certificate" },
  { value: "RESEARCH_PAPER", label: "Research Paper / Publication" },
  { value: "ACADEMIC_RECORD", label: "Academic Record / Course" },
  { value: "GITHUB_REPOSITORY", label: "GitHub Code Repository" },
  { value: "PORTFOLIO", label: "Portfolio Showcase" },
  { value: "AWARD", label: "Award or Competition" },
];

export function SkillRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: SkillRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Skill fields
  const [name, setName] = useState("");
  const [category, setCategory] = useState<any>("PROGRAMMING");
  const [subcategory, setSubcategory] = useState("");
  const [description, setDescription] = useState("");
  const [level, setLevel] = useState<any>("INTERMEDIATE");
  const [yearsOfExperience, setYearsOfExperience] = useState(1);
  const [confidenceScore, setConfidenceScore] = useState(80);
  const [verificationStatus, setVerificationStatus] = useState<any>("UNVERIFIED");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [visibility, setVisibility] = useState<any>("PUBLIC");
  const [notes, setNotes] = useState("");

  // Evidences
  const [evidences, setEvidences] = useState<any[]>([]);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setCategory(initialData.category || "PROGRAMMING");
      setSubcategory(initialData.subcategory || "");
      setDescription(initialData.description || "");
      setLevel(initialData.level || "INTERMEDIATE");
      setYearsOfExperience(initialData.yearsOfExperience || 1);
      setConfidenceScore(initialData.confidenceScore || 80);
      setVerificationStatus(initialData.verificationStatus || "UNVERIFIED");
      setIsFeatured(Boolean(initialData.isFeatured));
      setIsPinned(Boolean(initialData.isPinned));
      setVisibility(initialData.visibility || "PUBLIC");
      setNotes(initialData.notes || "");
      setEvidences(initialData.evidences || []);
    } else {
      setName("");
      setCategory("PROGRAMMING");
      setSubcategory("");
      setDescription("");
      setLevel("INTERMEDIATE");
      setYearsOfExperience(1);
      setConfidenceScore(80);
      setVerificationStatus("UNVERIFIED");
      setIsFeatured(false);
      setIsPinned(false);
      setVisibility("PUBLIC");
      setNotes("");
      setEvidences([]);
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const handleAddEvidenceItem = () => {
    setEvidences((prev) => [
      ...prev,
      {
        evidenceType: "PROJECT",
        title: "",
        description: "",
        url: "",
        issuer: "",
        relationshipStrength: 85,
      },
    ]);
  };

  const handleRemoveEvidenceItem = (index: number) => {
    setEvidences((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEvidenceChange = (index: number, field: string, value: any) => {
    setEvidences((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsed = skillSchema.parse({
        name,
        category,
        subcategory: subcategory || undefined,
        description: description || undefined,
        level,
        yearsOfExperience: Number(yearsOfExperience),
        confidenceScore: Number(confidenceScore),
        verificationStatus,
        isFeatured,
        isPinned,
        visibility,
        notes: notes || undefined,
        evidences,
      });

      await onSubmit(parsed);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save skill");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="size-6 text-primary" />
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
            <TabsList className="grid grid-cols-3 w-full rounded-xl bg-muted/60 p-1">
              <TabsTrigger value="basic" className="text-xs">
                Skill Details
              </TabsTrigger>
              <TabsTrigger value="confidence" className="text-xs">
                Confidence & Settings
              </TabsTrigger>
              <TabsTrigger value="evidence" className="text-xs">
                Attach Evidence ({evidences.length})
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: BASIC DETAILS */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Skill Name *</label>
                  <Input placeholder="e.g. TypeScript, React, PyTorch..." value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Subcategory / Domain</label>
                  <Input placeholder="e.g. Frontend Development, Computer Vision" value={subcategory} onChange={(e) => setSubcategory(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Category *</label>
                  <Select value={category} onChange={(e) => setCategory(e.target.value)} options={categoryOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Level *</label>
                  <Select value={level} onChange={(e) => setLevel(e.target.value)} options={levelOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Years of Experience</label>
                  <Input type="number" step="0.5" min={0} value={yearsOfExperience} onChange={(e) => setYearsOfExperience(Number(e.target.value))} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Skill Description</label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Summary of capability and architectural experience..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 2: CONFIDENCE & SETTINGS */}
            <TabsContent value="confidence" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Confidence Score (0-100%)</label>
                  <Input type="number" min={0} max={100} value={confidenceScore} onChange={(e) => setConfidenceScore(Number(e.target.value))} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Verification Status</label>
                  <Select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    options={[
                      { value: "UNVERIFIED", label: "Unverified" },
                      { value: "VERIFIED", label: "Verified by Evidence" },
                    ]}
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 p-3 bg-muted/20 border rounded-xl">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="size-4 rounded border-border text-primary"
                  />
                  <span>Feature Skill</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPinned}
                    onChange={(e) => setIsPinned(e.target.checked)}
                    className="size-4 rounded border-border text-primary"
                  />
                  <span>Pin to Top</span>
                </label>
              </div>
            </TabsContent>

            {/* TAB 3: EVIDENCES */}
            <TabsContent value="evidence" className="space-y-3 pt-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-muted-foreground uppercase">Substantiating Evidence Items</span>
                <Button type="button" variant="outline" size="sm" onClick={handleAddEvidenceItem} className="h-7 text-xs gap-1">
                  <Plus className="size-3 text-emerald-500" /> Add Evidence Link
                </Button>
              </div>

              {evidences.map((ev, index) => (
                <div key={index} className="rounded-xl border border-border/80 p-3 bg-muted/20 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <Select
                      value={ev.evidenceType}
                      onChange={(e) => handleEvidenceChange(index, "evidenceType", e.target.value)}
                      options={evidenceTypeOptions}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveEvidenceItem(index)}
                      className="size-7 text-destructive"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </div>

                  <Input
                    placeholder="Evidence Title (e.g. IdentityOS Platform Project)"
                    value={ev.title}
                    onChange={(e) => handleEvidenceChange(index, "title", e.target.value)}
                    required
                  />

                  <Input
                    placeholder="Proof / Repository URL (https://...)"
                    value={ev.url || ""}
                    onChange={(e) => handleEvidenceChange(index, "url", e.target.value)}
                  />
                </div>
              ))}
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Skill"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
