"use client";

import { useState } from "react";
import { Award, Briefcase, GraduationCap, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export interface PassportFormData {
  headline: string;
  institution: string;
  degree: string;
}

export function StepPassportConfig({
  initialData,
  onNext,
  onBack,
}: {
  initialData: PassportFormData;
  onNext: (data: PassportFormData) => void;
  onBack: () => void;
}) {
  const [formData, setFormData] = useState<PassportFormData>(initialData);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 animate-in fade-in-50 duration-200">
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center size-10 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shadow-inner">
          <Award className="size-5" />
        </div>
        <h2 className="text-lg font-black text-foreground tracking-tight">Customize Your Identity Passport</h2>
        <p className="text-[11px] text-muted-foreground max-w-xs mx-auto leading-tight">
          Add your primary title and degree so your verified identity card is ready from day one.
        </p>
      </div>

      <div className="space-y-2.5">
        {/* Professional Headline */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
            <Briefcase className="size-3 text-emerald-500" /> Professional Title or Headline
          </label>
          <Input
            type="text"
            placeholder="e.g. Software Engineer & AI Researcher"
            value={formData.headline}
            onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
            className="h-9 rounded-lg text-xs"
          />
        </div>

        {/* Primary Institution / University */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
            <Building2 className="size-3 text-emerald-500" /> University or Main Institution
          </label>
          <Input
            type="text"
            placeholder="e.g. Stanford University / Tech Institute"
            value={formData.institution}
            onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
            className="h-9 rounded-lg text-xs"
          />
        </div>

        {/* Primary Degree */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
            <GraduationCap className="size-3 text-emerald-500" /> Primary Academic Degree
          </label>
          <Input
            type="text"
            placeholder="e.g. M.Sc in Computer Science"
            value={formData.degree}
            onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
            className="h-9 rounded-lg text-xs"
          />
          <p className="text-[9px] text-muted-foreground">You can add more degrees, transcripts, and certificates anytime from your dashboard.</p>
        </div>
      </div>

      <div className="pt-1 flex items-center justify-between gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onBack}
          className="rounded-full text-xs h-9.5 border-border/80 px-4"
        >
          ← Back
        </Button>

        <Button
          type="submit"
          className="rounded-full text-xs font-extrabold h-9.5 px-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-md shadow-emerald-500/20"
        >
          Continue to AI Setup →
        </Button>
      </div>
    </form>
  );
}
