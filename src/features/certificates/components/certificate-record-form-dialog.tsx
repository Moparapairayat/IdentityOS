"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Award, Calendar, ShieldCheck, Globe, FileText, Sparkles, Building } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CertificateRecordValues, certificateRecordSchema } from "../schemas/certificate-schema";
import { OrganizationSelectInput } from "@/features/organizations/components/organization-select-input";

interface CertificateRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: CertificateRecordValues) => Promise<void>;
  initialData?: any;
  existingRecords?: any[];
  title: string;
}

const DEFAULT_ISSUER_LOGOS: Record<string, string> = {
  Google: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  Microsoft: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  AWS: "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  "Amazon Web Services (AWS)": "https://upload.wikimedia.org/wikipedia/commons/9/93/Amazon_Web_Services_Logo.svg",
  Cisco: "https://upload.wikimedia.org/wikipedia/commons/0/08/Cisco_logo_blue_2016.svg",
  IBM: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
  Oracle: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
  Meta: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
  Coursera: "https://upload.wikimedia.org/wikipedia/commons/9/97/Coursera-Logo_600x600.svg",
  edX: "https://upload.wikimedia.org/wikipedia/commons/8/8f/EdX_logo.svg",
  Udemy: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Udemy_logo.svg",
  DataCamp: "https://upload.wikimedia.org/wikipedia/commons/0/0e/DataCamp_logo.svg",
  "LinkedIn Learning": "https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png",
  Codecademy: "https://upload.wikimedia.org/wikipedia/commons/6/6c/Codecademy.svg",
};

const categoryOptions = [
  { value: "PROFESSIONAL", label: "Professional Certification" },
  { value: "COURSE", label: "Course Certificate" },
  { value: "WORKSHOP", label: "Workshop" },
  { value: "TRAINING", label: "Training Program" },
  { value: "BOOTCAMP", label: "Bootcamp Certificate" },
  { value: "COMPETITION", label: "Competition / Contest" },
  { value: "HACKATHON", label: "Hackathon Award" },
  { value: "SEMINAR", label: "Seminar Certificate" },
  { value: "WEBINAR", label: "Webinar Certificate" },
  { value: "LICENSE", label: "Professional License" },
  { value: "CUSTOM", label: "Custom Certificate" },
];

const issuerPresetOptions = [
  { value: "Google", label: "Google" },
  { value: "Microsoft", label: "Microsoft" },
  { value: "AWS", label: "Amazon Web Services (AWS)" },
  { value: "Cisco", label: "Cisco" },
  { value: "IBM", label: "IBM" },
  { value: "Oracle", label: "Oracle" },
  { value: "Meta", label: "Meta" },
  { value: "Coursera", label: "Coursera" },
  { value: "edX", label: "edX" },
  { value: "Udemy", label: "Udemy" },
  { value: "DataCamp", label: "DataCamp" },
  { value: "LinkedIn Learning", label: "LinkedIn Learning" },
  { value: "FutureLearn", label: "FutureLearn" },
  { value: "Codecademy", label: "Codecademy" },
  { value: "Custom Organization", label: "Custom Organization" },
];

const levelOptions = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert" },
];

const statusOptions = [
  { value: "ACTIVE", label: "Active / Valid" },
  { value: "EXPIRED", label: "Expired" },
  { value: "REVOKED", label: "Revoked" },
  { value: "PENDING", label: "Pending Verification" },
];

const verificationOptions = [
  { value: "UNVERIFIED", label: "Unverified" },
  { value: "PENDING", label: "Pending Verification" },
  { value: "VERIFIED", label: "Verified" },
  { value: "REJECTED", label: "Rejected" },
];

const visibilityOptions = [
  { value: "PUBLIC", label: "Public" },
  { value: "PRIVATE", label: "Private" },
  { value: "UNLISTED", label: "Unlisted" },
];

export function CertificateRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  existingRecords,
  title,
}: CertificateRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [certTitle, setCertTitle] = useState("");
  const [certificateNumber, setCertificateNumber] = useState("");
  const [credentialId, setCredentialId] = useState("");
  const [issuer, setIssuer] = useState("AWS");
  const [customIssuer, setCustomIssuer] = useState("");
  const [issuerLogo, setIssuerLogo] = useState("");
  const [issueDate, setIssueDate] = useState("");
  const [expiryDate, setExpiryDate] = useState("");
  const [noExpiration, setNoExpiration] = useState(true);
  const [category, setCategory] = useState<any>("PROFESSIONAL");
  const [level, setLevel] = useState<any>("INTERMEDIATE");

  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState("");

  const [description, setDescription] = useState("");
  const [verificationUrl, setVerificationUrl] = useState("");
  const [verificationId, setVerificationId] = useState("");
  const [certificatePdf, setCertificatePdf] = useState("");
  const [certificateImage, setCertificateImage] = useState("");
  const [notes, setNotes] = useState("");
  const [visibility, setVisibility] = useState<any>("PUBLIC");
  const [status, setStatus] = useState<any>("ACTIVE");
  const [verificationStatus, setVerificationStatus] = useState<any>("UNVERIFIED");

  useEffect(() => {
    if (initialData) {
      setCertTitle(initialData.title || "");
      setCertificateNumber(initialData.certificateNumber || "");
      setCredentialId(initialData.credentialId || "");
      setIssuerLogo(initialData.issuerLogo || "");
      const isPreset = issuerPresetOptions.some((opt) => opt.value === initialData.issuer);
      if (isPreset) {
        setIssuer(initialData.issuer || "AWS");
        setCustomIssuer("");
      } else if (initialData.issuer) {
        setIssuer("Custom Organization");
        setCustomIssuer(initialData.issuer);
      } else {
        setIssuer("AWS");
        setCustomIssuer("");
      }
      setIssueDate(
        initialData.issueDate
          ? new Date(initialData.issueDate).toISOString().split("T")[0]
          : ""
      );
      setExpiryDate(
        initialData.expiryDate
          ? new Date(initialData.expiryDate).toISOString().split("T")[0]
          : ""
      );
      setNoExpiration(Boolean(initialData.noExpiration));
      setCategory(initialData.category || "PROFESSIONAL");
      setLevel(initialData.level || "INTERMEDIATE");
      setSkills(initialData.skills || []);
      setTags(initialData.tags || []);
      setDescription(initialData.description || "");
      setVerificationUrl(initialData.verificationUrl || "");
      setVerificationId(initialData.verificationId || "");
      setCertificatePdf(initialData.certificatePdf || "");
      setCertificateImage(initialData.certificateImage || "");
      setNotes(initialData.notes || "");
      setVisibility(initialData.visibility || "PUBLIC");
      setStatus(initialData.status || "ACTIVE");
      setVerificationStatus(initialData.verificationStatus || "UNVERIFIED");
    } else {
      setCertTitle("");
      setCertificateNumber("");
      setCredentialId("");
      setIssuer("AWS");
      setCustomIssuer("");
      setIssuerLogo("");
      setIssueDate(new Date().toISOString().split("T")[0]);
      setExpiryDate("");
      setNoExpiration(true);
      setCategory("PROFESSIONAL");
      setLevel("INTERMEDIATE");
      setSkills([]);
      setTags([]);
      setDescription("");
      setVerificationUrl("");
      setVerificationId("");
      setCertificatePdf("");
      setCertificateImage("");
      setNotes("");
      setVisibility("PUBLIC");
      setStatus("ACTIVE");
      setVerificationStatus("UNVERIFIED");
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  // Auto-fill issuer logo from existing certificates or default presets
  useEffect(() => {
    if (!isOpen) return;

    const targetIssuer = issuer === "Custom Organization" ? customIssuer.trim() : issuer;
    if (!targetIssuer) return;

    // Skip auto-fill if editing an existing record and the issuer hasn't been changed
    const isEditingUnchangedIssuer =
      initialData &&
      ((initialData.issuer === issuer && issuer !== "Custom Organization") ||
        (issuer === "Custom Organization" && initialData.issuer === customIssuer));

    if (isEditingUnchangedIssuer) return;

    // 1. Check existing records for matching issuer with a logo
    if (existingRecords && existingRecords.length > 0) {
      const matched = existingRecords.find(
        (r) =>
          r.issuer &&
          r.issuer.trim().toLowerCase() === targetIssuer.toLowerCase() &&
          r.issuerLogo
      );
      if (matched && matched.issuerLogo) {
        setIssuerLogo(matched.issuerLogo);
        return;
      }
    }

    // 2. Check default preset logos
    if (DEFAULT_ISSUER_LOGOS[targetIssuer]) {
      setIssuerLogo(DEFAULT_ISSUER_LOGOS[targetIssuer]);
      return;
    }
  }, [issuer, customIssuer, existingRecords, isOpen, initialData]);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills((prev) => [...prev, newSkill.trim()]);
      setNewSkill("");
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills((prev) => prev.filter((s) => s !== skillToRemove));
  };

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags((prev) => [...prev, newTag.trim()]);
      setNewTag("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags((prev) => prev.filter((t) => t !== tagToRemove));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const finalIssuer = issuer === "Custom Organization" ? customIssuer || "Custom" : issuer;

    try {
      setIsSubmitting(true);
      const parsedValues = certificateRecordSchema.parse({
        title: certTitle,
        certificateNumber: certificateNumber || undefined,
        credentialId: credentialId || undefined,
        issuer: finalIssuer,
        issuerLogo: issuerLogo || undefined,
        issueDate: issueDate ? new Date(issueDate) : new Date(),
        expiryDate: !noExpiration && expiryDate ? new Date(expiryDate) : undefined,
        noExpiration,
        category,
        level,
        skills,
        description: description || undefined,
        verificationUrl: verificationUrl || undefined,
        verificationId: verificationId || undefined,
        certificatePdf: certificatePdf || undefined,
        certificateImage: certificateImage || undefined,
        tags,
        notes: notes || undefined,
        visibility,
        status,
        verificationStatus,
      });

      await onSubmit(parsedValues);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save certificate");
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
            <Award className="size-6 text-primary" />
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
            <TabsList className="grid grid-cols-4 w-full rounded-xl bg-muted/60 p-1">
              <TabsTrigger value="basic" className="text-xs">
                Title & Issuer
              </TabsTrigger>
              <TabsTrigger value="credential" className="text-xs">
                Dates & IDs
              </TabsTrigger>
              <TabsTrigger value="skills" className="text-xs">
                Skills & Tags
              </TabsTrigger>
              <TabsTrigger value="verification" className="text-xs">
                Verification & Media
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: BASIC INFO & ISSUER */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Certificate Title *
                </label>
                <Input
                  placeholder="e.g. AWS Certified Solutions Architect – Associate"
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                  required
                />
              </div>

              <OrganizationSelectInput
                issuer={issuer}
                setIssuer={setIssuer}
                customIssuer={customIssuer}
                setCustomIssuer={setCustomIssuer}
                issuerLogo={issuerLogo}
                setIssuerLogo={setIssuerLogo}
                existingRecords={existingRecords}
                categoryFilter="CERTIFICATION"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Certificate Category *
                  </label>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    options={categoryOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Proficiency / Difficulty Level
                  </label>
                  <Select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    options={levelOptions}
                  />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: DATES & CREDENTIAL IDS */}
            <TabsContent value="credential" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Credential ID / Code
                  </label>
                  <Input
                    placeholder="e.g. AWS-SAA-9028371"
                    value={credentialId}
                    onChange={(e) => setCredentialId(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Certificate Serial / Number
                  </label>
                  <Input
                    placeholder="e.g. CERT-109283"
                    value={certificateNumber}
                    onChange={(e) => setCertificateNumber(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Issue Date *
                  </label>
                  <Input
                    type="date"
                    value={issueDate}
                    onChange={(e) => setIssueDate(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Expiry Date
                  </label>
                  <Input
                    type="date"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    disabled={noExpiration}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="no-expiration-check"
                  checked={noExpiration}
                  onChange={(e) => setNoExpiration(e.target.checked)}
                  className="size-4 rounded border-border text-primary"
                />
                <label htmlFor="no-expiration-check" className="text-xs font-semibold cursor-pointer">
                  This certification does not expire
                </label>
              </div>
            </TabsContent>

            {/* TAB 3: SKILLS & TAGS */}
            <TabsContent value="skills" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Link Proven Skills
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. Cloud Computing, Kubernetes, Python..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSkill();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleAddSkill}>
                    Add Skill
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] rounded-xl border border-border bg-muted/20 p-2">
                  {skills.length === 0 && (
                    <span className="text-xs text-muted-foreground italic">No skills added yet</span>
                  )}
                  {skills.map((s, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-md"
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s)}
                        className="hover:text-destructive text-primary/70"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Search & Filter Tags
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. Devops, Cloud, Security..."
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleAddTag}>
                    Add Tag
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] rounded-xl border border-border bg-muted/20 p-2">
                  {tags.length === 0 && (
                    <span className="text-xs text-muted-foreground italic">No tags added yet</span>
                  )}
                  {tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs font-semibold bg-secondary text-secondary-foreground px-2.5 py-0.5 rounded-md"
                    >
                      #{t}
                      <button
                        type="button"
                        onClick={() => handleRemoveTag(t)}
                        className="hover:text-destructive"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Description / Topics Covered
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Overview of curriculum, examination, or project proof..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 4: VERIFICATION & MEDIA */}
            <TabsContent value="verification" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Issuer Verification URL
                  </label>
                  <Input
                    placeholder="https://www.credly.com/org/..."
                    value={verificationUrl}
                    onChange={(e) => setVerificationUrl(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Public Verification ID
                  </label>
                  <Input
                    placeholder="CERT-VERIFIED-90182"
                    value={verificationId}
                    onChange={(e) => setVerificationId(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Certificate PDF URL
                  </label>
                  <Input
                    placeholder="https://..."
                    value={certificatePdf}
                    onChange={(e) => setCertificatePdf(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Certificate Image Preview URL
                  </label>
                  <Input
                    placeholder="https://..."
                    value={certificateImage}
                    onChange={(e) => setCertificateImage(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Verification Status
                  </label>
                  <Select
                    value={verificationStatus}
                    onChange={(e) => setVerificationStatus(e.target.value)}
                    options={verificationOptions}
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Status
                  </label>
                  <Select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    options={statusOptions}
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
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Certificate"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
