"use client";

import { useState, useEffect } from "react";
import { Share2, Lock, Sparkles, CheckCircle2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShareLinkValues, shareLinkSchema } from "../schemas/share-schema";

interface ShareRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ShareLinkValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const recipientOptions = [
  { value: "EMPLOYER", label: "Employer / Company" },
  { value: "UNIVERSITY", label: "University Admissions" },
  { value: "SCHOLARSHIP_COMMITTEE", label: "Scholarship Committee" },
  { value: "RECRUITER", label: "Headhunter / Recruiter" },
  { value: "RESEARCH_SUPERVISOR", label: "Research Supervisor" },
  { value: "GOVERNMENT", label: "Government Authority" },
  { value: "IMMIGRATION", label: "Immigration Officer" },
  { value: "CLIENT", label: "Freelance Client" },
  { value: "FRIEND", label: "Friend / Peer" },
  { value: "CUSTOM", label: "Custom Recipient" },
];

const permissionOptions = [
  { value: "VIEW_ONLY", label: "View Only (No Downloads)" },
  { value: "DOWNLOAD", label: "Full Download & Print Allowed" },
  { value: "WATERMARKED_VIEW", label: "Watermarked View" },
  { value: "PASSWORD_PROTECTED", label: "Password / PIN Protected" },
  { value: "TEMPORARY_ACCESS", label: "Temporary Access (Expires)" },
];

const availableModuleOptions = [
  "Profile",
  "Academic Records",
  "Transcripts",
  "Certificates",
  "Research Papers",
  "Projects",
  "Skills",
  "Resumes",
  "Experiences",
  "References",
];

export function ShareRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: ShareRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("general");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [shareTitle, setShareTitle] = useState("");
  const [targetRecipient, setTargetRecipient] = useState("");
  const [recipientType, setRecipientType] = useState<any>("EMPLOYER");
  const [permissionType, setPermissionType] = useState<any>("VIEW_ONLY");
  const [slug, setSlug] = useState("");

  const [isPasswordProtected, setIsPasswordProtected] = useState(false);
  const [password, setPassword] = useState("");
  const [accessPin, setAccessPin] = useState("");

  const [maxViews, setMaxViews] = useState<number | undefined>(undefined);
  const [allowDownload, setAllowDownload] = useState(true);
  const [allowPrint, setAllowPrint] = useState(true);
  const [isWatermarked, setIsWatermarked] = useState(false);
  const [watermarkText, setWatermarkText] = useState("");
  const [customMessage, setCustomMessage] = useState("");

  const [allowedModules, setAllowedModules] = useState<string[]>([
    "Profile",
    "Certificates",
    "Projects",
    "Skills",
    "Resumes",
  ]);

  useEffect(() => {
    if (initialData) {
      setShareTitle(initialData.title || "");
      setTargetRecipient(initialData.targetRecipient || "");
      setRecipientType(initialData.recipientType || "EMPLOYER");
      setPermissionType(initialData.permissionType || "VIEW_ONLY");
      setSlug(initialData.slug || "");
      setIsPasswordProtected(Boolean(initialData.isPasswordProtected));
      setPassword(initialData.passwordHash || "");
      setAccessPin(initialData.accessPin || "");
      setMaxViews(initialData.maxViews || undefined);
      setAllowDownload(Boolean(initialData.allowDownload));
      setAllowPrint(Boolean(initialData.allowPrint));
      setIsWatermarked(Boolean(initialData.isWatermarked));
      setWatermarkText(initialData.watermarkText || "");
      setCustomMessage(initialData.customMessage || "");
      setAllowedModules(initialData.allowedModules || []);
    } else {
      setShareTitle("Verified Identity Access Package");
      setTargetRecipient("");
      setRecipientType("EMPLOYER");
      setPermissionType("VIEW_ONLY");
      setSlug("");
      setIsPasswordProtected(false);
      setPassword("");
      setAccessPin("");
      setMaxViews(undefined);
      setAllowDownload(true);
      setAllowPrint(true);
      setIsWatermarked(false);
      setWatermarkText("");
      setCustomMessage("");
      setAllowedModules(["Profile", "Certificates", "Projects", "Skills", "Resumes"]);
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const toggleModuleSelect = (modName: string) => {
    setAllowedModules((prev) =>
      prev.includes(modName) ? prev.filter((m) => m !== modName) : [...prev, modName]
    );
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const finalTitle = shareTitle.trim() || "Verified Identity Access Package";

    try {
      setIsSubmitting(true);
      const parsed = shareLinkSchema.parse({
        title: finalTitle,
        targetRecipient: targetRecipient || undefined,
        recipientType,
        permissionType,
        slug: slug || undefined,
        isPasswordProtected,
        password: password || undefined,
        accessPin: accessPin || undefined,
        maxViews: maxViews ? Number(maxViews) : undefined,
        allowDownload,
        allowPrint,
        isWatermarked,
        watermarkText: watermarkText || undefined,
        customMessage: customMessage || undefined,
        allowedModules,
        isActive: true,
        isArchived: false,
      });

      await onSubmit(parsed);
      onClose();
    } catch (err: any) {
      setActiveTab("general");
      if (err.errors && Array.isArray(err.errors) && err.errors[0]) {
        const issue = err.errors[0];
        const msg = typeof issue === "string" ? issue : issue.message || "Please check form inputs.";
        setErrorMsg(msg);
      } else {
        setErrorMsg(typeof err === "string" ? err : err.message || "Failed to save share link");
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
            <Share2 className="size-6 text-primary" />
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
              <TabsTrigger value="general" className="text-xs">
                General & Recipient
              </TabsTrigger>
              <TabsTrigger value="security" className="text-xs">
                Security & Protection
              </TabsTrigger>
              <TabsTrigger value="modules" className="text-xs">
                Permitted Modules ({allowedModules.length})
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: GENERAL */}
            <TabsContent value="general" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Share Title *</label>
                  <Input placeholder="e.g. OpenAI Senior Architect Application" value={shareTitle} onChange={(e) => setShareTitle(e.target.value)} required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Target Recipient / Org</label>
                  <Input placeholder="e.g. Google Admissions Team" value={targetRecipient} onChange={(e) => setTargetRecipient(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Recipient Category *</label>
                  <Select value={recipientType} onChange={(e) => setRecipientType(e.target.value)} options={recipientOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Permission Scope *</label>
                  <Select value={permissionType} onChange={(e) => setPermissionType(e.target.value)} options={permissionOptions} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Custom Welcome Message for Recipient</label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Greeting message displayed when the recipient opens the link..."
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 2: SECURITY */}
            <TabsContent value="security" className="space-y-3 pt-3">
              <div className="p-3.5 bg-muted/20 border border-border/80 rounded-xl space-y-3">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPasswordProtected}
                    onChange={(e) => setIsPasswordProtected(e.target.checked)}
                    className="size-4 rounded border-border text-primary"
                  />
                  <span>Enable Password / Access PIN Challenge</span>
                </label>

                {isPasswordProtected && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">Password String</label>
                      <Input type="password" placeholder="Set unlock password" value={password} onChange={(e) => setPassword(e.target.value)} />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-foreground mb-1 block">4-Digit Access PIN</label>
                      <Input placeholder="e.g. 9842" value={accessPin} onChange={(e) => setAccessPin(e.target.value)} />
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Maximum Permitted Views</label>
                  <Input type="number" min={1} placeholder="Unlimited if empty" value={maxViews || ""} onChange={(e) => setMaxViews(e.target.value ? Number(e.target.value) : undefined)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Watermark Text Overlay</label>
                  <Input placeholder="e.g. CONFIDENTIAL FOR OPENAI ONLY" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: PERMITTED MODULES */}
            <TabsContent value="modules" className="space-y-3 pt-3">
              <span className="text-xs font-bold text-muted-foreground uppercase block">Select Accessible Identity Modules</span>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {availableModuleOptions.map((modName) => {
                  const isSelected = allowedModules.includes(modName);
                  return (
                    <button
                      key={modName}
                      type="button"
                      onClick={() => toggleModuleSelect(modName)}
                      className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-semibold transition-all ${
                        isSelected
                          ? "border-primary bg-primary/10 text-primary shadow-xs"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40"
                      }`}
                    >
                      <span>{modName}</span>
                      {isSelected && <CheckCircle2 className="size-3.5 text-primary" />}
                    </button>
                  );
                })}
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Generate Share Link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
