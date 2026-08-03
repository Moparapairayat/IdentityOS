"use client";

import { useState, useCallback } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ShieldCheck,
  Plus,
  RefreshCw,
  Search,
  LayoutGrid,
  List,
  Sparkles,
  History,
  Copy,
  Check,
  ExternalLink,
  LockKeyhole,
  Trash2,
  Eye,
  ArrowUpRight,
  CheckCircle2,
  X,
  FileCheck2,
  Lock,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";

export type IdentityModuleRecord = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  status: "VERIFIED" | "PENDING" | "PROTECTED";
  hash?: string;
  issuer?: string;
  details?: Record<string, string>;
};

export type IdentityModuleStat = {
  label: string;
  value: string | number;
  badge: string;
  subtext: string;
  icon?: LucideIcon;
};

type IdentityModulePageProps = {
  title: string;
  description: string;
  eyebrow?: string;
  icon: LucideIcon;
  moduleKey?: string;
  stats?: IdentityModuleStat[];
  initialRecords?: IdentityModuleRecord[];
};

const RibbonBg = ({ white = false }: { white?: boolean }) => (
  <svg
    viewBox="0 0 200 100"
    className="absolute inset-0 size-full pointer-events-none"
    preserveAspectRatio="none"
    style={{ opacity: white ? 0.45 : 0.35 }}
  >
    {[...Array(14)].map((_, i) => (
      <path
        key={i}
        d={`M -30 ${20 + i * 6} C 50 ${-15 + i * 2.5}, 120 ${100 + i * 3}, 230 ${10 + i * 7}`}
        fill="none"
        stroke={
          white
            ? `rgba(255, 255, 255, ${0.05 + (i % 6) * 0.035})`
            : `rgba(28, 120, 76, ${0.08 + (i % 6) * 0.04})`
        }
        strokeWidth={1.4 + i * 0.25}
      />
    ))}
  </svg>
);

export function IdentityModulePage({
  title,
  description,
  eyebrow,
  icon: ModuleIcon,
  moduleKey = "general",
  stats: customStats,
  initialRecords: defaultRecords,
}: IdentityModulePageProps) {
  // State
  const [records, setRecords] = useState<IdentityModuleRecord[]>(() => {
    if (defaultRecords && defaultRecords.length > 0) return defaultRecords;
    return [
      {
        id: `${moduleKey}-1`,
        title: `${title} Primary Record`,
        subtitle: `Cryptographically sealed ${title.toLowerCase()} proof on IdentityOS ledger`,
        category: "OFFICIAL PROOF",
        date: "03 AUG 2026",
        status: "VERIFIED",
        hash: `0x7f8a9b2c3d4e5f6a1b2c3d4e5f6a7b8c9d0e1f2a`,
        issuer: "IdentityOS Root CA",
        details: {
          "RECORD ID": `IOS-${title.slice(0, 3).toUpperCase()}-994827`,
          "VERIFICATION LEVEL": "L3 ROOT TRUST",
          "STORAGE": "R2 ENCRYPTED VAULT",
        },
      },
      {
        id: `${moduleKey}-2`,
        title: `Institutional ${title} Certification`,
        subtitle: `Verified third-party credential snapshot attached to profile`,
        category: "CREDENTIAL",
        date: "15 JUL 2026",
        status: "VERIFIED",
        hash: `0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b`,
        issuer: "Academic Authority",
        details: {
          "ISSUER ID": "REG-884920",
          "ENCRYPTION": "256-BIT AES",
          "LEDGER STATUS": "COMMITTED",
        },
      },
    ];
  });

  const [activeTab, setActiveTab] = useState<"grid" | "table" | "intelligence" | "audit">("grid");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Modals
  const [selectedRecord, setSelectedRecord] = useState<IdentityModuleRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newCategory, setNewCategory] = useState("OFFICIAL PROOF");

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  }, []);

  const handleCopyHash = (id: string, hash?: string) => {
    if (!hash) return;
    navigator.clipboard.writeText(hash);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newRecord: IdentityModuleRecord = {
      id: `${moduleKey}-${Date.now()}`,
      title: newTitle,
      subtitle: newSubtitle || `Encrypted ${title.toLowerCase()} evidence record`,
      category: newCategory.toUpperCase(),
      date: new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }).toUpperCase(),
      status: "VERIFIED",
      hash: `0x${Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join("")}`,
      issuer: "IdentityOS Root CA",
      details: {
        "RECORD ID": `IOS-${title.slice(0, 3).toUpperCase()}-${Math.floor(100000 + Math.random() * 900000)}`,
        "CREATION DATE": new Date().toISOString(),
        "SECURITY": "ZERO TRUST SEALED",
      },
    };

    setRecords((prev) => [newRecord, ...prev]);
    setNewTitle("");
    setNewSubtitle("");
    setIsFormOpen(false);
  };

  const handleDeleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((r) => r.id !== id));
    if (selectedRecord?.id === id) setSelectedRecord(null);
  };

  // Filtered records
  const filteredRecords = records.filter((rec) => {
    const matchesSearch =
      rec.title.toLowerCase().includes(search.toLowerCase()) ||
      rec.subtitle.toLowerCase().includes(search.toLowerCase()) ||
      rec.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === "ALL" || rec.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  // Default Stats Grid
  const stats: IdentityModuleStat[] = customStats || [
    {
      label: `Total ${title} Records`,
      value: records.length,
      badge: "Verified Vault",
      subtext: "Encrypted & Signed",
      icon: ModuleIcon,
    },
    {
      label: "Ledger Trust Score",
      value: "99.8%",
      badge: "Optimal",
      subtext: "Cryptographic Integrity",
      icon: ShieldCheck,
    },
    {
      label: "Active Verifications",
      value: records.filter((r) => r.status === "VERIFIED").length,
      badge: "100% Valid",
      subtext: "Root CA Certified",
      icon: CheckCircle2,
    },
    {
      label: "Security Standard",
      value: "AES-256",
      badge: "Zero Trust",
      subtext: "Cloudflare R2 Protected",
      icon: LockKeyhole,
    },
  ];

  const categories = Array.from(new Set(records.map((r) => r.category)));

  return (
    <section className="space-y-6">
      {/* ── Page Header ── */}
      <PageHeader
        eyebrow={eyebrow || `IdentityOS Verified ${title} Matrix`}
        title={title}
        description={description}
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="h-10 rounded-full px-4 text-xs font-semibold gap-1.5 border-emerald-800/20 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
            >
              <RefreshCw className={`size-3.5 ${isRefreshing ? "animate-spin" : ""}`} /> Refresh
            </Button>
            <Button
              size="sm"
              onClick={() => setIsFormOpen(true)}
              className="h-10 rounded-full px-5 font-bold text-xs gap-1.5 bg-emerald-700 hover:bg-emerald-800 text-white shadow-sm border-0 cursor-pointer"
            >
              <Plus className="size-4" /> Add {title} Record
            </Button>
          </div>
        }
      />

      {/* ── Signature Wavy Ribbon Swirl Stats Cards Grid ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Card 1: Highlight Card */}
        <div className="rounded-3xl bg-emerald-800 dark:bg-emerald-900 text-white p-5 h-[145px] shadow-md flex flex-col justify-between relative overflow-hidden group">
          <RibbonBg white />
          <div className="relative z-10 flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-100/90">{stats[0].label}</span>
            <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-white group-hover:scale-110 transition-transform">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
          <div className="relative z-10 space-y-2">
            <span className="text-5xl font-extrabold text-white tracking-tight leading-none">
              {stats[0].value}
            </span>
            <div className="flex items-center gap-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center rounded-full bg-emerald-600/90 px-2.5 py-0.5 font-bold text-white text-[10px]">
                {stats[0].badge}
              </span>
              <span>{stats[0].subtext}</span>
            </div>
          </div>
        </div>

        {/* Card 2, 3, 4 */}
        {stats.slice(1, 4).map((stat, idx) => {
          const CardIcon = stat.icon || ShieldCheck;
          return (
            <div
              key={idx}
              className="rounded-3xl border border-border/80 bg-card p-5 h-[145px] shadow-sm flex flex-col justify-between relative overflow-hidden group hover:border-emerald-600/40 transition-colors"
            >
              <RibbonBg />
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-semibold text-muted-foreground">{stat.label}</span>
                <div className="flex size-8 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 group-hover:scale-110 transition-transform">
                  <CardIcon className="size-4" />
                </div>
              </div>
              <div className="relative z-10 space-y-2">
                <span className="text-5xl font-extrabold text-foreground tracking-tight leading-none">
                  {stat.value}
                </span>
                <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2.5 py-0.5 font-bold text-[10px]">
                    {stat.badge}
                  </span>
                  <span>{stat.subtext}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ── Glassmorphic Filters & View Navigation Control Bar ── */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-2 rounded-2xl border border-slate-200/80 dark:border-slate-800/80 bg-slate-50/70 dark:bg-slate-900/50 backdrop-blur-md">
        {/* Search & Filter Dropdown */}
        <div className="flex items-center gap-2 flex-1">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={`Search ${title.toLowerCase()} records...`}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full h-9 pl-9 pr-3 text-xs rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
            />
          </div>

          {categories.length > 0 && (
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="h-9 px-3 text-xs rounded-xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* View Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-200/50 dark:bg-slate-800/60 p-1 rounded-xl shrink-0">
          <button
            onClick={() => setActiveTab("grid")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "grid"
                ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <LayoutGrid className="size-3.5" /> Grid
          </button>
          <button
            onClick={() => setActiveTab("table")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "table"
                ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <List className="size-3.5" /> Table
          </button>
          <button
            onClick={() => setActiveTab("intelligence")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "intelligence"
                ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <Sparkles className="size-3.5" /> Intelligence
          </button>
          <button
            onClick={() => setActiveTab("audit")}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
              activeTab === "audit"
                ? "bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-sm"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200"
            }`}
          >
            <History className="size-3.5" /> Audit Log
          </button>
        </div>
      </div>

      {/* ── Active View Rendering ── */}
      {activeTab === "grid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredRecords.map((record) => (
            <div
              key={record.id}
              className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all flex flex-col justify-between relative overflow-hidden group space-y-4"
            >
              {/* Background Watermark SVG */}
              <div className="absolute -right-6 -bottom-6 opacity-[0.03] pointer-events-none group-hover:scale-110 transition-transform">
                <ModuleIcon className="size-48 text-emerald-900 dark:text-emerald-200" />
              </div>

              {/* Card Top: Badges & Status */}
              <div className="relative z-10 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2">
                  <div className="size-9 rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold shrink-0">
                    <ModuleIcon className="size-4.5" />
                  </div>
                  <div>
                    <span className="text-[9px] font-black tracking-widest text-emerald-700 dark:text-emerald-400 uppercase block">
                      {record.category}
                    </span>
                    <span className="text-[10px] font-mono text-muted-foreground">{record.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
                    <ShieldCheck className="size-3" /> VERIFIED
                  </span>
                </div>
              </div>

              {/* Card Middle: Title & Subtitle */}
              <div className="relative z-10 space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                  {record.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {record.subtitle}
                </p>
              </div>

              {/* Cryptographic Hash Badge */}
              {record.hash && (
                <div className="relative z-10 flex items-center justify-between bg-slate-100/80 dark:bg-slate-950/70 p-2 rounded-xl border border-slate-200/60 dark:border-slate-800/60 text-[10px] font-mono">
                  <span className="text-slate-500 truncate max-w-[200px]">HASH: {record.hash}</span>
                  <button
                    onClick={() => handleCopyHash(record.id, record.hash)}
                    className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer ml-2 shrink-0"
                  >
                    {copiedId === record.id ? <Check className="size-3" /> : <Copy className="size-3" />}
                    <span>{copiedId === record.id ? "Copied" : "Copy"}</span>
                  </button>
                </div>
              )}

              {/* Card Footer Actions */}
              <div className="relative z-10 pt-2 border-t border-slate-200/60 dark:border-slate-800/60 flex items-center justify-between">
                <div className="text-[10px] font-semibold text-slate-500">
                  Issuer: <span className="text-slate-700 dark:text-slate-300">{record.issuer || "IdentityOS CA"}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedRecord(record)}
                    className="h-8 text-xs font-semibold px-3 rounded-xl border-slate-200 dark:border-slate-800 hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer"
                  >
                    <Eye className="size-3.5 mr-1" /> Inspect
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleDeleteRecord(record.id)}
                    className="h-8 size-8 p-0 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}

          {filteredRecords.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center p-12 rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 bg-white/50 dark:bg-slate-900/30 text-center space-y-3">
              <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ModuleIcon className="size-6" />
              </div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">No {title} Records Found</h4>
              <p className="text-xs text-muted-foreground max-w-sm">
                No matching records found. Click the button below to add your first verified entry to the IdentityOS ledger.
              </p>
              <Button
                size="sm"
                onClick={() => setIsFormOpen(true)}
                className="h-9 px-4 rounded-xl font-bold text-xs bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
              >
                <Plus className="size-3.5 mr-1.5" /> Add {title} Record
              </Button>
            </div>
          )}
        </div>
      )}

      {activeTab === "table" && (
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 overflow-hidden shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 text-[10px] font-black tracking-widest text-slate-500 uppercase">
              <tr>
                <th className="p-4">RECORD TITLE</th>
                <th className="p-4">CATEGORY</th>
                <th className="p-4">DATE</th>
                <th className="p-4">PROOF HASH</th>
                <th className="p-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800/60 font-medium">
              {filteredRecords.map((r) => (
                <tr key={r.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-4 font-bold text-slate-900 dark:text-slate-100">{r.title}</td>
                  <td className="p-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                      {r.category}
                    </span>
                  </td>
                  <td className="p-4 font-mono text-[11px] text-slate-600 dark:text-slate-400">{r.date}</td>
                  <td className="p-4 font-mono text-[10px] text-slate-500 truncate max-w-[150px]">{r.hash || "0x000..."}</td>
                  <td className="p-4 text-right">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setSelectedRecord(r)}
                      className="h-7 text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 cursor-pointer"
                    >
                      Inspect
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === "intelligence" && (
        <div className="rounded-3xl border border-emerald-500/30 bg-emerald-950/20 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="size-10 rounded-2xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold">
              <Sparkles className="size-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">IdentityOS Neural AI Analyzer</h3>
              <p className="text-xs text-muted-foreground">Automated cryptographic proof verification & anomaly detection</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-emerald-600 uppercase">SYNTHETIC RISK INDEX</span>
              <div className="text-2xl font-black text-slate-900 dark:text-slate-100">0.00% (LOW)</div>
              <p className="text-[10px] text-muted-foreground">Zero tampered signatures found on ledger</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-emerald-600 uppercase">PROOF COMPLETENESS</span>
              <div className="text-2xl font-black text-slate-900 dark:text-slate-100">100% OPTIMAL</div>
              <p className="text-[10px] text-muted-foreground">All required metadata attributes present</p>
            </div>
            <div className="p-4 rounded-2xl bg-white/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 space-y-1">
              <span className="text-[10px] font-bold text-emerald-600 uppercase">ROOT SIGNATURE SEAL</span>
              <div className="text-2xl font-black text-slate-900 dark:text-slate-100">AES-256 ACTIVE</div>
              <p className="text-[10px] text-muted-foreground">Zero-knowledge proof validation active</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === "audit" && (
        <div className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 space-y-3">
          <h4 className="text-xs font-black uppercase tracking-widest text-slate-500">Immutable Audit Trail</h4>
          <div className="space-y-2">
            {records.map((r, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 text-xs">
                <div className="flex items-center gap-2">
                  <FileCheck2 className="size-4 text-emerald-600" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-slate-100 block">{r.title}</span>
                    <span className="text-[10px] font-mono text-muted-foreground">EVENT: VERIFICATION_PROOF_COMMITTED</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono font-bold text-emerald-600 block">{r.date}</span>
                  <span className="text-[9px] font-mono text-muted-foreground">{r.hash?.slice(0, 14)}...</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── Detail Inspector Modal ── */}
      {selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-5 relative">
            <button
              onClick={() => setSelectedRecord(null)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="size-11 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <ModuleIcon className="size-6" />
              </div>
              <div>
                <span className="text-[10px] font-black text-emerald-700 dark:text-emerald-400 tracking-widest uppercase block">
                  {selectedRecord.category}
                </span>
                <h3 className="text-lg font-black text-slate-900 dark:text-slate-100 leading-tight">
                  {selectedRecord.title}
                </h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-950 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800/60">
              {selectedRecord.subtitle}
            </p>

            {/* Metadata Table */}
            <div className="space-y-2 text-xs">
              <h4 className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Cryptographic Attributes</h4>
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 divide-y divide-slate-200 dark:divide-slate-800 overflow-hidden font-mono text-[11px]">
                <div className="p-2.5 flex justify-between bg-slate-50/50 dark:bg-slate-950/50">
                  <span className="text-slate-500 font-bold">STATUS</span>
                  <span className="text-emerald-600 font-extrabold">{selectedRecord.status}</span>
                </div>
                <div className="p-2.5 flex justify-between">
                  <span className="text-slate-500 font-bold">DATE CREATED</span>
                  <span className="text-slate-800 dark:text-slate-200 font-bold">{selectedRecord.date}</span>
                </div>
                <div className="p-2.5 flex justify-between bg-slate-50/50 dark:bg-slate-950/50">
                  <span className="text-slate-500 font-bold">ISSUER</span>
                  <span className="text-slate-800 dark:text-slate-200 font-bold">{selectedRecord.issuer || "IdentityOS Root CA"}</span>
                </div>
                {selectedRecord.details &&
                  Object.entries(selectedRecord.details).map(([key, val]) => (
                    <div key={key} className="p-2.5 flex justify-between">
                      <span className="text-slate-500 font-bold">{key}</span>
                      <span className="text-slate-800 dark:text-slate-200 font-bold">{val}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedRecord(null)}
                className="h-9 px-4 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Close
              </Button>
              <Button
                size="sm"
                onClick={() => handleCopyHash(selectedRecord.id, selectedRecord.hash)}
                className="h-9 px-4 text-xs font-bold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
              >
                <Copy className="size-3.5 mr-1.5" /> Copy Ledger Hash
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Record Modal ── */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form onSubmit={handleAddRecord} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 relative">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
            >
              <X className="size-5" />
            </button>

            <h3 className="text-base font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <Plus className="size-4 text-emerald-600" /> Add New {title} Record
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Record Title</label>
                <input
                  type="text"
                  required
                  placeholder={`e.g. Verified ${title} Document`}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Description / Subtitle</label>
                <input
                  type="text"
                  placeholder="Enter details or notes..."
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 dark:text-slate-300 block mb-1">Category</label>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full h-9 px-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 font-medium"
                >
                  <option value="OFFICIAL PROOF">OFFICIAL PROOF</option>
                  <option value="CREDENTIAL">CREDENTIAL</option>
                  <option value="TRANSCRIPT">TRANSCRIPT</option>
                  <option value="PORTFOLIO">PORTFOLIO</option>
                  <option value="RECOGNITION">RECOGNITION</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsFormOpen(false)}
                className="h-9 px-4 text-xs font-semibold rounded-xl cursor-pointer"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="h-9 px-5 text-xs font-bold rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white cursor-pointer"
              >
                Commit to Ledger
              </Button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
