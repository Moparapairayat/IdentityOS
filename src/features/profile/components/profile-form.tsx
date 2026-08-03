"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle, Save } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { updateProfile } from "@/features/profile/actions/update-profile";
import {
  profileSchema,
  type ProfileValues,
} from "@/features/profile/schemas/profile-schema";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export function ProfileForm({ initialValues }: { initialValues: ProfileValues }) {
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ProfileValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: initialValues,
  });
  const name = watch("name");
  const image = watch("image");
  const submit = async (values: ProfileValues) => {
    setStatus("idle");
    try {
      await updateProfile(values);
      setStatus("saved");
    } catch {
      setStatus("error");
    }
  };
  return (
    <form className="space-y-5" onSubmit={handleSubmit(submit)} noValidate>
      <Card>
        <CardHeader>
          <CardTitle>Personal information</CardTitle>
          <CardDescription>
            The essential details that identify your private workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-4 sm:col-span-2">
            <Avatar src={image} alt={name} className="size-14 text-base" />
            <div className="min-w-0 flex-1">
              <Field label="Profile photo URL" error={errors.image?.message}>
                <Input type="url" placeholder="https://..." {...register("image")} />
              </Field>
            </div>
          </div>
          <Field label="Full name" error={errors.name?.message}>
            <Input autoComplete="name" {...register("name")} />
          </Field>
          <Field label="Identity handle" error={errors.handle?.message}>
            <Input prefix="@" {...register("handle")} />
          </Field>
          <Field label="Location" error={errors.location?.message}>
            <Input autoComplete="address-level2" {...register("location")} />
          </Field>
          <Field label="Phone" error={errors.phone?.message}>
            <Input type="tel" autoComplete="tel" {...register("phone")} />
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Professional identity</CardTitle>
          <CardDescription>
            Describe your work in a clear, credible voice.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <Field label="Professional summary" error={errors.headline?.message}>
            <Input
              placeholder="Your role or area of expertise"
              {...register("headline")}
            />
          </Field>
          <Field label="Bio" error={errors.bio?.message}>
            <textarea
              className="placeholder:text-muted-foreground focus-visible:ring-ring min-h-32 w-full rounded-lg border bg-transparent px-3 py-2 text-sm shadow-sm transition-colors outline-none focus-visible:ring-2"
              placeholder="A concise professional narrative..."
              {...register("bio")}
            />
          </Field>
          <Field label="Languages" error={errors.languages?.message}>
            <Input
              placeholder="English, Turkish"
              {...register("languages", {
                setValueAs: (value: string | string[]) => {
                  // value arrives as string[] on initial hydration (from defaultValues)
                  // and as a plain string after user types — coerce to string first
                  if (Array.isArray(value)) return value;
                  return String(value ?? "")
                    .split(",")
                    .map((item) => item.trim())
                    .filter(Boolean);
                },
              })}
              // Display the array as a comma-separated string for editing
              defaultValue={
                Array.isArray(initialValues.languages)
                  ? initialValues.languages.join(", ")
                  : initialValues.languages
              }
            />
          </Field>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>Links and visibility</CardTitle>
          <CardDescription>
            Connect public context while retaining full control over visibility.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-5 sm:grid-cols-2">
          <Field label="Website" error={errors.website?.message}>
            <Input type="url" placeholder="https://" {...register("website")} />
          </Field>
          <Field label="LinkedIn" error={errors.linkedIn?.message}>
            <Input
              type="url"
              placeholder="https://linkedin.com/in/..."
              {...register("linkedIn")}
            />
          </Field>
          <Field label="GitHub" error={errors.github?.message}>
            <Input
              type="url"
              placeholder="https://github.com/..."
              {...register("github")}
            />
          </Field>
          <label className="flex items-center gap-3 rounded-lg border p-3 text-sm">
            <input
              type="checkbox"
              className="accent-primary size-4"
              {...register("isPublic")}
            />
            <span>
              <span className="block font-medium">Public profile</span>
              <span className="text-muted-foreground mt-0.5 block text-xs leading-5">
                Allow your approved profile information to be published.
              </span>
            </span>
          </label>
        </CardContent>
      </Card>
      <div className="bg-background/95 sticky bottom-4 flex items-center justify-between rounded-xl border p-3 shadow-lg backdrop-blur">
        <p
          role="status"
          className={
            status === "error"
              ? "text-destructive text-sm"
              : "text-muted-foreground text-sm"
          }
        >
          {status === "saved"
            ? "Profile saved."
            : status === "error"
              ? "Unable to save. Please try again."
              : "Changes are saved only when you confirm."}
        </p>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : status === "saved" ? (
            <Check className="size-4" />
          ) : (
            <Save className="size-4" />
          )}
          Save changes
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
    <label className="space-y-2">
      <span className="text-sm font-medium">{label}</span>
      {children}
      {error ? <span className="text-destructive block text-sm">{error}</span> : null}
    </label>
  );
}
