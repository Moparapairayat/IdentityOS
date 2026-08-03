"use client";

import { useState, useEffect } from "react";
import { LockKeyhole, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { VaultDocumentValues } from "@/features/vault/schemas/vault-schema";

interface VaultRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: VaultDocumentValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const CATEGORY_OPTIONS = [
  { label: "Identity Document", value: "IDENTITY" },
  { label: "Passport", value: "PASSPORT" },
  { label: "National ID", value: "NATIONAL_ID" },
  { label: "Driving License", value: "DRIVING_LICENSE" },
  { label: "Education Degree / Certificate", value: "DEGREE_CERTIFICATE" },
  { label: "Transcript", value: "TRANSCRIPT" },
  { label: "Financial / Tax", value: "TAX_DOCUMENT" },
  { label: "Medical / Health", value: "MEDICAL_REPORT" },
  { label: "Professional / Employment", value: "EMPLOYMENT_CONTRACT" },
  { label: "Legal Document", value: "LEGAL" },
  { label: "Technical Key / Cert", value: "SECURITY_CERTIFICATE" },
  { label: "Custom Document", value: "CUSTOM" },
];

const SECURITY_OPTIONS = [
  { label: "Public", value: "PUBLIC" },
  { label: "Internal", value: "INTERNAL" },
  { label: "Confidential", value: "CONFIDENTIAL" },
  { label: "Secret", value: "SECRET" },
  { label: "Top Secret", value: "TOP_SECRET" },
];

export function VaultRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: VaultRecordFormDialogProps) {
  const [formData, setFormData] = useState<VaultDocumentValues>({
    title: "",
    description: "",
    category: "CUSTOM",
    status: "ACTIVE",
    securityLevel: "CONFIDENTIAL",
    fileName: "",
    fileType: "pdf",
    fileSize: 1024 * 500,
    fileUrl: "https://vault.identityos.dev/docs/sample.pdf",
    language: "English",
    issuer: "",
    issuingCountry: "",
    documentNumber: "",
    expiryDate: "",
    hasExpiry: false,
    reminderEnabled: false,
    reminderDaysBefore: 30,
    isPasswordProtected: false,
    allowDownload: true,
    allowPrint: false,
    watermarkText: "",
    tags: [],
    notes: "",
    isFeatured: false,
    isPinned: false,
    visibility: "PRIVATE",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || "",
        description: initialData.description || "",
        category: initialData.category || "CUSTOM",
        status: initialData.status || "ACTIVE",
        securityLevel: initialData.securityLevel || "CONFIDENTIAL",
        fileName: initialData.fileName || "",
        fileType: initialData.fileType || "pdf",
        fileSize: initialData.fileSize || 1024 * 500,
        fileUrl: initialData.fileUrl || "https://vault.identityos.dev/docs/sample.pdf",
        language: initialData.language || "English",
        issuer: initialData.issuer || "",
        issuingCountry: initialData.issuingCountry || "",
        documentNumber: initialData.documentNumber || "",
        expiryDate: initialData.expiryDate ? new Date(initialData.expiryDate).toISOString().split("T")[0] : "",
        hasExpiry: Boolean(initialData.hasExpiry),
        reminderEnabled: Boolean(initialData.reminderEnabled),
        reminderDaysBefore: initialData.reminderDaysBefore || 30,
        isPasswordProtected: Boolean(initialData.isPasswordProtected),
        allowDownload: initialData.allowDownload !== false,
        allowPrint: Boolean(initialData.allowPrint),
        watermarkText: initialData.watermarkText || "",
        tags: initialData.tags || [],
        notes: initialData.notes || "",
        isFeatured: Boolean(initialData.isFeatured),
        isPinned: Boolean(initialData.isPinned),
        visibility: initialData.visibility || "PRIVATE",
      });
    }
  }, [initialData]);

  // BUG-010 FIX: Reset form to blank defaults when dialog opens without initialData (new record)
  useEffect(() => {
    if (isOpen && !initialData) {
      setFormData({
        title: "",
        description: "",
        category: "CUSTOM",
        status: "ACTIVE",
        securityLevel: "CONFIDENTIAL",
        fileName: "",
        fileType: "pdf",
        fileSize: 1024 * 500,
        fileUrl: "https://vault.identityos.dev/docs/sample.pdf",
        language: "English",
        issuer: "",
        issuingCountry: "",
        documentNumber: "",
        expiryDate: "",
        hasExpiry: false,
        reminderEnabled: false,
        reminderDaysBefore: 30,
        isPasswordProtected: false,
        allowDownload: true,
        allowPrint: false,
        watermarkText: "",
        tags: [],
        notes: "",
        isFeatured: false,
        isPinned: false,
        visibility: "PRIVATE",
      });
    }
  }, [isOpen, initialData]);

  // Do not render dialog when closed
  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      onClose();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-xl rounded-2xl border border-border bg-card p-6 shadow-xl space-y-5 my-8">
        <div className="flex items-center justify-between border-b border-border/60 pb-3">
          <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
            <LockKeyhole className="size-5 text-indigo-500" />
            {title}
          </h3>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            <X className="size-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div>
            <label className="font-bold text-foreground block mb-1">Document Title *</label>
            <Input
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. Passport - Sovereign Digital Copy"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-foreground block mb-1">Category</label>
              <Select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                options={CATEGORY_OPTIONS}
              />
            </div>
            <div>
              <label className="font-bold text-foreground block mb-1">Security Level</label>
              <Select
                value={formData.securityLevel}
                onChange={(e) => setFormData({ ...formData, securityLevel: e.target.value })}
                options={SECURITY_OPTIONS}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-foreground block mb-1">Issuer / Authority</label>
              <Input
                value={formData.issuer}
                onChange={(e) => setFormData({ ...formData, issuer: e.target.value })}
                placeholder="e.g. Department of State"
              />
            </div>
            <div>
              <label className="font-bold text-foreground block mb-1">Document Number</label>
              <Input
                value={formData.documentNumber}
                onChange={(e) => setFormData({ ...formData, documentNumber: e.target.value })}
                placeholder="e.g. P123456789"
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-foreground block mb-1">File URL *</label>
            <Input
              required
              value={formData.fileUrl}
              onChange={(e) => setFormData({ ...formData, fileUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-bold text-foreground block mb-1">File Name</label>
              <Input
                value={formData.fileName}
                onChange={(e) => setFormData({ ...formData, fileName: e.target.value })}
                placeholder="e.g. passport_scan.pdf"
              />
            </div>
            <div>
              <label className="font-bold text-foreground block mb-1">Expiry Date</label>
              <Input
                type="date"
                value={formData.expiryDate}
                onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value, hasExpiry: Boolean(e.target.value) })}
              />
            </div>
          </div>

          <div>
            <label className="font-bold text-foreground block mb-1">Description / Security Notes</label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Add zero-trust security context or notes..."
              className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
            />
          </div>

          <div className="flex items-center gap-4 pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isPasswordProtected}
                onChange={(e) => setFormData({ ...formData, isPasswordProtected: e.target.checked })}
                className="rounded border-border"
              />
              <span>Password Protected</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.allowDownload}
                onChange={(e) => setFormData({ ...formData, allowDownload: e.target.checked })}
                className="rounded border-border"
              />
              <span>Allow Download</span>
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-4 border-t border-border/60">
            <Button type="button" variant="outline" size="sm" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} size="sm" className="font-semibold">
              {isSubmitting ? "Saving..." : "Save Document"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
