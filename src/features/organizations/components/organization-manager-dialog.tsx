"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  Trash2,
  Edit2,
  Globe,
  Search,
  CheckCircle2,
  ExternalLink,
  Sparkles,
  Upload,
  Tag,
} from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  createOrganizationAction,
  deleteOrganizationAction,
  getOrganizationsAction,
  updateOrganizationAction,
} from "../actions/organization-actions";
import { OrganizationValues } from "../schemas/organization-schema";
import { getAllCategories } from "../services/organization-category-service";
import { OrganizationCategoryManagerDialog } from "./organization-category-manager-dialog";

interface OrganizationManagerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectOrganization?: (org: { name: string; logoUrl?: string | null }) => void;
}

const categoryOptions = [
  { value: "ALL", label: "All Categories" },
  { value: "UNIVERSITY_COLLEGE", label: "University / College" },
  { value: "COMPANY_EMPLOYER", label: "Company / Employer" },
  { value: "ONLINE_PLATFORM", label: "Online Platform" },
  { value: "CERTIFICATION_BODY", label: "Certification Body" },
  { value: "OTHER", label: "Other Organization" },
];

const categoryFormOptions = [
  { value: "UNIVERSITY_COLLEGE", label: "University / College" },
  { value: "COMPANY_EMPLOYER", label: "Company / Employer" },
  { value: "ONLINE_PLATFORM", label: "Online Learning Platform" },
  { value: "CERTIFICATION_BODY", label: "Certification Body" },
  { value: "OTHER", label: "Other Organization" },
];

export function OrganizationManagerDialog({
  isOpen,
  onClose,
  onSelectOrganization,
}: OrganizationManagerDialogProps) {
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form mode
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [category, setCategory] = useState("OTHER");
  const [description, setDescription] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [isCategoryManagerOpen, setIsCategoryManagerOpen] = useState(false);
  const [allCategoriesList, setAllCategoriesList] = useState<any[]>([]);

  const refreshCategories = async () => {
    try {
      const { getCustomCategoriesAction } = await import("../actions/organization-actions");
      const dbCats = await getCustomCategoriesAction();
      const customOptions = (dbCats || []).map((c: any) => ({ value: c.id, label: c.label }));
      setAllCategoriesList([...categoryFormOptions, ...customOptions]);
    } catch (err) {
      setAllCategoriesList(categoryFormOptions);
    }
  };

  useEffect(() => {
    refreshCategories();
  }, []);

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingLogo(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("category", "organization");

      const res = await fetch("/api/storage/upload", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        const data = await res.json();
        const uploadedUrl = data.url || data.fileUrl;
        if (uploadedUrl) {
          setLogoUrl(uploadedUrl);
          return;
        }
      }

      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setLogoUrl(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    } catch (err) {
      console.error("Logo upload error:", err);
    } finally {
      setIsUploadingLogo(false);
    }
  };

  const loadOrganizations = async () => {
    try {
      setIsLoading(true);
      const res = await getOrganizationsAction(filterCategory);
      setOrganizations(res || []);
    } catch (err: any) {
      setErrorMsg("Failed to load organizations");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setErrorMsg(null);
      loadOrganizations();
      resetForm();
    }
  }, [isOpen, filterCategory]);

  const resetForm = () => {
    setIsEditing(false);
    setEditingId(null);
    setName("");
    setCode("");
    setLogoUrl("");
    setWebsiteUrl("");
    setCategory("OTHER");
    setDescription("");
    setErrorMsg(null);
  };

  const handleEditClick = (org: any) => {
    setIsEditing(true);
    setEditingId(org.id);
    setName(org.name || "");
    setCode(org.code || "");
    setLogoUrl(org.logoUrl || "");
    setWebsiteUrl(org.websiteUrl || "");
    setCategory(org.category || "OTHER");
    setDescription(org.description || "");
  };

  const handleSave = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!name.trim()) return;

    try {
      setIsSaving(true);
      setErrorMsg(null);

      const payload: OrganizationValues = {
        name: name.trim(),
        code: code.trim() || undefined,
        logoUrl: logoUrl.trim() || undefined,
        websiteUrl: websiteUrl.trim() || undefined,
        category: category as any,
        description: description.trim() || undefined,
        isVerified: false,
      };

      if (isEditing && editingId) {
        await updateOrganizationAction(editingId, payload);
      } else {
        await createOrganizationAction(payload);
      }

      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("identityos:organization-updated"));
      }

      resetForm();
      await loadOrganizations();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to save organization");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this organization?")) return;
    try {
      await deleteOrganizationAction(id);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("identityos:organization-updated"));
      }
      await loadOrganizations();
    } catch (err: any) {
      setErrorMsg("Failed to delete organization");
    }
  };

  const filteredOrgs = organizations.filter((org) => {
    const q = search.toLowerCase();
    return (
      org.name.toLowerCase().includes(q) ||
      (org.code && org.code.toLowerCase().includes(q))
    );
  });

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold flex items-center gap-2">
            <Building2 className="size-6 text-primary" />
            Central Organization Directory
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="rounded-xl border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive font-medium">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 pt-2">
          {/* LEFT: Organization List & Filters */}
          <div className="md:col-span-7 space-y-4 border-r border-border/50 pr-0 md:pr-4">
            <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <Input
                  placeholder="Search organizations..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9"
                />
              </div>
              <Select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                options={categoryOptions}
                className="w-full sm:w-[170px]"
              />
            </div>

            <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
              {isLoading ? (
                <div className="text-center py-8 text-xs text-muted-foreground">
                  Loading organizations...
                </div>
              ) : filteredOrgs.length === 0 ? (
                <div className="text-center py-8 text-xs text-muted-foreground border border-dashed rounded-xl p-6">
                  No organizations found. Add your first organization using the form.
                </div>
              ) : (
                filteredOrgs.map((org) => (
                  <div
                    key={org.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-border/80 bg-muted/20 hover:bg-muted/40 transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-10 rounded-xl border border-border bg-white dark:bg-slate-900 p-1 flex items-center justify-center shrink-0 overflow-hidden">
                        {org.logoUrl ? (
                          <img
                            src={org.logoUrl}
                            alt={org.name}
                            className="max-h-full max-w-full object-contain"
                            onError={(e) => {
                              (e.target as HTMLElement).style.display = "none";
                            }}
                          />
                        ) : (
                          <Building2 className="size-5 text-muted-foreground/60" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-foreground truncate">
                            {org.name}
                          </h4>
                          {org.code && (
                            <span className="text-[10px] font-semibold bg-primary/10 text-primary px-1.5 py-0.2 rounded">
                              {org.code}
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {categoryFormOptions.find((c) => c.value === org.category)?.label || org.category}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {onSelectOrganization && (
                        <Button
                          size="sm"
                          variant="secondary"
                          className="h-7 text-xs px-2.5 rounded-lg"
                          onClick={() => {
                            onSelectOrganization({ name: org.name, logoUrl: org.logoUrl });
                            onClose();
                          }}
                        >
                          Select
                        </Button>
                      )}
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-primary"
                        onClick={() => handleEditClick(org)}
                      >
                        <Edit2 className="size-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-destructive"
                        onClick={() => handleDelete(org.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* RIGHT: Add/Edit Form */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-2">
              <h3 className="text-sm font-bold flex items-center gap-1.5">
                {isEditing ? <Edit2 className="size-4 text-primary" /> : <Plus className="size-4 text-primary" />}
                {isEditing ? "Edit Organization" : "Add Organization"}
              </h3>
              {isEditing && (
                <Button size="sm" variant="ghost" className="h-6 text-[11px]" onClick={resetForm}>
                  Cancel Edit
                </Button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Organization Name *
                </label>
                <Input
                  placeholder="e.g. Programming Hero / DIU"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSave();
                    }
                  }}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Short Code / Abbreviation
                  </label>
                  <Input
                    placeholder="e.g. PHERO, DIU"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSave();
                      }
                    }}
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="text-xs font-semibold text-foreground block">
                      Category
                    </label>
                    <button
                      type="button"
                      onClick={() => setIsCategoryManagerOpen(true)}
                      className="text-[10px] font-semibold text-primary hover:underline flex items-center gap-0.5"
                    >
                      <Tag className="size-2.5" /> Manage
                    </button>
                  </div>
                  <Select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    options={
                      allCategoriesList.length > 0
                        ? allCategoriesList.map((c) => ({ value: c.value || c.id || "OTHER", label: c.label }))
                        : categoryFormOptions
                    }
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-foreground block">
                    Organization Logo (URL or Direct Upload)
                  </label>
                  {logoUrl && (
                    <span className="text-[10px] text-emerald-600 font-medium bg-emerald-50 dark:bg-emerald-950/40 px-1.5 py-0.5 rounded flex items-center gap-1">
                      <Sparkles className="size-3" /> Preview Active
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  {logoUrl && (
                    <div className="size-9 rounded-lg border border-border bg-white dark:bg-slate-900 p-1 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
                      <img
                        src={logoUrl}
                        alt="Logo preview"
                        className="max-h-full max-w-full object-contain"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    </div>
                  )}
                  <Input
                    placeholder="https://... (or click Upload File)"
                    value={logoUrl}
                    onChange={(e) => setLogoUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleSave();
                      }
                    }}
                    className="flex-1 text-xs"
                  />
                  <input
                    type="file"
                    id="org-logo-upload-input"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={isUploadingLogo}
                    onClick={() => document.getElementById("org-logo-upload-input")?.click()}
                    className="h-9 px-3 text-xs shrink-0 gap-1.5"
                  >
                    <Upload className="size-3.5" />
                    {isUploadingLogo ? "Uploading..." : "Upload File"}
                  </Button>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Official Website URL
                </label>
                <Input
                  placeholder="https://..."
                  value={websiteUrl}
                  onChange={(e) => setWebsiteUrl(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSave();
                    }
                  }}
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Description / Notes
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Short note or location..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <Button type="button" onClick={() => handleSave()} disabled={isSaving} className="w-full">
                {isSaving ? "Saving..." : isEditing ? "Update Organization" : "Save Organization"}
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="pt-3 border-t border-border/60">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>

      <OrganizationCategoryManagerDialog
        isOpen={isCategoryManagerOpen}
        onClose={() => {
          setIsCategoryManagerOpen(false);
          refreshCategories();
        }}
        onCategoriesUpdated={refreshCategories}
      />
    </Dialog>
  );
}
