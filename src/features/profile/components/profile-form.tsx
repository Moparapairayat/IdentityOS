"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useRef } from "react";
import { useForm } from "react-hook-form";
import {
  Camera,
  Check,
  LoaderCircle,
  Save,
  Upload,
  User,
  Briefcase,
  Globe,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { updateProfile } from "@/features/profile/actions/update-profile";
import { profileSchema, type ProfileValues } from "@/features/profile/schemas/profile-schema";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { DigitalIdentityPassport } from "@/components/ui/digital-identity-passport";

export function ProfileForm({ initialValues }: { initialValues: ProfileValues }) {
  const [activeTab, setActiveTab] = useState<"personal" | "professional" | "links">("personal");
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialValues,
  });

  // Real-time live form watchers for instant Live Passport Card rendering
  const name = watch("name") || initialValues.name || "Your Name";
  const handle = watch("handle") || initialValues.handle || "identity";
  const headline = watch("headline") || initialValues.headline || "Verified Digital Identity";
  const image = watch("image") || initialValues.image;
  const bio = watch("bio");
  const location = watch("location");
  const phone = watch("phone");
  const website = watch("website");
  const linkedIn = watch("linkedIn");
  const github = watch("github");
  const isPublic = watch("isPublic");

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

  // Identity Badge Level
  const identityLevel =
    completionScore >= 90
      ? { label: "👑 Sovereign Identity (100%)", color: "text-amber-500 bg-amber-500/10 border-amber-500/30" }
      : completionScore >= 60
      ? { label: "⚡ Silver Verified Scholar", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/30" }
      : { label: "🌱 Bronze Starter Identity", color: "text-blue-500 bg-blue-500/10 border-blue-500/30" };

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
      const currentValues = watch();
      await updateProfile({
        ...currentValues,
        image: finalImageUrl,
      });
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
    const link = `${window.location.origin}/access/${handle}`;
    navigator.clipboard.writeText(link);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const submit = async (values: ProfileValues) => {
    setStatus("idle");
    try {
      await updateProfile(values);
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
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  isPublic ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" : "bg-muted text-muted-foreground"
                }`}>
                  <span className={`size-1.5 rounded-full ${isPublic ? "bg-emerald-500" : "bg-muted-foreground"}`} />
                  {isPublic ? "Public Profile" : "Private Vault"}
                </span>
              </div>
              <p className="text-xs text-muted-foreground font-mono">@{handle}.id</p>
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
          {/* Profile Setup & Completion Score Card Widget (Modern Sleek Card) */}
          <div className="rounded-2xl bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-950 text-white p-4.5 border border-emerald-800/40 shadow-sm relative overflow-hidden group">
            {/* Subtle background ambient glow */}
            <div className="absolute -top-12 -right-12 size-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

            <div className="relative z-10 space-y-3">
              {/* Top Row: Title, Badge & Percentage */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex size-8 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <ShieldCheck className="size-4" />
                  </div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="text-sm font-bold text-white tracking-tight">Profile Strength</h3>
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/20">
                      {identityLevel.label}
                    </span>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-sm font-extrabold text-emerald-300">{completionScore}%</span>
                  {completionScore < 100 ? (
                    <span className="text-xs text-emerald-200/70 font-medium ml-1.5">
                      ({100 - completionScore}% remaining)
                    </span>
                  ) : (
                    <span className="text-xs text-emerald-300 font-semibold ml-1.5">
                      🎉 Fully Verified
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-black/40 h-2 rounded-full overflow-hidden p-0.5 border border-emerald-500/20">
                <div
                  className="bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200 h-full rounded-full transition-all duration-500 shadow-xs"
                  style={{ width: `${completionScore}%` }}
                />
              </div>

              {/* Quick Action Suggestions */}
              {completionScore < 100 && (
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-emerald-800/30">
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-200/80 mr-1">
                    <Sparkles className="size-3 text-emerald-400" />
                    <span>Suggestions:</span>
                  </div>
                  {!imageValid && (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/15 flex items-center gap-1"
                    >
                      + Add Photo <span className="text-emerald-300 text-[10px] font-bold">(+15%)</span>
                    </button>
                  )}
                  {!headlineValid && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("professional")}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/15 flex items-center gap-1"
                    >
                      + Add Headline <span className="text-emerald-300 text-[10px] font-bold">(+15%)</span>
                    </button>
                  )}
                  {!bioValid && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("professional")}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/15 flex items-center gap-1"
                    >
                      + Write Bio <span className="text-emerald-300 text-[10px] font-bold">(+15%)</span>
                    </button>
                  )}
                  {!linksValid && (
                    <button
                      type="button"
                      onClick={() => setActiveTab("links")}
                      className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/15 flex items-center gap-1"
                    >
                      + Connect Social Links <span className="text-emerald-300 text-[10px] font-bold">(+10%)</span>
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Tab Navigation Pill Bar */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl bg-muted/50 border border-border/60">
            <button
              type="button"
              onClick={() => setActiveTab("personal")}
              className={`flex-1 flex items-center justify-center gap-2 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === "personal"
                  ? "bg-card text-foreground shadow-xs border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <User className="size-3.5" />
              Personal Identity
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("professional")}
              className={`flex-1 flex items-center justify-center gap-2 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === "professional"
                  ? "bg-card text-foreground shadow-xs border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Briefcase className="size-3.5" />
              Professional & Bio
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("links")}
              className={`flex-1 flex items-center justify-center gap-2 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === "links"
                  ? "bg-card text-foreground shadow-xs border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Globe className="size-3.5" />
              Links & Privacy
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
                <Field label="Identity handle" error={errors.handle?.message}>
                  <Input prefix="@" placeholder="handle" {...register("handle")} />
                </Field>
                <Field label="Location" error={errors.location?.message}>
                  <Input placeholder="City, Country" autoComplete="address-level2" {...register("location")} />
                </Field>
                <Field label="Phone number" error={errors.phone?.message}>
                  <Input placeholder="+880 1700-000000" type="tel" autoComplete="tel" {...register("phone")} />
                </Field>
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
                  <Input type="url" placeholder="https://linkedin.com/in/username" {...register("linkedIn")} />
                </Field>
                <Field label="GitHub Profile" error={errors.github?.message}>
                  <Input type="url" placeholder="https://github.com/username" {...register("github")} />
                </Field>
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
                        Allow public verification of your verified credentials at <code className="text-emerald-700 dark:text-emerald-400 font-bold">identityos.io/access/@{handle}</code>.
                      </span>
                    </div>
                  </label>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right Column: Live Real-time Digital Passport Card Preview */}
        <div className="col-span-12 lg:col-span-5 space-y-3 sticky top-4">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              <Sparkles className="size-4 text-emerald-500 animate-pulse" />
              <span className="text-xs font-extrabold text-foreground tracking-tight">Live Passport Card Studio</span>
            </div>
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
              Real-time Preview
            </span>
          </div>

          {/* Live Updating Passport Card */}
          <div className="w-[360px] sm:w-[380px] mx-auto rounded-3xl bg-[#f4f3ee] dark:bg-[#0b1614] text-slate-900 dark:text-slate-100 shadow-xl overflow-hidden p-0.5">
            <DigitalIdentityPassport
              name={name}
              avatarUrl={image || undefined}
              handle={handle}
              headline={headline}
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
