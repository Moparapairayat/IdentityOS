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

  // Manager dialog
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedForEdit, setSelectedForEdit] = useState<any | null>(null);

  const loadOrganizations = async () => {
    try {
      setIsLoading(true);
      const res = await getOrganizationsAction(category !== "ALL" ? category : undefined);
      setOrganizations(res || []);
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

  return (
    <section className="space-y-6">
      <PageHeader
        title="Organizations Directory"
        description="Centralized directory of your universities, employers, learning platforms, and certification authorities."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleSyncRecords}
              disabled={isSyncing}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-purple-500/30 text-purple-600 dark:text-purple-400 hover:bg-purple-500/10"
            >
              <Sparkles className={`size-3.5 ${isSyncing ? "animate-spin" : ""}`} /> {isSyncing ? "Syncing..." : "Sync Records"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => loadOrganizations()}
              disabled={isLoading}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-primary/20 text-primary hover:bg-primary/10"
            >
              <RefreshCw className={`size-3.5 ${isLoading ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button
              onClick={() => {
                setSelectedForEdit(null);
                setIsDialogOpen(true);
              }}
              size="sm"
              className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90 shadow-sm border-0"
            >
              <Plus className="size-4" /> Add Organization
            </Button>
          </div>
        }
      />

      {/* STATS OVERVIEW CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl border border-border bg-card/60 flex items-center gap-3">
          <div className="size-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <div className="text-xl font-black text-foreground">{universitiesCount}</div>
            <div className="text-[11px] font-semibold text-muted-foreground">Universities</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card/60 flex items-center gap-3">
          <div className="size-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <Briefcase className="size-5" />
          </div>
          <div>
            <div className="text-xl font-black text-foreground">{companiesCount}</div>
            <div className="text-[11px] font-semibold text-muted-foreground">Companies</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card/60 flex items-center gap-3">
          <div className="size-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center shrink-0">
            <Globe className="size-5" />
          </div>
          <div>
            <div className="text-xl font-black text-foreground">{platformsCount}</div>
            <div className="text-[11px] font-semibold text-muted-foreground">Platforms</div>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-border bg-card/60 flex items-center gap-3">
          <div className="size-10 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Award className="size-5" />
          </div>
          <div>
            <div className="text-xl font-black text-foreground">{bodiesCount}</div>
            <div className="text-[11px] font-semibold text-muted-foreground">Certifiers</div>
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-card border border-border p-3 rounded-2xl">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <Input
            placeholder="Search by organization name, abbreviation code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-9 text-xs rounded-xl"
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
          {filteredOrgs.map((org) => (
            <div
              key={org.id}
              className="group relative rounded-2xl border border-border bg-card p-5 hover:border-primary/50 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="size-14 rounded-2xl border border-border/80 bg-white dark:bg-slate-900 p-2 flex items-center justify-center shrink-0 shadow-xs">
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
                      <Building2 className="size-7 text-muted-foreground/50" />
                    )}
                  </div>

                  <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="icon"
                      variant="ghost"
                      className="size-8 rounded-xl hover:text-primary"
                      onClick={() => {
                        setSelectedForEdit(org);
                        setIsDialogOpen(true);
                      }}
                    >
                      <Edit2 className="size-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="size-8 rounded-xl hover:text-destructive"
                      onClick={() => handleDelete(org.id)}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-sm font-bold text-foreground line-clamp-1">
                      {org.name}
                    </h3>
                    {org.code && (
                      <span className="text-[10px] font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full shrink-0">
                        {org.code}
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] font-medium text-muted-foreground mb-3">
                    {org.category === "UNIVERSITY_COLLEGE" && "🎓 University / College"}
                    {org.category === "COMPANY_EMPLOYER" && "🏢 Company / Employer"}
                    {org.category === "ONLINE_PLATFORM" && "💻 Online Learning Platform"}
                    {org.category === "CERTIFICATION_BODY" && "🏅 Certification Body"}
                    {org.category === "OTHER" && "🏛️ Organization"}
                  </p>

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
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-primary hover:underline"
                  >
                    <Globe className="size-3" /> Visit Website <ExternalLink className="size-2.5" />
                  </a>
                ) : (
                  <span className="text-[11px] text-muted-foreground italic">No website provided</span>
                )}

                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800">
                  Central Linked
                </span>
              </div>
            </div>
          ))}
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
    </section>
  );
}
