"use client";

import { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Tag, Check, Sparkles } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  OrganizationCategoryItem,
  BUILTIN_ORGANIZATION_CATEGORIES,
} from "../services/organization-category-service";
import {
  getCustomCategoriesAction,
  createCustomCategoryAction,
  updateCustomCategoryAction,
  deleteCustomCategoryAction,
} from "../actions/organization-actions";

interface OrganizationCategoryManagerDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onCategoriesUpdated?: () => void;
}

export function OrganizationCategoryManagerDialog({
  isOpen,
  onClose,
  onCategoriesUpdated,
}: OrganizationCategoryManagerDialogProps) {
  const [categories, setCategories] = useState<OrganizationCategoryItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [label, setLabel] = useState("");
  const [description, setDescription] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const loadCategories = async () => {
    try {
      setIsLoading(true);
      const dbCategories = await getCustomCategoriesAction();
      const customItems: OrganizationCategoryItem[] = (dbCategories || []).map((cat: any) => ({
        id: cat.id,
        label: cat.label,
        description: cat.description || undefined,
        isBuiltIn: false,
        colorClass: cat.colorClass || "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-800",
      }));
      setCategories([...BUILTIN_ORGANIZATION_CATEGORIES, ...customItems]);
    } catch (err) {
      console.error("Failed to load categories from DB", err);
      setCategories(BUILTIN_ORGANIZATION_CATEGORIES);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadCategories();
      resetForm();
    }
  }, [isOpen]);

  const resetForm = () => {
    setIsEditing(false);
    setEditingId(null);
    setLabel("");
    setDescription("");
    setErrorMsg(null);
  };

  const handleSave = async () => {
    if (!label.trim()) {
      setErrorMsg("Category name is required.");
      return;
    }

    try {
      if (isEditing && editingId) {
        await updateCustomCategoryAction(editingId, label, description);
      } else {
        await createCustomCategoryAction(label, description);
      }

      resetForm();
      await loadCategories();
      if (onCategoriesUpdated) onCategoriesUpdated();
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to save category in database.");
    }
  };

  const handleEdit = (cat: OrganizationCategoryItem) => {
    if (cat.isBuiltIn) return;
    setIsEditing(true);
    setEditingId(cat.id);
    setLabel(cat.label);
    setDescription(cat.description || "");
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this custom category?")) {
      try {
        await deleteCustomCategoryAction(id);
        await loadCategories();
        if (onCategoriesUpdated) onCategoriesUpdated();
      } catch (err: any) {
        setErrorMsg(err.message || "Failed to delete category.");
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl rounded-2xl p-6">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold flex items-center gap-2">
            <Tag className="size-5 text-primary" />
            Category Management System
          </DialogTitle>
        </DialogHeader>

        {errorMsg && (
          <div className="p-3 text-xs font-semibold text-destructive bg-destructive/10 rounded-xl border border-destructive/20">
            {errorMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 py-2">
          {/* LEFT: Existing Categories List */}
          <div className="md:col-span-7 space-y-3">
            <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Active Categories ({categories.length})
            </h3>
            <div className="max-h-[340px] overflow-y-auto space-y-2 pr-1">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="p-3 rounded-xl border border-border/80 bg-card flex items-center justify-between gap-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${cat.colorClass}`}>
                        {cat.label}
                      </span>
                      {cat.isBuiltIn && (
                        <span className="text-[10px] font-semibold text-muted-foreground bg-muted px-1.5 py-0.5 rounded">
                          System Default
                        </span>
                      )}
                    </div>
                    {cat.description && (
                      <p className="text-[11px] text-muted-foreground mt-1 truncate">{cat.description}</p>
                    )}
                  </div>

                  {!cat.isBuiltIn && (
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-primary"
                        onClick={() => handleEdit(cat)}
                      >
                        <Edit2 className="size-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="size-7 rounded-lg hover:text-destructive"
                        onClick={() => handleDelete(cat.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Add/Edit Category Form */}
          <div className="md:col-span-5 space-y-4 border-l border-border/60 pl-4">
            <div className="flex items-center justify-between border-b border-border/60 pb-2">
              <h3 className="text-xs font-bold flex items-center gap-1.5">
                {isEditing ? <Edit2 className="size-3.5 text-primary" /> : <Plus className="size-3.5 text-primary" />}
                {isEditing ? "Edit Category" : "Add Custom Category"}
              </h3>
              {isEditing && (
                <Button size="sm" variant="ghost" className="h-6 text-[10px]" onClick={resetForm}>
                  Cancel Edit
                </Button>
              )}
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Category Name *
                </label>
                <Input
                  placeholder="e.g. Research Institute & Labs"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-foreground mb-1 block">
                  Description (Optional)
                </label>
                <textarea
                  rows={3}
                  placeholder="Short summary for this category..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background p-2.5 text-xs focus:ring-1 focus:ring-primary"
                />
              </div>

              <Button onClick={handleSave} className="w-full font-bold text-xs gap-1.5">
                <Check className="size-4" />
                {isEditing ? "Update Category" : "Save Category"}
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
