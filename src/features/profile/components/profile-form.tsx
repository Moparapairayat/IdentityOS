"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useRef } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  Camera,
  Check,
  LoaderCircle,
  Save,
  Upload,
  User,
  Briefcase,
  Globe,
  MapPin,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  BadgeCheck,
  Github,
  Linkedin,
  Lock,
  Key,
  Mail,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { updateProfile } from "@/features/profile/actions/update-profile";
import { changePassword } from "@/features/profile/actions/change-password";
import { profileSchema, type ProfileValues } from "@/features/profile/schemas/profile-schema";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DigitalIdentityPassport } from "@/components/ui/digital-identity-passport";
import { ProfileStrengthCard } from "./profile-strength-card";

export function ProfileForm({ initialValues }: { initialValues: ProfileValues }) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"personal" | "professional" | "links" | "security">("personal");
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [isSyncingGithub, setIsSyncingGithub] = useState(false);
  const [githubSyncMsg, setGithubSyncMsg] = useState<string | null>(null);
  const [githubSyncError, setGithubSyncError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordStatus, setPasswordStatus] = useState<{
    submitting: boolean;
    success?: string;
    error?: string;
  }>({ submitting: false });

  const handlePasswordChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordStatus({ submitting: true });
    try {
      const res = await changePassword(passwordData);
      if (res.success) {
        setPasswordStatus({ submitting: false, success: res.message });
        setPasswordData({ currentPassword: "", newPassword: "", confirmPassword: "" });
        setTimeout(() => setPasswordStatus({ submitting: false }), 5000);
      } else {
        setPasswordStatus({ submitting: false, error: res.error });
      }
    } catch (err: any) {
      setPasswordStatus({ submitting: false, error: err.message || "Failed to change password." });
    }
  };

  const handleSyncGithub = async (targetUsername?: string) => {
    const rawGithubUrl = targetUsername || getValues("github") || handle;
    if (!rawGithubUrl) return;

    setIsSyncingGithub(true);
    setGithubSyncMsg(null);
    setGithubSyncError(null);
    try {
      const res = await fetch(`/api/integrations/github/fetch?username=${encodeURIComponent(rawGithubUrl)}`);
      let result: any = null;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        try {
          result = await res.json();
        } catch (parseErr) {
          console.warn("Failed to parse GitHub fetch JSON:", parseErr);
        }
      }

      if (res.ok && result?.success && result?.data) {
        const d = result.data;
        if (d.name) setValue("name", d.name, { shouldValidate: true, shouldDirty: true });
        if (d.avatar_url) setValue("image", d.avatar_url, { shouldValidate: true, shouldDirty: true });
        if (d.location) setValue("location", d.location, { shouldValidate: true, shouldDirty: true });
        if (d.bio) setValue("bio", d.bio, { shouldValidate: true, shouldDirty: true });
        if (d.company && (!getValues("headline") || getValues("headline") === "Verified Digital Identity")) {
          setValue("headline", d.company, { shouldValidate: true, shouldDirty: true });
        }
        if (d.blog && !getValues("website")) setValue("website", d.blog, { shouldValidate: true, shouldDirty: true });
        if (d.html_url) setValue("github", d.html_url, { shouldValidate: true, shouldDirty: true });

        setGithubSyncMsg(`✓ Auto-imported profile data from GitHub (@${d.username})!`);
        setTimeout(() => setGithubSyncMsg(null), 5000);
      } else {
        setGithubSyncError(result?.error || "GitHub profile not found. Please check username.");
      }
    } catch (err) {
      console.error("Failed to sync GitHub profile", err);
      setGithubSyncError("Failed to sync GitHub profile. Please try again.");
    } finally {
      setIsSyncingGithub(false);
    }
  };
  const [isSyncingLinkedin, setIsSyncingLinkedin] = useState(false);
  const [linkedinSyncMsg, setLinkedinSyncMsg] = useState<string | null>(null);
  const [linkedinSyncError, setLinkedinSyncError] = useState<string | null>(null);

  const handleSyncLinkedin = async (targetUrl?: string) => {
    const rawLinkedinUrl = targetUrl || getValues("linkedIn") || handle;
    if (!rawLinkedinUrl) return;

    setIsSyncingLinkedin(true);
    setLinkedinSyncMsg(null);
    setLinkedinSyncError(null);
    try {
      const res = await fetch(`/api/integrations/linkedin/fetch?username=${encodeURIComponent(rawLinkedinUrl)}`);
      let result: any = null;
      const contentType = res.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        try {
          result = await res.json();
        } catch (parseErr) {
          console.warn("Failed to parse LinkedIn fetch JSON:", parseErr);
        }
      }

      if (res.ok && result?.success && result?.data) {
        const d = result.data;
        if (d.name && (!getValues("name") || getValues("name") === "Your Name")) {
          setValue("name", d.name, { shouldValidate: true, shouldDirty: true });
        }
        if (d.headline && (!getValues("headline") || getValues("headline") === "Verified Digital Identity")) {
          setValue("headline", d.headline, { shouldValidate: true, shouldDirty: true });
        }
        if (d.html_url) setValue("linkedIn", d.html_url, { shouldValidate: true, shouldDirty: true });

        setLinkedinSyncMsg(`✓ Linked LinkedIn Profile (@${d.username}) successfully!`);
        setTimeout(() => setLinkedinSyncMsg(null), 5000);
      } else {
        setLinkedinSyncError(result?.error || "LinkedIn profile not found. Please check URL.");
      }
    } catch (err) {
      console.error("Failed to sync LinkedIn profile", err);
      setLinkedinSyncError("Failed to sync LinkedIn profile. Please try again.");
    } finally {
      setIsSyncingLinkedin(false);
    }
  };

  const {
    register,
    handleSubmit,
    control,
    setValue,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialValues,
  });

  // 100% Instant Real-Time Live Form Watchers via useWatch for Passport Card
  const watchedName = useWatch({ control, name: "name" });
  const watchedHandle = useWatch({ control, name: "handle" });
  const watchedHeadline = useWatch({ control, name: "headline" });
  const watchedImage = useWatch({ control, name: "image" });
  const bio = useWatch({ control, name: "bio" });
  const location = useWatch({ control, name: "location" });
  const phone = useWatch({ control, name: "phone" });
  const website = useWatch({ control, name: "website" });
  const linkedIn = useWatch({ control, name: "linkedIn" });
  const github = useWatch({ control, name: "github" });
  const isPublic = useWatch({ control, name: "isPublic" });

  const [addressParts, setAddressParts] = useState(() => {
    const loc = initialValues.location || "";
    const p = loc.split(",").map((s) => s.trim());
    return {
      street1: p[0] || "",
      street2: p.length > 5 ? p[1] : "",
      city: p.length > 5 ? p[2] : p[1] || "",
      state: p.length > 5 ? p[3] : p[2] || "",
      zip: p.length > 5 ? p[4] : p[3] || "",
      country: p.length > 5 ? p[5] : p[4] || "",
    };
  });

  const handleAddressPartChange = (key: string, val: string) => {
    const next = { ...addressParts, [key]: val };
    setAddressParts(next);
    const formatted = [next.street1, next.street2, next.city, next.state, next.zip, next.country].filter(Boolean).join(", ");
    setValue("location", formatted, { shouldValidate: true, shouldDirty: true });
  };

  const name = watchedName !== undefined ? watchedName : (initialValues.name || "Your Name");
  const handle = watchedHandle !== undefined ? watchedHandle : (initialValues.handle || "identity");
  const headline = watchedHeadline !== undefined ? watchedHeadline : (initialValues.headline || "Verified Digital Identity");
  const image = watchedImage !== undefined ? watchedImage : initialValues.image;

  // Dynamic Profile Completion Calculation
  const nameValid = Boolean(name && name.trim().length >= 2);
  const handleValid = Boolean(handle && handle.trim().length >= 3);
  const imageValid = Boolean(image);
  const headlineValid = Boolean(headline && headline.trim().length > 0 && headline !== "Verified Digital Identity");
  const bioValid = Boolean(bio && bio.trim().length > 0);
  const contactValid = Boolean(location || phone);
  const linksValid = Boolean(website || linkedIn || github);
  const publicValid = Boolean(isPublic);

  const completionScore = [
    nameValid,
    handleValid,
    imageValid,
    headlineValid,
    bioValid,
    contactValid,
    linksValid,
    publicValid,
  ].reduce((acc, curr, idx) => {
    const weights = [15, 15, 15, 15, 15, 10, 10, 5];
    return acc + (curr ? weights[idx] : 0);
  }, 0);

function compressImage(file: File, maxWidth = 500, quality = 0.85): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(url);
      const canvas = document.createElement("canvas");
      let width = img.width;
      let height = img.height;

      if (width > maxWidth || height > maxWidth) {
        if (width > height) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        } else {
          width = Math.round((width * maxWidth) / height);
          height = maxWidth;
        }
      }

      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const dataUrl = canvas.toDataURL("image/jpeg", quality);
      resolve(dataUrl);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.readAsDataURL(file);
    };
    img.src = url;
  });
}

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(true);
    try {
      // 1. Instant client-side compression (< 80KB) for crisp avatar and fast payload
      const localDataUrl = await compressImage(file);

      setValue("image", localDataUrl, { shouldValidate: true, shouldDirty: true });

      // 2. Upload original image file to Storage API
      let finalImageUrl = localDataUrl;
      try {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("category", "avatars");

        const res = await fetch("/api/storage/upload", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();
        // Use R2 public URL if configured, otherwise fallback to compressed Data URL
        if (data.url && !data.url.includes("vault.identityos.dev")) {
          finalImageUrl = data.url;
          setValue("image", finalImageUrl, { shouldValidate: true, shouldDirty: true });
        }
      } catch (uploadErr) {
        console.warn("Storage upload failed, falling back to local compressed image data", uploadErr);
      }

      // 3. Auto-save profile so DB is updated with new image immediately
      const currentValues = getValues();
      await updateProfile({
        ...currentValues,
        image: finalImageUrl,
      });
      router.refresh();
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 3000);
    } catch (err) {
      console.error("Failed to update profile photo", err);
    } finally {
      setIsUploadingImage(false);
      e.target.value = "";
    }
  };

  const copyPublicLink = () => {
    const cleanHandle = (handle || "identity").replace(/^@+/, "");
    const link = `${window.location.origin}/${cleanHandle}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const submit = async (values: ProfileValues) => {
    setStatus("idle");
    try {
      await updateProfile(values);
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("identityos:passport-updated"));
      }
      router.refresh();
      setStatus("saved");
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(submit)} noValidate>
      {/* ── Studio Hero Header ── */}
      <div className="relative overflow-hidden rounded-3xl border border-border/80 bg-card p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 relative z-10">
          <div className="flex items-center gap-4">
            {/* Avatar Circle with Hover Overlay */}
            <div
              onClick={() => fileInputRef.current?.click()}
              className="relative group size-20 shrink-0 rounded-full overflow-hidden border-2 border-emerald-500/40 shadow-md cursor-pointer"
            >
              <Avatar src={image} alt={name} className="size-20 text-2xl font-bold" />
              <div className="absolute inset-0 bg-black/50 backdrop-blur-xs flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white">
                <Camera className="size-5 mb-0.5" />
                <span className="text-[9px] font-bold">Change</span>
              </div>
              {isUploadingImage && (
                <div className="absolute inset-0 bg-background/80 backdrop-blur-xs flex items-center justify-center">
                  <LoaderCircle className="size-6 animate-spin text-emerald-500" />
                </div>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-extrabold text-foreground tracking-tight">{name}</h2>
                <span title="Verified Identity" className="inline-flex items-center shrink-0">
                  <svg className="size-5.5" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.5 12.5c0-1.58-.8-2.97-2-3.79.44-1.55.08-3.25-1.02-4.35-1.1-1.1-2.8-1.46-4.35-1.02C14.31 2.14 12.92 1.34 11.34 1.34s-2.97.8-3.79 2c-1.55-.44-3.25-.08-4.35 1.02-1.1 1.1-1.46 2.8-1.02 4.35-1.2.82-2 2.21-2 3.79s.8 2.97 2 3.79c-.44 1.55-.08 3.25 1.02 4.35 1.1 1.1 2.8 1.46 4.35 1.02.82 1.2 2.21 2 3.79 2s2.97-.8 3.79-2c1.55.44 3.25.08 4.35-1.02 1.1-1.1 1.46-2.8 1.02-4.35 1.2-.82 2-2.21 2-3.79z"
                      className="fill-emerald-500 dark:fill-emerald-400"
                    />
                    <path
                      d="M9.75 16.5L5.5 12.25L6.91 10.84L9.75 13.67L17.09 6.33L18.5 7.75L9.75 16.5Z"
                      fill="white"
                    />
                  </svg>
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-mono">@{handle ? handle.replace(/^@+/, "") : "handle"}</p>
              <p className="text-xs text-muted-foreground/80 line-clamp-1">{headline}</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageFileChange}
              accept="image/png,image/jpeg,image/webp,image/gif"
              className="hidden"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={isSyncingGithub}
              onClick={() => {
                const username = prompt("Enter your GitHub username or URL (e.g. torvalds, shadcn):", getValues("github") || handle);
                if (username) handleSyncGithub(username);
              }}
              className="h-8.5 text-xs gap-1.5 font-bold rounded-full border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
            >
              {isSyncingGithub ? <LoaderCircle className="size-3.5 animate-spin" /> : <Github className="size-3.5" />}
              {isSyncingGithub ? "Syncing..." : "Auto-Import GitHub"}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={copyPublicLink}
              className="h-8.5 text-xs gap-1.5 font-bold rounded-full cursor-pointer"
            >
              {copiedLink ? <Check className="size-3.5 text-emerald-500" /> : <Copy className="size-3.5" />}
              {copiedLink ? "Link Copied!" : "Copy Public Link"}
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={isUploadingImage}
              onClick={() => fileInputRef.current?.click()}
              className="h-8.5 text-xs gap-1.5 font-bold rounded-full cursor-pointer"
            >
              <Upload className="size-3.5 text-emerald-600 dark:text-emerald-400" />
              Upload Photo
            </Button>
          </div>
        </div>
      </div>

      {/* ── Studio Split Workspace (Left 7 Cols Form Studio + Right 5 Cols Live Passport Preview) ── */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Left Column: Tabbed Form Studio */}
        <div className="col-span-12 lg:col-span-7 space-y-4">
          {/* Profile Setup & Completion Score Card Widget (Humanized & Natural Modern Design) */}
          <ProfileStrengthCard
            score={completionScore}
            imageValid={imageValid}
            headlineValid={headlineValid}
            bioValid={bioValid}
            linksValid={linksValid}
            onActionClick={(tab, triggerFile) => {
              setActiveTab(tab);
              if (triggerFile) {
                fileInputRef.current?.click();
              }
            }}
          />

          {/* Tab Navigation Pill Bar */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/50 border border-border/60 overflow-x-auto no-scrollbar max-w-full">
            <button
              type="button"
              onClick={() => setActiveTab("personal")}
              className={`flex-1 shrink-0 sm:shrink min-w-[125px] flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "personal"
                  ? "bg-card text-foreground shadow-xs border border-border/80 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="size-3.5" />
              Personal Info
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("professional")}
              className={`flex-1 shrink-0 sm:shrink min-w-[135px] flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "professional"
                  ? "bg-card text-foreground shadow-xs border border-border/80 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="size-3.5" />
              Professional &amp; Bio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("links")}
              className={`flex-1 shrink-0 sm:shrink min-w-[125px] flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "links"
                  ? "bg-card text-foreground shadow-xs border border-border/80 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="size-3.5" />
              Links &amp; Social
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("security")}
              className={`flex-1 shrink-0 sm:shrink min-w-[135px] flex items-center justify-center gap-1.5 h-9 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                activeTab === "security"
                  ? "bg-card text-foreground shadow-xs border border-border/80 font-bold"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Lock className="size-3.5 text-amber-500" />
              Security &amp; Password
            </button>
          </div>

          {/* Tab 1: Personal Identity */}
          {activeTab === "personal" && (
            <Card className="rounded-3xl border-border/80 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-extrabold flex items-center gap-2">
                  <User className="size-4 text-emerald-600 dark:text-emerald-400" />
                  Personal Information
                </CardTitle>
                <CardDescription className="text-xs">
                  Your core identity attributes that define your digital presence.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Field label="Full name" error={errors.name?.message}>
                  <Input placeholder="Your official name" autoComplete="name" {...register("name")} />
                </Field>
                <Field label="Email address" error={errors.email?.message}>
                  <Input placeholder="your.email@example.com" type="email" autoComplete="email" {...register("email")} />
                </Field>
                <Field label="Identity handle" error={errors.handle?.message}>
                  <Input prefix="@" placeholder="handle" {...register("handle")} />
                </Field>
                <Field label="Phone number" error={errors.phone?.message}>
                  <Input placeholder="+880 1700-000000" type="tel" autoComplete="tel" {...register("phone")} />
                </Field>

                <div className="col-span-full space-y-3 pt-3 border-t border-border/60">
                  <div className="flex items-center gap-2 text-xs font-extrabold text-foreground">
                    <MapPin className="size-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Registered Address Details (Structured)</span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-foreground">Street Address Line 1</label>
                      <Input
                        placeholder="House #12, Road #4, Sector #7"
                        value={addressParts.street1}
                        onChange={(e) => handleAddressPartChange("street1", e.target.value)}
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-foreground flex items-center justify-between">
                        <span>Street Address Line 2</span>
                        <span className="text-[10px] text-muted-foreground font-normal">(Optional)</span>
                      </label>
                      <Input
                        placeholder="Apt, Suite, Unit, Building, Floor, etc."
                        value={addressParts.street2}
                        onChange={(e) => handleAddressPartChange("street2", e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-foreground">City</label>
                      <Input
                        placeholder="Dhaka"
                        value={addressParts.city}
                        onChange={(e) => handleAddressPartChange("city", e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-foreground">State</label>
                      <Input
                        placeholder="Dhaka"
                        value={addressParts.state}
                        onChange={(e) => handleAddressPartChange("state", e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-foreground">Postal / ZIP Code</label>
                      <Input
                        placeholder="1230"
                        value={addressParts.zip}
                        onChange={(e) => handleAddressPartChange("zip", e.target.value)}
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-foreground">Country / Region</label>
                      <Input
                        placeholder="Bangladesh"
                        value={addressParts.country}
                        onChange={(e) => handleAddressPartChange("country", e.target.value)}
                      />
                    </div>
                  </div>

                  <Field label="Full Formatted Passport Ledger Address" error={errors.location?.message}>
                    <Input
                      readOnly
                      className="bg-muted/40 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400"
                      {...register("location")}
                    />
                  </Field>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tab 2: Professional & Bio */}
          {activeTab === "professional" && (
            <Card className="rounded-3xl border-border/80 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-extrabold flex items-center gap-2">
                  <Briefcase className="size-4 text-emerald-600 dark:text-emerald-400" />
                  Professional Identity & Bio
                </CardTitle>
                <CardDescription className="text-xs">
                  Describe your expertise and professional background.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Field label="Professional headline" error={errors.headline?.message}>
                  <Input
                    placeholder="e.g. Lead Software Engineer & AI Researcher"
                    {...register("headline")}
                  />
                </Field>
                <Field label="Professional narrative / Bio" error={errors.bio?.message}>
                  <textarea
                    className="placeholder:text-muted-foreground/60 focus-visible:ring-emerald-500/30 min-h-32 w-full rounded-2xl border border-border bg-card px-3.5 py-2.5 text-sm shadow-xs transition-colors outline-none focus-visible:ring-2"
                    placeholder="A concise, credible professional summary..."
                    {...register("bio")}
                  />
                </Field>
                <Field label="Languages spoken" error={errors.languages?.message}>
                  <Input
                    placeholder="English, Bengali, Turkish"
                    {...register("languages", {
                      setValueAs: (value: string | string[]) => {
                        if (Array.isArray(value)) return value;
                        return String(value ?? "")
                          .split(",")
                          .map((item) => item.trim())
                          .filter(Boolean);
                      },
                    })}
                    defaultValue={
                      Array.isArray(initialValues.languages)
                        ? initialValues.languages.join(", ")
                        : initialValues.languages
                    }
                  />
                </Field>
              </CardContent>
            </Card>
          )}

          {/* Tab 3: Links & Privacy */}
          {activeTab === "links" && (
            <Card className="rounded-3xl border-border/80 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-extrabold flex items-center gap-2">
                  <Globe className="size-4 text-emerald-600 dark:text-emerald-400" />
                  Public Links & Vault Visibility
                </CardTitle>
                <CardDescription className="text-xs">
                  Connect external professional profiles and control public access.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-4 sm:grid-cols-2">
                <Field label="Personal Website" error={errors.website?.message}>
                  <Input type="url" placeholder="https://yourdomain.com" {...register("website")} />
                </Field>
                <Field label="LinkedIn Profile" error={errors.linkedIn?.message}>
                  <div className="flex items-center gap-2">
                    <Input type="url" placeholder="https://linkedin.com/in/username" {...register("linkedIn")} />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={isSyncingLinkedin}
                      onClick={() => handleSyncLinkedin()}
                      className="h-10 text-xs font-bold shrink-0 gap-1 rounded-xl border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                    >
                      {isSyncingLinkedin ? <LoaderCircle className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5 text-emerald-500" />}
                      Sync
                    </Button>
                  </div>
                </Field>
                {linkedinSyncMsg && (
                  <div className="sm:col-span-2 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-500/10 border border-blue-500/30 p-2.5 rounded-xl flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-blue-500" />
                    <span>{linkedinSyncMsg}</span>
                  </div>
                )}
                <Field label="GitHub Profile" error={errors.github?.message}>
                  <div className="flex items-center gap-2">
                    <Input type="url" placeholder="https://github.com/username" {...register("github")} />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={isSyncingGithub}
                      onClick={() => handleSyncGithub()}
                      className="h-10 text-xs font-bold shrink-0 gap-1 rounded-xl border-emerald-500/30 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/10 cursor-pointer"
                    >
                      {isSyncingGithub ? <LoaderCircle className="size-3.5 animate-spin" /> : <Sparkles className="size-3.5 text-emerald-500" />}
                      Sync
                    </Button>
                  </div>
                </Field>
                {githubSyncMsg && (
                  <div className="sm:col-span-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 p-2.5 rounded-xl flex items-center gap-2">
                    <Check className="size-4 shrink-0 text-emerald-500" />
                    <span>{githubSyncMsg}</span>
                  </div>
                )}
                <div className="sm:col-span-2">
                  <label className="flex items-center gap-3.5 rounded-2xl border border-border bg-muted/20 p-4 text-sm cursor-pointer hover:bg-muted/40 transition-colors">
                    <input
                      type="checkbox"
                      className="accent-emerald-600 size-4.5 rounded-md cursor-pointer"
                      {...register("isPublic")}
                    />
                    <div className="space-y-0.5">
                      <span className="block font-bold text-foreground">Publish Public Identity Ledger</span>
                      <span className="text-muted-foreground text-xs block leading-relaxed">
                        Allow public verification of your verified credentials at your public URL <code className="text-emerald-700 dark:text-emerald-400 font-bold">/@{handle}</code>.
                      </span>
                    </div>
                  </label>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Tab 4: Security & Password */}
          {activeTab === "security" && (
            <Card className="rounded-3xl border-border/80 shadow-sm">
              <CardHeader className="pb-4">
                <CardTitle className="text-base font-extrabold flex items-center gap-2">
                  <Lock className="size-4 text-amber-500" />
                  Account Security &amp; Credentials
                </CardTitle>
                <CardDescription className="text-xs">
                  Manage your account authentication, login email address, and security password.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Account Email Address Section */}
                <div className="p-4 rounded-2xl bg-muted/40 border border-border/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Mail className="size-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-xs font-bold text-foreground">Registered Login Email</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      Verified Account
                    </span>
                  </div>
                  <Field label="Login &amp; Notification Email" error={errors.email?.message}>
                    <Input placeholder="your.email@example.com" type="email" autoComplete="email" {...register("email")} />
                  </Field>
                  <p className="text-[10px] text-muted-foreground">
                    Updating this email address will change your primary login email across all IdentityOS services.
                  </p>
                </div>

                {/* Password Change Block */}
                <div className="p-4 rounded-2xl bg-card border border-border/80 space-y-4">
                  <div className="flex items-center gap-2">
                    <Key className="size-4 text-amber-500" />
                    <span className="text-xs font-extrabold text-foreground">Change Password</span>
                  </div>

                  {passwordStatus.success && (
                    <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-emerald-500" />
                      <span>{passwordStatus.success}</span>
                    </div>
                  )}

                  {passwordStatus.error && (
                    <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-700 dark:text-rose-300 text-xs font-bold flex items-center gap-2">
                      <AlertCircle className="size-4 text-rose-500" />
                      <span>{passwordStatus.error}</span>
                    </div>
                  )}

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-foreground">New Password</label>
                      <Input
                        type="password"
                        placeholder="At least 6 characters"
                        value={passwordData.newPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                        required
                      />
                    </div>

                    <div className="sm:col-span-2 space-y-1">
                      <label className="text-xs font-bold text-foreground">Confirm New Password</label>
                      <Input
                        type="password"
                        placeholder="Re-type new password"
                        value={passwordData.confirmPassword}
                        onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <Button
                    type="button"
                    onClick={handlePasswordChangeSubmit}
                    disabled={passwordStatus.submitting}
                    className="w-full sm:w-auto h-9 text-xs font-bold rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5 cursor-pointer"
                  >
                    {passwordStatus.submitting ? (
                      <LoaderCircle className="size-3.5 animate-spin" />
                    ) : (
                      <Lock className="size-3.5" />
                    )}
                    <span>{passwordStatus.submitting ? "Updating Password..." : "Update Password"}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column: Live Real-time Digital Passport Card Preview */}
        <div className="col-span-12 lg:col-span-5 space-y-3 sticky top-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-emerald-600" />
              <span className="text-xs font-extrabold text-foreground tracking-tight">Live Card Preview</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Real-time Preview
            </span>
          </div>

          {/* Live Updating Passport Card */}
          <div className="w-[360px] sm:w-[380px] mx-auto rounded-3xl overflow-hidden">
            <DigitalIdentityPassport
              name={name}
              avatarUrl={image || undefined}
              handle={handle}
              headline={headline}
              location={location}
              phone={phone}
              githubUrl={github || undefined}
              linkedInUrl={linkedIn || undefined}
              academicDegree="M.SC COMPUTER SCIENCE"
              trustIndex={98}
              verifiedCount={14}
              verificationToken="IDV-99482757933"
            />
          </div>
        </div>
      </div>

      {/* ── Sticky Bottom Action Bar ── */}
      <div className="sticky bottom-4 z-40 bg-card/90 backdrop-blur-md border border-border/80 p-3.5 rounded-2xl shadow-xl flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-emerald-500" />
          <p className="text-xs text-muted-foreground font-medium">
            {status === "saved" ? (
              <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ Profile updated and saved to identity ledger.</span>
            ) : status === "error" ? (
              <span className="text-destructive font-bold">Unable to save. Please check fields.</span>
            ) : (
              <span>Your profile edits update your live public identity instantly.</span>
            )}
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-9.5 rounded-full px-5 font-bold text-xs bg-emerald-700 hover:bg-emerald-800 text-white shadow-md border-0 cursor-pointer gap-1.5"
        >
          {isSubmitting ? (
            <LoaderCircle className="size-3.5 animate-spin" />
          ) : status === "saved" ? (
            <Check className="size-3.5" />
          ) : (
            <Save className="size-3.5" />
          )}
          <span>{isSubmitting ? "Saving..." : status === "saved" ? "Saved!" : "Save Changes"}</span>
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="space-y-1.5 block">
      <span className="text-xs font-bold text-foreground">{label}</span>
      {children}
      {error ? <span className="text-destructive block text-xs font-semibold mt-1">{error}</span> : null}
    </label>
  );
}
