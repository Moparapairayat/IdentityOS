"use client";

import { useState, useEffect } from "react";
import { BriefcaseBusiness, Globe, ShieldCheck } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfessionalProfileValues, professionalProfileSchema } from "../schemas/professional-schema";

interface ProfessionalRecordFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (values: ProfessionalProfileValues) => Promise<void>;
  initialData?: any;
  title: string;
}

const platformOptions = [
  { value: "GITHUB", label: "GitHub" },
  { value: "GITLAB", label: "GitLab" },
  { value: "BITBUCKET", label: "Bitbucket" },
  { value: "LINKEDIN", label: "LinkedIn" },
  { value: "GOOGLE_SCHOLAR", label: "Google Scholar" },
  { value: "RESEARCHGATE", label: "ResearchGate" },
  { value: "ORCID", label: "ORCID" },
  { value: "KAGGLE", label: "Kaggle" },
  { value: "HUGGING_FACE", label: "Hugging Face" },
  { value: "STACK_OVERFLOW", label: "Stack Overflow" },
  { value: "MEDIUM", label: "Medium" },
  { value: "DEV_TO", label: "Dev.to" },
  { value: "HASHNODE", label: "Hashnode" },
  { value: "FIGMA", label: "Figma" },
  { value: "BEHANCE", label: "Behance" },
  { value: "DRIBBBLE", label: "Dribbble" },
  { value: "DOCKER_HUB", label: "Docker Hub" },
  { value: "NPM", label: "npm Package Registry" },
  { value: "PYPI", label: "PyPI Package Index" },
  { value: "YOUTUBE", label: "YouTube Channel" },
  { value: "X_TWITTER", label: "X (Twitter)" },
  { value: "PERSONAL_WEBSITE", label: "Personal Portfolio Website" },
  { value: "CUSTOM", label: "Custom Platform" },
];

const groupOptions = [
  { value: "DEVELOPMENT", label: "Development & Engineering" },
  { value: "RESEARCH", label: "Academic & Research" },
  { value: "DESIGN", label: "Design & UX" },
  { value: "LEARNING", label: "Learning & Education" },
  { value: "COMMUNITY", label: "Community & Writing" },
  { value: "CAREER", label: "Career & Resume" },
  { value: "BUSINESS", label: "Business & Enterprise" },
];

const verificationOptions = [
  { value: "UNVERIFIED", label: "Unverified" },
  { value: "PENDING", label: "Pending Review" },
  { value: "VERIFIED", label: "Verified Account" },
  { value: "REJECTED", label: "Rejected" },
];

const visibilityOptions = [
  { value: "PUBLIC", label: "Public" },
  { value: "PRIVATE", label: "Private Internal" },
  { value: "UNLISTED", label: "Unlisted" },
];

export function ProfessionalRecordFormDialog({
  isOpen,
  onClose,
  onSubmit,
  initialData,
  title,
}: ProfessionalRecordFormDialogProps) {
  const [activeTab, setActiveTab] = useState("basic");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Form fields
  const [platform, setPlatform] = useState<any>("GITHUB");
  const [customPlatformName, setCustomPlatformName] = useState("");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [profileUrl, setProfileUrl] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [bio, setBio] = useState("");
  const [group, setGroup] = useState<any>("DEVELOPMENT");

  const [followers, setFollowers] = useState(0);
  const [following, setFollowing] = useState(0);
  const [repositories, setRepositories] = useState(0);
  const [stars, setStars] = useState(0);

  const [skills, setSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const [verificationStatus, setVerificationStatus] = useState<any>("UNVERIFIED");
  const [verificationBadge, setVerificationBadge] = useState("");
  const [visibility, setVisibility] = useState<any>("PUBLIC");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (initialData) {
      setPlatform(initialData.platform || "GITHUB");
      setCustomPlatformName(initialData.customPlatformName || "");
      setUsername(initialData.username || "");
      setDisplayName(initialData.displayName || "");
      setProfileUrl(initialData.profileUrl || "");
      setAvatarUrl(initialData.avatarUrl || "");
      setBio(initialData.bio || "");
      setGroup(initialData.group || "DEVELOPMENT");

      setFollowers(initialData.followers || 0);
      setFollowing(initialData.following || 0);
      setRepositories(initialData.repositories || 0);
      setStars(initialData.stars || 0);

      setSkills(initialData.skills || []);

      setVerificationStatus(initialData.verificationStatus || "UNVERIFIED");
      setVerificationBadge(initialData.verificationBadge || "");
      setVisibility(initialData.visibility || "PUBLIC");
      setIsFeatured(Boolean(initialData.isFeatured));
      setIsPinned(Boolean(initialData.isPinned));
      setIsFavorite(Boolean(initialData.isFavorite));
      setNotes(initialData.notes || "");
    } else {
      setPlatform("GITHUB");
      setCustomPlatformName("");
      setUsername("");
      setDisplayName("");
      setProfileUrl("");
      setAvatarUrl("");
      setBio("");
      setGroup("DEVELOPMENT");

      setFollowers(0);
      setFollowing(0);
      setRepositories(0);
      setStars(0);

      setSkills([]);

      setVerificationStatus("UNVERIFIED");
      setVerificationBadge("");
      setVisibility("PUBLIC");
      setIsFeatured(false);
      setIsPinned(false);
      setIsFavorite(false);
      setNotes("");
    }
    setErrorMsg(null);
  }, [initialData, isOpen]);

  const handleAddSkill = () => {
    if (skillInput.trim() && !skills.includes(skillInput.trim())) {
      setSkills((prev) => [...prev, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    try {
      setIsSubmitting(true);
      const parsed = professionalProfileSchema.parse({
        platform,
        customPlatformName: customPlatformName || undefined,
        username,
        displayName: displayName || undefined,
        profileUrl,
        avatarUrl: avatarUrl || undefined,
        bio: bio || undefined,
        group,
        followers: Number(followers),
        following: Number(following),
        repositories: Number(repositories),
        stars: Number(stars),
        skills,
        verificationStatus,
        verificationBadge: verificationBadge || undefined,
        visibility,
        isFeatured,
        isPinned,
        isFavorite,
        notes: notes || undefined,
      });

      await onSubmit(parsed);
      onClose();
    } catch (err: any) {
      if (err.errors && err.errors[0]?.message) {
        setErrorMsg(err.errors[0].message);
      } else {
        setErrorMsg(err.message || "Failed to save profile");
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
            <BriefcaseBusiness className="size-6 text-primary" />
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
                Profile Info
              </TabsTrigger>
              <TabsTrigger value="metrics" className="text-xs">
                Group & Metrics
              </TabsTrigger>
              <TabsTrigger value="skills" className="text-xs">
                Skills & Tags
              </TabsTrigger>
              <TabsTrigger value="settings" className="text-xs">
                Verification & Settings
              </TabsTrigger>
            </TabsList>

            {/* TAB 1: BASIC */}
            <TabsContent value="basic" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Platform *</label>
                  <Select value={platform} onChange={(e) => setPlatform(e.target.value)} options={platformOptions} />
                </div>
                {platform === "CUSTOM" && (
                  <div>
                    <label className="text-xs font-semibold text-foreground mb-1 block">Custom Platform Name</label>
                    <Input placeholder="e.g. Substack, Polywork..." value={customPlatformName} onChange={(e) => setCustomPlatformName(e.target.value)} />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Username / Handle *</label>
                  <Input placeholder="e.g. octocat" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Display Name</label>
                  <Input placeholder="e.g. Alex Rivera" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Profile URL *</label>
                <Input placeholder="https://github.com/username" value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} required />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Avatar URL</label>
                <Input placeholder="https://avatars.githubusercontent.com/..." value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Bio / Summary</label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Platform headline bio or mission statement..."
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 2: METRICS */}
            <TabsContent value="metrics" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Profile Group *</label>
                <Select value={group} onChange={(e) => setGroup(e.target.value)} options={groupOptions} />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Followers</label>
                  <Input type="number" min={0} value={followers} onChange={(e) => setFollowers(Number(e.target.value))} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Following</label>
                  <Input type="number" min={0} value={following} onChange={(e) => setFollowing(Number(e.target.value))} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Repositories / Works</label>
                  <Input type="number" min={0} value={repositories} onChange={(e) => setRepositories(Number(e.target.value))} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Stars Received</label>
                  <Input type="number" min={0} value={stars} onChange={(e) => setStars(Number(e.target.value))} />
                </div>
              </div>
            </TabsContent>

            {/* TAB 3: SKILLS */}
            <TabsContent value="skills" className="space-y-3 pt-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Associated Skills</label>
                <div className="flex items-center gap-2 mb-2">
                  <Input
                    placeholder="e.g. TypeScript, React, Deep Learning..."
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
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
                <div className="flex flex-wrap gap-1 min-h-[32px] p-2 bg-muted/20 border rounded-xl">
                  {skills.map((skill, idx) => (
                    <span key={idx} className="text-xs font-semibold bg-primary/10 text-primary px-2.5 py-0.5 rounded-md">
                      {skill}
                      <button
                        type="button"
                        onClick={() => setSkills((prev) => prev.filter((s) => s !== skill))}
                        className="ml-1 text-primary/70 hover:text-destructive"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Engineering Notes</label>
                <textarea
                  rows={2}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                  placeholder="Internal audit notes, API token references..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>
            </TabsContent>

            {/* TAB 4: SETTINGS */}
            <TabsContent value="settings" className="space-y-3 pt-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Verification Status</label>
                  <Select value={verificationStatus} onChange={(e) => setVerificationStatus(e.target.value)} options={verificationOptions} />
                </div>
                <div>
                  <label className="text-xs font-semibold text-foreground mb-1 block">Verification Badge Text</label>
                  <Input placeholder="e.g. Verified Digital Identity" value={verificationBadge} onChange={(e) => setVerificationBadge(e.target.value)} />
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
                  <span>Feature in Digital Identity Hub</span>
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

                <label className="flex items-center gap-2 text-xs font-semibold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFavorite}
                    onChange={(e) => setIsFavorite(e.target.checked)}
                    className="size-4 rounded border-border text-rose-500"
                  />
                  <span>Favorite Profile</span>
                </label>
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">Visibility</label>
                <Select value={visibility} onChange={(e) => setVisibility(e.target.value)} options={visibilityOptions} />
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter className="pt-4 border-t border-border/60">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="min-w-[120px]">
              {isSubmitting ? "Saving..." : "Save Profile"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
