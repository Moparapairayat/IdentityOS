"use client";

import { useState } from "react";
import { Users, Plus, Mail, Phone, Building, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Select } from "@/components/ui/select";
import { createReferenceAction } from "@/features/career/actions/career-actions";

interface ReferenceItem {
  id: string;
  name: string;
  title: string;
  organization: string;
  email?: string | null;
  phone?: string | null;
  relationship: string;
  referenceType: string;
}

interface CareerReferenceManagerProps {
  references: ReferenceItem[];
  onRefresh: () => void;
  onDelete: (id: string) => void;
}

const refTypeOptions = [
  { value: "PROFESSIONAL", label: "Professional Referee" },
  { value: "ACADEMIC", label: "Academic Professor / Advisor" },
  { value: "RESEARCH", label: "Research Supervisor" },
  { value: "CUSTOM", label: "Custom Reference" },
];

export function CareerReferenceManager({
  references,
  onRefresh,
  onDelete,
}: CareerReferenceManagerProps) {
  const [isAdding, setIsAdding] = useState(false);
  const [name, setName] = useState("");
  const [title, setTitle] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [relationship, setRelationship] = useState("");
  const [referenceType, setReferenceType] = useState<any>("PROFESSIONAL");

  const handleSaveReference = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await createReferenceAction({
        name,
        title,
        organization,
        email: email || undefined,
        phone: phone || undefined,
        relationship,
        referenceType,
        isArchived: false,
      });
      setIsAdding(false);
      onRefresh();
    } catch (err) {
      console.error("Failed to save reference", err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div>
          <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
            <Users className="size-5 text-primary" />
            Verified Career Reference Manager
          </h3>
          <p className="text-xs text-muted-foreground">
            Academic advisors, research supervisors, engineering managers, and professional referees
          </p>
        </div>
        <Button onClick={() => setIsAdding(true)} size="sm" className="gap-1.5 font-semibold">
          <Plus className="size-4" /> Add Referee
        </Button>
      </div>

      {isAdding && (
        <form onSubmit={handleSaveReference} className="rounded-2xl border border-primary/40 bg-card p-5 shadow-sm space-y-4">
          <h4 className="text-sm font-bold text-primary">Catalog Career Reference</h4>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Full Name *</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Title / Position *</label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} required className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Organization *</label>
              <Input value={organization} onChange={(e) => setOrganization(e.target.value)} required className="h-8 text-xs" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Email</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Phone</label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground mb-1 block">Reference Category</label>
              <Select value={referenceType} onChange={(e) => setReferenceType(e.target.value)} options={refTypeOptions} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground mb-1 block">Relationship Description *</label>
            <Input
              placeholder="e.g. Managed me for 2 years at Tech Corp / Academic Thesis Advisor"
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              required
              className="h-8 text-xs"
            />
          </div>

          <div className="flex items-center justify-end gap-2">
            <Button type="button" variant="outline" size="sm" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm" className="font-semibold">
              Save Reference
            </Button>
          </div>
        </form>
      )}

      {references.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
          <Users className="size-8 text-muted-foreground mb-2" />
          <h3 className="text-base font-semibold">No Career References Added</h3>
          <p className="text-xs text-muted-foreground max-w-xs mt-0.5">
            Add professional and academic referees to support job applications and academic verification.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {references.map((ref) => (
            <div key={ref.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col justify-between">
              <div>
                <Badge variant="secondary" className="text-[10px] uppercase font-bold text-primary mb-1">
                  {ref.referenceType}
                </Badge>
                <h4 className="text-base font-bold text-foreground">{ref.name}</h4>
                <p className="text-xs font-semibold text-primary">{ref.title} @ {ref.organization}</p>
                <p className="text-xs text-muted-foreground mt-1">{ref.relationship}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-2 text-xs">
                <span className="text-muted-foreground truncate">{ref.email || ref.phone || "Contact Available"}</span>
                <Button variant="ghost" size="icon" onClick={() => onDelete(ref.id)} className="size-7 text-destructive">
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
