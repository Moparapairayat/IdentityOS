"use client";

import { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  Trash2,
  Edit2,
  Globe,
  Search,
  ExternalLink,
  Award,
  GraduationCap,
  Briefcase,
  CheckCircle2,
  Sparkles,
  Building,
  RefreshCw,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { PageHeader } from "@/components/ui/page-header";
import {
  getOrganizationsAction,
  deleteOrganizationAction,
  syncUserOrganizationsAction,
} from "../actions/organization-actions";
import { OrganizationManagerDialog } from "./organization-manager-dialog";
import { OrganizationCategoryManagerDialog } from "./organization-category-manager-dialog";
import { getAllCategories } from "../services/organization-category-service";

const categoryFilters = [
  { value: "ALL", label: "All Organizations" },
  { value: "UNIVERSITY_COLLEGE", label: "Universities & Colleges" },
  { value: "COMPANY_EMPLOYER", label: "Companies & Employers" },
  { value: "ONLINE_PLATFORM", label: "Online Platforms" },
  { value: "CERTIFICATION_BODY", label: "Certification Bodies" },
  { value: "OTHER", label: "Others" },
];

export function OrganizationDirectoryView() {
  const [organizations, setOrganizations] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");

  // Manager dialogs
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isCategoryDialogOpen, setIsCategoryDialogOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);

  const loadOrganizations = async () => {
    try {
      setIsLoading(true);
      const res = await getOrganizationsAction(category !== "ALL" ? category : undefined);
      if ((!res || res.length === 0) && category === "ALL") {
        await syncUserOrganizationsAction();
        const syncedRes = await getOrganizationsAction();
        setOrganizations(syncedRes || []);
      } else {
        setOrganizations(res || []);
      }
    } catch (err) {
      console.error("Failed to load organizations", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSyncRecords = async () => {
    try {
      setIsSyncing(true);
      await syncUserOrganizationsAction();
      await loadOrganizations();
    } catch (err) {
      console.error("Sync failed", err);
    } finally {
      setIsSyncing(false);
    }
  };

  useEffect(() => {
    loadOrganizations();
  }, [category]);

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this organization?")) return;
    try {
      await deleteOrganizationAction(id);
      await loadOrganizations();
    } catch (err) {
      console.error("Failed to delete organization", err);
    }
  };

  const filteredOrgs = organizations.filter((org) => {
    const q = search.toLowerCase();
    return (
      org.name.toLowerCase().includes(q) ||
      (org.code && org.code.toLowerCase().includes(q)) ||
      (org.description && org.description.toLowerCase().includes(q))
    );
  });

  const universitiesCount = organizations.filter((o) => o.category === "UNIVERSITY_COLLEGE").length;
  const companiesCount = organizations.filter((o) => o.category === "COMPANY_EMPLOYER").length;
  const platformsCount = organizations.filter((o) => o.category === "ONLINE_PLATFORM").length;
  const bodiesCount = organizations.filter((o) => o.category === "CERTIFICATION_BODY").length;

  const getMonogram = (name: string, code?: string | null) => {
    if (code && code.length <= 6) return code.toUpperCase();
    const words = name.trim().split(/\s+/);
    if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
    if (words.length === 2) return (words[0][0] + words[1][0]).toUpperCase();
    return (words[0][0] + words[1][0] + (words[2]?.[0] || "")).toUpperCase();
  };

  return (
    <section className="space-y-6">
      <PageHeader
        title="Organizations Directory"
        description="Centralized directory of your universities, employers, learning platforms, and certification authorities."
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSyncRecords}
              disabled={isSyncing}
              className="h-9 rounded-xl px-3.5 text-xs font-semibold gap-1.5 border-border bg-card hover:bg-accent text-foreground"
            >
              <Sparkles className={`size-3.5 text-amber-500 ${isSyncing ? "animate-spin" : ""}`} /> {isSyncing ? "Syncing..." : "Sync Records"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsCategoryDialogOpen(true)}
              className="h-9 rounded-xl px-3.5 text-xs font-semibold gap-1.5 border-border bg-card hover:bg-accent text-foreground"
            >
              <Tag className="size-3.5 text-primary" /> Manage Categories
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadOrganizations()}
              disabled={isLoading}
              className="h-9 rounded-xl px-3 text-xs font-semibold gap-1.5 border-border bg-card hover:bg-accent text-foreground"
            >
              <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} />
            </Button>
            <Button
              onClick={() => {
                setSelectedForEdit(null);
                setIsDialogOpen(true);
              }}
              size="sm"
              className="h-9 rounded-xl px-4 font-bold text-xs gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs border-0"
            >
              <Plus className="size-4" /> Add Organization
            </Button>
          </div>
        }
      />

      {/* STATS OVERVIEW CARDS (NATURAL INTERACTIVE CATEGORY FILTERS) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div
          onClick={() => setCategory((prev) => (prev === "UNIVERSITY_COLLEGE" ? "ALL" : "UNIVERSITY_COLLEGE"))}
          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            category === "UNIVERSITY_COLLEGE"
              ? "border-blue-500/60 bg-blue-500/10 shadow-xs"
              : "border-border/60 bg-card/60 hover:border-blue-500/40 hover:bg-blue-500/5"
          }`}
        >
          <div className="size-11 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0 border border-blue-500/20">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-foreground">{universitiesCount}</div>
            <div className="text-xs font-medium text-muted-foreground">Universities</div>
          </div>
        </div>

        <div
          onClick={() => setCategory((prev) => (prev === "COMPANY_EMPLOYER" ? "ALL" : "COMPANY_EMPLOYER"))}
          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            category === "COMPANY_EMPLOYER"
              ? "border-emerald-500/60 bg-emerald-500/10 shadow-xs"
              : "border-border/60 bg-card/60 hover:border-emerald-500/40 hover:bg-emerald-500/5"
          }`}
        >
          <div className="size-11 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/20">
            <Briefcase className="size-5" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-foreground">{companiesCount}</div>
            <div className="text-xs font-medium text-muted-foreground">Companies</div>
          </div>
        </div>

        <div
          onClick={() => setCategory((prev) => (prev === "ONLINE_PLATFORM" ? "ALL" : "ONLINE_PLATFORM"))}
          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            category === "ONLINE_PLATFORM"
              ? "border-purple-500/60 bg-purple-500/10 shadow-xs"
              : "border-border/60 bg-card/60 hover:border-purple-500/40 hover:bg-purple-500/5"
          }`}
        >
          <div className="size-11 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0 border border-purple-500/20">
            <Globe className="size-5" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-foreground">{platformsCount}</div>
            <div className="text-xs font-medium text-muted-foreground">Platforms</div>
          </div>
        </div>

        <div
          onClick={() => setCategory((prev) => (prev === "CERTIFICATION_BODY" ? "ALL" : "CERTIFICATION_BODY"))}
          className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
            category === "CERTIFICATION_BODY"
              ? "border-amber-500/60 bg-amber-500/10 shadow-xs"
              : "border-border/60 bg-card/60 hover:border-amber-500/40 hover:bg-amber-500/5"
          }`}
        >
          <div className="size-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
            <Award className="size-5" />
          </div>
          <div>
            <div className="text-xl font-bold tracking-tight text-foreground">{bodiesCount}</div>
            <div className="text-xs font-medium text-muted-foreground">Certifiers</div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-card border border-border/80 p-2.5 rounded-2xl">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by organization name, abbreviation code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs rounded-xl border-border/60 bg-background"
          />
        </div>

        <div className="w-full sm:w-auto flex items-center gap-2">
          <Select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={categoryFilters}
            className="w-full sm:w-[220px] text-xs h-9"
          />
        </div>
      </div>

      {/* ORGANIZATIONS GRID VIEW */}
      {isLoading ? (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-border bg-card">
          <div className="size-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
      ) : filteredOrgs.length === 0 ? (
        <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-card/40 space-y-3">
          <div className="size-12 rounded-full bg-primary/10 text-primary mx-auto flex items-center justify-center">
            <Building2 className="size-6" />
          </div>
          <h3 className="text-sm font-bold text-foreground">No Organizations Found</h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            {search ? "No organization matches your search criteria." : "Start building your central directory by adding your first organization."}
          </p>
          <Button
            size="sm"
            onClick={() => {
              setSelectedForEdit(null);
              setIsDialogOpen(true);
            }}
            className="rounded-full px-5 text-xs font-bold"
          >
            <Plus className="size-4 mr-1" /> Add Organization
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredOrgs.map((org) => {
            const monogram = getMonogram(org.name, org.code);
            return (
              <div
                key={org.id}
                className="group relative rounded-2xl border border-border/80 bg-card p-5 hover:border-emerald-500/40 hover:shadow-xs transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="size-13 rounded-2xl border border-border/60 bg-gradient-to-br from-white to-slate-50 dark:from-slate-900 dark:to-slate-950 p-2 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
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
                        <div className="flex flex-col items-center justify-center text-center font-bold font-mono text-xs text-emerald-600 dark:text-emerald-400">
                          {monogram}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-primary hover:bg-muted"
                        onClick={() => {
                          setSelectedForEdit(org);
                          setIsDialogOpen(true);
                        }}
                      >
                        <Edit2 className="size-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-destructive hover:bg-muted"
                        onClick={() => handleDelete(org.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="text-sm font-bold text-foreground line-clamp-1">
                        {org.name}
                      </h3>
                      {org.code && (
                        <span className="text-[10px] font-mono font-bold bg-muted text-muted-foreground px-2 py-0.5 rounded-md shrink-0 border border-border/40">
                          {org.code}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 mb-3 flex-wrap">
                      {org.category === "UNIVERSITY_COLLEGE" && (
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800">
                          🎓 University & College
                        </span>
                      )}
                      {org.category === "COMPANY_EMPLOYER" && (
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800">
                          🏢 Company & Employer
                        </span>
                      )}
                      {org.category === "ONLINE_PLATFORM" && (
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-purple-50 text-purple-700 border border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800">
                          💻 Online Platform
                        </span>
                      )}
                      {org.category === "CERTIFICATION_BODY" && (
                        <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800">
                          📜 Certification Body
                        </span>
                      )}
                      {org.category !== "UNIVERSITY_COLLEGE" &&
                        org.category !== "COMPANY_EMPLOYER" &&
                        org.category !== "ONLINE_PLATFORM" &&
                        org.category !== "CERTIFICATION_BODY" && (
                          <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700">
                            🏛️ {org.category?.replace(/_/g, " ") || "Organization"}
                          </span>
                        )}
                      {org.isVerified && (
                        <span className="text-[10px] font-medium text-emerald-600 dark:text-emerald-400 flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                          <CheckCircle2 className="size-3" /> Verified
                        </span>
                      )}
                    </div>

                    {org.description && (
                      <p className="text-xs text-muted-foreground/90 line-clamp-2 mb-3">
                        {org.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-border/60 flex items-center justify-between mt-2">
                  {org.websiteUrl ? (
                    <a
                      href={org.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                    >
                      <Globe className="size-3" /> Visit Website <ExternalLink className="size-2.5" />
                    </a>
                  ) : (
                    <span className="text-[11px] text-muted-foreground italic">Personal Authority</span>
                  )}

                  <span className="text-[10px] text-muted-foreground font-mono bg-muted/80 px-2 py-0.5 rounded-md border border-border/40">
                    Linked Authority
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* MANAGER DIALOG */}
      <OrganizationManagerDialog
        isOpen={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          loadOrganizations();
        }}
      />

      {/* CATEGORY MANAGER DIALOG */}
      <OrganizationCategoryManagerDialog
        isOpen={isCategoryDialogOpen}
        onClose={() => {
          setIsCategoryDialogOpen(false);
          loadOrganizations();
        }}
        onCategoriesUpdated={() => loadOrganizations()}
      />
    </section>
  );
}
