"use client";

import { useState } from "react";
import { Package, Plus, Sparkles, CheckCircle2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { createSharePackageAction } from "@/features/share/actions/share-actions";

interface SharePackageItem {
  id: string;
  title: string;
  description?: string | null;
  packageType: string;
  includedModules: string[];
}

interface SharePackageBuilderViewProps {
  packages: SharePackageItem[];
  onRefresh: () => void;
  onDelete: (id: string) => void;
}

const packageTypeOptions = [
  { value: "JOB_PACKAGE", label: "Job Application Package" },
  { value: "UNIVERSITY_PACKAGE", label: "University Admissions Package" },
  { value: "SCHOLARSHIP_PACKAGE", label: "Scholarship & Grant Package" },
  { value: "RESEARCH_PACKAGE", label: "Research Proposal Package" },
  { value: "CUSTOM_PACKAGE", label: "Custom Multi-Module Package" },
];

const availableModuleOptions = [
  "Owner Profile & Bio",
  "Academic Transcripts",
  "Degrees & Diplomas",
  "Professional Certificates",
  "Research Papers & Preprints",
  "Software Projects & Demos",
  "Skills & Evidence Matrix",
  "ATS & Academic Resumes",
  "Career History & Experience",
  "References & Contact Info",
];

export function SharePackageBuilderView({
  packages,
  onRefresh,
  onDelete,
}: SharePackageBuilderViewProps) {
  const [isBuilding, setIsBuilding] = useState(false);
  const [title, setTitle] = useState("Targeted Software Engineering Job Package");
  const [description, setDescription] = useState("");
  const [packageType, setPackageType] = useState<any>("JOB_PACKAGE");
  const [selectedModules, setSelectedModules] = useState<string[]>([
    "Owner Profile & Bio",
    "Professional Certificates",
    "Software Projects & Demos",
    "Skills & Evidence Matrix",
    "ATS & Academic Resumes",
  ]);

  const toggleModuleSelect = (modName: string) => {
    setSelectedModules((prev) =>
      prev.includes(modName) ? prev.filter((m) => m !== modName) : [...prev, modName]
    );
  };

  const handleSavePackage = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createSharePackageAction({
        title,
        description: description || undefined,
        packageType,
        includedModules: selectedModules,
        itemReferences: {},
        tags: [],
        isArchived: false,
      });
      setIsBuilding(false);
      onRefresh();
    } catch (err) {
      console.error("Failed to save package", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Package className="size-5 text-primary" />
            Custom Identity Package Compiler & Bundle Builder
          </h3>
          <p className="text-xs text-muted-foreground">
            Compile pre-selected packages combining Resumes, Transcripts, Certificates, and Research Publications
          </p>
        </div>
        <Button onClick={() => setIsBuilding(true)} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Build New Package
        </Button>
      </div>

      {isBuilding && (
        <form onSubmit={handleSavePackage} className="rounded-2xl border border-primary/40 bg-card p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-primary">Configure Identity Package Scope</h4>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Package Title *</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Target Package Type</label>
              <Select value={packageType} onChange={(e) => setPackageType(e.target.value)} options={packageTypeOptions} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground mb-1.5 block">Select Included Identity Modules</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {availableModuleOptions.map((modName) => {
                const isSelected = selectedModules.includes(modName);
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
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border/60">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsBuilding(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" className="font-semibold">
              Save Package
            </Button>
          </div>
        </form>
      )}

      {packages.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
          <Package className="size-8 text-muted-foreground mb-2" />
          <h3 className="text-base font-semibold">No Custom Packages Compiled</h3>
          <p className="text-xs text-muted-foreground max-w-xs mt-0.5">
            Bundle transcripts, certificates, research papers, and resumes into job or university packages.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {packages.map((pkg) => (
            <div key={pkg.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary mb-1">
                    {pkg.packageType.replace(/_/g, " ")}
                  </Badge>
                  <h4 className="text-base font-bold text-foreground">{pkg.title}</h4>
                </div>
                <Button variant="ghost" size="icon" onClick={() => onDelete(pkg.id)} className="size-8 text-destructive">
                  <Trash2 className="size-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {pkg.includedModules.map((m, idx) => (
                  <Badge key={idx} variant="outline" className="text-[10px] font-mono">
                    {m}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
