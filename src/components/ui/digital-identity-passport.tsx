"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, QrCode, Check, Fingerprint, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

interface DigitalIdentityPassportProps {
  name: string;
  email?: string;
  phone?: string;
  dateOfBirth?: string;
  handle?: string;
  headline?: string;
  avatarUrl?: string;
  location?: string;
  githubUrl?: string;
  linkedInUrl?: string;
  trustIndex?: number;
  verificationToken?: string;
  verifiedCount?: number;
  academicDegree?: string;
  bloodGroup?: string;
  className?: string;
  cardSide?: "front" | "back";
  defaultSide?: "front" | "back";
  orientation?: "portrait" | "landscape";
}

// ── Module-level helpers (must NOT be inside component scope) ──

function parseDobToYYMMDD(dobStr: string): string {
  const months: Record<string, string> = {
    JAN: "01", FEB: "02", MAR: "03", APR: "04", MAY: "05", JUN: "06",
    JUL: "07", AUG: "08", SEP: "09", OCT: "10", NOV: "11", DEC: "12",
  };
  const parts = (dobStr || "12 AUG 2000").trim().split(/\s+/);
  if (parts.length >= 3) {
    const day = parts[0].padStart(2, "0");
    const month = months[parts[1].toUpperCase().slice(0, 3)] || "08";
    const year = parts[2].slice(-2);
    return `${year}${month}${day}`;
  }
  return "000812";
}

function calculateMrzCheckDigit(str: string): number {
  const weights = [7, 3, 1];
  let sum = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    let val = 0;
    if (char >= "0" && char <= "9") val = parseInt(char, 10);
    else if (char >= "A" && char <= "Z") val = char.charCodeAt(0) - 55;
    else val = 0;
    sum += val * weights[i % 3];
  }
  return sum % 10;
}

// ── Shared Sub-Components (extracted to eliminate duplicate SVG blocks) ──

function GoldChipEmblem({ width = 46, height = 34 }: { width?: number; height?: number }) {
  return (
    <div
      className="rounded-[3px] bg-[#ebb059] border border-[#54380e] shadow-xs relative overflow-hidden flex items-center justify-center shrink-0"
      style={{ width, height }}
    >
      <svg
        viewBox="0 0 100 75"
        className="w-full h-full text-[#54380e]"
        fill="none"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="square"
        strokeLinejoin="miter"
      >
        <rect x="1" y="1" width="98" height="73" rx="2" fill="#ebb059" stroke="#54380e" strokeWidth="3.5" />
        <path d="M 1 35 L 42 35" />
        <path d="M 1 52 L 40 52" />
        <path d="M 58 35 L 99 35" />
        <path d="M 60 52 L 99 52" />
        <path d="M 36 1 C 36 16, 48 18, 42 35" />
        <path d="M 40 74 C 40 58, 48 56, 40 52" />
        <path d="M 54 1 C 54 14, 62 14, 62 20" />
        <path d="M 58 35 C 58 20, 54 12, 54 1" />
        <path d="M 60 74 C 60 58, 52 56, 60 52" />
      </svg>
    </div>
  );
}

function FooterGuillocheWaves() {
  return (
    <svg className="absolute inset-0 size-full pointer-events-none opacity-30" viewBox="0 0 320 60" preserveAspectRatio="none">
      {[...Array(8)].map((_, i) => (
        <path
          key={i}
          d={`M -20 ${5 + i * 7} Q 80 ${-10 + i * 6}, 180 ${35 + i * 5} T 340 ${5 + i * 7}`}
          fill="none"
          stroke="#6ee7b7"
          strokeWidth="1.2"
        />
      ))}
    </svg>
  );
}

function FooterWaveBreak() {
  return (
    <svg className="absolute -top-[1px] inset-x-0 w-full h-6 pointer-events-none z-10" viewBox="0 0 500 25" preserveAspectRatio="none">
      <path d="M0,0 C150,22 350,2 500,16 L500,0 L0,0 Z" className="text-white dark:text-slate-900" fill="currentColor" />
    </svg>
  );
}

export function formatDegreeShort(degree?: string): string {
  if (!degree) return "M.Sc in CS";
  const str = degree.trim();
  const uppercase = str.toUpperCase();
  if (uppercase.includes("ELECTRICAL") && uppercase.includes("ELECTRONIC")) return "B.Sc in EEE";
  if (uppercase.includes("COMPUTER SCIENCE") && (uppercase.includes("ENGINEERING") || uppercase.includes("ENG"))) return "B.Sc in CSE";
  if (uppercase.includes("SOFTWARE ENGINEERING")) return "B.Sc in SWE";
  if (uppercase.includes("COMPUTER SCIENCE")) return uppercase.startsWith("M") ? "M.Sc in CS" : "B.Sc in CS";
  if (uppercase.includes("BUSINESS ADMINISTRATION")) return uppercase.startsWith("M") ? "MBA" : "BBA";
  if (uppercase.includes("CIVIL ENGINEERING")) return "B.Sc in CE";
  if (uppercase.includes("MECHANICAL ENGINEERING")) return "B.Sc in ME";
  return str;
}

export function DigitalIdentityPassport({
  name,
  email = "moparapairayat@gmail.com",
  phone = "+880 1700-000000",
  dateOfBirth = "12 AUG 2000",
  handle = "identity.id",
  avatarUrl,
  location = "BANGLADESH (GLOBAL)",
  githubUrl,
  linkedInUrl,
  trustIndex = 98,
  verificationToken = "IDV-99482757933",
  academicDegree = "M.Sc in CS",
  bloodGroup = "O+",
  className = "",
  cardSide: controlledCardSide,
  defaultSide = "front",
  orientation = "portrait",
}: DigitalIdentityPassportProps) {
  const [cardSide, setCardSide] = useState<"front" | "back">(defaultSide);
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    setCardSide(defaultSide);
  }, [defaultSide]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    } else if (process.env.NEXT_PUBLIC_APP_URL) {
      setOrigin(process.env.NEXT_PUBLIC_APP_URL);
    }
  }, []);

  const handleSlug = handle ? handle.replace(/^@+/, "") : "";
  const verifyUrl = handleSlug
    ? `${origin}/${handleSlug}`
    : `${origin}/access/${verificationToken}`;

  const handleCopyToken = () => {
    navigator.clipboard.writeText(verificationToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80";
  const displayAvatar = avatarUrl || defaultAvatar;
  const initial = name ? name.charAt(0).toUpperCase() : "U";

  const cleanName = (name || "MOPARA PAIR AYAT").toUpperCase();
  const rawHandle = handle ? handle.replace(/^@+/, "") : "identity";
  const formattedHandle = `@${rawHandle}`;
  const cleanLocation = (location || "BANGLADESH (GLOBAL)").toUpperCase();
  const locationSegments = cleanLocation.split(",").map((s) => s.trim()).filter(Boolean);
  const countryOnly = locationSegments[locationSegments.length - 1] || cleanLocation;

  // International University Student ID Formatter (Year-DeptCode-RollNo)
  const rawIdDigits = verificationToken.replace(/[^0-9]/g, "");
  const last4Digits = rawIdDigits.length >= 4 ? rawIdDigits.slice(-4) : "7933";
  const formattedStudentId = `2026-0489-${last4Digits}`;

  // Authentic ICAO 9303 Official Passport & Smart NID MRZ 2-Line Dynamic Generator (44 Chars Each - IdentityOS Branded)
  const mrzNameParts = cleanName.split(/\s+/).filter(Boolean).join("<");
  const rawMrzLine1 = `P<IOS<${mrzNameParts}`;
  const mrzLine1 = `${rawMrzLine1}${"<".repeat(Math.max(0, 44 - rawMrzLine1.length))}`.slice(0, 44);

  const rawDocNo = formattedStudentId.replace(/[^a-zA-Z0-9]/g, "").slice(0, 9).padEnd(9, "<");
  const docCheck = calculateMrzCheckDigit(rawDocNo);
  const mrzDob = parseDobToYYMMDD(dateOfBirth);
  const dobCheck = calculateMrzCheckDigit(mrzDob);
  const mrzExp = "270803"; // 03 AUG 2027
  const expCheck = calculateMrzCheckDigit(mrzExp);
  const rawMrzLine2 = `${rawDocNo}${docCheck}IOS${mrzDob}${dobCheck}M${mrzExp}${expCheck}<<<<<<<<<<<<<<`;
  const mrzLine2 = `${rawMrzLine2}${"<".repeat(Math.max(0, 44 - rawMrzLine2.length))}`.slice(0, 44);

  // Clean Natural Data Fields
  const dataFields = [
    { label: "STUDENT NAME", value: cleanName },
    { label: "STUDENT ID NO.", value: formattedStudentId },
    { label: "LOCATION / ORIGIN", value: countryOnly },
    { label: "DATE OF BIRTH", value: dateOfBirth },
    { label: "ACADEMIC DEGREE", value: formatDegreeShort(academicDegree) },
    { label: "IDENTITY HANDLE", value: formattedHandle },
    { label: "ISSUE DATE", value: "03 AUG 2026" },
    { label: "EXPIRY DATE", value: "03 AUG 2027" },
  ];

  if (orientation === "landscape") {
    /* ── LANDSCAPE WALLET CARD VERSION (ISO/IEC 7810 ID-1 STANDARD 85.6mm x 53.98mm) ── */
    return (
      <div
        className={cn(
          "rounded-2xl border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-md flex flex-col justify-between overflow-hidden relative aspect-[85.6/53.98] w-full max-w-full",
          className
        )}
      >
        {/* Official IdentityOS Guilloche Wave Header Pattern */}
        <svg
          className="absolute top-0 inset-x-0 w-full h-12 pointer-events-none opacity-20"
          viewBox="0 0 500 60"
          preserveAspectRatio="none"
        >
          {[...Array(6)].map((_, i) => (
            <path
              key={i}
              d={`M -20 ${10 + i * 8} C 150 ${-10 + i * 5}, 350 ${40 + i * 4}, 520 ${10 + i * 6}`}
              fill="none"
              stroke="#1c786c"
              strokeWidth="1"
            />
          ))}
        </svg>

        {/* Central Watermark Security Seal */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
          <Fingerprint className="size-64 text-emerald-800 dark:text-emerald-200" strokeWidth={1.2} />
        </div>

        {cardSide === "back" ? (
          /* LANDSCAPE BACK SIDE */
          <div className="relative z-10 flex flex-col justify-between h-full w-full">
            {/* LANDSCAPE HEADER BANNER */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white py-1.5 px-3 flex items-center justify-between gap-2 border-b border-emerald-500/30 shrink-0">
              <div className="relative z-10 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-lg border border-emerald-300/60 bg-[#022c22] text-emerald-200 shadow-xs shrink-0">
                <ShieldCheck className="size-3 text-emerald-300" strokeWidth={2} />
                <span className="text-[8px] font-mono font-black tracking-widest uppercase">SEALED LEDGER</span>
              </div>
              <div className="relative z-10 flex items-center gap-2 text-right shrink-0">
                <div className="text-right leading-none space-y-0.5">
                  <span className="text-[7px] font-black tracking-widest text-emerald-200 uppercase block">
                    IDENTITYOS SOVEREIGN
                  </span>
                  <h4 className="text-[10px] font-mono font-black tracking-[0.14em] uppercase leading-none text-white">
                    BACK COVER
                  </h4>
                </div>
                <div className="size-5.5 rounded-lg border border-emerald-300/80 text-white flex items-center justify-center shrink-0">
                  <Fingerprint className="size-3 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>

            {/* LANDSCAPE BACK DATA GRID */}
            <div className="relative z-10 flex-1 bg-white dark:bg-slate-900/60 p-2 sm:p-2.5 flex flex-col justify-between overflow-hidden">
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                <div className="space-y-1 border-r border-slate-200/50 dark:border-slate-800/50 pr-2.5 min-w-0">
                  <div className="pb-0.5 space-y-0.5">
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      REGISTERED LOCATION
                    </span>
                    <span className="text-[8px] font-mono font-black text-slate-900 dark:text-slate-100 block leading-tight break-words line-clamp-2" title={cleanLocation}>
                      {cleanLocation}
                    </span>
                  </div>

                  <div className="pb-0.5">
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      ISSUING AUTHORITY
                    </span>
                    <span className="text-[8.5px] font-mono font-black text-slate-900 dark:text-slate-100 block truncate">
                      IdentityOS Registrar &amp; Head
                    </span>
                  </div>

                  <div className="pb-0.5">
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      CARD HOLDER ID
                    </span>
                    <span className="text-[8.5px] font-mono font-black text-slate-900 dark:text-slate-100 block truncate">
                      {formattedStudentId}
                    </span>
                  </div>

                  <div>
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      CONTACT EMAIL
                    </span>
                    <span className="text-[8.5px] font-mono font-black text-slate-900 dark:text-slate-100 block truncate">
                      {email}
                    </span>
                  </div>
                </div>

                <div className="space-y-1 pl-0.5 min-w-0">
                  <div className="pb-0.5 space-y-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                        MOBILE PHONE
                      </span>
                      {/* Smart NID / Passport Gold Chip Emblem */}
                      <GoldChipEmblem width={30} height={20} />
                    </div>
                    <span className="text-[8.5px] font-mono font-black text-slate-900 dark:text-slate-100 block truncate">
                      {phone}
                    </span>
                  </div>

                  <div className="pb-0.5">
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      BLOOD GROUP
                    </span>
                    <span className="text-[8.5px] font-mono font-black text-rose-600 dark:text-rose-400 block truncate">
                      {bloodGroup || "O+"}
                    </span>
                  </div>

                  <div className="pb-0.5">
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      VERIFIED SOCIAL PROOFS
                    </span>
                    <div className="flex items-center gap-1.5 font-mono text-[7.5px] font-extrabold pt-0.5">
                      <span className="inline-flex items-center gap-0.5 text-emerald-700 dark:text-emerald-400">
                        <Github className="size-2 text-emerald-500" />
                        <span>GITHUB</span>
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-blue-600 dark:text-blue-400">
                        <Linkedin className="size-2 text-blue-500" />
                        <span>LINKEDIN</span>
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[6.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase block">
                      PROPERTY &amp; SOVEREIGN NOTICE
                    </span>
                    <span className="text-[6px] font-mono leading-tight text-slate-600 dark:text-slate-300 block break-words line-clamp-3">
                      This credential card remains the cryptographically sealed property of issuing authority. Found cards should be reported to official ledger.
                    </span>
                  </div>
                </div>
              </div>

              {/* 2-LINE AUTHENTIC MRZ CODE BLOCK (FULL-WIDTH EXPANDED TRACKING) */}
              <div className="pt-1 pb-0.5 border-t border-slate-200/60 dark:border-slate-800/60 text-center font-mono text-[8.5px] sm:text-[9px] leading-tight font-black tracking-[0.24em] sm:tracking-[0.27em] text-slate-900 dark:text-slate-100 select-none space-y-0.5 w-full overflow-hidden whitespace-nowrap px-0.5">
                <div className="truncate text-center">{mrzLine1}</div>
                <div className="truncate text-center">{mrzLine2}</div>
              </div>
            </div>

            {/* MRZ FOOTER */}
            <div className="relative z-10 bg-[#064e3b] text-white py-1 px-3 flex items-center justify-between text-[8px] font-mono font-extrabold tracking-wider shrink-0">
              <span>ISO/IEC 7810 COMPLIANT</span>
              <span>256-BIT ENCRYPTED CREDENTIAL</span>
            </div>
          </div>
        ) : (
          /* LANDSCAPE FRONT SIDE */
          <div className="relative z-10 flex flex-col justify-between h-full w-full">
            {/* PHOTO & BRAND EMBLEM BANNER (#064e3b Dark Emerald Green Header) */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white py-1.5 px-3 flex items-center justify-between gap-2 border-b border-emerald-500/30 shrink-0">
              <svg
                className="absolute inset-0 size-full pointer-events-none opacity-30"
                viewBox="0 0 500 80"
                preserveAspectRatio="none"
              >
                {[...Array(10)].map((_, i) => (
                  <path
                    key={i}
                    d={`M -20 ${10 + i * 7} Q 150 ${-10 + i * 6}, 350 ${35 + i * 5} T 540 ${10 + i * 7}`}
                    fill="none"
                    stroke="#6ee7b7"
                    strokeWidth="1.2"
                  />
                ))}
              </svg>

              <div className="relative z-10 flex items-center gap-2">
                <div className="size-6 rounded-full border border-emerald-300/80 text-white flex items-center justify-center shrink-0">
                  <Fingerprint className="size-3.5 text-white" strokeWidth={2.2} />
                </div>
                <div className="text-left leading-none space-y-0.5">
                  <span className="text-[7px] font-black tracking-widest text-emerald-200 uppercase block">
                    ACADEMIC PASSPORT
                  </span>
                  <h4 className="text-[12px] font-mono font-black tracking-[0.18em] uppercase leading-none">
                    <span className="text-white">IDENTITY</span>
                    <span className="text-emerald-300 font-sans font-black ml-0.5">OS</span>
                  </h4>
                </div>
              </div>

              <div className="relative z-10 text-right font-mono text-[8px] text-emerald-200 font-extrabold tracking-wider">
                IOS-PROVEN {verificationToken.slice(-11)}
              </div>
            </div>

            {/* LANDSCAPE BODY CONTAINER: TOP PHOTO + DATA FIELDS | BOTTOM SIGNATURE BADGES BLOCK */}
            <div className="relative z-10 flex-1 bg-white dark:bg-slate-900/60 p-2 sm:p-2.5 flex flex-col justify-between overflow-hidden">
              {/* TOP SECTION: PHOTO (LEFT) + 2-COLUMN UNTRUNCATED DATA FIELDS GRID (RIGHT) */}
              <div className="flex items-center gap-2.5">
                {/* Photo Frame (Perfect Symmetrical Passport Size) */}
                <div className="w-21 h-27 sm:w-23 sm:h-29 rounded-[10px] border-2 border-emerald-300/90 bg-[#022c22] flex items-center justify-center font-black text-2xl text-emerald-200 overflow-hidden shrink-0 shadow-md">
                  {displayAvatar ? (
                    <img src={displayAvatar} alt={name} className="w-full h-full object-cover" />
                  ) : (
                    initial
                  )}
                </div>

                {/* 2-Column Vertical-Stacked Data Fields Grid (Clean Line-Less Layout) */}
                <div className="flex-1 grid grid-cols-2 gap-x-2 gap-y-1 text-[8.5px] min-w-0">
                  {dataFields.map((field, idx) => (
                    <div key={idx} className="flex flex-col min-w-0 py-0.5">
                      <span className="font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase text-[6.5px] leading-tight truncate">
                        {field.label}
                      </span>
                      <span className="font-mono font-black text-slate-900 dark:text-slate-100 text-[8.5px] leading-tight truncate" title={field.value}>
                        {field.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* BOTTOM SECTION: 3 COLUMNS BADGES (QR CODE | 3D SEAL | AUTHOR SIGNATURE) */}
              <div className="pt-1.5 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 items-center justify-items-center gap-1 text-center shrink-0">
                {/* Left Column: QR Code + SCAN & VERIFY */}
                <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                  <div className="relative size-9 sm:size-10 aspect-square rounded-lg bg-white p-0.5 border border-emerald-500/80 shadow-2xs flex items-center justify-center mx-auto">
                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(verifyUrl)}`}
                      alt="IdentityOS QR Code"
                      className="size-full object-contain"
                    />
                  </div>
                  <span className="text-[6.5px] font-mono font-black text-emerald-800 dark:text-emerald-400 tracking-wider uppercase block leading-none">
                    SCAN &amp; VERIFY
                  </span>
                </div>

                {/* Center Column: 3D Verified Approval Ribbon Seal */}
                <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                  <div className="relative w-14 h-9 sm:w-16 sm:h-10 flex items-center justify-center mx-auto filter drop-shadow-2xs">
                    <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-900 dark:text-emerald-300">
                      <g transform="rotate(-4 100 100)">
                        <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="5.5" strokeDasharray="6.5 3.5" />
                        <circle cx="100" cy="100" r="68" fill="none" stroke="currentColor" strokeWidth="3.5" />
                        <circle cx="100" cy="100" r="61" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
                        <g>
                          <rect x="20" y="78" width="160" height="42" rx="4" fill="#ffffff" stroke="currentColor" strokeWidth="4.5" />
                          <text
                            x="100"
                            y="107"
                            textAnchor="middle"
                            fill="currentColor"
                            className="font-black font-sans"
                            style={{ fontSize: "23px", fontWeight: 950, letterSpacing: "0.15em" }}
                          >
                            VERIFIED
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <span className="text-[6px] font-mono font-black text-emerald-800 dark:text-emerald-400 tracking-widest uppercase block leading-none">
                    SECURITY SEAL
                  </span>
                </div>

                {/* Right Column: Author Signature & Certified Seal Block */}
                <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                  <div className="w-full max-w-[95px] flex flex-col items-center relative">
                    <svg viewBox="0 0 190 70" className="w-18 h-6 text-slate-900 dark:text-slate-100 opacity-95 mx-auto">
                      <path d="M 8 28 L 78 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 43 38 L 138 38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 L 108 26 C 112 18 118 18 136 24 C 140 18 146 18 150 25 L 184 25" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 104 15 L 116 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <div className="w-full border-b border-slate-300 dark:border-slate-700 my-0.5" />
                    <span className="text-[7.5px] font-mono text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider block truncate max-w-[95px]" title={cleanName}>
                      {cleanName}
                    </span>
                    <span className="text-[5.5px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase block leading-none">
                      AUTHOR SIGNATURE
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER BAR */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white py-1 px-3 flex items-center justify-center shrink-0 text-center">
              <button
                type="button"
                onClick={handleCopyToken}
                className="relative z-10 w-full text-white font-extrabold flex items-center justify-center gap-1.5 cursor-pointer border-0 bg-transparent hover:opacity-90 mx-auto"
              >
                <QrCode className="size-3 shrink-0 text-emerald-300" />
                <span className="text-[9px] font-mono font-black tracking-wider text-center">
                  PASSPORT NO: {formattedStudentId}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* ── DEFAULT PORTRAIT VERSION (EXACT UNTOUCHED ORIGINAL PORTRAIT BADGE) ── */
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-300/80 dark:border-slate-800/80 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 shadow-md flex flex-col justify-between overflow-hidden relative aspect-[53.98/85.6] w-full max-w-full",
        className
      )}
    >
      {/* Official IdentityOS Guilloche Wave Header Pattern */}
      <svg
        className="absolute top-0 inset-x-0 w-full h-16 pointer-events-none opacity-20"
        viewBox="0 0 300 60"
        preserveAspectRatio="none"
      >
        {[...Array(6)].map((_, i) => (
          <path
            key={i}
            d={`M -20 ${10 + i * 8} C 80 ${-10 + i * 5}, 180 ${40 + i * 4}, 320 ${10 + i * 6}`}
            fill="none"
            stroke="#1c786c"
            strokeWidth="1"
          />
        ))}
      </svg>

      {/* Central Watermark Security Seal */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.04]">
        <Fingerprint className="size-72 text-emerald-800 dark:text-emerald-200" strokeWidth={1.2} />
      </div>

      {/* ── UNIFIED SOVEREIGN PASSPORT CARD BODY CONTAINER ── */}
      {cardSide === "back" ? (
        /* ── BACK SIDE ── */
        <div className="relative z-10 flex flex-col justify-between h-full w-full">
            {/* TALL SOVEREIGN BACK COVER HEADER BANNER (MATCHES FRONT PHOTO HEADER HEIGHT) */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white py-4.5 px-3.5 flex items-center justify-between gap-3 border-b border-emerald-500/30">
              <FooterGuillocheWaves />

              <div className="relative z-10 flex items-center gap-2.5">
                <div className="size-9 sm:size-10 rounded-full border border-emerald-300/80 text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="size-5 text-emerald-300" strokeWidth={2} />
                </div>
                <div className="text-left leading-none space-y-1">
                  <span className="text-[8px] sm:text-[9px] font-black tracking-widest text-emerald-200 uppercase block whitespace-nowrap">
                    IDENTITYOS SOVEREIGN
                  </span>
                  <h4 className="text-[15px] font-mono font-black tracking-[0.22em] uppercase leading-none text-white">
                    BACK COVER
                  </h4>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-2">
                <GoldChipEmblem width={48} height={36} />
              </div>
            </div>

            {/* AUTHENTIC LEDGER DATA LIST */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-900/60 p-3.5 space-y-2 text-xs flex-1 flex flex-col justify-between">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
                <div className="size-48 rounded-full border-4 border-dashed border-emerald-600 flex items-center justify-center p-4">
                  <Fingerprint className="size-36 text-emerald-800 dark:text-emerald-300" strokeWidth={1.5} />
                </div>
              </div>

              <div className="relative z-10 space-y-1.5">
                <div className="flex items-start justify-between py-1 gap-2">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase shrink-0 pt-0.5">
                    REGISTERED LOCATION
                  </span>
                  <span className="text-[9px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-tight text-right leading-tight break-words max-w-[210px]" title={cleanLocation}>
                    {cleanLocation}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    ISSUING AUTHORITY
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    IdentityOS Registrar &amp; Head
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    CARD HOLDER ID
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    {formattedStudentId}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    CONTACT EMAIL
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide truncate max-w-[170px]">
                    {email}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    MOBILE PHONE
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    {phone}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    BLOOD GROUP
                  </span>
                  <span className="text-[10px] font-mono font-black text-rose-600 dark:text-rose-400 tracking-wide">
                    {bloodGroup || "O+"}
                  </span>
                </div>

                <div className="flex items-center justify-between py-1">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    VERIFIED SOCIAL PROOFS
                  </span>
                  <div className="flex items-center gap-2 font-mono text-[8.5px] font-extrabold">
                    <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                      <Github className="size-2.5 text-emerald-500" />
                      <span>GITHUB</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400">
                      <Linkedin className="size-2.5 text-blue-500" />
                      <span>LINKEDIN</span>
                    </span>
                  </div>
                </div>

                <div className="pt-2 pb-1 border-t border-slate-200/80 dark:border-slate-800/80 space-y-0.5 text-[8.5px] font-mono leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block text-[8.5px]">
                    PROPERTY &amp; SOVEREIGN NOTICE:
                  </span>
                  This credential card remains the cryptographically sealed property of issuing authority. Found cards should be reported to official ledger.
                </div>
              </div>

              {/* 2-LINE AUTHENTIC MRZ CODE BLOCK */}
              <div className="pt-2.5 pb-1 border-t border-slate-200/80 dark:border-slate-800/80 text-center font-mono text-[9.5px] leading-snug font-extrabold tracking-[0.2em] text-slate-800 dark:text-slate-200 select-none space-y-0.5">
                <div className="truncate text-center">{mrzLine1}</div>
                <div className="truncate text-center">{mrzLine2}</div>
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#064e3b] text-white pt-5 pb-3 px-3.5">
              <FooterGuillocheWaves />
              <FooterWaveBreak />

              <div className="relative z-10 flex items-center justify-between text-[8.5px] font-mono font-extrabold text-emerald-100 tracking-wider">
                <span>ISO/IEC 7810 COMPLIANT</span>
                <span>256-BIT ENCRYPTED CREDENTIAL</span>
              </div>
            </div>
        </div>
      ) : (
        /* ── FRONT SIDE ── */
        <div className="relative z-10 flex flex-col justify-between h-full w-full">
            {/* PHOTO & BRAND EMBLEM BANNER (#064e3b Dark Emerald Green Header) */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white p-3.5 flex items-center justify-between gap-3 border-b border-emerald-500/30">
              <svg
                className="absolute inset-0 size-full pointer-events-none opacity-30"
                viewBox="0 0 320 120"
                preserveAspectRatio="none"
              >
                {[...Array(14)].map((_, i) => (
                  <path
                    key={i}
                    d={`M -20 ${15 + i * 7} Q 80 ${-15 + i * 8}, 180 ${45 + i * 6} T 340 ${15 + i * 7}`}
                    fill="none"
                    stroke="#6ee7b7"
                    strokeWidth="1.2"
                  />
                ))}
              </svg>

              <div className="relative z-10 w-22.5 h-28 sm:w-25 sm:h-31 rounded-2xl border-2 border-emerald-300/90 bg-[#022c22] flex items-center justify-center font-black text-3xl text-emerald-200 shrink-0 overflow-hidden shadow-xl">
                {displayAvatar ? (
                  <img src={displayAvatar} alt={name} className="w-full h-full object-cover" />
                ) : (
                  initial
                )}
              </div>

              <div
                className="relative z-10 hidden sm:block text-[8.5px] font-mono text-emerald-200 tracking-widest font-extrabold select-none whitespace-nowrap"
                style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
              >
                IOS-PROVEN {verificationToken.slice(-11)}
              </div>

              <div className="relative z-10 min-w-0 flex-1 text-center flex justify-center items-center -mt-1">
                <div className="flex items-center gap-2 text-center">
                  <div className="size-8.5 rounded-full border border-emerald-300/80 text-white flex items-center justify-center shrink-0">
                    <Fingerprint className="size-4.5 text-white" strokeWidth={2.2} />
                  </div>
                  <div className="text-center leading-none space-y-1">
                    <span className="text-[7.5px] sm:text-[8.5px] font-black tracking-widest text-emerald-200 uppercase block text-center whitespace-nowrap">
                      ACADEMIC PASSPORT
                    </span>
                    <h4 className="text-[14.5px] font-mono font-black tracking-[0.22em] uppercase leading-none mt-0.5 flex items-center justify-center">
                      <span className="bg-gradient-to-r from-white via-slate-100 to-emerald-200 bg-clip-text text-transparent">
                        IDENTITY
                      </span>
                      <span className="text-emerald-300 font-sans font-black tracking-widest ml-0.5 drop-shadow-[0_0_8px_rgba(110,231,183,0.6)]">
                        OS
                      </span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* AUTHENTIC DATA FIELDS LIST */}
            <div className="relative overflow-hidden bg-white dark:bg-slate-900/60 p-3 space-y-1.5 text-xs">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
                <div className="size-48 rounded-full border-4 border-dashed border-emerald-600 flex items-center justify-center p-4">
                  <Fingerprint className="size-36 text-emerald-800 dark:text-emerald-300" strokeWidth={1.5} />
                </div>
              </div>

              {dataFields.map((field, idx) => (
                <div
                  key={idx}
                  className="relative z-10 flex items-center justify-between py-1"
                >
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    {field.label}
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide truncate max-w-[170px] text-right">
                    {field.value}
                  </span>
                </div>
              ))}

              <div className="pt-3 pb-1.5 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 items-center justify-items-center gap-1.5 px-1 text-center relative overflow-hidden">
                <div className="flex flex-col items-center justify-center text-center space-y-1 w-full">
                  <div className="relative size-16 sm:size-18 aspect-square rounded-2xl bg-white p-1.5 border-2 border-emerald-500/80 shadow-lg flex items-center justify-center mx-auto group">
                    <span className="absolute -top-1 -left-1 size-2 border-t-2 border-l-2 border-emerald-600 rounded-tl-xs" />
                    <span className="absolute -top-1 -right-1 size-2 border-t-2 border-r-2 border-emerald-600 rounded-tr-xs" />
                    <span className="absolute -bottom-1 -left-1 size-2 border-b-2 border-l-2 border-emerald-600 rounded-bl-xs" />
                    <span className="absolute -bottom-1 -right-1 size-2 border-b-2 border-r-2 border-emerald-600 rounded-br-xs" />

                    <img
                      src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(verifyUrl)}`}
                      alt="IdentityOS Verification QR Code"
                      className="size-full object-contain"
                    />
                  </div>
                  <span className="text-[7.5px] sm:text-[8px] font-mono font-black text-emerald-800 dark:text-emerald-400 tracking-[0.14em] uppercase block">
                    SCAN &amp; VERIFY
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                  <div className="relative w-22 sm:w-24 h-20 sm:h-22 flex items-center justify-center mx-auto filter drop-shadow-[0_3px_10px_rgba(16,185,129,0.25)]">
                    <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-900 dark:text-emerald-300">
                      <g transform="rotate(-4 100 100)">
                        <path d="M 12 142 L 52 133 L 52 108 L 12 117 L 30 130 Z" fill="currentColor" />
                        <path d="M 12 142 L 52 133 L 52 108 L 15 117 L 30 130 Z" fill="none" stroke="#047857" strokeWidth="3" />
                        <path d="M 188 78 L 148 87 L 148 112 L 188 103 L 170 90 Z" fill="currentColor" />
                        <path d="M 188 78 L 148 87 L 148 112 L 185 103 L 170 90 Z" fill="none" stroke="#047857" strokeWidth="3" />
                        <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="5.5" strokeDasharray="6.5 3.5" />
                        <circle cx="100" cy="100" r="68" fill="none" stroke="currentColor" strokeWidth="3.5" />
                        <circle cx="100" cy="100" r="61" fill="none" stroke="currentColor" strokeWidth="1.5" />
                        <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="2" />
                        {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((angle, i) => (
                          <polygon
                            key={i}
                            points="100,41 103,47 109,47 104.5,50.5 106.5,56.5 100,52.5 93.5,56.5 95.5,50.5 91,47 97,47"
                            fill="currentColor"
                            transform={`rotate(${angle} 100 100)`}
                          />
                        ))}
                        <g>
                          <rect x="20" y="78" width="160" height="42" rx="4" fill="#ffffff" stroke="currentColor" strokeWidth="4.5" />
                          <rect x="23" y="81" width="154" height="36" rx="3" fill="none" stroke="currentColor" strokeWidth="1.5" />
                          <text
                            x="100"
                            y="107"
                            textAnchor="middle"
                            fill="currentColor"
                            className="font-black font-sans"
                            style={{ fontSize: "23px", fontWeight: 950, letterSpacing: "0.15em" }}
                          >
                            VERIFIED
                          </text>
                        </g>
                        <g transform="translate(0 16)">
                          <path d="M 50 106 Q 100 120 150 106 L 144 123 Q 100 137 56 123 Z" fill="currentColor" stroke="currentColor" strokeWidth="1" />
                          <text
                            x="100"
                            y="122"
                            textAnchor="middle"
                            fill="#ffffff"
                            className="font-black font-mono"
                            style={{ fontSize: "10.5px", fontWeight: 900, letterSpacing: "0.18em" }}
                          >
                            APPROVAL
                          </text>
                        </g>
                      </g>
                    </svg>
                  </div>
                  <span className="text-[7px] font-mono font-black text-emerald-800 dark:text-emerald-400 tracking-widest uppercase block">
                    SECURITY SEAL
                  </span>
                </div>

                <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                  <div className="w-full max-w-[115px] flex flex-col items-center relative">
                    <svg viewBox="0 0 190 70" className="w-28 sm:w-32 h-10 sm:h-11 text-slate-900 dark:text-slate-100 opacity-95 mx-auto filter drop-shadow-xs">
                      <path d="M 8 28 L 78 28" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
                      <path d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 43 38 L 138 38" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      <path d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 L 108 26 C 112 18 118 18 136 24 C 140 18 146 18 150 25 L 184 25" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M 104 15 L 116 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    <div className="w-full border-b-2 border-slate-300 dark:border-slate-700 my-0.5" />
                    <span className="text-[8.5px] font-mono text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider block truncate max-w-[115px]" title={cleanName}>
                      {cleanName}
                    </span>
                    <div className="flex items-center gap-1 mt-0.5">
                      <span className="text-[6.5px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase block">
                        AUTHOR SIGNATURE
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FOOTER BANNER */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white pt-5 pb-2.5 px-3">
              <FooterGuillocheWaves />
              <FooterWaveBreak />

              <button
                type="button"
                onClick={handleCopyToken}
                className="relative z-10 w-full text-white font-extrabold py-1 px-1 flex items-center justify-start gap-2 transition-all cursor-pointer border-0 bg-transparent hover:opacity-90"
              >
                {copied ? (
                  <Check className="size-3.5 shrink-0 text-emerald-300 animate-in zoom-in" />
                ) : (
                  <QrCode className="size-3.5 shrink-0 text-emerald-300" />
                )}
                <div className="text-left leading-none">
                  <span className="text-[7px] font-bold uppercase tracking-wider text-emerald-200/80 block">
                    {copied ? "COPIED TO CLIPBOARD!" : "IDENTITYOS PASSPORT NO."}
                  </span>
                  <span className="text-[11px] font-mono font-black tracking-wider block mt-0.5">
                    {formattedStudentId}
                  </span>
                </div>
              </button>
            </div>
        </div>
      )}
    </div>
  );
}
