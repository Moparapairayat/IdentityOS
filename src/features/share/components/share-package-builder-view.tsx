"use client";

import { useState } from "react";
import { Package, Plus, CheckCircle2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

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

const PACKAGE_TYPE_OPTIONS = [
  { value: "JOB_PACKAGE", label: "Job Application Package" },
  { value: "UNIVERSITY_PACKAGE", label: "University Admissions Package" },
  { value: "SCHOLARSHIP_PACKAGE", label: "Scholarship & Grant Package" },
  { value: "RESEARCH_PACKAGE", label: "Research Proposal Package" },
  { value: "CUSTOM_PACKAGE", label: "Custom Multi-Module Package" },
];

const AVAILABLE_MODULE_OPTIONS = [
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
      const { createSharePackageAction } = await import("@/features/share/actions/share-actions");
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
      <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="size-9 rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
            <Package className="size-4.5" />
          </div>
          <div>
            <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">Package Builder</h3>
            <p className="text-xs text-muted-foreground">Bundle credentials, transcripts, and resumes into shareable packages</p>
          </div>
        </div>
        <Button
          onClick={() => setIsBuilding(true)}
          size="sm"
          className="h-9 rounded-xl px-4 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
        >
          <Plus className="size-3.5" /> Build Package
        </Button>
      </div>

      {isBuilding && (
        <form onSubmit={handleSavePackage} className="rounded-3xl border border-emerald-500/30 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm space-y-4">
          <h4 className="text-xs font-black uppercase tracking-widest text-emerald-700 dark:text-emerald-400">Configure Package Scope</h4>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 block">Package Title *</label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full h-9 px-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 block">Package Type</label>
              <select
                value={packageType}
                onChange={(e) => setPackageType(e.target.value)}
                className="w-full h-9 px-3 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
              >
                {PACKAGE_TYPE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5 block">Select Included Identity Modules</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {AVAILABLE_MODULE_OPTIONS.map((modName) => {
                const isSelected = selectedModules.includes(modName);
                return (
                  <button
                    key={modName}
                    type="button"
                    onClick={() => toggleModuleSelect(modName)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 shadow-2xs"
                        : "border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 hover:border-emerald-500/30"
                    }`}
                  >
                    <span>{modName}</span>
                    {isSelected && <CheckCircle2 className="size-3.5 text-emerald-600 dark:text-emerald-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200/60 dark:border-slate-800/60">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsBuilding(false)} className="h-8 rounded-xl text-xs font-semibold cursor-pointer">
              Cancel
            </Button>
            <Button type="submit" size="sm" className="h-8 rounded-xl px-4 text-xs font-bold bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer">
              Save Package
            </Button>
          </div>
        </form>
      )}

      {packages.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
          <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <Package className="size-6" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No Custom Packages Compiled</h3>
          <p className="text-xs text-muted-foreground max-w-xs">
            Bundle transcripts, certificates, research papers, and resumes into targeted packages.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {packages.map((pkg) => (
            <div key={pkg.id} className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 inline-block mb-1.5">
                    {pkg.packageType.replace(/_/g, " ")}
                  </span>
                  <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100">{pkg.title}</h4>
                </div>
                <Button variant="ghost" size="icon" onClick={() => onDelete(pkg.id)} className="size-8 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer">
                  <Trash2 className="size-4" />
                </Button>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {pkg.includedModules.map((m, idx) => (
                  <span key={idx} className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 text-[10px] font-mono font-semibold">
                    {m}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
