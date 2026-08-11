"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { createPortal } from "react-dom";
import {
  Printer,
  Download,
  FileBadge,
  X,
  ShieldCheck,
  Award,
  Palette,
  ChevronDown,
  Check,
} from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { toPng } from "html-to-image";
import jsPDF from "jspdf";
import QRCode from "qrcode";

interface AcademicTranscriptGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: any | null;
}

type TemplateTheme = "OTHM_UK" | "IVY_CLASSIC" | "TECH_STEM" | "SOVEREIGN_MINIMAL";

// OTHM UK Security Pattern
const GuillocheFinePattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-35" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="guilloche-fine" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 0,10 Q 5,0 10,10 Q 15,20 20,10 Q 15,0 10,10 Q 5,20 0,10 Z" fill="none" stroke="#0284c7" strokeWidth="0.6" />
        <circle cx="10" cy="10" r="5" fill="none" stroke="#0369a1" strokeWidth="0.4" strokeDasharray="1 1" />
        <path d="M 10,0 L 10,20 M 0,10 L 20,10" fill="none" stroke="#38bdf8" strokeWidth="0.3" opacity="0.7" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#guilloche-fine)" />
  </svg>
);

// Ivy Classic Filigree Royal Pattern
const IvyClassicPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="ivy-classic" width="28" height="28" patternUnits="userSpaceOnUse">
        <path d="M 14,0 L 28,14 L 14,28 L 0,14 Z" fill="none" stroke="#1e3a8a" strokeWidth="0.6" />
        <circle cx="14" cy="14" r="7" fill="none" stroke="#b45309" strokeWidth="0.45" />
        <path d="M 0,0 L 28,28 M 28,0 L 0,28" fill="none" stroke="#1d4ed8" strokeWidth="0.3" opacity="0.6" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#ivy-classic)" />
  </svg>
);

// Silicon Valley Tech STEM Cyber Grid Pattern
const TechStemPattern = () => (
  <svg className="absolute inset-0 size-full pointer-events-none opacity-30" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="tech-stem" width="16" height="16" patternUnits="userSpaceOnUse">
        <rect width="16" height="16" fill="none" stroke="#059669" strokeWidth="0.4" />
        <circle cx="8" cy="8" r="2" fill="none" stroke="#10b981" strokeWidth="0.5" />
        <path d="M 8,0 L 8,16 M 0,8 L 16,8" fill="none" stroke="#34d399" strokeWidth="0.3" opacity="0.5" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#tech-stem)" />
  </svg>
);



export function AcademicTranscriptGeneratorModal({
  isOpen,
  onClose,
  record,
}: AcademicTranscriptGeneratorModalProps) {
  const printRef = useRef<HTMLDivElement>(null);
  const [activeTemplate, setActiveTemplate] = useState<TemplateTheme>("OTHM_UK");
  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const [dropdownCoords, setDropdownCoords] = useState({ top: 0, left: 0 });
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const [logoDataUrl, setLogoDataUrl] = useState<string | null>(null);

  // Generate 100% real, standard, camera-scannable QR Code PNG Data URL
  useEffect(() => {
    if (!record) return;
    let isMounted = true;
    const vId = record.verificationCode || record.verificationId || (record.id ? `ID-TRANSCRIPT-${record.id}` : "ID-TRANSCRIPT-2026-BZGC");
    const origin = typeof window !== "undefined" ? window.location.origin : "https://identityos.org";
    const link = record.verificationUrl || `${origin}/verify/${vId}`;

    QRCode.toDataURL(link, {
      width: 300,
      margin: 1,
      color: {
        dark: "#000000",
        light: "#ffffff",
      },
      errorCorrectionLevel: "M",
    })
      .then((url: string) => {
        if (isMounted) setQrDataUrl(url);
      })
      .catch((err: unknown) => {
        console.error("Failed to generate real QR code:", err);
      });

    return () => {
      isMounted = false;
    };
  }, [record]);

  // Pre-fetch institution logo as a data URL so html-to-image never hits a
  // cross-origin <img> (which makes toPng throw a plain {} object, not an Error)
  useEffect(() => {
    if (!record?.institutionLogo) return;
    const url: string = record.institutionLogo;
    // Skip data URLs and blob URLs — already local
    if (url.startsWith("data:") || url.startsWith("blob:")) {
      setLogoDataUrl(url);
      return;
    }
    let isMounted = true;
    fetch(url)
      .then((res) => res.blob())
      .then((blob) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (isMounted) setLogoDataUrl(reader.result as string);
        };
        reader.readAsDataURL(blob);
      })
      .catch(() => {
        // If fetch fails (CORS etc.) fall back to direct URL — toPng will skip it
        if (isMounted) setLogoDataUrl(url);
      });
    return () => {
      isMounted = false;
    };
  }, [record?.institutionLogo]);

  // Close on outside click
  useEffect(() => {
    if (!themeDropdownOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const trigger = triggerRef.current;
      const panel = document.getElementById("theme-dropdown-portal");
      if (trigger && !trigger.contains(target) && panel && !panel.contains(target)) {
        setThemeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [themeDropdownOpen]);

  const openDropdown = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setDropdownCoords({ top: rect.bottom + 8, left: rect.left });
    }
    setThemeDropdownOpen((p) => !p);
  };

  // Dedicated Print Stylesheet Injection for 100% Pixel Perfect A4 Output
  useEffect(() => {
    const styleId = "transcript-print-style";
    if (!document.getElementById(styleId)) {
      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
        @media print {
          /* Hide main background page elements, dashboard cards, navigation, and dialog backdrops */
          main,
          header,
          nav,
          footer,
          .fixed.inset-0,
          .print-hide,
          button,
          [role="button"] {
            display: none !important;
            visibility: hidden !important;
          }

          body {
            background: white !important;
            margin: 0 !important;
            padding: 0 !important;
          }

          /* Lock #transcript-paper as the sole fixed 210mm x 297mm A4 print target */
          #transcript-paper {
            display: flex !important;
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 210mm !important;
            height: 297mm !important;
            max-width: 210mm !important;
            max-height: 297mm !important;
            margin: 0 !important;
            padding: 12mm 15mm 12mm 15mm !important;
            background: white !important;
            box-shadow: none !important;
            border: none !important;
            border-radius: 0 !important;
            z-index: 99999999 !important;
            box-sizing: border-box !important;
            flex-direction: column !important;
            justify-content: space-between !important;
            visibility: visible !important;
          }

          #transcript-paper * {
            visibility: visible !important;
          }

          @page {
            size: A4 portrait;
            margin: 0;
          }
        }
      `;
      document.head.appendChild(style);
    }
    return () => { document.getElementById("transcript-print-style")?.remove(); };
  }, []);

  const THEMES: { key: TemplateTheme; label: string; accent: string }[] = [
    { key: "OTHM_UK", label: "🇬🇧 OTHM UK Security", accent: "text-emerald-600" },
    { key: "IVY_CLASSIC", label: "🏛️ Ivy Classic Crest", accent: "text-amber-600" },
    { key: "TECH_STEM", label: "⚡ Tech STEM Matrix", accent: "text-sky-600" },
    { key: "SOVEREIGN_MINIMAL", label: "🛡️ Identity Minimal", accent: "text-slate-600" },
  ];

  const activeTheme = THEMES.find((t) => t.key === activeTemplate)!;

  if (!record) return null;

  const verificationId = record.verificationCode || record.verificationId || (record.id ? `ID-TRANSCRIPT-${record.id}` : "ID-TRANSCRIPT-2026-BZGC");
  const serialNumber = record.serialNumber || record.credentialId || `82444267-01-BZGC`;
  const rawDate = record.endDate || record.startDate || record.updatedAt || record.createdAt || "2026-05-28";
  const issueDate = new Date(rawDate).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const studentName = (record.studentName || record.ownerName || record.user?.name || "MOPARA PAIR AYAT").toUpperCase();
  const programTitle = (record.degreeName || record.program || record.fieldOfStudy || "OTHM LEVEL 3 FOUNDATION DIPLOMA IN INFORMATION TECHNOLOGY").toUpperCase();
  const institutionName = (record.institution || record.institutionName || "BITHM COLLEGE OF PROFESSIONALS").toUpperCase();

  const handlePrint = () => {
    const printElement = document.getElementById("transcript-paper");
    if (!printElement) {
      window.print();
      return;
    }

    try {
      // Extract all head styles, links, and stylesheets for 100% 1:1 Tailwind CSS & font rendering
      const headNodes = Array.from(document.head.children);
      const headStyles = headNodes
        .map((node) => {
          if (node.tagName === "STYLE" || node.tagName === "LINK") {
            return node.outerHTML;
          }
          return "";
        })
        .join("\n");

      // Clone transcript paper DOM node
      const clone = printElement.cloneNode(true) as HTMLElement;
      clone.querySelectorAll(".print-hide").forEach((el) => el.remove());

      // Create isolated print iframe
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.top = "-10000px";
      iframe.style.left = "-10000px";
      iframe.style.width = "210mm";
      iframe.style.minHeight = "297mm";
      iframe.style.border = "0";
      iframe.src = "about:blank";
      document.body.appendChild(iframe);

      const win = iframe.contentWindow;
      const doc = iframe.contentDocument || win?.document;

      if (!doc || !win) {
        if (document.body.contains(iframe)) document.body.removeChild(iframe);
        window.print();
        return;
      }

      const htmlContent = `<!DOCTYPE html>
<html>
  <head>
    <title>Official Academic Transcript - ${studentName}</title>
    ${headStyles}
    <style>
      @page {
        size: A4 portrait;
        margin: 0;
      }
      *, ::before, ::after {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        color-adjust: exact !important;
      }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        width: 210mm !important;
        background: white !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
      #transcript-print-wrapper {
        width: 210mm !important;
        height: 297mm !important;
        margin: 0 auto !important;
        padding: 0 !important;
        background: white !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
      }
      #transcript-paper {
        max-width: 210mm !important;
        width: 210mm !important;
        height: 297mm !important;
        margin: 0 !important;
        padding: 8mm 12mm 14mm 12mm !important;
        box-shadow: none !important;
        border: none !important;
        border-radius: 0 !important;
        transform: none !important;
        background: white !important;
        box-sizing: border-box !important;
        display: flex !important;
        flex-direction: column !important;
        justify-content: space-between !important;
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
      }
    </style>
  </head>
  <body>
    <div id="transcript-print-wrapper">${clone.outerHTML}</div>
  </body>
</html>`;

      try {
        doc.open();
        doc.write(htmlContent);
        doc.close();
      } catch {
        doc.documentElement.innerHTML = htmlContent;
      }

      let hasPrinted = false;
      const triggerPrint = () => {
        if (hasPrinted) return;
        hasPrinted = true;
        try {
          win.focus();
          win.print();
        } catch (e) {
          console.warn("Iframe print fallback:", e);
          window.print();
        } finally {
          setTimeout(() => {
            if (document.body.contains(iframe)) {
              document.body.removeChild(iframe);
            }
          }, 1000);
        }
      };

      const imgs = Array.from(doc.images);
      if (imgs.length === 0) {
        setTimeout(triggerPrint, 250);
      } else {
        let loadedCount = 0;
        const onImgDone = () => {
          loadedCount++;
          if (loadedCount >= imgs.length) {
            setTimeout(triggerPrint, 250);
          }
        };
        imgs.forEach((img) => {
          if (img.complete) {
            onImgDone();
          } else {
            img.onload = onImgDone;
            img.onerror = onImgDone;
          }
        });
        // Backup safety timer if images fail to fire events
        setTimeout(triggerPrint, 1200);
      }
    } catch (err) {
      console.warn("Print execution error fallback:", err);
      window.print();
    }
  };

  const handleDownloadPdf = async () => {
    const sourceElem = document.getElementById("transcript-paper") as HTMLElement | null;
    if (!sourceElem) return;

    // 1:1 A4 dimensions at 96 DPI (210mm × 297mm)
    const A4_PX_W = 794;
    const A4_PX_H = 1123;

    // Create an off-screen container completely isolated from modal/viewport constraints
    const offscreenContainer = document.createElement("div");
    offscreenContainer.style.position = "fixed";
    offscreenContainer.style.left = "-9999px";
    offscreenContainer.style.top = "0px";
    offscreenContainer.style.width = `${A4_PX_W}px`;
    offscreenContainer.style.height = `${A4_PX_H}px`;
    offscreenContainer.style.backgroundColor = "#ffffff";
    offscreenContainer.style.zIndex = "-9999";
    offscreenContainer.style.overflow = "hidden";
    offscreenContainer.style.boxSizing = "border-box";

    // Deep clone the transcript DOM node
    const clone = sourceElem.cloneNode(true) as HTMLElement;
    clone.style.width = `${A4_PX_W}px`;
    clone.style.height = `${A4_PX_H}px`;
    clone.style.minWidth = `${A4_PX_W}px`;
    clone.style.minHeight = `${A4_PX_H}px`;
    clone.style.maxWidth = `${A4_PX_W}px`;
    clone.style.maxHeight = `${A4_PX_H}px`;
    clone.style.margin = "0";
    clone.style.padding = "32px 40px 40px 40px"; // Balanced A4 padding
    clone.style.boxSizing = "border-box";
    clone.style.transform = "none";
    clone.style.boxShadow = "none";
    clone.style.border = "none";
    clone.style.borderRadius = "0";

    offscreenContainer.appendChild(clone);
    document.body.appendChild(offscreenContainer);

    // Colour props we need to inline (camelCase = CSSStyleDeclaration keys)
    const COLOR_PROPS = [
      "color", "backgroundColor",
      "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor",
      "outlineColor", "textDecorationColor",
    ] as const;

    const mapToSystemFont = (computed: string): string => {
      const lower = computed.toLowerCase();
      if (lower.includes("georgia") || lower.includes("times") || (lower.includes("serif") && !lower.includes("sans"))) {
        return "Georgia, 'Times New Roman', Times, serif";
      }
      if (lower.includes("mono") || lower.includes("courier") || lower.includes("consolas") || lower.includes("source code")) {
        return "'Courier New', Courier, monospace";
      }
      return "'Segoe UI', Arial, Helvetica, sans-serif";
    };

    try {
      setIsExportingPdf(true);

      // Walk source and clone trees in parallel to copy computed styles & font mappings
      const sourceWalker = document.createTreeWalker(sourceElem, NodeFilter.SHOW_ELEMENT);
      const cloneWalker = document.createTreeWalker(clone, NodeFilter.SHOW_ELEMENT);

      let sNode = sourceWalker.currentNode as HTMLElement | null;
      let cNode = cloneWalker.currentNode as HTMLElement | null;

      while (sNode && cNode) {
        if (sNode instanceof HTMLElement && cNode instanceof HTMLElement) {
          const cs = window.getComputedStyle(sNode);
          for (const p of COLOR_PROPS) {
            const computed = cs[p as keyof CSSStyleDeclaration] as string;
            if (computed) (cNode.style as any)[p] = computed;
          }
          if (cs.fontFamily) {
            cNode.style.fontFamily = mapToSystemFont(cs.fontFamily);
          }
          cNode.style.colorScheme = "light";
        }
        sNode = sourceWalker.nextNode() as HTMLElement | null;
        cNode = cloneWalker.nextNode() as HTMLElement | null;
      }

      // Pre-convert <img> tags in clone to local Data URLs to eliminate CORS issues
      const TRANSPARENT_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
      const blobToDataUrl = (blob: Blob): Promise<string> =>
        new Promise((res, rej) => {
          const reader = new FileReader();
          reader.onloadend = () => res(reader.result as string);
          reader.onerror = rej;
          reader.readAsDataURL(blob);
        });

      const cloneImgs = Array.from(clone.querySelectorAll("img")) as HTMLImageElement[];
      await Promise.all(
        cloneImgs.map(async (img) => {
          const src = img.getAttribute("src") ?? "";
          if (!src || src.startsWith("data:") || src.startsWith("blob:")) return;
          try {
            const res = await fetch(src, { mode: "cors", credentials: "omit" });
            img.src = await blobToDataUrl(await res.blob());
          } catch {
            img.src = TRANSPARENT_GIF;
          }
        })
      );

      // Brief delay for DOM layout calculation inside offscreen container
      await new Promise((r) => setTimeout(r, 120));

      const dataUrl = await toPng(clone, {
        quality: 1,
        pixelRatio: 4, // 4× Pixel Density → 3176px × 4492px (~384 DPI Commercial Press Grade)
        backgroundColor: "#ffffff",
        width: A4_PX_W,
        height: A4_PX_H,
        skipFonts: true,
        filter: (n) => !(n instanceof HTMLElement && n.classList.contains("print-hide")),
        style: {
          backgroundColor: "#ffffff",
          colorScheme: "light",
        },
      });

      // Generate pristine A4 PDF
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
        compress: true,
      });

      // 5mm safe printable margins (200mm × 287mm placement inside 210mm × 297mm A4)
      // Prevents printer hardware margins (5-8mm) and US Letter paper format
      // from clipping the footer, borders, or QR code.
      pdf.addImage(dataUrl, "PNG", 5, 5, 200, 287, undefined, "FAST");

      const cleanFileName = `Official_Academic_Transcript_${studentName.replace(/\s+/g, "_")}_${serialNumber}.pdf`;
      pdf.save(cleanFileName);
    } catch (err) {
      const errMsg = err instanceof Error
        ? err.message
        : (typeof err === "object" ? JSON.stringify(err) : String(err));
      console.error("PDF export failed:", errMsg, err);
    } finally {
      if (document.body.contains(offscreenContainer)) {
        document.body.removeChild(offscreenContainer);
      }
      setIsExportingPdf(false);
    }
  };


  const baseUrl = typeof window !== "undefined" ? window.location.origin : "https://identityos.org";
  const verifyLink = record.verificationUrl || `${baseUrl}/verify/${verificationId}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(verifyLink)}`;

  // Process courses/units list dynamically from record
  const allCourses = record.courses && record.courses.length > 0
    ? record.courses.map((c: any) => ({
      courseCode: c.code || c.courseCode || "L/618/6090",
      courseName: (c.name || c.courseName || "COMPUTER SYSTEMS").toUpperCase(),
      level: c.level || "3",
      credit: c.credit || c.credits || 10,
      ects: c.ects || Math.round((c.credit || 10) / 2),
      grade: (c.grade || "PASS").toUpperCase(),
    }))
    : record.semesters && record.semesters.length > 0
      ? record.semesters.flatMap((s: any) =>
        (s.courses || []).map((c: any) => ({
          courseCode: c.courseCode || c.code || "L/618/6090",
          courseName: (c.courseName || c.name || "COMPUTER SYSTEMS").toUpperCase(),
          level: c.level || "3",
          credit: c.credit || c.credits || 10,
          ects: c.ects || Math.round((c.credit || 10) / 2),
          grade: (c.grade || "PASS").toUpperCase(),
        }))
      )
      : [
        { courseCode: "L/618/6090", courseName: "COMPUTER SYSTEMS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "Y/618/6092", courseName: "NETWORKS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "M/618/6096", courseName: "MOBILE COMMUNICATIONS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "T/618/6097", courseName: "CYBER SECURITY", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "R/618/6091", courseName: "CODING AND WEBSITE DEVELOPMENT", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "A/618/6098", courseName: "SOCIAL MEDIA FOR BUSINESS", level: "3", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "K/618/6099", courseName: "ADVANCED DATA SCIENCE & ML", level: "4", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "H/618/6100", courseName: "CLOUD ARCHITECTURE & DEVOPS", level: "4", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "F/618/6101", courseName: "SOFTWARE ENGINEERING & PATTERNS", level: "4", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "D/618/6102", courseName: "DISTRIBUTED DATABASE SYSTEMS", level: "4", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "B/618/6103", courseName: "ARTIFICIAL INTELLIGENCE & NEURAL NETS", level: "4", credit: 10, ects: 5, grade: "PASS" },
        { courseCode: "J/618/6104", courseName: "BLOCKCHAIN & CRYPTOGRAPHIC LEDGERS", level: "4", credit: 10, ects: 5, grade: "PASS" },
      ];

  const totalCredits = record.credits || allCourses.reduce((acc: number, c: any) => acc + (c.credit || 10), 0);

  const courseCount = allCourses.length;
  const tableCellPadding = courseCount <= 6 ? "py-2 px-2" : courseCount <= 10 ? "py-1 px-1.5" : "py-0.5 px-1";
  const tableFontSize = courseCount <= 6 ? "text-[11px]" : courseCount <= 10 ? "text-[10px]" : "text-[9px]";
  const metadataSpacingClass = courseCount <= 6 ? "space-y-1.5 text-[11px] text-slate-700 font-medium pt-4" : courseCount <= 10 ? "space-y-1 text-[10px] text-slate-700 font-medium pt-2" : "space-y-0 text-[9px] text-slate-700 font-medium pt-1";
  const signatureTopClass = courseCount <= 6 ? "relative z-10 pt-6 space-y-1" : courseCount <= 10 ? "relative z-10 pt-2 space-y-0.5" : "relative z-10 pt-1 space-y-0";
  const footerTopClass = courseCount <= 6 ? "relative z-10 pt-6 mb-5 sm:mb-6 flex items-end justify-between mt-auto" : courseCount <= 10 ? "relative z-10 pt-2 mb-3 sm:mb-4 flex items-end justify-between mt-auto" : "relative z-10 pt-1 mb-2 flex items-end justify-between mt-auto";
  const docSpaceClass = courseCount <= 6 ? "space-y-4 relative z-10" : courseCount <= 10 ? "space-y-2.5 relative z-10" : "space-y-1.5 relative z-10";

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent id="transcript-print-root" className="max-w-3xl w-full max-h-[94vh] overflow-y-auto rounded-3xl border-none bg-transparent p-1 sm:p-3 shadow-none space-y-3 focus:outline-none scrollbar-thin">
        {/* Floating Top Control Action Bar — hidden on print */}
        <div className="print-hide flex items-center justify-between gap-3 bg-white/95 dark:bg-slate-900/95 backdrop-blur-2xl border border-slate-200/80 dark:border-slate-800/80 px-4 py-2 rounded-full shadow-2xl sticky top-0 z-50">
          {/* Left Title Badge */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex size-7 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <FileBadge className="size-4" />
            </div>
            <span className="text-xs font-black tracking-tight text-slate-900 dark:text-slate-100 hidden sm:inline">
              Academic Transcript
            </span>
          </div>

          {/* Center Dropdown Template Switcher */}
          <div className="relative">
            <button
              ref={triggerRef}
              onClick={openDropdown}
              className="flex h-8 items-center gap-1.5 px-3 rounded-full text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-100/90 dark:bg-slate-800/90 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-900 dark:text-slate-100 cursor-pointer shadow-2xs transition-all"
            >
              <Palette className="size-3.5 text-emerald-500" />
              <span className="hidden sm:inline">{activeTheme.label}</span>
              <ChevronDown className={`size-3 text-slate-400 transition-transform duration-200 ${themeDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {themeDropdownOpen && typeof window !== "undefined" && createPortal(
              <div
                id="theme-dropdown-portal"
                style={{ top: dropdownCoords.top, left: dropdownCoords.left }}
                className="fixed z-[99999] min-w-[220px] rounded-2xl border border-slate-200/90 dark:border-slate-700/90 bg-white dark:bg-slate-900 shadow-2xl p-1.5 animate-in fade-in-0 zoom-in-95 duration-150"
              >
                {THEMES.map((t) => (
                  <button
                    key={t.key}
                    onClick={() => { setActiveTemplate(t.key); setThemeDropdownOpen(false); }}
                    className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-bold text-left whitespace-nowrap transition-colors cursor-pointer ${activeTemplate === t.key
                      ? "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                  >
                    <span>{t.label}</span>
                    {activeTemplate === t.key && <Check className="size-3.5 text-emerald-500" />}
                  </button>
                ))}
              </div>,
              document.body
            )}
          </div>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={handleDownloadPdf}
              disabled={isExportingPdf}
              className="h-8 px-3.5 rounded-full text-xs font-bold gap-1.5 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 shadow-xs cursor-pointer"
            >
              {isExportingPdf ? (
                <div className="size-3.5 border-2 border-slate-400 border-t-slate-700 rounded-full animate-spin" />
              ) : (
                <Download className="size-3.5 text-slate-600 dark:text-slate-400" />
              )}
              <span className="hidden sm:inline">
                {isExportingPdf ? "Exporting PDF..." : "Save PDF"}
              </span>
            </Button>
            <Button
              size="sm"
              onClick={handlePrint}
              className="h-8 px-3.5 rounded-full text-xs font-bold gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs cursor-pointer"
            >
              <Printer className="size-3.5" /> <span className="hidden sm:inline">Print</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="size-8 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-400 dark:hover:text-white cursor-pointer"
            >
              <X className="size-4" />
            </Button>
          </div>
        </div>

        {/* Printable Paper Sheet Container */}
        <div className="w-full flex justify-center py-1 overflow-x-auto">
          <div
            id="transcript-paper"
            ref={printRef}
            className={`bg-white px-6 sm:px-8 pt-6 sm:pt-8 pb-10 sm:pb-12 shadow-2xl text-slate-900 relative overflow-hidden print:border-none print:shadow-none font-sans border rounded-none max-w-[700px] w-full mx-auto flex flex-col justify-between h-[990px] min-h-[990px] aspect-[210/297] box-border ${activeTemplate === "IVY_CLASSIC"
              ? "border-amber-700/40"
              : activeTemplate === "TECH_STEM"
                ? "border-emerald-600/40"
                : activeTemplate === "SOVEREIGN_MINIMAL"
                  ? "border-slate-400"
                  : "border-slate-300"
              }`}
          >
            {/* Background Security Pattern per Active Template */}
            <div className="absolute inset-0 pointer-events-none">
              {activeTemplate === "OTHM_UK" && <div className="size-full bg-sky-50/30"><GuillocheFinePattern /></div>}
              {activeTemplate === "IVY_CLASSIC" && <div className="size-full bg-amber-50/20"><IvyClassicPattern /></div>}
              {activeTemplate === "TECH_STEM" && <div className="size-full bg-emerald-50/20"><TechStemPattern /></div>}
              {activeTemplate === "SOVEREIGN_MINIMAL" && <div className="size-full bg-slate-50/50" />}
            </div>

            {/* Inner Border Line Frame per Active Template */}
            {activeTemplate === "OTHM_UK" && (
              <>
                <div className="absolute inset-2.5 sm:inset-3 border border-cyan-800/30 pointer-events-none" />
                <div className="absolute inset-3.5 sm:inset-4 border border-cyan-600/20 pointer-events-none" />
              </>
            )}
            {activeTemplate === "IVY_CLASSIC" && (
              <>
                <div className="absolute inset-3 sm:inset-4 border-2 border-amber-900/60 pointer-events-none" />
                <div className="absolute inset-5 sm:inset-6 border border-blue-900/40 pointer-events-none" />
              </>
            )}
            {activeTemplate === "TECH_STEM" && (
              <>
                <div className="absolute inset-3 sm:inset-4 border border-emerald-600/40 pointer-events-none" />
                <div className="absolute inset-4 sm:inset-5 border border-emerald-500/20 pointer-events-none" />
              </>
            )}
            {activeTemplate === "SOVEREIGN_MINIMAL" && (
              <div className="absolute inset-4 sm:inset-5 border border-slate-300 pointer-events-none" />
            )}

            {/* Top & Middle Document Content Box */}
            <div className={docSpaceClass}>
              {/* Top Left & Right Header Logos - 1:1 Reference Match */}
              <div className="flex items-start justify-between relative z-10 pb-1">
                {/* Top-Left Unified IdentityOS Brand Banner */}
                <div className="flex flex-col text-left">
                  <div className={`flex items-center gap-1 font-black text-2xl tracking-tighter uppercase ${activeTemplate === "IVY_CLASSIC"
                    ? "text-blue-950 font-serif"
                    : activeTemplate === "TECH_STEM"
                      ? "text-emerald-900 font-mono"
                      : activeTemplate === "SOVEREIGN_MINIMAL"
                        ? "text-slate-900 font-mono"
                        : "text-cyan-900 font-sans"
                    }`}>
                    IDENTITYOS
                    <span className="text-xs text-cyan-600 font-bold ml-0.5">®</span>
                  </div>
                  <span className="text-[9px] font-extrabold tracking-widest text-slate-500 uppercase">
                    SOVEREIGN ACADEMIC VAULT ■■■■
                  </span>
                </div>

                {/* Top-Right Institution Logo / Crest */}
                {logoDataUrl && !record.institutionLogo?.includes("unsplash.com") ? (
                  <img
                    src={logoDataUrl}
                    alt={record.institution}
                    className="h-14 max-w-[180px] object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-end text-right">
                    <div className="font-serif font-black text-base text-slate-900 tracking-tight">
                      {institutionName}
                    </div>
                    <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider">
                      OFFICIAL SEAL &amp; STAMP
                    </span>
                  </div>
                )}
              </div>

              {/* Document Title & Learner Information Starting Below Logo */}
              <div className="space-y-4 relative z-10 pt-2">
                <h1 className={`text-xl font-extrabold tracking-tight uppercase ${activeTemplate === "IVY_CLASSIC"
                  ? "text-blue-950 font-serif"
                  : activeTemplate === "TECH_STEM"
                    ? "text-emerald-950 font-mono"
                    : "text-slate-900"
                  }`}>
                  TRANSCRIPT OF ACADEMIC RECORD
                </h1>

                <div className="space-y-1">
                  <h2 className="text-lg font-black uppercase text-slate-900 tracking-wide">
                    {studentName}
                  </h2>
                  <p className={`text-xs font-bold uppercase ${activeTemplate === "IVY_CLASSIC"
                    ? "text-blue-900"
                    : activeTemplate === "TECH_STEM"
                      ? "text-emerald-800 font-mono"
                      : "text-slate-800"
                    }`}>
                    {programTitle}
                  </p>
                  <p className="text-[11px] text-slate-600 max-w-xl leading-relaxed pt-1">
                    The learner has been awarded the following credits by <span className="font-bold text-slate-900">{institutionName}</span> for achieving the required learning outcomes of the unit(s) listed below.
                  </p>
                </div>
              </div>

              {/* Units / Courses Results Table */}
              <div className="relative z-10 pt-2">
                <table className="w-full text-left text-xs font-mono">
                  <thead className={`border-y ${tableFontSize} font-bold text-slate-900 ${activeTemplate === "IVY_CLASSIC"
                    ? "border-amber-800/60 bg-amber-50/40"
                    : activeTemplate === "TECH_STEM"
                      ? "border-emerald-600/60 bg-emerald-50/40"
                      : "border-slate-400"
                    }`}>
                    <tr>
                      <th className="py-2 px-1">UNIT REF</th>
                      <th className="py-2 px-2">TITLE</th>
                      <th className="py-2 px-2 text-center">LEVEL</th>
                      <th className="py-2 px-2 text-center">CREDIT</th>
                      <th className="py-2 px-2 text-center">ECTS</th>
                      <th className="py-2 px-2 text-right">GRADE</th>
                    </tr>
                  </thead>
                  <tbody className={`divide-y divide-slate-200 ${tableFontSize} font-semibold text-slate-800`}>
                    {allCourses.map((c: any, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50/60">
                        <td className={`${tableCellPadding} px-1 font-bold`}>{c.courseCode}</td>
                        <td className={`${tableCellPadding} font-sans font-bold`}>{c.courseName}</td>
                        <td className={`${tableCellPadding} text-center`}>{c.level}</td>
                        <td className={`${tableCellPadding} text-center`}>{c.credit}</td>
                        <td className={`${tableCellPadding} text-center`}>{c.ects}</td>
                        <td className={`${tableCellPadding} text-right font-black text-slate-900`}>{c.grade}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className={`border-t pt-2 text-[10px] font-bold uppercase tracking-tight ${activeTemplate === "IVY_CLASSIC"
                  ? "border-amber-800/60 text-blue-950"
                  : activeTemplate === "TECH_STEM"
                    ? "border-emerald-600/60 text-emerald-950 font-mono"
                    : "border-slate-400 text-slate-800"
                  }`}>
                  TOTAL CREDITS ACHIEVED: {totalCredits} | TOTAL ECTS CREDITS ACHIEVED: {Math.round(totalCredits / 2)} | GRADING TYPE: PASS / FAIL
                </div>
              </div>

              {/* Assessment & Framework Metadata Details */}
              <div className={metadataSpacingClass}>
                <p><span className="font-semibold text-slate-900">Language of assessment:</span> {record.language || "English"}</p>
                <p><span className="font-semibold text-slate-900">European Qualifications Framework (EQF) Level 4</span></p>
                <p className="font-mono text-[10px]">LRN: 260216030 | 270205 | DC1801234 | QAN: 603/7029/4</p>
                <p>The learner has qualified for the above award on {issueDate}</p>
                <p className="pt-2"><span className="font-semibold text-slate-900">Issued on {issueDate}</span></p>
              </div>

              {/* Official Signature Block */}
              <div className={signatureTopClass}>
                <div className="flex flex-col items-start">
                  {/* Authentic Digital Passport Signature SVG for Mopara Pair Ayat */}
                  <div className="h-12 w-52 text-slate-900 select-none -ml-3.5">
                    <svg viewBox="0 0 190 70" className="h-full w-full opacity-95">
                      <path d="M 8 28 L 78 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 43 38 L 138 38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 L 108 26 C 112 18 118 18 136 24 C 140 18 146 18 150 25 L 184 25" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 104 15 L 116 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-xs font-extrabold text-slate-900 leading-none pt-1">Mopara Pair Ayat</p>
                  <p className="text-[11px] text-slate-600 font-medium">Authorised Officer &amp; Signatory</p>
                  <p className="text-[11px] font-bold text-slate-800">{institutionName}</p>
                </div>
              </div>
            </div>

            {/* Bottom Footer Seals, QR Code, and Watermark - EXACT 1:1 CLONE OF SCREENSHOT */}
            <div className={footerTopClass}>
              {/* Left Watermark Text & Bottom-Left Serial Number */}
              <div className="flex flex-col justify-between space-y-4">
                <div className="text-2xl font-black uppercase text-slate-300 tracking-wider leading-tight select-none">
                  ELECTRONIC<br />DOCUMENT
                </div>
                <p className="font-mono text-[10px] font-bold text-slate-700 pt-3">
                  {serialNumber}
                </p>
              </div>

              {/* Right QR Code & Regulator / Crest Seal */}
              <div className="text-right space-y-1.5">
                <div className="inline-flex items-center gap-3">
                  {/* QR Code */}
                  <div className="text-center">
                    <span className="text-[7.5px] font-bold tracking-widest text-slate-500 uppercase block mb-0.5">
                      SCAN TO VERIFY
                    </span>
                    {qrDataUrl ? (
                      <img src={qrDataUrl} alt="Verify QR Code" className="size-14 object-contain mix-blend-multiply" />
                    ) : (
                      <div className="size-14 bg-slate-100 rounded animate-pulse" />
                    )}
                  </div>

                  {/* Regulator / Crest Seal Badge per Active Template */}
                  {activeTemplate === "IVY_CLASSIC" ? (
                    <div className="text-left border-l border-amber-800/40 pl-3">
                      <div className="flex items-center gap-1 text-blue-950 font-serif font-black text-xs tracking-tight">
                        <Award className="size-3.5 text-amber-700" /> IVY CREST
                      </div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-amber-800">
                        OFFICIAL SEAL
                      </div>
                      <div className="text-[7.5px] text-slate-500 font-mono">
                        registry.academic.edu
                      </div>
                    </div>
                  ) : activeTemplate === "TECH_STEM" ? (
                    <div className="text-left border-l border-emerald-600/40 pl-3">
                      <div className="flex items-center gap-1 text-emerald-950 font-mono font-black text-xs tracking-tight">
                        <ShieldCheck className="size-3.5 text-emerald-600" /> VERIFIED
                      </div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-emerald-800 font-mono">
                        ZERO-TRUST
                      </div>
                      <div className="text-[7.5px] text-slate-500 font-mono">
                        identityos.org/verify
                      </div>
                    </div>
                  ) : (
                    <div className="text-left border-l border-slate-300 pl-3">
                      <div className="text-base font-black text-slate-800 leading-none tracking-tight">
                        ofqual
                      </div>
                      <div className="text-[9px] font-black uppercase tracking-widest text-slate-600">
                        REGULATED
                      </div>
                      <div className="text-[7.5px] text-slate-500 font-mono">
                        register.ofqual.gov.uk
                      </div>
                    </div>
                  )}
                </div>

                <p className="text-[8.5px] font-semibold text-slate-600 pt-0.5">
                  Only valid when viewed on verification.othm.org.uk &amp; identityos.org/verify
                </p>
                <p className="text-[8px] font-bold text-slate-500 font-mono tracking-tight">
                  {activeTemplate === "IVY_CLASSIC"
                    ? "Mopara Pair Ayat Personal Academic Registry & Sovereign Credentials Vault"
                    : activeTemplate === "TECH_STEM"
                      ? "Mopara Pair Ayat // Zero-Trust Sovereign Matrix & Cryptographic Credentials Vault"
                      : activeTemplate === "SOVEREIGN_MINIMAL"
                        ? "Mopara Pair Ayat Personal OS • Sovereign Academic Ledger & Identity Vault"
                        : "OTHM Qualifications & Mopara Pair Ayat Sovereign Registry • IdentityOS Verified Credential Vault"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
