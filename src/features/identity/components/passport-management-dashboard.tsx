"use client";

import { useState, useEffect, useRef } from "react";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import {
  ShieldCheck,
  Download,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Sparkles,
  Printer,
  CreditCard,
  UserCheck,
  Lock,
  Globe,
  Github,
  Linkedin,
  FileBadge2,
  RefreshCw,
  Sliders,
  Eye,
  Loader2,
  AlertCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { DigitalIdentityPassport } from "@/components/ui/digital-identity-passport";
import { updatePassportAction } from "@/features/identity/actions/passport-actions";
import { passportSchema } from "@/features/identity/schemas/passport-schema";
import { cn } from "@/lib/utils";

const COUNTRY_OPTIONS = [
  { name: "Bangladesh", code: "BD", dial: "+880", flag: "🇧🇩" },
  { name: "Saudi Arabia", code: "SA", dial: "+966", flag: "🇸🇦" },
  { name: "United Arab Emirates", code: "AE", dial: "+971", flag: "🇦🇪" },
  { name: "Qatar", code: "QA", dial: "+974", flag: "🇶🇦" },
  { name: "Kuwait", code: "KW", dial: "+965", flag: "🇰🇼" },
  { name: "Oman", code: "OM", dial: "+968", flag: "🇴🇲" },
  { name: "Bahrain", code: "BH", dial: "+973", flag: "🇧🇭" },
  { name: "Turkey", code: "TR", dial: "+90", flag: "🇹🇷" },
  { name: "Malaysia", code: "MY", dial: "+60", flag: "🇲🇾" },
  { name: "Indonesia", code: "ID", dial: "+62", flag: "🇮🇩" },
  { name: "Pakistan", code: "PK", dial: "+92", flag: "🇵🇰" },
  { name: "Egypt", code: "EG", dial: "+20", flag: "🇪🇬" },
  { name: "Morocco", code: "MA", dial: "+212", flag: "🇲🇦" },
  { name: "Jordan", code: "JO", dial: "+962", flag: "🇯🇴" },
  { name: "Algeria", code: "DZ", dial: "+213", flag: "🇩🇿" },
  { name: "Tunisia", code: "TN", dial: "+216", flag: "🇹🇳" },
  { name: "Iraq", code: "IQ", dial: "+964", flag: "🇮🇶" },
  { name: "Iran", code: "IR", dial: "+98", flag: "🇮🇷" },
  { name: "Lebanon", code: "LB", dial: "+961", flag: "🇱🇧" },
  { name: "Libya", code: "LY", dial: "+218", flag: "🇱🇾" },
  { name: "Sudan", code: "SD", dial: "+249", flag: "🇸🇩" },
  { name: "Syria", code: "SY", dial: "+963", flag: "🇸🇾" },
  { name: "Yemen", code: "YE", dial: "+967", flag: "🇾🇪" },
  { name: "Palestine", code: "PS", dial: "+970", flag: "🇵🇸" },
  { name: "Afghanistan", code: "AF", dial: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "AL", dial: "+355", flag: "🇦🇱" },
  { name: "Azerbaijan", code: "AZ", dial: "+994", flag: "🇦🇿" },
  { name: "Brunei", code: "BN", dial: "+673", flag: "🇧🇳" },
  { name: "Kazakhstan", code: "KZ", dial: "+7", flag: "🇰🇿" },
  { name: "Uzbekistan", code: "UZ", dial: "+998", flag: "🇺🇿" },
  { name: "Turkmenistan", code: "TM", dial: "+993", flag: "🇹🇲" },
  { name: "Kyrgyzstan", code: "KG", dial: "+996", flag: "🇰🇬" },
  { name: "Tajikistan", code: "TJ", dial: "+992", flag: "🇹🇯" },
  { name: "Maldives", code: "MV", dial: "+960", flag: "🇲🇻" },
  { name: "Somalia", code: "SO", dial: "+252", flag: "🇸🇴" },
  { name: "Senegal", code: "SN", dial: "+221", flag: "🇸🇳" },
  { name: "Nigeria", code: "NG", dial: "+234", flag: "🇳🇬" },
  { name: "Mali", code: "ML", dial: "+223", flag: "🇲🇱" },
  { name: "Mauritania", code: "MR", dial: "+222", flag: "🇲🇷" },
  { name: "Niger", code: "NE", dial: "+227", flag: "🇳🇪" },
  { name: "Chad", code: "TD", dial: "+235", flag: "🇹🇩" },
  { name: "Djibouti", code: "DJ", dial: "+253", flag: "🇩🇯" },
  { name: "Gambia", code: "GM", dial: "+220", flag: "🇬🇲" },
  { name: "Guinea", code: "GN", dial: "+224", flag: "🇬🇳" },
  { name: "Sierra Leone", code: "SL", dial: "+232", flag: "🇸🇱" },
  { name: "Comoros", code: "KM", dial: "+269", flag: "🇰🇲" },
  { name: "Uganda", code: "UG", dial: "+256", flag: "🇺🇬" },
  { name: "Burkina Faso", code: "BF", dial: "+226", flag: "🇧🇫" },
  { name: "Cameroon", code: "CM", dial: "+237", flag: "🇨🇲" },
  { name: "Ivory Coast", code: "CI", dial: "+225", flag: "🇨🇮" },
  { name: "Guyana", code: "GY", dial: "+592", flag: "🇬🇾" },
  { name: "Suriname", code: "SR", dial: "+597", flag: "🇸🇷" },
];

const MONTH_OPTIONS = [
  { label: "JAN", name: "January" },
  { label: "FEB", name: "February" },
  { label: "MAR", name: "March" },
  { label: "APR", name: "April" },
  { label: "MAY", name: "May" },
  { label: "JUN", name: "June" },
  { label: "JUL", name: "July" },
  { label: "AUG", name: "August" },
  { label: "SEP", name: "September" },
  { label: "OCT", name: "October" },
  { label: "NOV", name: "November" },
  { label: "DEC", name: "December" },
];

const DAY_OPTIONS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, "0"));
const YEAR_OPTIONS = Array.from({ length: 77 }, (_, i) => String(2026 - i));

const DEGREE_OPTIONS = [
  "M.SC COMPUTER SCIENCE",
  "B.SC COMPUTER SCIENCE",
  "B.SC SOFTWARE ENGINEERING",
  "B.SC ELECTRICAL & ELECTRONIC ENGINEERING",
  "B.BA BUSINESS ADMINISTRATION",
  "M.BA BUSINESS ADMINISTRATION",
  "PH.D COMPUTER SCIENCE & AI",
  "M.SC DATA SCIENCE",
  "B.A GRAPHIC & DIGITAL DESIGN",
  "PH.D ELECTRICAL ENGINEERING",
  "M.SC CYBERSECURITY",
];

const BANGLADESH_DIVISIONS = [
  "Dhaka",
  "Chittagong",
  "Rajshahi",
  "Khulna",
  "Barisal",
  "Sylhet",
  "Rangpur",
  "Mymensingh",
];

const parseDobParts = (dobStr: string) => {
  if (!dobStr) return { day: "12", month: "AUG", year: "2000" };
  const parts = dobStr.trim().split(/\s+/);
  if (parts.length >= 3) {
    const rawDay = parts[0].padStart(2, "0");
    const rawMonth = parts[1].toUpperCase().slice(0, 3);
    const rawYear = parts[2];
    return {
      day: DAY_OPTIONS.includes(rawDay) ? rawDay : "12",
      month: MONTH_OPTIONS.some((m) => m.label === rawMonth) ? rawMonth : "AUG",
      year: YEAR_OPTIONS.includes(rawYear) ? rawYear : "2000",
    };
  }
  return { day: "12", month: "AUG", year: "2000" };
};

const parsePhoneParts = (phoneStr: string) => {
  if (!phoneStr) return { dialCode: "+880", number: "1700-000000" };
  const trimmed = phoneStr.trim();
  const match = COUNTRY_OPTIONS.find((c) => trimmed.startsWith(c.dial));
  if (match) {
    const numPart = trimmed.slice(match.dial.length).trim();
    return { dialCode: match.dial, number: numPart };
  }
  if (trimmed.startsWith("+")) {
    const spaceIdx = trimmed.indexOf(" ");
    if (spaceIdx > 0) {
      return { dialCode: trimmed.slice(0, spaceIdx), number: trimmed.slice(spaceIdx + 1) };
    }
  }
  return { dialCode: "+880", number: trimmed };
};

interface PassportData {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  avatarUrl?: string;
  handle: string;
  academicDegree: string;
  location: string;
  verificationToken: string;
  githubUrl: string;
  linkedInUrl: string;
  verifiedCount: number;
}

interface PassportManagementDashboardProps {
  initialName?: string;
  initialEmail?: string;
  initialPhone?: string;
  initialDateOfBirth?: string;
  initialAvatarUrl?: string;
  initialHandle?: string;
  initialLocation?: string;
  initialGithubUrl?: string;
  initialLinkedInUrl?: string;
}

export function PassportManagementDashboard({
  initialName = "MOPARA PAIR AYAT",
  initialEmail = "moparapairayat@gmail.com",
  initialPhone = "+880 1700-000000",
  initialDateOfBirth = "12 AUG 2000",
  initialAvatarUrl,
  initialHandle = "@moparapairayat",
  initialLocation = "BANGLADESH (GLOBAL)",
  initialGithubUrl = "",
  initialLinkedInUrl = "",
}: PassportManagementDashboardProps) {
  const [passport, setPassport] = useState<PassportData>({
    name: initialName,
    email: initialEmail,
    phone: initialPhone,
    dateOfBirth: initialDateOfBirth,
    avatarUrl: initialAvatarUrl,
    handle: initialHandle,
    academicDegree: "M.SC COMPUTER SCIENCE",
    location: initialLocation,
    verificationToken: "IDV-99482757933",
    githubUrl: initialGithubUrl,
    linkedInUrl: initialLinkedInUrl,
    verifiedCount: 14,
  });

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  const [addrParts, setAddrParts] = useState(() => {
    const loc = initialLocation || "";
    const p = loc.split(",").map((s) => s.trim());
    return {
      street1: p[0] || "",
      street2: p.length > 5 ? p[1] : "",
      city: p.length > 5 ? p[2] : p[1] || "",
      state: p.length > 5 ? p[3] : p[2] || "",
      zip: p.length > 5 ? p[4] : p[3] || "",
      country: p.length > 5 ? p[5] : p[4] || (p.length === 1 ? loc : ""),
    };
  });

  const updateAddrPart = (key: string, val: string) => {
    const next = { ...addrParts, [key]: val };
    setAddrParts(next);
    const combined = [next.street1, next.street2, next.city, next.state, next.zip, next.country].filter(Boolean).join(", ");
    setPassport((prev) => ({ ...prev, location: combined }));
    if (fieldErrors[key] || fieldErrors.location) {
      setFieldErrors((prev) => ({ ...prev, [key]: "", location: "" }));
    }
  };

  const validateForm = () => {
    const valuesToValidate = {
      name: passport.name,
      email: passport.email,
      handle: passport.handle,
      phone: passport.phone,
      academicDegree: passport.academicDegree,
      dateOfBirth: passport.dateOfBirth,
      githubUrl: passport.githubUrl,
      linkedInUrl: passport.linkedInUrl,
      street1: addrParts.street1,
      city: addrParts.city,
      zip: addrParts.zip,
      country: addrParts.country,
    };

    const result = passportSchema.safeParse(valuesToValidate);
    if (!result.success) {
      const errMap: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const path = issue.path[0] as string;
        if (!errMap[path]) {
          errMap[path] = issue.message;
        }
      }
      setFieldErrors(errMap);
      return false;
    }
    setFieldErrors({});
    return true;
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      if (dataUrl) {
        setPassport((prev) => ({ ...prev, avatarUrl: dataUrl }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSavePassport = async () => {
    if (!validateForm()) return;
    try {
      setIsSaving(true);
      await updatePassportAction({
        name: passport.name,
        avatarUrl: passport.avatarUrl,
        handle: passport.handle,
        location: passport.location,
        githubUrl: passport.githubUrl,
        linkedInUrl: passport.linkedInUrl,
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err: any) {
      console.error("Failed to save passport:", err);
      setFieldErrors((prev) => ({ ...prev, general: err?.message || "Failed to save passport." }));
    } finally {
      setIsSaving(false);
    }
  };

  useEffect(() => {
    async function fetchLiveStats() {
      try {
        const res = await fetch("/api/dashboard/stats", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.passport) {
          setPassport((prev) => ({
            ...prev,
            name: data.passport.name || prev.name,
            avatarUrl: data.passport.image ?? prev.avatarUrl,
            handle: data.passport.handle ? `@${data.passport.handle.replace(/^@+/, "")}` : prev.handle,
            location: data.passport.location ?? prev.location,
            githubUrl: data.passport.githubUrl ?? prev.githubUrl,
            linkedInUrl: data.passport.linkedInUrl ?? prev.linkedInUrl,
            academicDegree: data.passport.academicDegree ?? prev.academicDegree,
            verifiedCount: data.stats?.verifiedProofs ?? prev.verifiedCount,
            verificationToken: data.passport.verificationToken ?? prev.verificationToken,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch live passport stats:", err);
      }
    }
    fetchLiveStats();
  }, []);

  const [activeSide, setActiveSide] = useState<"front" | "back">("front");
  const [exportPreset, setExportPreset] = useState<"wallet" | "a4-single" | "a4-pair">("wallet");
  const [isExportingPNG, setIsExportingPNG] = useState(false);
  const [isExportingPDF, setIsExportingPDF] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const cardTargetRef = useRef<HTMLDivElement>(null);

  const verifyUrl = typeof window !== "undefined"
    ? `${window.location.origin}/access/${passport.verificationToken}`
    : `https://identityos.id/access/${passport.verificationToken}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(verifyUrl);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  // Helper to capture target element as Light Mode PNG
  const captureElement = async (el: HTMLElement): Promise<string> => {
    const html = document.documentElement;
    const wasDark = html.classList.contains("dark");
    if (wasDark) html.classList.remove("dark");
    try {
      return await toPng(el, {
        pixelRatio: 3,
        backgroundColor: "#f4f3ee",
        cacheBust: true,
      });
    } finally {
      if (wasDark) html.classList.add("dark");
    }
  };

  // 1. Download High-Res 3X Retina PNG
  const handleDownloadPNG = async () => {
    const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
    if (!target) return;
    try {
      setIsExportingPNG(true);
      const dataUrl = await captureElement(target as HTMLElement);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `IdentityOS_Passport_${activeSide.toUpperCase()}_${passport.name.replace(/\s+/g, "_")}.png`;
      link.click();
    } catch (err) {
      console.error("Failed to export PNG:", err);
    } finally {
      setIsExportingPNG(false);
    }
  };

  // 2. Download Printable PDF (with 1:1 CR-80 Wallet Card Size & Crop Marks)
  const handleDownloadPDF = async () => {
    const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
    if (!target) return;
    try {
      setIsExportingPDF(true);
      const dataUrl = await captureElement(target as HTMLElement);

      const img = new Image();
      img.src = dataUrl;
      await new Promise((r) => { img.onload = r; });

      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pageW = 210;
      const pageH = 297;

      // Header Banner
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(14);
      pdf.setTextColor(6, 78, 59); // emerald-900
      pdf.text("OFFICIAL ACADEMIC PASSPORT CARD", pageW / 2, 18, { align: "center" });

      pdf.setFont("helvetica", "normal");
      pdf.setFontSize(8.5);
      pdf.setTextColor(100, 100, 100);
      pdf.text("IdentityOS Sovereign Identity Network · Printable Credential Document", pageW / 2, 24, { align: "center" });

      pdf.setDrawColor(6, 78, 59);
      pdf.setLineWidth(0.5);
      pdf.line(20, 28, pageW - 20, 28);

      if (exportPreset === "wallet") {
        // Standard ISO 7810 / CR-80 University Student ID Card Sizing (54mm x 85.6mm)
        const cardW = 54;
        const cardH = 85.6;
        const cardX = (pageW - cardW) / 2;
        const cardY = 45;

        // Draw Card Image
        pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);

        // Draw Dotted Crop / Cut Lines for Easy Cutting
        pdf.setDrawColor(180, 180, 180);
        pdf.setLineWidth(0.3);
        pdf.setLineDashPattern([1.5, 1.5], 0);
        pdf.rect(cardX - 1, cardY - 1, cardW + 2, cardH + 2);
        pdf.setLineDashPattern([], 0); // Reset

        // Guidelines Notice
        pdf.setFontSize(7.5);
        pdf.setTextColor(120, 120, 120);
        pdf.text("✂ Cut along the dotted line for 1:1 Standard Wallet ID Card & Lanyard Sleeve fitting", pageW / 2, cardY + cardH + 8, { align: "center" });
      } else {
        // A4 Centered Larger Display Format
        const cardW = 115;
        const cardH = cardW * (img.naturalHeight / img.naturalWidth);
        const cardX = (pageW - cardW) / 2;
        const cardY = 42;

        pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);
      }

      // Footer
      const footerY = pageH - 15;
      pdf.setFontSize(7.5);
      pdf.setTextColor(140, 140, 140);
      pdf.text(`Verification Hash: ${passport.verificationToken} · Cryptographically Signed`, pageW / 2, footerY, { align: "center" });

      pdf.save(`IdentityOS_Passport_${passport.name.replace(/\s+/g, "_")}.pdf`);
    } catch (err) {
      console.error("Failed to export PDF:", err);
    } finally {
      setIsExportingPDF(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Module Top Header & Quick Action Toolbar */}
      <PageHeader
        eyebrow="IdentityOS Sovereign Credentials"
        title="Passport Studio & Manager"
        description="Customize, verify, and export your official 256-Bit encrypted Academic Digital Passport Card."
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              onClick={handleCopyLink}
              variant="outline"
              className="h-9 rounded-full px-3.5 font-bold text-xs gap-1.5 cursor-pointer border-border"
            >
              {copiedLink ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
              <span>{copiedLink ? "Link Copied!" : "Copy Verification URL"}</span>
            </Button>
            <Button
              onClick={handleDownloadPNG}
              disabled={isExportingPNG}
              className="h-9 rounded-full px-4 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingPNG ? <Loader2 className="size-3.5 animate-spin" /> : <Download className="size-3.5" />}
              <span>{isExportingPNG ? "Exporting..." : "Download PNG"}</span>
            </Button>
            <Button
              onClick={handleDownloadPDF}
              disabled={isExportingPDF}
              className="h-9 rounded-full px-4 font-bold text-xs bg-rose-600 hover:bg-rose-700 text-white shadow-sm border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingPDF ? <Loader2 className="size-3.5 animate-spin" /> : <Printer className="size-3.5" />}
              <span>{isExportingPDF ? "Exporting..." : "Print A4 PDF"}</span>
            </Button>
          </div>
        }
      />

      {/* ── Studio Split Workspace (Left 8 Cols Controls + Right 4 Cols Live Card Canvas Stage) ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (8 cols): Studio Customization Controls */}
        <div className="col-span-12 lg:col-span-8 space-y-5">
          <div className="rounded-3xl border border-border bg-card p-5 space-y-5 shadow-xs">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="flex items-center gap-2">
                <Sliders className="size-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="font-extrabold text-sm text-foreground">Passport Data &amp; Info Controls</h3>
              </div>
              <span className="text-xs text-muted-foreground font-mono">Live Real-time Sync</span>
            </div>

            <div className="space-y-4">
              {/* Name & Handle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Student Name</label>
                  <input
                    type="text"
                    value={passport.name}
                    onChange={(e) => {
                      setPassport({ ...passport, name: e.target.value });
                      if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: "" }));
                    }}
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs font-semibold text-foreground focus:outline-none focus:ring-2",
                      fieldErrors.name ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  />
                  {fieldErrors.name && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.name}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Identity Handle</label>
                  <input
                    type="text"
                    value={passport.handle}
                    onChange={(e) => {
                      setPassport({ ...passport, handle: e.target.value });
                      if (fieldErrors.handle) setFieldErrors((p) => ({ ...p, handle: "" }));
                    }}
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs font-mono font-semibold text-foreground focus:outline-none focus:ring-2",
                      fieldErrors.handle ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  />
                  {fieldErrors.handle && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.handle}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Contact Email & Mobile Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Contact Email</label>
                  <input
                    type="email"
                    value={passport.email}
                    onChange={(e) => {
                      setPassport({ ...passport, email: e.target.value });
                      if (fieldErrors.email) setFieldErrors((p) => ({ ...p, email: "" }));
                    }}
                    placeholder="your.email@example.com"
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                      fieldErrors.email ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  />
                  {fieldErrors.email && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.email}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Mobile Phone</label>
                  <div className={cn(
                    "w-full h-9 rounded-xl border bg-background flex items-center px-2 text-xs font-medium text-foreground transition-all focus-within:ring-2",
                    fieldErrors.phone ? "border-rose-500 focus-within:ring-rose-500" : "border-input focus-within:ring-emerald-500"
                  )}>
                    {/* Embedded Flag & Country Code Selector */}
                    <div className="flex items-center gap-1.5 shrink-0 pr-2 border-r border-border/70">
                      {(() => {
                        const selected = COUNTRY_OPTIONS.find((c) => parsePhoneParts(passport.phone).dialCode === c.dial) || COUNTRY_OPTIONS[0];
                        return (
                          <img
                            src={`https://flagcdn.com/w40/${selected.code.toLowerCase()}.png`}
                            alt={selected.name}
                            className="w-4.5 h-3 object-cover rounded-xs border border-border/60 shrink-0"
                          />
                        );
                      })()}
                      <select
                        value={parsePhoneParts(passport.phone).dialCode}
                        onChange={(e) => {
                          const { number } = parsePhoneParts(passport.phone);
                          setPassport({ ...passport, phone: `${e.target.value} ${number}`.trim() });
                          if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: "" }));
                        }}
                        className="bg-transparent border-0 text-xs font-bold focus:outline-none cursor-pointer text-foreground py-0.5 w-[64px] shrink-0"
                      >
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={`${c.code}-${c.dial}`} value={c.dial} className="bg-background text-foreground">
                            {c.flag} {c.dial} — {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Integrated Mobile Number Input */}
                    <input
                      type="tel"
                      value={parsePhoneParts(passport.phone).number}
                      onChange={(e) => {
                        const { dialCode } = parsePhoneParts(passport.phone);
                        setPassport({ ...passport, phone: `${dialCode} ${e.target.value}`.trim() });
                        if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: "" }));
                      }}
                      placeholder="1700-000000"
                      className="flex-1 bg-transparent border-0 px-2.5 text-xs text-foreground focus:outline-none placeholder:text-muted-foreground/60 h-full"
                    />
                  </div>
                  {fieldErrors.phone && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.phone}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Academic Degree & Date of Birth */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Academic Degree</label>
                  <select
                    value={passport.academicDegree}
                    onChange={(e) => {
                      setPassport({ ...passport, academicDegree: e.target.value });
                      if (fieldErrors.academicDegree) setFieldErrors((p) => ({ ...p, academicDegree: "" }));
                    }}
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs font-mono uppercase font-semibold text-foreground focus:outline-none focus:ring-2 cursor-pointer",
                      fieldErrors.academicDegree ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  >
                    {!DEGREE_OPTIONS.includes(passport.academicDegree) && (
                      <option value={passport.academicDegree}>{passport.academicDegree}</option>
                    )}
                    {DEGREE_OPTIONS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.academicDegree && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.academicDegree}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">Date of Birth (DOB)</label>
                  <div className="grid grid-cols-3 gap-1.5">
                    <select
                      value={parseDobParts(passport.dateOfBirth).day}
                      onChange={(e) => {
                        const { month, year } = parseDobParts(passport.dateOfBirth);
                        setPassport({ ...passport, dateOfBirth: `${e.target.value} ${month} ${year}` });
                        if (fieldErrors.dateOfBirth) setFieldErrors((p) => ({ ...p, dateOfBirth: "" }));
                      }}
                      className={cn(
                        "h-9 rounded-xl border bg-background px-2 text-xs font-mono font-semibold text-foreground focus:outline-none focus:ring-2 cursor-pointer",
                        fieldErrors.dateOfBirth ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    >
                      {DAY_OPTIONS.map((d) => (
                        <option key={d} value={d}>
                          Day {d}
                        </option>
                      ))}
                    </select>

                    <select
                      value={parseDobParts(passport.dateOfBirth).month}
                      onChange={(e) => {
                        const { day, year } = parseDobParts(passport.dateOfBirth);
                        setPassport({ ...passport, dateOfBirth: `${day} ${e.target.value} ${year}` });
                        if (fieldErrors.dateOfBirth) setFieldErrors((p) => ({ ...p, dateOfBirth: "" }));
                      }}
                      className={cn(
                        "h-9 rounded-xl border bg-background px-2 text-xs font-mono font-semibold text-foreground focus:outline-none focus:ring-2 cursor-pointer",
                        fieldErrors.dateOfBirth ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    >
                      {MONTH_OPTIONS.map((m) => (
                        <option key={m.label} value={m.label}>
                          {m.label} ({m.name})
                        </option>
                      ))}
                    </select>

                    <select
                      value={parseDobParts(passport.dateOfBirth).year}
                      onChange={(e) => {
                        const { day, month } = parseDobParts(passport.dateOfBirth);
                        setPassport({ ...passport, dateOfBirth: `${day} ${month} ${e.target.value}` });
                        if (fieldErrors.dateOfBirth) setFieldErrors((p) => ({ ...p, dateOfBirth: "" }));
                      }}
                      className={cn(
                        "h-9 rounded-xl border bg-background px-2 text-xs font-mono font-semibold text-foreground focus:outline-none focus:ring-2 cursor-pointer",
                        fieldErrors.dateOfBirth ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    >
                      {YEAR_OPTIONS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </div>
                  {fieldErrors.dateOfBirth && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.dateOfBirth}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Structured Registered Address Grid */}
              <div className="space-y-2 pt-2 border-t border-border/60">
                <label className="text-xs font-extrabold text-foreground block">
                  Registered Address Details (Structured)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground">Street Address Line 1</label>
                    <input
                      type="text"
                      placeholder="House #12, Road #4, Sector #7"
                      value={addrParts.street1}
                      onChange={(e) => updateAddrPart("street1", e.target.value)}
                      className={cn(
                        "w-full h-8.5 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                        fieldErrors.street1 ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    />
                    {fieldErrors.street1 && (
                      <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="size-3 shrink-0" />
                        <span>{fieldErrors.street1}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2 space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground flex items-center justify-between">
                      <span>Street Address Line 2</span>
                      <span className="text-[10px] text-muted-foreground font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Apt, Suite, Unit, Building, Floor, etc."
                      value={addrParts.street2}
                      onChange={(e) => updateAddrPart("street2", e.target.value)}
                      className="w-full h-8.5 rounded-xl border border-input bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground">City</label>
                    <input
                      type="text"
                      placeholder="Dhaka"
                      value={addrParts.city}
                      onChange={(e) => updateAddrPart("city", e.target.value)}
                      className={cn(
                        "w-full h-8.5 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                        fieldErrors.city ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    />
                    {fieldErrors.city && (
                      <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="size-3 shrink-0" />
                        <span>{fieldErrors.city}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground">State / Division</label>
                    {addrParts.country.toLowerCase().includes("bangladesh") ? (
                      <select
                        value={addrParts.state}
                        onChange={(e) => updateAddrPart("state", e.target.value)}
                        className="w-full h-8.5 rounded-xl border border-input bg-background px-2.5 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                      >
                        {!BANGLADESH_DIVISIONS.includes(addrParts.state) && addrParts.state && (
                          <option value={addrParts.state}>{addrParts.state}</option>
                        )}
                        {BANGLADESH_DIVISIONS.map((div) => (
                          <option key={div} value={div}>
                            {div} Division
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type="text"
                        placeholder="State / Province"
                        value={addrParts.state}
                        onChange={(e) => updateAddrPart("state", e.target.value)}
                        className="w-full h-8.5 rounded-xl border border-input bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500"
                      />
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground">Postal / ZIP Code</label>
                    <input
                      type="text"
                      placeholder="1230"
                      value={addrParts.zip}
                      onChange={(e) => updateAddrPart("zip", e.target.value)}
                      className={cn(
                        "w-full h-8.5 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                        fieldErrors.zip ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                      )}
                    />
                    {fieldErrors.zip && (
                      <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="size-3 shrink-0" />
                        <span>{fieldErrors.zip}</span>
                      </p>
                    )}
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-muted-foreground">Country / Region</label>
                    <div className={cn(
                      "flex items-center gap-2 h-8.5 rounded-xl border bg-background px-2.5 text-xs text-foreground focus-within:ring-2",
                      fieldErrors.country ? "border-rose-500 focus-within:ring-rose-500" : "border-input focus-within:ring-emerald-500"
                    )}>
                      {(() => {
                        const matched = COUNTRY_OPTIONS.find((c) => addrParts.country.toLowerCase().includes(c.name.toLowerCase())) || COUNTRY_OPTIONS[0];
                        return (
                          <img
                            src={`https://flagcdn.com/w40/${matched.code.toLowerCase()}.png`}
                            alt={matched.name}
                            className="w-4.5 h-3 object-cover rounded-xs border border-border/60 shrink-0"
                          />
                        );
                      })()}
                      <select
                        value={
                          COUNTRY_OPTIONS.find((c) => addrParts.country.toLowerCase().includes(c.name.toLowerCase()))?.name ||
                          addrParts.country
                        }
                        onChange={(e) => updateAddrPart("country", e.target.value)}
                        className="w-full bg-transparent border-0 text-xs font-medium focus:outline-none cursor-pointer text-foreground py-1"
                      >
                        {!COUNTRY_OPTIONS.some((c) => addrParts.country.toLowerCase().includes(c.name.toLowerCase())) &&
                          addrParts.country && (
                            <option value={addrParts.country}>{addrParts.country}</option>
                          )}
                        {COUNTRY_OPTIONS.map((c) => (
                          <option key={c.code} value={c.name} className="bg-background text-foreground">
                            {c.flag} {c.name} ({c.code})
                          </option>
                        ))}
                      </select>
                    </div>
                    {fieldErrors.country && (
                      <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                        <AlertCircle className="size-3 shrink-0" />
                        <span>{fieldErrors.country}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Proof Links */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1">
                    <Github className="size-3 text-foreground" />
                    <span>GitHub URL</span>
                  </label>
                  <input
                    type="text"
                    value={passport.githubUrl}
                    onChange={(e) => {
                      setPassport({ ...passport, githubUrl: e.target.value });
                      if (fieldErrors.githubUrl) setFieldErrors((p) => ({ ...p, githubUrl: "" }));
                    }}
                    placeholder="https://github.com/username"
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                      fieldErrors.githubUrl ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  />
                  {fieldErrors.githubUrl && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.githubUrl}</span>
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1">
                    <Linkedin className="size-3 text-blue-600" />
                    <span>LinkedIn URL</span>
                  </label>
                  <input
                    type="text"
                    value={passport.linkedInUrl}
                    onChange={(e) => {
                      setPassport({ ...passport, linkedInUrl: e.target.value });
                      if (fieldErrors.linkedInUrl) setFieldErrors((p) => ({ ...p, linkedInUrl: "" }));
                    }}
                    placeholder="https://linkedin.com/in/username"
                    className={cn(
                      "w-full h-9 rounded-xl border bg-background px-3 text-xs text-foreground focus:outline-none focus:ring-2",
                      fieldErrors.linkedInUrl ? "border-rose-500 focus:ring-rose-500" : "border-input focus:ring-emerald-500"
                    )}
                  />
                  {fieldErrors.linkedInUrl && (
                    <p className="text-[11px] font-bold text-rose-500 flex items-center gap-1 mt-0.5">
                      <AlertCircle className="size-3 shrink-0" />
                      <span>{fieldErrors.linkedInUrl}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Save Settings Action Button & DB Sync Banner */}
              <div className="pt-2 flex items-center justify-between gap-3 flex-wrap">
                <Button
                  onClick={handleSavePassport}
                  disabled={isSaving}
                  className="h-9 rounded-xl px-5 font-extrabold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm border-0 cursor-pointer disabled:opacity-50 gap-1.5"
                >
                  {isSaving ? <Loader2 className="size-3.5 animate-spin" /> : <Check className="size-3.5" />}
                  <span>{isSaving ? "Saving to Database..." : "Save Passport Settings"}</span>
                </Button>

                {saveSuccess && (
                  <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 animate-fade-in">
                    <Check className="size-3.5" />
                    <span>Saved &amp; Revalidated!</span>
                  </span>
                )}

                {Object.keys(fieldErrors).length > 0 && (
                  <span className="text-xs font-bold text-rose-500 flex items-center gap-1 animate-fade-in">
                    <AlertCircle className="size-3.5" />
                    <span>Please fix the errors above before saving.</span>
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Export & Print Presets Box */}
          <div className="rounded-3xl border border-border bg-card p-5 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 border-b border-border pb-3">
              <Printer className="size-4 text-emerald-600 dark:text-emerald-400" />
              <h3 className="font-extrabold text-sm text-foreground">Print &amp; Export Presets</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setExportPreset("wallet")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "wallet"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>1:1 CR-80 Wallet Card Size</span>
                  {exportPreset === "wallet" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">85.6mm × 54mm standard ID size with cut lines</p>
              </button>

              <button
                type="button"
                onClick={() => setExportPreset("a4-single")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "a4-single"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>Full A4 Centered Sheet</span>
                  {exportPreset === "a4-single" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">High resolution display document for print</p>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Live Real-Time Interactive Passport Stage (Exact Dashboard 4-Col Width) */}
        <div className="col-span-12 lg:col-span-4 space-y-3 sticky top-6">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-extrabold text-foreground tracking-tight flex items-center gap-1.5">
              <Eye className="size-3.5 text-emerald-600" />
              <span>Live Passport Studio Stage</span>
            </span>

            {/* Front / Back Switcher Control */}
            <div className="flex items-center gap-1 bg-muted/60 p-0.5 rounded-full border border-border text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveSide("front")}
                className={cn(
                  "px-3 py-1 rounded-full transition-all cursor-pointer text-xs",
                  activeSide === "front"
                    ? "bg-emerald-700 text-white font-black shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                📄 Front
              </button>
              <button
                type="button"
                onClick={() => setActiveSide("back")}
                className={cn(
                  "px-3 py-1 rounded-full transition-all cursor-pointer text-xs",
                  activeSide === "back"
                    ? "bg-emerald-700 text-white font-black shadow-xs"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                🔄 Back
              </button>
            </div>
          </div>

          {/* Target Container for HTML-to-Image Export */}
          <div
            id="passport-studio-card-target"
            ref={cardTargetRef}
            className="w-full rounded-3xl overflow-hidden shadow-xl"
          >
            <DigitalIdentityPassport
              name={passport.name}
              email={passport.email}
              phone={passport.phone}
              dateOfBirth={passport.dateOfBirth}
              avatarUrl={passport.avatarUrl || undefined}
              handle={passport.handle}
              academicDegree={passport.academicDegree}
              location={passport.location}
              githubUrl={passport.githubUrl}
              linkedInUrl={passport.linkedInUrl}
              verifiedCount={passport.verifiedCount}
              verificationToken={passport.verificationToken}
              defaultSide={activeSide}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1 font-mono">
            <span>IdentityOS Cryptographic Ledger</span>
            <span>256-Bit AES Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
}
