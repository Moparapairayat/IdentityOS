"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, FolderKanban, Globe, Code, Layers, Sparkles, Image as ImageIcon } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectValues, projectSchema } from "../schemas/project-schema";

interface ProjectRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ProjectValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const projectTypeOptions = [
  { value: "SOFTWARE", label: "Software Project" },
  { value: "ACADEMIC", label: "Academic Project" },
  { value: "RESEARCH", label: "Research Project" },
  { value: "PROFESSIONAL", label: "Professional Project" },
  { value: "OPEN_SOURCE", label: "Open Source Project" },
  { value: "CLIENT", label: "Client Project" },
  { value: "PERSONAL", label: "Personal Project" },
];

const categoryOptions = [
  { value: "WEB_APPLICATION", label: "Web Application" },
  { value: "MOBILE_APPLICATION", label: "Mobile Application" },
  { value: "DESKTOP_APPLICATION", label: "Desktop Application" },
  { value: "AI_PROJECT", label: "AI & Machine Learning" },
  { value: "DATA_SCIENCE", label: "Data Science" },
  { value: "CYBER_SECURITY", label: "Cyber Security" },
  { value: "CLOUD", label: "Cloud & Infrastructure" },
  { value: "DEVOPS", label: "DevOps & Automation" },
  { value: "IOT", label: "IoT & Embedded" },
  { value: "BLOCKCHAIN", label: "Blockchain" },
  { value: "GAME_DEVELOPMENT", label: "Game Development" },
  { value: "AUTOMATION", label: "Automation" },
  { value: "SOFTWARE", label: "Software System" },
];

const statusOptions = [
  { value: "COMPLETED", label: "Completed" },
  { value: "DEVELOPMENT", label: "In Development" },
  { value: "TESTING", label: "In Testing" },
  { value: "DEPLOYMENT", label: "Deployed" },
  { value: "MAINTENANCE", label: "In Maintenance" },
  { value: "PLANNING", label: "Planning" },
  { value: "ON_HOLD", label: "On Hold" },
];

const priorityOptions = [
  { value: "LOW", label: "Low Priority" },
  { value: "MEDIUM", label: "Medium Priority" },
  { value: "HIGH", label: "High Priority" },
  { value: "CRITICAL", label: "Critical Priority" },
];

const difficultyOptions = [
  { value: "BEGINNER", label: "Beginner" },
  { value: "INTERMEDIATE", label: "Intermediate" },
  { value: "ADVANCED", label: "Advanced" },
  { value: "EXPERT", label: "Expert / Enterprise" },
];

const visibilityOptions = [
  { value: "PUBLIC", label: "Public Portfolio" },
  { value: "PRIVATE", label: "Private Internal" },
  { value: "UNLISTED", label: "Unlisted Direct Link" },
];

export function ProjectRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: ProjectRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState("");
  const [shortName, setShortName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [longDescription, setLongDescription] = useState("");
  const [projectType, setProjectType] = useState<any>("SOFTWARE");
  const [category, setCategory] = useState<any>("WEB_APPLICATION");
  const [status, setStatus] = useState<any>("COMPLETED");
  const [priority, setPriority] = useState<any>("MEDIUM");
  const [version, setVersion] = useState("1.0.0");
  const [difficulty, setDifficulty] = useState<any>("INTERMEDIATE");
  const [teamSize, setTeamSize] = useState(1);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [license, setLicense] = useState("MIT");

  // Tech Stack & Infrastructure
  const [programmingLanguages, setProgrammingLanguages] = useState<string[]>([]);
  const [frameworks, setFrameworks] = useState<string[]>([]);
  const [databases, setDatabases] = useState<string[]>([]);
  const [cloudPlatforms, setCloudPlatforms] = useState<string[]>([]);
  const [devopsTools, setDevopsTools] = useState<string[]>([]);
  const [aiModels, setAiModels] = useState<string[]>([]);
  const [hosting, setHosting] = useState("");
  const [authentication, setAuthentication] = useState("");
  const [storage, setStorage] = useState("");

  const [langInput, setLangInput] = useState("");
  const [fwInput, setFwInput] = useState("");
  const [dbInput, setDbInput] = useState("");
  const [cloudInput, setCloudInput] = useState("");

  // Repository
  const [repositoryProvider, setRepositoryProvider] = useState("GitHub");
  const [repositoryUrl, setRepositoryUrl] = useState("");
  const [repositoryBranch, setRepositoryBranch] = useState("main");
  const [commitCount, setCommitCount] = useState(0);

  // Links & Deployments
  const [liveDemoUrl, setLiveDemoUrl] = useState("");
  const [productionUrl, setProductionUrl] = useState("");
  const [documentationUrl, setDocumentationUrl] = useState("");
  const [figmaUrl, setFigmaUrl] = useState("");
  const [videoDemoUrl, setVideoDemoUrl] = useState("");

  // Toggles & Visibility
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [visibility, setVisibility] = useState<any>("PUBLIC");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || "");
      setShortName(initialData.shortName || "");
      setSlug(initialData.slug || "");
      setDescription(initialData.description || "");
      setLongDescription(initialData.longDescription || "");
      setProjectType(initialData.projectType || "SOFTWARE");
      setCategory(initialData.category || "WEB_APPLICATION");
      setStatus(initialData.status || "COMPLETED");
      setPriority(initialData.priority || "MEDIUM");
      setVersion(initialData.version || "1.0.0");
      setDifficulty(initialData.difficulty || "INTERMEDIATE");
      setTeamSize(initialData.teamSize || 1);
      setStartDate(initialData.startDate ? new Date(initialData.startDate).toISOString().split("T")[0] : "");
      setEndDate(initialData.endDate ? new Date(initialData.endDate).toISOString().split("T")[0] : "");
      setLicense(initialData.license || "MIT");

      setProgrammingLanguages(initialData.programmingLanguages || []);
      setFrameworks(initialData.frameworks || []);
      setDatabases(initialData.databases || []);
      setCloudPlatforms(initialData.cloudPlatforms || []);
      setDevopsTools(initialData.devopsTools || []);
      setAiModels(initialData.aiModels || []);
      setHosting(initialData.hosting || "");
      setAuthentication(initialData.authentication || "");
      setStorage(initialData.storage || "");

      setRepositoryProvider(initialData.repositoryProvider || "GitHub");
      setRepositoryUrl(initialData.repositoryUrl || "");
      setRepositoryBranch(initialData.repositoryBranch || "main");
      setCommitCount(initialData.commitCount || 0);

      setLiveDemoUrl(initialData.liveDemoUrl || "");
      setProductionUrl(initialData.productionUrl || "");
      setDocumentationUrl(initialData.documentationUrl || "");
      setFigmaUrl(initialData.figmaUrl || "");
      setVideoDemoUrl(initialData.videoDemoUrl || "");

      setIsFeatured(Boolean(initialData.isFeatured));
      setIsPinned(Boolean(initialData.isPinned));
      setVisibility(initialData.visibility || "PUBLIC");
      setNotes(initialData.notes || "");
    } else {
      setName("");
      setShortName("");
      setSlug("");
      setDescription("");
      setLongDescription("");
      setProjectType("SOFTWARE");
      setCategory("WEB_APPLICATION");
      setStatus("COMPLETED");
      setPriority("MEDIUM");
      setVersion("1.0.0");
      setDifficulty("INTERMEDIATE");
      setTeamSize(1);
      setStartDate(new Date().toISOString().split("T")[0]);
      setEndDate("");
      setLicense("MIT");

      setProgrammingLanguages(["TypeScript"]);
      setFrameworks(["Next.js", "React", "TailwindCSS"]);
      setDatabases(["PostgreSQL"]);
      setCloudPlatforms(["Vercel"]);
      setDevopsTools([]);
      setAiModels([]);
      setHosting("Vercel");
      setAuthentication("Better Auth");
      setStorage("AWS S3");

      setRepositoryProvider("GitHub");
      setRepositoryUrl("");
      setRepositoryBranch("main");
      setCommitCount(0);

      setLiveDemoUrl("");
      setProductionUrl("");
      setDocumentationUrl("");
      setFigmaUrl("");
      setVideoDemoUrl("");

      setIsFeatured(false);
      setIsPinned(false);
      setVisibility("PUBLIC");
      setNotes("");
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const handleAddLang = () => {
    if (langInput.trim() && !programmingLanguages.includes(langInput.trim())) {
      setProgrammingLanguages((prev) => [...prev, langInput.trim()]);
      setLangInput("");
    }
  };

  const handleAddFw = () => {
    if (fwInput.trim() && !frameworks.includes(fwInput.trim())) {
      setFrameworks((prev) => [...prev, fwInput.trim()]);
      setFwInput("");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsed = projectSchema.parse({
        name,
        shortName: shortName || undefined,
        slug: slug || undefined,
        description,
        longDescription: longDescription || undefined,
        projectType,
        category,
        status,
        priority,
        version: version || "1.0.0",
        difficulty,
        teamSize: Number(teamSize),
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        license: license || "MIT",
        programmingLanguages,
        frameworks,
        databases,
        cloudPlatforms,
        devopsTools,
        aiModels,
        hosting: hosting || undefined,
        authentication: authentication || undefined,
        storage: storage || undefined,
        repositoryProvider: repositoryProvider || "GitHub",
        repositoryUrl: repositoryUrl || undefined,
        repositoryBranch: repositoryBranch || "main",
        commitCount: Number(commitCount),
        liveDemoUrl: liveDemoUrl || undefined,
        productionUrl: productionUrl || undefined,
        documentationUrl: documentationUrl || undefined,
        figmaUrl: figmaUrl || undefined,
        videoDemoUrl: videoDemoUrl || undefined,
        isFeatured,
        isPinned,
        visibility,
        notes: notes || undefined,
      });

      await onSubmit(parsed);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save project");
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
            <FolderKanban className="size-6 text-primary" />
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
                Basic Info
              </TabsTrigger>
              <TabsTrigger value="tech" className="text-xs">
                Tech Stack
              </TabsTrigger>
              <TabsTrigger value="repo" className="text-xs">
                Repository
              </TabsTrigger>
              <TabsTrigger value="links" className="text-xs">
                Deployments & Links
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-xs">
                Showcase & Settings
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: BASIC INFO */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Project Name *
                  </label>
                  <Input
                    placeholder="e.g. IdentityOS Platform"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Short Name / Handle
                  </label>
                  <Input
                    placeholder="e.g. IdentityOS"
                    value={shortName}
                    onChange={(e) => setShortName(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Short Description *
                </label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Summary of purpose, architecture, and target audience..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Project Type *
                  </label>
                  <Select value={projectType} onChange={(e) => setProjectType(e.target.value)} options={projectTypeOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Category *
                  </label>
                  <Select value={category} onChange={(e) => setCategory(e.target.value)} options={categoryOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Status *
                  </label>
                  <Select value={status} onChange={(e) => setStatus(e.target.value)} options={statusOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Difficulty Level
                  </label>
                  <Select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} options={difficultyOptions} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Version
                  </label>
                  <Input placeholder="e.g. 1.0.0" value={version} onChange={(e) => setVersion(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Start Date
                  </label>
                  <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">
                    Completion Date
                  </label>
                  <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 2: TECH STACK */}
            <TabsContent value="tech" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Programming Languages
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. TypeScript, Python, Rust..."
                    value={langInput}
                    onChange={(e) => setLangInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddLang();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleAddLang}>
                    Add Lang
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1 min-h-[32px] p-2 bg-muted/20 border rounded-xl">
                  {programmingLanguages.map((lang, idx) => (
                    <span key={idx} className="text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-md">
                      {lang}
                      <button
                        type="button"
                        onClick={() => setProgrammingLanguages((prev) => prev.filter((l) => l !== lang))}
                        className="ml-1 text-primary/70 hover:text-destructive"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Frameworks & Libraries
                </label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. Next.js, React, TailwindCSS, PyTorch..."
                    value={fwInput}
                    onChange={(e) => setFwInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddFw();
                      }
                    }}
                  />
                  <Button type="button" variant="outline" size="sm" onClick={handleAddFw}>
                    Add Framework
                  </Button>
                </div>
                <div className="flex flex-wrap gap-1 min-h-[32px] p-2 bg-muted/20 border rounded-xl">
                  {frameworks.map((fw, idx) => (
                    <span key={idx} className="text-xs font-semibold bg-purple-500/10 text-purple-600 dark:text-purple-400 px-2.5 py-0.5 rounded-md">
                      {fw}
                      <button
                        type="button"
                        onClick={() => setFrameworks((prev) => prev.filter((f) => f !== fw))}
                        className="ml-1 hover:text-destructive"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Hosting Platform</label>
                  <Input placeholder="e.g. Vercel / AWS" value={hosting} onChange={(e) => setHosting(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Authentication</label>
                  <Input placeholder="e.g. Better Auth / NextAuth" value={authentication} onChange={(e) => setAuthentication(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Storage Solution</label>
                  <Input placeholder="e.g. AWS S3 / Cloudflare R2" value={storage} onChange={(e) => setStorage(e.target.value)} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: REPOSITORY */}
            <TabsContent value="repo" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Repository URL</label>
                  <Input placeholder="https://github.com/org/repo" value={repositoryUrl} onChange={(e) => setRepositoryUrl(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Provider</label>
                  <Input placeholder="GitHub / GitLab / Bitbucket" value={repositoryProvider} onChange={(e) => setRepositoryProvider(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Default Branch</label>
                  <Input placeholder="main / master" value={repositoryBranch} onChange={(e) => setRepositoryBranch(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Commit Count</label>
                  <Input type="number" min={0} value={commitCount} onChange={(e) => setCommitCount(Number(e.target.value))} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 4: LINKS & DEPLOYMENTS */}
            <TabsContent value="links" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Live Demo URL</label>
                  <Input placeholder="https://..." value={liveDemoUrl} onChange={(e) => setLiveDemoUrl(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Production URL</label>
                  <Input placeholder="https://..." value={productionUrl} onChange={(e) => setProductionUrl(e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Documentation URL</label>
                  <Input placeholder="https://docs..." value={documentationUrl} onChange={(e) => setDocumentationUrl(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Figma Design URL</label>
                  <Input placeholder="https://figma.com/..." value={figmaUrl} onChange={(e) => setFigmaUrl(e.target.value)} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Video Demo URL</label>
                  <Input placeholder="https://youtube.com/..." value={videoDemoUrl} onChange={(e) => setVideoDemoUrl(e.target.value)} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 5: SHOWCASE & SETTINGS */}
            <TabsContent value="settings" className="space-y-3 pt-3">
              <div className="flex flex-wrap items-center gap-6 p-3 bg-muted/20 border rounded-xl">
                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="size-4 rounded border-border text-primary"
                  />
                  <span>Feature in Portfolio Showcase</span>
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPinned}
                    onChange={(e) => setIsPinned(e.target.checked)}
                    className="size-4 rounded border-border text-primary"
                  />
                  <span>Pin to Top of Dashboard</span>
                </label>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Visibility</label>
                <Select value={visibility} onChange={(e) => setVisibility(e.target.value)} options={visibilityOptions} />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Internal Engineering Notes</label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Private development notes, upcoming architecture refactoring..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Project"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
