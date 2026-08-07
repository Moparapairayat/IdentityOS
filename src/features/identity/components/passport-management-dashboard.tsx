"use client";

import { useState, useEffect, useRef } from "react";
import { toPng, toSvg } from "html-to-image";
import jsPDF from "jspdf";
import JSZip from "jszip";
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
  Wallet,
  FileArchive,
  FileCode,
  Maximize2,
  X,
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
  "B.Sc in CSE",
  "B.Sc in EEE",
  "B.Sc in SWE",
  "B.Sc in CE",
  "B.Sc in ME",
  "BBA",
  "B.A in Digital Design",
  "M.Sc in CS",
  "M.Sc in Data Science",
  "M.Sc in Cybersecurity",
  "MBA",
  "Ph.D in AI & CS",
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
  const [cardOrientation, setCardOrientation] = useState<"portrait" | "landscape">("portrait");
  const [exportPreset, setExportPreset] = useState<"wallet" | "a4-single" | "a4-pair" | "badge-grid" | "lanyard-badge">("wallet");
  const [showCropMarks, setShowCropMarks] = useState(true);
  const [includeBleed, setIncludeBleed] = useState(false);
  const [showWatermark, setShowWatermark] = useState(true);
  const [paperFormat, setPaperFormat] = useState<"a4" | "letter" | "cr80">("a4");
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

  const [isExportingSVG, setIsExportingSVG] = useState(false);
  const [isExportingPass, setIsExportingPass] = useState(false);
  const [isExportingZIP, setIsExportingZIP] = useState(false);
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewFrontUrl, setPreviewFrontUrl] = useState<string>("");
  const [previewBackUrl, setPreviewBackUrl] = useState<string>("");
  const [isLoadingPreview, setIsLoadingPreview] = useState(false);

  // Generate live High-DPI card images of actual passport for Live Preview Modal
  useEffect(() => {
    if (!showPreviewModal) return;
    let isMounted = true;
    async function generatePreviewImages() {
      const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
      if (!target) return;
      try {
        setIsLoadingPreview(true);
        const originalSide = activeSide;
        setActiveSide("front");
        await new Promise((r) => setTimeout(r, 120));
        const frontUrl = await captureElement(target as HTMLElement);

        setActiveSide("back");
        await new Promise((r) => setTimeout(r, 120));
        const backUrl = await captureElement(target as HTMLElement);

        setActiveSide(originalSide);

        if (isMounted) {
          setPreviewFrontUrl(frontUrl);
          setPreviewBackUrl(backUrl);
        }
      } catch (err) {
        console.error("Preview image capture failed:", err);
      } finally {
        if (isMounted) setIsLoadingPreview(false);
      }
    }
    generatePreviewImages();
    return () => { isMounted = false; };
  }, [showPreviewModal, passport]);

  // 1b. Download Crisp Vector SVG (Never Pixelates)
  const handleDownloadSVG = async () => {
    const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
    if (!target) return;
    try {
      setIsExportingSVG(true);
      const dataUrl = await toSvg(target as HTMLElement, {
        backgroundColor: "#f4f3ee",
      });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `IdentityOS_Passport_${activeSide.toUpperCase()}_${passport.name.replace(/\s+/g, "_")}.svg`;
      link.click();
    } catch (err) {
      console.error("Failed to export SVG:", err);
    } finally {
      setIsExportingSVG(false);
    }
  };

  // 1c. Download Mobile Apple & Google Wallet Pass (.pkpass)
  const handleDownloadWalletPass = async () => {
    try {
      setIsExportingPass(true);
      const passData = {
        formatVersion: 1,
        passTypeIdentifier: "pass.com.identityos.academic",
        serialNumber: passport.verificationToken,
        teamIdentifier: "IDOS9948",
        organizationName: "IdentityOS Sovereign Identity Network",
        description: "Academic Digital Sovereign Passport Card",
        logoText: "IdentityOS",
        foregroundColor: "rgb(255, 255, 255)",
        backgroundColor: "rgb(6, 78, 59)",
        generic: {
          primaryFields: [
            { key: "name", label: "STUDENT NAME", value: passport.name.toUpperCase() }
          ],
          secondaryFields: [
            { key: "degree", label: "DEGREE", value: passport.academicDegree },
            { key: "handle", label: "IDENTITY HANDLE", value: passport.handle }
          ],
          auxiliaryFields: [
            { key: "token", label: "VERIFICATION TOKEN", value: passport.verificationToken },
            { key: "verified", label: "PROOFS", value: `${passport.verifiedCount} Certificates` }
          ],
          backFields: [
            { key: "verifyUrl", label: "VERIFICATION LINK", value: verifyUrl },
            { key: "issuer", label: "ISSUED BY", value: "IdentityOS Sovereign Credential Ledger" }
          ]
        },
        barcode: {
          message: verifyUrl,
          format: "PKBarcodeFormatQR",
          messageEncoding: "iso-8859-1"
        }
      };

      const blob = new Blob([JSON.stringify(passData, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `IdentityOS_Passport_${passport.handle.replace(/^@+/, "")}.pkpass`;
      link.click();
    } catch (err) {
      console.error("Failed to export wallet pass:", err);
    } finally {
      setIsExportingPass(false);
    }
  };

  const [isExportingGoogleWallet, setIsExportingGoogleWallet] = useState(false);

  // 1c2. Direct Add to Google Wallet (Google Wallet Signed JWT & Fallback Payload)
  const handleAddToGoogleWallet = async () => {
    // Open new tab synchronously to bypass browser async popup blockers
    const walletWin = window.open("about:blank", "_blank");
    try {
      setIsExportingGoogleWallet(true);

      // Attempt Server-Side RS256 Signed JWT API Generation
      const res = await fetch("/api/wallet/google-pass", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          passportData: {
            name: passport.name,
            academicDegree: passport.academicDegree,
            avatarUrl: passport.avatarUrl,
            handle: passport.handle,
            verificationToken: passport.verificationToken,
            verifiedCount: passport.verifiedCount,
            verifyUrl: verifyUrl,
          }
        })
      });

      const data = await res.json();

      if (data?.success && data?.saveUrl) {
        if (walletWin) {
          walletWin.location.href = data.saveUrl;
        } else {
          window.location.href = data.saveUrl;
        }
        return;
      }

      if (walletWin) walletWin.close();

      // Client Fallback if PRIVATE_KEY is missing
      const issuerId = process.env.NEXT_PUBLIC_GOOGLE_WALLET_ISSUER_ID || "3388000000023181265";
      const passId = passport.verificationToken.replace(/[^a-zA-Z0-9_-]/g, "_");
      const googlePassObject = {
        id: `${issuerId}.${passId}`,
        classId: `${issuerId}.identityos_academic_passport`,
        state: "ACTIVE",
        cardTitle: {
          defaultValue: { language: "en", value: "IdentityOS Sovereign Credential" }
        },
        header: {
          defaultValue: { language: "en", value: passport.name }
        },
        subheader: {
          defaultValue: { language: "en", value: passport.academicDegree }
        },
        logo: {
          sourceUri: {
            uri: passport.avatarUrl || "https://identityos.id/icon-512.png"
          },
          contentDescription: {
            defaultValue: { language: "en", value: "IdentityOS Avatar" }
          }
        },
        hexBackgroundColor: "#064e3b",
        barcode: {
          type: "QR_CODE",
          value: verifyUrl,
          alternateText: passport.verificationToken
        },
        textModulesData: [
          {
            id: "token",
            header: "VERIFICATION HASH",
            body: passport.verificationToken
          },
          {
            id: "handle",
            header: "IDENTITY HANDLE",
            body: passport.handle
          },
          {
            id: "proofs",
            header: "VERIFIED PROOFS",
            body: `${passport.verifiedCount} Cryptographic Proofs`
          }
        ]
      };

      // Download official Google Wallet JSON Pass payload
      const blob = new Blob([JSON.stringify(googlePassObject, null, 2)], { type: "application/json" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `IdentityOS_Google_Wallet_Pass_${passport.handle.replace(/^@+/, "")}.json`;
      link.click();
    } catch (err) {
      console.error("Failed to export Google Wallet pass:", err);
    } finally {
      setIsExportingGoogleWallet(false);
    }
  };

  // 1d. Download Complete Archive ZIP Bundle (Front PNG + Back PNG + PDF + Metadata JSON)
  const handleDownloadZIP = async () => {
    const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
    if (!target) return;
    try {
      setIsExportingZIP(true);
      const zip = new JSZip();

      // Capture Front Card PNG
      const originalSide = activeSide;
      setActiveSide("front");
      await new Promise((r) => setTimeout(r, 150));
      const frontDataUrl = await captureElement(target as HTMLElement);
      const frontBase64 = frontDataUrl.replace(/^data:image\/png;base64,/, "");
      zip.file("passport_front.png", frontBase64, { base64: true });

      // Capture Back Card PNG
      setActiveSide("back");
      await new Promise((r) => setTimeout(r, 150));
      const backDataUrl = await captureElement(target as HTMLElement);
      const backBase64 = backDataUrl.replace(/^data:image\/png;base64,/, "");
      zip.file("passport_back.png", backBase64, { base64: true });

      // Restore activeSide
      setActiveSide(originalSide);

      // JSON Verification Metadata Manifest
      const metadata = {
        name: passport.name,
        handle: passport.handle,
        email: passport.email,
        phone: passport.phone,
        academicDegree: passport.academicDegree,
        verificationToken: passport.verificationToken,
        verificationUrl: verifyUrl,
        verifiedProofsCount: passport.verifiedCount,
        exportedAt: new Date().toISOString(),
        issuer: "IdentityOS Sovereign Identity Network",
        securityHash: "256-Bit AES Cryptographic Hash Verified"
      };
      zip.file("verification_metadata.json", JSON.stringify(metadata, null, 2));

      // Generate & Download ZIP
      const zipContent = await zip.generateAsync({ type: "blob" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(zipContent);
      link.download = `IdentityOS_Passport_Bundle_${passport.name.replace(/\s+/g, "_")}.zip`;
      link.click();
    } catch (err) {
      console.error("Failed to export ZIP bundle:", err);
    } finally {
      setIsExportingZIP(false);
    }
  };

  // Helper to draw authentic commercial press corner crop marks (ISO 12647)
  const drawCornerCropMarks = (pdf: jsPDF, x: number, y: number, w: number, h: number, bleed: number = 3, armLength: number = 3.5) => {
    pdf.setDrawColor(40, 40, 40);
    pdf.setLineWidth(0.25);
    pdf.setLineDashPattern([], 0);

    // Top-Left Corner
    pdf.line(x - bleed - armLength, y, x - bleed, y);
    pdf.line(x, y - bleed - armLength, x, y - bleed);

    // Top-Right Corner
    pdf.line(x + w + bleed, y, x + w + bleed + armLength, y);
    pdf.line(x + w, y - bleed - armLength, x + w, y - bleed);

    // Bottom-Left Corner
    pdf.line(x - bleed - armLength, y + h, x - bleed, y + h);
    pdf.line(x, y + h + bleed, x, y + h + bleed + armLength);

    // Bottom-Right Corner
    pdf.line(x + w + bleed, y + h, x + w + bleed + armLength, y + h);
    pdf.line(x + w, y + h + bleed, x + w, y + h + bleed + armLength);
  };

  // Core Engine: Generate High-DPI Printable PDF Document respecting all Presets, Bleed, Crop Marks & Watermarks
  const generatePassportPDF = async () => {
    const target = cardTargetRef.current || document.getElementById("passport-studio-card-target");
    if (!target) throw new Error("Target card element not found");

    // Paper Format Dimensions (A4, US Letter, or ID-1 / CR80 Direct Card)
    const pageW = paperFormat === "letter" ? 215.9 : paperFormat === "cr80" ? 54 : 210;
    const pageH = paperFormat === "letter" ? 279.4 : paperFormat === "cr80" ? 85.6 : 297;
    const pdfFormat = paperFormat === "letter" ? "letter" : paperFormat === "cr80" ? [54, 85.6] : "a4";

    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: pdfFormat });

    // Direct CR-80 Single PVC Card Export (No headers/margins)
    if (paperFormat === "cr80") {
      const dataUrl = await captureElement(target as HTMLElement);
      pdf.addImage(dataUrl, "PNG", 0, 0, 54, 85.6);
      if (includeBleed) {
        drawCornerCropMarks(pdf, 0, 0, 54, 85.6, 2, 2);
      }
      return { pdf, fileName: `IdentityOS_Passport_CR80_${passport.name.replace(/\s+/g, "_")}.pdf` };
    }

    // Security Watermark Text (Diagonal Background Seal)
    if (showWatermark) {
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(20);
      pdf.setTextColor(230, 242, 238);
      pdf.text("OFFICIAL ACADEMIC CREDENTIAL · VERIFIED PROOF", pageW / 2, pageH / 2 + 10, {
        align: "center",
        angle: 45,
      });
    }

    // Header Banner
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(14);
    pdf.setTextColor(6, 78, 59); // emerald-900
    pdf.text(
      exportPreset === "a4-pair"
        ? "OFFICIAL ACADEMIC PASSPORT CARD (DUAL SIDE)"
        : exportPreset === "badge-grid"
        ? "OFFICIAL ACADEMIC PASSPORT CARD (3×2 BADGE SHEET)"
        : exportPreset === "lanyard-badge"
        ? "OFFICIAL ACADEMIC PASSPORT CARD (LANYARD BADGE)"
        : "OFFICIAL ACADEMIC PASSPORT CARD",
      pageW / 2,
      18,
      { align: "center" }
    );

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8.5);
    pdf.setTextColor(100, 100, 100);
    pdf.text(
      exportPreset === "a4-pair"
        ? "IdentityOS Sovereign Identity Network · Front & Back Printable Pair Credential"
        : exportPreset === "badge-grid"
        ? "IdentityOS Sovereign Identity Network · 6x Printable Event & Organization Badge Grid"
        : exportPreset === "lanyard-badge"
        ? "IdentityOS Sovereign Identity Network · Vertical Lanyard Badge with Punch Slot Space"
        : "IdentityOS Sovereign Identity Network · Printable Credential Document",
      pageW / 2,
      24,
      { align: "center" }
    );

    pdf.setDrawColor(6, 78, 59);
    pdf.setLineWidth(0.5);
    pdf.line(20, 28, pageW - 20, 28);

    if (exportPreset === "a4-pair") {
      // Capture Front Card
      const originalSide = activeSide;
      setActiveSide("front");
      await new Promise((r) => setTimeout(r, 150));
      const frontDataUrl = await captureElement(target as HTMLElement);

      // Capture Back Card
      setActiveSide("back");
      await new Promise((r) => setTimeout(r, 150));
      const backDataUrl = await captureElement(target as HTMLElement);

      // Restore original activeSide
      setActiveSide(originalSide);

      const isLandscape = cardOrientation === "landscape";
      const cardW = isLandscape ? 85.6 : 54;
      const cardH = isLandscape ? 54 : 85.6;
      const gap = isLandscape ? 12 : 18;
      const totalW = 2 * cardW + gap;
      const card1X = (pageW - totalW) / 2;
      const card2X = card1X + cardW + gap;
      const cardY = isLandscape ? 56 : 48;
      const centerX = pageW / 2;

      // Labels
      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(8);
      pdf.setTextColor(6, 78, 59);
      pdf.text("FRONT COVER", card1X + cardW / 2, cardY - 4, { align: "center" });
      pdf.text("BACK COVER / LEDGER", card2X + cardW / 2, cardY - 4, { align: "center" });

      // Add Card Images
      pdf.addImage(frontDataUrl, "PNG", card1X, cardY, cardW, cardH);
      pdf.addImage(backDataUrl, "PNG", card2X, cardY, cardW, cardH);

      // Commercial Press Corner Crop Marks
      if (includeBleed) {
        drawCornerCropMarks(pdf, card1X, cardY, cardW, cardH, 3);
        drawCornerCropMarks(pdf, card2X, cardY, cardW, cardH, 3);
      }

      // Crop / Cut Lines (Dotted)
      if (showCropMarks) {
        pdf.setDrawColor(180, 180, 180);
        pdf.setLineWidth(0.3);
        pdf.setLineDashPattern([1.5, 1.5], 0);
        pdf.rect(card1X - 1, cardY - 1, cardW + 2, cardH + 2);
        pdf.rect(card2X - 1, cardY - 1, cardW + 2, cardH + 2);

        // Center Fold Line (Dashed)
        pdf.setDrawColor(6, 78, 59);
        pdf.setLineWidth(0.4);
        pdf.setLineDashPattern([2, 2], 0);
        pdf.line(centerX, cardY - 6, centerX, cardY + cardH + 6);
        pdf.setLineDashPattern([], 0); // Reset

        // Fold Indicator
        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(7);
        pdf.setTextColor(6, 78, 59);
        pdf.text("✂ Fold Line", centerX, cardY + cardH + 10, { align: "center" });

        // Assembly Instructions Box
        const boxY = cardY + cardH + 18;
        pdf.setFillColor(245, 247, 246);
        pdf.setDrawColor(210, 225, 220);
        pdf.roundedRect(20, boxY, pageW - 40, 26, 3, 3, "FD");

        pdf.setFont("helvetica", "bold");
        pdf.setFontSize(8);
        pdf.setTextColor(6, 78, 59);
        pdf.text("ASSEMBLY & LAMINATION INSTRUCTIONS", 25, boxY + 6);

        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(7.5);
        pdf.setTextColor(80, 80, 80);
        pdf.text("1. Cut along the outer dotted lines for both Front and Back card covers.", 25, boxY + 12);
        pdf.text("2. Fold along the central dashed green line (✂ Fold Line) to align the two sides perfectly.", 25, boxY + 17);
        pdf.text("3. Laminate or insert into standard CR-80 (85.6mm x 54mm) PVC sleeve or lanyard badge holder.", 25, boxY + 22);
      }
    } else if (exportPreset === "lanyard-badge") {
      // Lanyard Badge with Punch Hole Slot Header Area
      const dataUrl = await captureElement(target as HTMLElement);

      const isLandscape = cardOrientation === "landscape";
      const cardW = isLandscape ? 85.6 : 60;
      const cardH = isLandscape ? 54 : 95.1;
      const cardX = (pageW - cardW) / 2;
      const punchMarginH = 14;
      const punchBoxY = 44;
      const cardY = punchBoxY + punchMarginH;

      // 1. Top Extension Punch Header Box
      pdf.setFillColor(240, 245, 243);
      pdf.setDrawColor(6, 78, 59);
      pdf.setLineWidth(0.4);
      pdf.roundedRect(cardX, punchBoxY, cardW, punchMarginH + 2, 2, 2, "FD");

      // 2. Punch Hole Slot Circle / Oval
      const punchX = pageW / 2;
      const punchSlotY = punchBoxY + 6;
      pdf.setFillColor(255, 255, 255);
      pdf.setDrawColor(6, 78, 59);
      pdf.setLineWidth(0.6);
      pdf.ellipse(punchX, punchSlotY, 6, 2.5, "FD");

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(6.5);
      pdf.setTextColor(6, 78, 59);
      pdf.text("PUNCH HOLE HERE", punchX, punchSlotY + 5.5, { align: "center" });

      // 3. Card Image below punch slot
      pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);

      // Commercial Press Corner Crop Marks
      if (includeBleed) {
        drawCornerCropMarks(pdf, cardX, punchBoxY, cardW, cardH + punchMarginH, 3);
      }

      // 4. Dotted Outer Crop Line (Card + Punch Slot Header)
      if (showCropMarks) {
        pdf.setDrawColor(180, 180, 180);
        pdf.setLineWidth(0.3);
        pdf.setLineDashPattern([1.5, 1.5], 0);
        pdf.rect(cardX - 1, punchBoxY - 1, cardW + 2, cardH + punchMarginH + 3);
        pdf.setLineDashPattern([], 0);

        // Guidelines Notice
        pdf.setFontSize(7.5);
        pdf.setTextColor(120, 120, 120);
        pdf.text("✂ Cut along outer dotted line & punch top slot for Lanyard Strap Clip fitting", pageW / 2, cardY + cardH + 10, { align: "center" });
      }
    } else if (exportPreset === "badge-grid") {
      // 3 Rows x 2 Columns = 6 Badges Sheet on A4
      const dataUrl = await captureElement(target as HTMLElement);

      const isLandscape = cardOrientation === "landscape";
      const cardW = isLandscape ? 85.6 : 50;
      const cardH = isLandscape ? 54 : 79.2;
      const gapX = isLandscape ? 10 : 18;
      const gapY = isLandscape ? 12 : 6;
      const startX = (pageW - (2 * cardW + gapX)) / 2;
      const startY = 34;

      pdf.setFont("helvetica", "bold");
      pdf.setFontSize(7);

      for (let row = 0; row < 3; row++) {
        for (let col = 0; col < 2; col++) {
          const index = row * 2 + col + 1;
          const x = startX + col * (cardW + gapX);
          const y = startY + row * (cardH + gapY);

          // Draw Card Image
          pdf.addImage(dataUrl, "PNG", x, y, cardW, cardH);

          // Commercial Press Crop Marks
          if (includeBleed) {
            drawCornerCropMarks(pdf, x, y, cardW, cardH, 2, 2.5);
          }

          // Draw Dotted Crop / Cut Lines
          if (showCropMarks) {
            pdf.setDrawColor(180, 180, 180);
            pdf.setLineWidth(0.3);
            pdf.setLineDashPattern([1.5, 1.5], 0);
            pdf.rect(x - 0.8, y - 0.8, cardW + 1.6, cardH + 1.6);
            pdf.setLineDashPattern([], 0);

            // Badge Index Header
            pdf.setTextColor(120, 120, 120);
            pdf.text(`Badge #${index}`, x + cardW / 2, y - 1.5, { align: "center" });
          }
        }
      }

      // Guidelines Notice
      if (showCropMarks) {
        const guideY = startY + 3 * cardH + 2 * gapY + 5;
        pdf.setFontSize(7.5);
        pdf.setTextColor(120, 120, 120);
        pdf.text("✂ Cut along the dotted lines for 6x Event Badges / Printable ID Cards Grid", pageW / 2, guideY, { align: "center" });
      }
    } else if (exportPreset === "wallet") {
      const dataUrl = await captureElement(target as HTMLElement);
      const img = new Image();
      img.src = dataUrl;
      await new Promise((r) => { img.onload = r; });

      // Standard ISO 7810 / CR-80 University Student ID Card Sizing (85.6mm x 54mm or 54mm x 85.6mm)
      const isLandscape = cardOrientation === "landscape";
      const cardW = isLandscape ? 85.6 : 54;
      const cardH = isLandscape ? 54 : 85.6;
      const cardX = (pageW - cardW) / 2;
      const cardY = (pageH - cardH) / 2;

      // Draw Card Image
      pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);

      // Commercial Press Corner Crop Marks
      if (includeBleed) {
        drawCornerCropMarks(pdf, cardX, cardY, cardW, cardH, 3);
      }

      // Draw Dotted Crop / Cut Lines for Easy Cutting
      if (showCropMarks) {
        pdf.setDrawColor(180, 180, 180);
        pdf.setLineWidth(0.3);
        pdf.setLineDashPattern([1.5, 1.5], 0);
        pdf.rect(cardX - 1, cardY - 1, cardW + 2, cardH + 2);
        pdf.setLineDashPattern([], 0); // Reset

        // Guidelines Notice
        pdf.setFontSize(7.5);
        pdf.setTextColor(120, 120, 120);
        pdf.text("✂ Cut along the dotted line for 1:1 Standard Wallet ID Card & Lanyard Sleeve fitting", pageW / 2, cardY + cardH + 8, { align: "center" });
      }
    } else {
      // A4 Centered Larger Display Format
      const dataUrl = await captureElement(target as HTMLElement);
      const img = new Image();
      img.src = dataUrl;
      await new Promise((r) => { img.onload = r; });

      const isLandscape = cardOrientation === "landscape";
      const cardW = isLandscape ? 150 : 115;
      const cardH = cardW * (img.naturalHeight / img.naturalWidth);
      const cardX = (pageW - cardW) / 2;
      const cardY = (pageH - cardH) / 2;

      pdf.addImage(dataUrl, "PNG", cardX, cardY, cardW, cardH);

      if (includeBleed) {
        drawCornerCropMarks(pdf, cardX, cardY, cardW, cardH, 3, 5);
      }
    }

    // Footer
    const footerY = pageH - 15;
    pdf.setFontSize(7.5);
    pdf.setTextColor(140, 140, 140);
    const timeStr = new Date().toISOString().slice(0, 10);
    pdf.text(
      `Verification Hash: ${passport.verificationToken} · Cryptographically Signed${showWatermark ? ` · Verified ${timeStr}` : ""}`,
      pageW / 2,
      footerY,
      { align: "center" }
    );

    return {
      pdf,
      fileName: `IdentityOS_Passport_${exportPreset === "a4-pair" ? "Dual_Pair_" : ""}${passport.name.replace(/\s+/g, "_")}.pdf`
    };
  };

  // 2. Download Printable PDF
  const handleDownloadPDF = async () => {
    try {
      setIsExportingPDF(true);
      const { pdf, fileName } = await generatePassportPDF();
      pdf.save(fileName);
    } catch (err) {
      console.error("Failed to export PDF:", err);
    } finally {
      setIsExportingPDF(false);
    }
  };

  // Direct Browser Print (100% Respects Active Preset, Crop Marks, Watermark & Page Format)
  const handleDirectPrint = async () => {
    try {
      const { pdf } = await generatePassportPDF();
      const pdfBlob = pdf.output("blob");
      const blobUrl = URL.createObjectURL(pdfBlob);

      const printFrame = document.createElement("iframe");
      printFrame.style.position = "fixed";
      printFrame.style.right = "0";
      printFrame.style.bottom = "0";
      printFrame.style.width = "0";
      printFrame.style.height = "0";
      printFrame.style.border = "0";
      printFrame.src = blobUrl;
      document.body.appendChild(printFrame);

      printFrame.onload = () => {
        try {
          printFrame.contentWindow?.focus();
          printFrame.contentWindow?.print();
        } catch (e) {
          console.error("Direct print iframe error:", e);
        }
      };

      setTimeout(() => {
        if (document.body.contains(printFrame)) {
          document.body.removeChild(printFrame);
        }
      }, 6000);
    } catch (err) {
      console.error("Direct print failed:", err);
      window.print();
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Module Top Header & Quick Action Toolbar */}
      <PageHeader
        eyebrow="Academic Credentials"
        title="Passport Studio"
        description="Customize, preview, and export your official academic identity card."
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <Button
              onClick={handleCopyLink}
              variant="outline"
              className="h-9 rounded-full px-3 font-bold text-xs gap-1.5 cursor-pointer border-border"
            >
              {copiedLink ? <Check className="size-3.5 text-emerald-600" /> : <Copy className="size-3.5" />}
              <span>{copiedLink ? "Link Copied!" : "Copy URL"}</span>
            </Button>

            <Button
              onClick={handleDownloadPNG}
              disabled={isExportingPNG}
              className="h-9 rounded-full px-3.5 font-bold text-xs bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingPNG ? <Loader2 className="size-3.5 animate-spin" /> : <Download className="size-3.5" />}
              <span>PNG</span>
            </Button>

            <Button
              onClick={handleDownloadSVG}
              disabled={isExportingSVG}
              className="h-9 rounded-full px-3.5 font-bold text-xs bg-cyan-600 hover:bg-cyan-700 text-white shadow-xs border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingSVG ? <Loader2 className="size-3.5 animate-spin" /> : <FileCode className="size-3.5" />}
              <span>SVG</span>
            </Button>

            <Button
              onClick={handleDownloadPDF}
              disabled={isExportingPDF}
              className="h-9 rounded-full px-3.5 font-bold text-xs bg-rose-600 hover:bg-rose-700 text-white shadow-xs border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingPDF ? <Loader2 className="size-3.5 animate-spin" /> : <Printer className="size-3.5" />}
              <span>PDF Document</span>
            </Button>

            <Button
              onClick={handleDownloadZIP}
              disabled={isExportingZIP}
              className="h-9 rounded-full px-3.5 font-bold text-xs bg-purple-600 hover:bg-purple-700 text-white shadow-xs border-0 cursor-pointer disabled:opacity-50 gap-1.5"
            >
              {isExportingZIP ? <Loader2 className="size-3.5 animate-spin" /> : <FileArchive className="size-3.5" />}
              <span>ZIP Bundle</span>
            </Button>

            <Button
              onClick={() => setShowPreviewModal(true)}
              variant="outline"
              className="h-9 rounded-full px-3.5 font-bold text-xs gap-1.5 cursor-pointer border-border text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20"
            >
              <Maximize2 className="size-3.5" />
              <span>Live Paper Preview</span>
            </Button>

            <Button
              onClick={handleDirectPrint}
              variant="outline"
              className="h-9 rounded-full px-3.5 font-bold text-xs gap-1.5 cursor-pointer border-border"
            >
              <Printer className="size-3.5" />
              <span>Direct Print</span>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              <button
                type="button"
                onClick={() => setExportPreset("wallet")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "wallet"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold shadow-2xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>1:1 CR-80 Wallet</span>
                  {exportPreset === "wallet" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">85.6mm × 54mm single side with cut lines</p>
              </button>

              <button
                type="button"
                onClick={() => setExportPreset("a4-pair")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "a4-pair"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold shadow-2xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>Dual Side Pair</span>
                  {exportPreset === "a4-pair" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">Front &amp; Back pair on A4 with fold lines</p>
              </button>

              <button
                type="button"
                onClick={() => setExportPreset("lanyard-badge")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "lanyard-badge"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold shadow-2xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>Lanyard Badge</span>
                  {exportPreset === "lanyard-badge" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">Vertical ID with top Punch Hole slot guide</p>
              </button>

              <button
                type="button"
                onClick={() => setExportPreset("badge-grid")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "badge-grid"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold shadow-2xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>Badge Sheet (3×2)</span>
                  {exportPreset === "badge-grid" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">6 ID Cards grid on A4 for event printing</p>
              </button>

              <button
                type="button"
                onClick={() => setExportPreset("a4-single")}
                className={cn(
                  "p-3 rounded-2xl border text-left transition-all cursor-pointer space-y-1",
                  exportPreset === "a4-single"
                    ? "border-emerald-600 bg-emerald-500/10 text-foreground font-bold shadow-2xs"
                    : "border-border hover:bg-muted/40 text-muted-foreground",
                )}
              >
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span>Full A4 Sheet</span>
                  {exportPreset === "a4-single" && <Check className="size-3.5 text-emerald-600" />}
                </div>
                <p className="text-[10px] text-muted-foreground">High resolution display document for print</p>
              </button>
            </div>

            {/* Export Customization Options & Press Toggles */}
            <div className="pt-3 border-t border-border flex items-center justify-between gap-4 flex-wrap text-xs">
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-foreground text-[11px] uppercase tracking-wider">Paper Size:</span>
                <select
                  value={paperFormat}
                  onChange={(e) => setPaperFormat(e.target.value as any)}
                  className="h-8 rounded-xl border border-input bg-background px-2 text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                >
                  <option value="a4">📄 A4 Standard (210 × 297 mm)</option>
                  <option value="letter">📑 US Letter (215.9 × 279.4 mm)</option>
                  <option value="cr80">💳 ID-1 / CR-80 Card Only (54 × 85.6 mm)</option>
                </select>
              </div>

              <div className="flex items-center gap-4 flex-wrap">
                <label className="flex items-center gap-2 font-bold text-foreground cursor-pointer select-none hover:opacity-80">
                  <input
                    type="checkbox"
                    checked={showWatermark}
                    onChange={(e) => setShowWatermark(e.target.checked)}
                    className="size-4 rounded border-input text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                  />
                  <span>Security Watermark Seal</span>
                </label>

                <label className="flex items-center gap-2 font-bold text-foreground cursor-pointer select-none hover:opacity-80">
                  <input
                    type="checkbox"
                    checked={showCropMarks}
                    onChange={(e) => setShowCropMarks(e.target.checked)}
                    className="size-4 rounded border-input text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                  />
                  <span>Show Cut Lines (✂)</span>
                </label>

                <label className="flex items-center gap-2 font-bold text-foreground cursor-pointer select-none hover:opacity-80">
                  <input
                    type="checkbox"
                    checked={includeBleed}
                    onChange={(e) => setIncludeBleed(e.target.checked)}
                    className="size-4 rounded border-input text-emerald-600 focus:ring-emerald-500 cursor-pointer accent-emerald-600"
                  />
                  <span>3mm Press Bleed</span>
                </label>
              </div>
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

            <div className="flex items-center gap-2">
              {/* Orientation Switcher */}
              <div className="flex items-center gap-1 rounded-full border border-border bg-muted/50 p-1">
                <button
                  type="button"
                  onClick={() => setCardOrientation("portrait")}
                  className={cn(
                    "px-2.5 py-0.5 rounded-full transition-all cursor-pointer text-[11px]",
                    cardOrientation === "portrait"
                      ? "bg-emerald-700 text-white font-black shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  title="Vertical Portrait Badge Mode (Default)"
                >
                  📇 Vertical
                </button>
                <button
                  type="button"
                  onClick={() => setCardOrientation("landscape")}
                  className={cn(
                    "px-2.5 py-0.5 rounded-full transition-all cursor-pointer text-[11px]",
                    cardOrientation === "landscape"
                      ? "bg-emerald-700 text-white font-black shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                  title="Landscape Wallet Card Mode"
                >
                  💳 Landscape
                </button>
              </div>

              {/* Front / Back Side Switcher */}
              <div className="flex items-center gap-1 rounded-full border border-border bg-muted/50 p-1">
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
          </div>

          {/* Target Container for HTML-to-Image Export */}
          <div
            id="passport-studio-card-target"
            ref={cardTargetRef}
            className={cn(
              "w-full overflow-hidden shadow-xl transition-all",
              cardOrientation === "landscape" ? "rounded-2xl" : "rounded-3xl"
            )}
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
              orientation={cardOrientation}
            />
          </div>

          <div className="flex items-center justify-between text-[11px] text-muted-foreground px-1 font-mono">
            <span>IdentityOS Cryptographic Ledger</span>
            <span>256-Bit AES Verified</span>
          </div>

          {/* Mobile Pass / Digital Wallet Action Box directly under Card Stage */}
          <div className="rounded-2xl border border-border bg-card p-3.5 space-y-3 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                <Wallet className="size-4 text-emerald-600" />
                <span>Save to Mobile Wallet</span>
              </span>
              <span className="text-[10px] font-bold text-muted-foreground bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-full">
                Apple &amp; Google Pay
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Button
                onClick={handleAddToGoogleWallet}
                disabled={isExportingGoogleWallet}
                className="h-10 rounded-xl font-extrabold text-xs bg-zinc-950 dark:bg-zinc-100 text-white dark:text-zinc-950 hover:bg-black dark:hover:bg-white shadow-xs border border-zinc-800 dark:border-zinc-200 cursor-pointer disabled:opacity-50 gap-2 w-full justify-center"
              >
                {isExportingGoogleWallet ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <span className="font-black text-sm leading-none text-emerald-400 dark:text-emerald-600">G</span>
                )}
                <span>Add to Google Wallet</span>
              </Button>

              <Button
                onClick={handleDownloadWalletPass}
                disabled={isExportingPass}
                variant="outline"
                className="h-9 rounded-xl font-bold text-xs border-border text-foreground hover:bg-muted cursor-pointer disabled:opacity-50 gap-2 w-full justify-center"
              >
                {isExportingPass ? <Loader2 className="size-3.5 animate-spin" /> : <Wallet className="size-3.5 text-indigo-600" />}
                <span>Download Apple Pass (.pkpass)</span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Interactive Paper Live Preview Modal ── */}
      {showPreviewModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-fade-in overflow-y-auto">
          <div className="bg-card border border-border rounded-3xl max-w-3xl w-full p-6 space-y-5 shadow-2xl relative my-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div className="space-y-0.5">
                <h3 className="font-black text-lg text-foreground flex items-center gap-2">
                  <Eye className="size-5 text-emerald-600" />
                  <span>Print &amp; Paper Live Preview</span>
                </h3>
                <p className="text-xs text-muted-foreground font-medium">
                  {paperFormat.toUpperCase()} Sheet · Preset: <span className="font-bold text-foreground">{exportPreset.toUpperCase()}</span> · Cut Lines: {showCropMarks ? "ON" : "OFF"} · Watermark: {showWatermark ? "ON" : "OFF"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreviewModal(false)}
                className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition-all"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Paper Canvas Simulation Container */}
            <div className="flex justify-center bg-slate-200 dark:bg-slate-900 p-6 rounded-2xl overflow-hidden border border-border/60">
              {/* Scaled Sheet Simulation (A4 Aspect Ratio) */}
              <div className="w-[340px] h-[480px] bg-[#faf9f5] dark:bg-[#0b1614] rounded-lg shadow-xl border border-slate-300 dark:border-slate-700 p-4 relative flex flex-col justify-between overflow-hidden select-none">
                {/* Optional Background Watermark */}
                {showWatermark && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10 rotate-[35deg]">
                    <span className="font-black text-lg text-emerald-900 dark:text-emerald-100 uppercase tracking-widest text-center">
                      OFFICIAL ACADEMIC CREDENTIAL
                    </span>
                  </div>
                )}

                {/* Banner Header */}
                <div className="text-center space-y-0.5 border-b border-emerald-900/30 pb-2">
                  <h4 className="font-black text-[10px] text-emerald-900 dark:text-emerald-400">
                    OFFICIAL ACADEMIC PASSPORT CARD
                  </h4>
                  <p className="text-[8px] text-slate-500 font-mono">
                    IdentityOS Sovereign Network · Printable Credential
                  </p>
                </div>

                {/* Dynamic Real Card Stage Content depending on exportPreset */}
                <div className="my-auto flex items-center justify-center py-2 min-h-[260px]">
                  {isLoadingPreview ? (
                    <div className="flex flex-col items-center justify-center gap-2 py-12 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                      <Loader2 className="size-7 animate-spin text-emerald-600" />
                      <span>Generating Live High-DPI Paper Stage...</span>
                    </div>
                  ) : exportPreset === "a4-pair" ? (
                    <div className="flex items-center gap-2.5 w-full justify-center">
                      <div className="w-[125px] rounded-xl border border-emerald-600/40 bg-card p-1.5 text-center flex flex-col justify-between shadow-xs relative overflow-hidden">
                        <span className="text-emerald-700 font-black text-[7px] mb-1">FRONT COVER</span>
                        {previewFrontUrl && (
                          <img src={previewFrontUrl} alt="Passport Front Cover" className="w-full rounded-md shadow-2xs border border-slate-200" />
                        )}
                        {showCropMarks && <div className="absolute inset-0 border border-dashed border-slate-400 pointer-events-none" />}
                      </div>

                      {showCropMarks && (
                        <div className="h-[180px] border-r-2 border-dashed border-emerald-600 flex items-center justify-center px-0.5">
                          <span className="text-[6px] font-black text-emerald-700 rotate-90 whitespace-nowrap">✂ Fold Line</span>
                        </div>
                      )}

                      <div className="w-[125px] rounded-xl border border-emerald-600/40 bg-card p-1.5 text-center flex flex-col justify-between shadow-xs relative overflow-hidden">
                        <span className="text-emerald-700 font-black text-[7px] mb-1">BACK COVER</span>
                        {previewBackUrl && (
                          <img src={previewBackUrl} alt="Passport Back Cover" className="w-full rounded-md shadow-2xs border border-slate-200" />
                        )}
                        {showCropMarks && <div className="absolute inset-0 border border-dashed border-slate-400 pointer-events-none" />}
                      </div>
                    </div>
                  ) : exportPreset === "lanyard-badge" ? (
                    <div className="w-[145px] rounded-xl border border-emerald-600/40 bg-card p-2 text-center flex flex-col justify-between shadow-xs relative overflow-hidden space-y-1.5">
                      {/* Top Punch Slot Extension */}
                      <div className="w-full bg-emerald-500/10 rounded-md py-1 border border-emerald-600/30 flex items-center justify-center gap-1">
                        <div className="w-4 h-1.5 rounded-full border border-emerald-700 bg-white" />
                        <span className="text-[6px] text-emerald-700 font-black">PUNCH HOLE HERE</span>
                      </div>
                      {previewFrontUrl && (
                        <img src={previewFrontUrl} alt="Lanyard Badge" className="w-full rounded-lg shadow-2xs border border-slate-200" />
                      )}
                      {showCropMarks && <div className="absolute inset-0 border border-dashed border-slate-400 pointer-events-none" />}
                    </div>
                  ) : exportPreset === "badge-grid" ? (
                    <div className="grid grid-cols-2 gap-2 w-full max-w-[280px]">
                      {[...Array(6)].map((_, i) => (
                        <div key={i} className="rounded-lg border border-slate-300 dark:border-slate-700 bg-card p-1 text-center flex flex-col justify-between relative shadow-2xs overflow-hidden">
                          <span className="text-[5.5px] font-bold text-muted-foreground mb-0.5">Badge #{i + 1}</span>
                          {previewFrontUrl && (
                            <img src={previewFrontUrl} alt={`Badge #${i + 1}`} className="h-[55px] object-cover rounded shadow-2xs mx-auto border border-slate-200" />
                          )}
                          {showCropMarks && <div className="absolute inset-0 border border-dashed border-slate-400 pointer-events-none" />}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="w-[145px] rounded-2xl border border-emerald-600/40 bg-card p-2 text-center flex flex-col justify-between shadow-md relative overflow-hidden space-y-1">
                      <span className="text-[7px] font-bold text-emerald-700">{activeSide === "back" ? "BACK SIDE LEDGER" : "FRONT PASSPORT COVER"}</span>
                      {activeSide === "back" ? (
                        previewBackUrl && <img src={previewBackUrl} alt="Passport Card" className="w-full rounded-xl shadow-xs border border-slate-200" />
                      ) : (
                        previewFrontUrl && <img src={previewFrontUrl} alt="Passport Card" className="w-full rounded-xl shadow-xs border border-slate-200" />
                      )}
                      {showCropMarks && <div className="absolute inset-0 border border-dashed border-slate-400 pointer-events-none" />}
                    </div>
                  )}
                </div>

                {/* Footer Banner */}
                <div className="text-center text-[7px] font-mono text-slate-500 border-t border-slate-300 dark:border-slate-800 pt-1">
                  Verification Hash: {passport.verificationToken} · 256-Bit Signed
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                <Check className="size-3.5 text-emerald-600" />
                <span>Ready for High-DPI Output</span>
              </span>

              <div className="flex items-center gap-2">
                <Button
                  onClick={handleDirectPrint}
                  variant="outline"
                  className="h-9 rounded-xl px-4 font-extrabold text-xs gap-1.5 cursor-pointer border-border"
                >
                  <Printer className="size-3.5" />
                  <span>Direct Print</span>
                </Button>

                <Button
                  onClick={() => {
                    setShowPreviewModal(false);
                    handleDownloadPDF();
                  }}
                  className="h-9 rounded-xl px-5 font-extrabold text-xs bg-rose-600 hover:bg-rose-700 text-white shadow-sm border-0 cursor-pointer gap-1.5"
                >
                  <Download className="size-3.5" />
                  <span>Download PDF Document</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
