"use client";

import { useState } from "react";
import { Briefcase, Plus, Calendar, MapPin, Trash2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { createExperienceAction } from "@/features/career/actions/career-actions";

interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  experienceType: string;
  location?: string | null;
  startDate: Date;
  endDate?: Date | null;
  isCurrent: boolean;
  description: string;
  skillsUsed: string[];
}

interface CareerExperienceManagerProps {
  experiences: ExperienceItem[];
  onRefresh: () => void;
  onDelete: (id: string) => void;
}

const expTypeOptions = [
  { value: "EMPLOYMENT", label: "Full-Time Employment" },
  { value: "INTERNSHIP", label: "Internship" },
  { value: "FREELANCE", label: "Freelance & Consulting" },
  { value: "RESEARCH_ASSISTANT", label: "Research Assistantship" },
  { value: "TEACHING_ASSISTANT", label: "Teaching Assistantship" },
  { value: "VOLUNTEER", label: "Volunteer Experience" },
  { value: "LEADERSHIP", label: "Leadership & Management" },
];

export function CareerExperienceManager({
  experiences,
  onRefresh,
  onDelete,
}: CareerExperienceManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [experienceType, setExperienceType] = useState<any>("EMPLOYMENT");
  const [location, setLocation] = useState("");
  const [startDate, setStartDate] = useState("2024-01-01");
  const [endDate, setEndDate] = useState("");
  const [isCurrent, setIsCurrent] = useState(true);
  const [description, setDescription] = useState("");

  const handleSaveExperience = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createExperienceAction({
        company,
        role,
        experienceType,
        location: location || undefined,
        startDate: new Date(startDate),
        endDate: isCurrent ? undefined : endDate ? new Date(endDate) : undefined,
        isCurrent,
        description,
        highlights: [],
        skillsUsed: [],
        projectsLinked: [],
        isArchived: false,
      });
      setIsAdding(false);
      onRefresh();
    } catch (err) {
      console.error("Failed to add experience", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Briefcase className="size-5 text-primary" />
            Career History & Employment Manager
          </h3>
          <p className="text-xs text-muted-foreground">
            Manage employment history, internships, research assistantships, and leadership roles
          </p>
        </div>
        <Button onClick={() => setIsAdding(true)} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Add Experience
        </Button>
      </div>

      {isAdding && (
        <form onSubmit={handleSaveExperience} className="rounded-2xl border border-primary/40 bg-card p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-primary">Catalog Experience Item</h4>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Company / Org *</label>
              <Input value={company} onChange={(e) => setCompany(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Role / Title *</label>
              <Input value={role} onChange={(e) => setRole(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Experience Type</label>
              <Select value={experienceType} onChange={(e) => setExperienceType(e.target.value)} options={expTypeOptions} />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Location</label>
              <Input value={location} onChange={(e) => setLocation(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Start Date</label>
              <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">End Date</label>
              <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} disabled={isCurrent} className="h-8 text-xs" />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Key Responsibilities & Achievements *</label>
            <textarea
              rows={3}
              className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" className="font-semibold">
              Save Experience
            </Button>
          </div>
        </form>
      )}

      {experiences.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
          <Briefcase className="size-8 text-muted-foreground mb-2" />
          <h3 className="text-base font-semibold">No Career Experiences Added</h3>
          <p className="text-xs text-muted-foreground max-w-xs mt-0.5">
            Add full-time roles, internships, and research assistantships to populate your automated resume generator.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {experiences.map((exp) => (
            <div key={exp.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary">
                    {exp.experienceType.replace(/_/g, " ")}
                  </Badge>
                  {exp.isCurrent && (
                    <Badge variant="default" className="bg-emerald-600 text-white text-[9px] font-bold">
                      Current Role
                    </Badge>
                  )}
                </div>
                <h4 className="text-base font-bold text-foreground">{exp.role} — <span className="text-primary">{exp.company}</span></h4>
                <p className="text-xs text-muted-foreground mt-1">{exp.description}</p>
              </div>

              <Button variant="ghost" size="icon" onClick={() => onDelete(exp.id)} className="size-8 text-destructive shrink-0">
                <Trash2 className="size-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
