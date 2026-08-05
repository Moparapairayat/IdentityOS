"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, QrCode, Check, Copy, Fingerprint, Github, Linkedin } from "lucide-react";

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
  vaultSecurity?: string;
  className?: string;
  defaultSide?: "front" | "back";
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
  verifiedCount = 14,
  academicDegree = "M.SC COMPUTER SCIENCE",
  vaultSecurity = "256-BIT AES ENCRYPTED",
  className = "",
  defaultSide = "front",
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
  const locationParts = (location || "BANGLADESH (GLOBAL)").split(",").map((s) => s.trim()).filter(Boolean);
  const countryOnly = (locationParts[locationParts.length - 1] || "BANGLADESH (GLOBAL)").toUpperCase();

  // International University Student ID Formatter (Year-DeptCode-RollNo)
  const rawIdDigits = verificationToken.replace(/[^0-9]/g, "");
  const last4Digits = rawIdDigits.length >= 4 ? rawIdDigits.slice(-4) : "7933";
  const formattedStudentId = `2026-0489-${last4Digits}`;

  // Authentic Official Passport & Smart NID MRZ 2-Line Generator
  const mrzNameParts = cleanName.split(/\s+/).filter(Boolean).join("<");
  const mrzLine1 = `P<BGD<${mrzNameParts}${"<".repeat(Math.max(0, 36 - mrzNameParts.length))}`.slice(0, 44);
  const mrzId = formattedStudentId.replace(/[^a-zA-Z0-9]/g, "");
  const mrzLine2 = `${mrzId}BGD0308269M2608037<<<<<<<<<<<<<<<<<<<`.slice(0, 44);

  // Clean Natural Data Fields (Combination A: University Student Passport Theme)
  const dataFields = [
    { label: "STUDENT NAME", value: cleanName },
    { label: "IDENTITY HANDLE", value: formattedHandle },
    { label: "LOCATION / ORIGIN", value: countryOnly },
    { label: "DATE OF BIRTH", value: dateOfBirth },
    { label: "VERIFIED PROOFS", value: `${verifiedCount} CERTIFICATES` },
    { label: "ACADEMIC DEGREE", value: academicDegree },
    { label: "ISSUE DATE", value: "03 AUG 2026" },
    { label: "STUDENT ID NO.", value: formattedStudentId },
  ];

  return (
    <div
      className={`rounded-3xl border border-slate-300 dark:border-slate-800 bg-[#f4f3ee] dark:bg-[#0b1614] text-slate-900 dark:text-slate-100 p-4 shadow-sm flex flex-col justify-between overflow-hidden h-full min-h-0 relative ${className}`}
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
        /* ── BACK SIDE: OFFICIAL SOVEREIGN CREDENTIAL LEDGER BACK COVER (MATCHES FRONT HEIGHT & BOUNDARIES 100%) ── */
        <div className="relative z-10 my-auto py-1">
          <div className="rounded-2xl border border-slate-300/80 dark:border-slate-800/80 overflow-hidden shadow-md bg-white dark:bg-slate-950 flex flex-col justify-between min-h-[570px]">
            {/* COMPACT SLEEK BACK COVER HEADER BANNER */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white py-2.5 px-3 flex items-center justify-between gap-2 border-b border-emerald-500/30">
              {/* Flowing Diagonal Wavy Line Texture SVG */}
              <svg
                className="absolute inset-0 size-full pointer-events-none opacity-30"
                viewBox="0 0 320 60"
                preserveAspectRatio="none"
              >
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

              {/* Compact Sealed Shield Badge */}
              <div className="relative z-10 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl border border-emerald-300/60 bg-[#022c22] text-emerald-200 shadow-md shrink-0">
                <ShieldCheck className="size-4 text-emerald-300" strokeWidth={2} />
                <span className="text-[8px] font-mono font-black tracking-widest uppercase">SEALED LEDGER</span>
              </div>

              {/* IdentityOS Back Cover Title */}
              <div className="relative z-10 flex items-center gap-1.5 text-right shrink-0">
                <div className="text-right leading-none space-y-0.5">
                  <span className="text-[7.5px] font-black tracking-widest text-emerald-200 uppercase block">
                    IDENTITYOS SOVEREIGN
                  </span>
                  <h4 className="text-[11px] font-mono font-black tracking-[0.14em] uppercase leading-none text-white">
                    BACK COVER
                  </h4>
                </div>
                <div className="size-7 rounded-xl border border-emerald-300/80 text-white flex items-center justify-center shrink-0">
                  <Fingerprint className="size-3.5 text-white" strokeWidth={2} />
                </div>
              </div>
            </div>

            {/* AUTHENTIC LEDGER DATA LIST (CLEAN, BOX-FREE, 100% HARMONIOUS WITH FRONT) */}
            <div className="relative overflow-hidden bg-white/70 dark:bg-slate-900/60 p-3.5 space-y-2.5 text-xs flex-1 flex flex-col justify-between">
              {/* Authentic Translucent Background Watermark Security Seal */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
                <div className="size-48 rounded-3xl border-4 border-dashed border-emerald-600 flex items-center justify-center p-4">
                  <Fingerprint className="size-36 text-emerald-800 dark:text-emerald-300" strokeWidth={1.5} />
                </div>
              </div>

              {/* Clean Ledger Rows (No Nested Card Boxes) */}
              <div className="relative z-10 space-y-2.5">
                {/* 1. REGISTERED ADDRESS & EXACT RECTANGULAR SMART IC CHIP (NO TEXT) */}
                <div className="border-b border-slate-200/60 dark:border-slate-800/60 pb-2 space-y-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                      REGISTERED ADDRESS / LOCATION
                    </span>

                    {/* Pure Sharp Rectangular EMV Smart IC Chip (Strict Rectangle, Zero Roundness) */}
                    <div className="w-[46px] h-[34px] rounded-[3px] bg-[#ebb059] border border-[#54380e] shadow-xs relative overflow-hidden flex items-center justify-center shrink-0">
                      <svg
                        viewBox="0 0 100 75"
                        className="w-full h-full text-[#54380e]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="square"
                        strokeLinejoin="miter"
                      >
                        {/* Sharp Square Rectangular Outer Border (rx=2) */}
                        <rect x="1" y="1" width="98" height="73" rx="2" fill="#ebb059" stroke="#54380e" strokeWidth="3.5" />
                        
                        {/* Left Side Horizontal Lines */}
                        <path d="M 1 35 L 42 35" />
                        <path d="M 1 52 L 40 52" />
                        
                        {/* Right Side Horizontal Lines */}
                        <path d="M 58 35 L 99 35" />
                        <path d="M 60 52 L 99 52" />
                        
                        {/* Top-Left Curve */}
                        <path d="M 36 1 C 36 16, 48 18, 42 35" />
                        
                        {/* Bottom-Left Curve */}
                        <path d="M 40 74 C 40 58, 48 56, 40 52" />
                        
                        {/* Top-Right Hook Curve */}
                        <path d="M 54 1 C 54 14, 62 14, 62 20" />
                        <path d="M 58 35 C 58 20, 54 12, 54 1" />
                        
                        {/* Bottom-Right Curve */}
                        <path d="M 60 74 C 60 58, 52 56, 60 52" />
                      </svg>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 leading-snug break-words uppercase block pt-0.5">
                    {cleanLocation}
                  </span>
                </div>

                {/* 2. ISSUING AUTHORITY */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    ISSUING AUTHORITY
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    IdentityOS Registrar
                  </span>
                </div>

                {/* 3. CARD HOLDER ID */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    CARD HOLDER ID
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    {formattedStudentId}
                  </span>
                </div>

                {/* 4. CONTACT EMAIL */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    CONTACT EMAIL
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide truncate max-w-[170px]">
                    {email || "moparapairayat@gmail.com"}
                  </span>
                </div>

                {/* 5. MOBILE PHONE */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
                  <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                    MOBILE PHONE
                  </span>
                  <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide">
                    {phone || "+880 1700-000000"}
                  </span>
                </div>

                {/* 6. VERIFIED SOCIAL PROOFS */}
                <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-2">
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

                {/* 5. PROPERTY NOTICE */}
                <div className="pt-0.5 space-y-0.5 text-[8.5px] font-mono leading-relaxed text-slate-600 dark:text-slate-300">
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider block text-[9px]">
                    PROPERTY &amp; SOVEREIGN NOTICE:
                  </span>
                  This credential card remains the cryptographically sealed property of issuing authority. Found cards should be reported to official ledger.
                </div>
              </div>

              {/* Machine Readable Zone (MRZ 2-Line Code) - Seamless Direct Card Printing Centered */}
              <div className="relative z-10 pt-1.5 pb-0.5 px-0.5 text-center font-mono text-[9px] leading-snug font-extrabold tracking-[0.18em] text-slate-800 dark:text-slate-200 select-none space-y-0.5">
                <div className="truncate text-center">{mrzLine1}</div>
                <div className="truncate text-center">{mrzLine2}</div>
              </div>
            </div>

            {/* ── FOOTER BANNER (#064e3b Dark Emerald Green - MATCHES FRONT FOOTER 100%) ── */}
            <div className="relative overflow-hidden bg-[#064e3b] text-white pt-5 pb-2.5 px-3">
              {/* Flowing Diagonal Wavy Line Texture SVG */}
              <svg
                className="absolute inset-0 size-full pointer-events-none opacity-30"
                viewBox="0 0 320 60"
                preserveAspectRatio="none"
              >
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

              {/* Smooth Subtle Curved Wave SVG Cutout */}
              <svg
                className="absolute -top-[1px] inset-x-0 w-full h-6 pointer-events-none z-10"
                viewBox="0 0 500 25"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,0 C150,22 350,2 500,16 L500,0 L0,0 Z"
                  fill="currentColor"
                  className="text-white dark:text-slate-900"
                  style={{ fill: "currentColor" }}
                />
              </svg>

              <div className="relative z-10 flex items-center justify-between text-[8px] font-mono font-extrabold text-emerald-100 tracking-wider">
                <span>ISO/IEC 7810 COMPLIANT</span>
                <span>256-BIT ENCRYPTED CREDENTIAL</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ── FRONT SIDE ── */
        <div className="relative z-10 my-auto py-1">
          <div className="rounded-2xl border border-slate-300/80 dark:border-slate-800/80 overflow-hidden shadow-md flex flex-col justify-between min-h-[570px]">
          {/* PHOTO & BRAND EMBLEM BANNER (#064e3b Dark Emerald Green Header) */}
          <div className="relative overflow-hidden bg-[#064e3b] text-white p-3.5 flex items-center justify-between gap-3 border-b border-emerald-500/30">
            {/* Flowing Diagonal Wavy Line Texture SVG */}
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

            {/* Passport Portrait Photo (Enlarged High-Res Portrait Frame) */}
            <div className="relative z-10 w-22.5 h-28 sm:w-25 sm:h-31 rounded-2xl border-2 border-emerald-300/90 bg-[#022c22] flex items-center justify-center font-black text-3xl text-emerald-200 shrink-0 overflow-hidden shadow-xl">
              {displayAvatar ? (
                <img src={displayAvatar} alt={name} className="w-full h-full object-cover" />
              ) : (
                initial
              )}
            </div>

            {/* Vertical Monospaced NIKM Security String */}
            <div
              className="relative z-10 hidden sm:block text-[8.5px] font-mono text-emerald-200 tracking-widest font-extrabold select-none whitespace-nowrap"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              IOS-PROVEN {verificationToken.slice(-11)}
            </div>

            {/* IdentityOS Official CA Branding Title */}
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

          {/* AUTHENTIC PRISMA DB DATA FIELDS LIST + LARGE PROMINENT QR CODE */}
          <div className="relative overflow-hidden bg-white/70 dark:bg-slate-900/60 p-3 space-y-1.5 text-xs">
            {/* Authentic Translucent Background Watermark Security Seal */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.06] z-0">
              <div className="size-48 rounded-full border-4 border-dashed border-emerald-600 flex items-center justify-center p-4">
                <Fingerprint className="size-36 text-emerald-800 dark:text-emerald-300" strokeWidth={1.5} />
              </div>
            </div>

            {dataFields.map((field, idx) => (
              <div
                key={idx}
                className="relative z-10 flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-1 last:border-0 last:pb-0"
              >
                <span className="text-[8.5px] font-bold text-slate-500 dark:text-slate-400 tracking-widest uppercase">
                  {field.label}
                </span>
                <span className="text-[10px] font-mono font-black text-slate-900 dark:text-slate-100 tracking-wide truncate max-w-[170px] text-right">
                  {field.value}
                </span>
              </div>
            ))}

            {/* 3 Equal Centered Columns: Pro-Level QR Code (Left) | 3D Foil Verified Seal (Center) | Certified Signature (Right) */}
            <div className="pt-3 pb-1.5 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-3 items-center justify-items-center gap-1.5 px-1 text-center relative overflow-hidden">
              {/* Left Column: Pro-Level Target Frame QR Code + SCAN & VERIFY */}
              <div className="flex flex-col items-center justify-center text-center space-y-1 w-full">
                <div className="relative size-16 sm:size-18 aspect-square rounded-2xl bg-white p-1.5 border-2 border-emerald-500/80 shadow-lg flex items-center justify-center mx-auto group">
                  {/* Corner Target Bracket Accents */}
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
                  SCAN & VERIFY
                </span>
              </div>

              {/* Center Column: Pro-Level 3D Metallic Foil Verified Approval Ribbon Seal */}
              <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                <div className="relative w-22 sm:w-24 h-20 sm:h-22 flex items-center justify-center mx-auto filter drop-shadow-[0_3px_10px_rgba(16,185,129,0.25)]">
                  <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-900 dark:text-emerald-300">
                    <g transform="rotate(-4 100 100)">
                      {/* Left Ribbon Tail */}
                      <path d="M 12 142 L 52 133 L 52 108 L 12 117 L 30 130 Z" fill="currentColor" />
                      <path d="M 12 142 L 52 133 L 52 108 L 15 117 L 30 130 Z" fill="none" stroke="#047857" strokeWidth="3" />

                      {/* Right Ribbon Tail */}
                      <path d="M 188 78 L 148 87 L 148 112 L 188 103 L 170 90 Z" fill="currentColor" />
                      <path d="M 188 78 L 148 87 L 148 112 L 185 103 L 170 90 Z" fill="none" stroke="#047857" strokeWidth="3" />

                      {/* Notched Outer Teeth Ring */}
                      <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="5.5" strokeDasharray="6.5 3.5" />

                      {/* Concentric Inner Foil Rings */}
                      <circle cx="100" cy="100" r="68" fill="none" stroke="currentColor" strokeWidth="3.5" />
                      <circle cx="100" cy="100" r="61" fill="none" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="2" />

                      {/* Stars Array */}
                      {[0, 30, 60, 120, 150, 180, 210, 240, 300, 330].map((angle, i) => (
                        <polygon
                          key={i}
                          points="100,41 103,47 109,47 104.5,50.5 106.5,56.5 100,52.5 93.5,56.5 95.5,50.5 91,47 97,47"
                          fill="currentColor"
                          transform={`rotate(${angle} 100 100)`}
                        />
                      ))}

                      {/* Main Center VERIFIED Banner */}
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

                      {/* Curved APPROVAL Sub-banner Pill */}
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

              {/* Right Column: Pro-Level Author Signature & Certified Seal Block */}
              <div className="flex flex-col items-center justify-center text-center space-y-0.5 w-full">
                <div className="w-full max-w-[115px] flex flex-col items-center relative">
                  {/* Authentic "Authorman" Calligraphy Script Signature SVG (matching sample photo) */}
                  <svg viewBox="0 0 190 70" className="w-28 sm:w-32 h-10 sm:h-11 text-slate-900 dark:text-slate-100 opacity-95 mx-auto filter drop-shadow-xs">
                    {/* Wide Horizontal Cross-Swash Bar on Initial */}
                    <path
                      d="M 8 28 L 78 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />

                    {/* Tall Sharp Peaked Initial 'A' with Descender */}
                    <path
                      d="M 12 28 C 30 20 48 12 55 5 C 57 2 59 3 57 10 L 41 62 C 40 66 43 65 45 58 L 62 25"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Straight Underline Connected from Descender */}
                    <path
                      d="M 43 38 L 138 38"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />

                    {/* Cursive Name Body ('Ayat' / 'Authorman' style) */}
                    <path
                      d="M 64 27 C 67 20 73 18 76 25 L 80 28 C 84 18 90 6 93 16 C 96 26 95 26 98 18 C 100 12 104 11 106 18 C 106 24 102 34 98 36 L 108 26 C 112 18 118 18 122 24 C 126 18 132 18 136 24 C 140 18 146 18 150 25 L 184 25"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* High Loop & Crossbar on 't' */}
                    <path
                      d="M 104 15 L 116 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Signature Underline */}
                  <div className="w-full border-b-2 border-slate-300 dark:border-slate-700 my-0.5" />

                  {/* Author Name */}
                  <span className="text-[8.5px] font-mono text-emerald-700 dark:text-emerald-400 font-black uppercase tracking-wider block truncate max-w-[115px]" title={cleanName}>
                    {cleanName}
                  </span>

                  {/* Author Designation Badge */}
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className="text-[6.5px] font-mono font-bold text-slate-500 dark:text-slate-400 tracking-wider uppercase block">
                      AUTHOR SIGNATURE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ── FOOTER BANNER (#064e3b Dark Emerald Green with Guilloche Wavy Lines Texture) ── */}
          <div className="relative overflow-hidden bg-[#064e3b] text-white pt-5 pb-2.5 px-3">
            {/* Flowing Diagonal Wavy Line Texture SVG (matching top header) */}
            <svg
              className="absolute inset-0 size-full pointer-events-none opacity-30"
              viewBox="0 0 320 60"
              preserveAspectRatio="none"
            >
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

            {/* Smooth Subtle Curved Wave SVG Cutout */}
            <svg
              className="absolute -top-[1px] inset-x-0 w-full h-6 pointer-events-none z-10"
              viewBox="0 0 500 25"
              preserveAspectRatio="none"
            >
              <path
                d="M0,0 C150,22 350,2 500,16 L500,0 L0,0 Z"
                fill="currentColor"
                className="text-white dark:text-slate-900"
                style={{ fill: "currentColor" }}
              />
            </svg>

            <button
              type="button"
              onClick={handleCopyToken}
              className="relative z-10 w-full text-white font-extrabold py-1 px-1 flex items-center justify-between transition-all cursor-pointer border-0 bg-transparent hover:opacity-90"
            >
              <div className="flex items-center gap-2">
                <QrCode className="size-3.5 shrink-0 text-emerald-300" />
                <div className="text-left leading-none">
                  <span className="text-[7px] font-bold uppercase tracking-wider text-emerald-200/80 block">
                    IDENTITYOS PASSPORT NO.
                  </span>
                  <span className="text-[11px] font-mono font-black tracking-wider block mt-0.5">
                    {formattedStudentId}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1 bg-white/15 px-2 py-0.5 rounded-md text-[8.5px] font-bold text-white shrink-0">
                {copied ? <Check className="size-2.5 text-emerald-300" /> : <Copy className="size-2.5" />}
                <span>{copied ? "Copied!" : "Copy Key"}</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
}
