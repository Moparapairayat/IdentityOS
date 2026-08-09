export interface OrganizationCategoryItem {
  id: string;
  label: string;
  isBuiltIn?: boolean;
  description?: string;
  colorClass?: string;
}

export const BUILTIN_ORGANIZATION_CATEGORIES: OrganizationCategoryItem[] = [
  { id: "UNIVERSITY_COLLEGE", label: "University & College", isBuiltIn: true, colorClass: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/40 dark:text-blue-400 dark:border-blue-800" },
  { id: "COMPANY_EMPLOYER", label: "Company & Employer", isBuiltIn: true, colorClass: "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-400 dark:border-emerald-800" },
  { id: "ONLINE_PLATFORM", label: "Online Platform", isBuiltIn: true, colorClass: "bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/40 dark:text-purple-400 dark:border-purple-800" },
  { id: "CERTIFICATION_BODY", label: "Certification Body", isBuiltIn: true, colorClass: "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/40 dark:text-amber-400 dark:border-amber-800" },
  { id: "RESEARCH_INSTITUTE", label: "Research Institute & Lab", isBuiltIn: true, colorClass: "bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/40 dark:text-indigo-400 dark:border-indigo-800" },
  { id: "GOVERNMENT_BODY", label: "Government Authority", isBuiltIn: true, colorClass: "bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/40 dark:text-teal-400 dark:border-teal-800" },
  { id: "OTHER", label: "Other Organization", isBuiltIn: true, colorClass: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700" },
];

const STORAGE_KEY = "identity_os_custom_org_categories";

export function getCustomCategories(): OrganizationCategoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to load custom categories", err);
    return [];
  }
}

export function getAllCategories(): OrganizationCategoryItem[] {
  const custom = getCustomCategories();
  return [...BUILTIN_ORGANIZATION_CATEGORIES, ...custom];
}

export function saveCustomCategories(categories: OrganizationCategoryItem[]) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(categories));
  } catch (err) {
    console.error("Failed to save custom categories", err);
  }
}

export function addCustomCategory(label: string, description?: string): OrganizationCategoryItem {
  const custom = getCustomCategories();
  const id = `CUSTOM_${Date.now()}_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
  const newItem: OrganizationCategoryItem = {
    id,
    label: label.trim(),
    description: description?.trim() || undefined,
    isBuiltIn: false,
    colorClass: "bg-pink-50 text-pink-700 border-pink-200 dark:bg-pink-950/40 dark:text-pink-400 dark:border-pink-800",
  };
  const updated = [...custom, newItem];
  saveCustomCategories(updated);
  return newItem;
}

export function updateCustomCategory(id: string, label: string, description?: string): OrganizationCategoryItem | null {
  const custom = getCustomCategories();
  const idx = custom.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  custom[idx] = {
    ...custom[idx],
    label: label.trim(),
    description: description?.trim() || undefined,
  };
  saveCustomCategories(custom);
  return custom[idx];
}

export function deleteCustomCategory(id: string): boolean {
  const custom = getCustomCategories();
  const filtered = custom.filter((c) => c.id !== id);
  saveCustomCategories(filtered);
  return filtered.length < custom.length;
}
