"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, QrCode, Check, Copy, Fingerprint } from "lucide-react";

interface DigitalIdentityPassportProps {
  name: string;
  handle?: string;
  headline?: string;
  avatarUrl?: string;
  location?: string;
  trustIndex?: number;
  verificationToken?: string;
  verifiedCount?: number;
  academicDegree?: string;
  vaultSecurity?: string;
  className?: string;
}

export function DigitalIdentityPassport({
  name,
  handle = "identity.id",
  avatarUrl,
  location = "BANGLADESH (GLOBAL)",
  trustIndex = 98,
  verificationToken = "IDV-99482757933",
  verifiedCount = 14,
  academicDegree = "M.SC COMPUTER SCIENCE",
  vaultSecurity = "256-BIT AES ENCRYPTED",
  className = "",
}: DigitalIdentityPassportProps) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("http://localhost:3000");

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

  const cleanName = (name || "VERIFIED HOLDER").toUpperCase();
  const rawHandle = handle ? handle.replace(/^@+/, "") : "identity";
  const formattedHandle = `@${rawHandle}`;
  const cleanLocation = (location || "BANGLADESH (GLOBAL)").toUpperCase();

  // Clean Natural Data Fields
  const dataFields = [
    { label: "HOLDER NAME", value: cleanName },
    { label: "IDENTITY HANDLE", value: formattedHandle },
    { label: "LOCATION / ORIGIN", value: cleanLocation },
    { label: "TRUST INDEX", value: `${trustIndex}% OPTIMAL` },
    { label: "VERIFIED PROOFS", value: `${verifiedCount} CERTIFICATES` },
    { label: "ACADEMIC DEGREE", value: academicDegree },
    { label: "ISSUE DATE", value: "03 AUG 2026" },
    { label: "REGISTRATION NO.", value: verificationToken },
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
      <div className="relative z-10 my-auto py-1">
        <div className="rounded-2xl border border-slate-300/80 dark:border-slate-800/80 overflow-hidden shadow-md">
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
                <div className="size-8.5 rounded-full bg-emerald-500/20 border border-emerald-300/80 text-white flex items-center justify-center shadow-sm backdrop-blur-xs shrink-0">
                  <Fingerprint className="size-4.5 text-white" strokeWidth={2.2} />
                </div>
                <div className="text-center leading-none space-y-1">
                  <span className="text-[8.5px] font-black tracking-widest text-emerald-200 uppercase block text-center">
                    ROOT CA AUTHORITY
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

            {/* Large Prominent Verification QR Code Display */}
            <div className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col items-center text-center space-y-1.5">
              <div className="size-22 aspect-square rounded-2xl bg-white p-2 border-2 border-emerald-400/80 shadow-md flex items-center justify-center shrink-0">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(verifyUrl)}`}
                  alt="IdentityOS Verification QR Code"
                  className="size-full object-contain"
                />
              </div>
              <div>
                <span className="text-[9px] font-black text-emerald-700 dark:text-emerald-400 tracking-widest uppercase block">
                  IDENTITYOS VERIFICATION QR
                </span>
                <p className="text-[9.5px] font-semibold text-slate-600 dark:text-slate-300">
                  Scan to verify cryptographic proof on IdentityOS ledger
                </p>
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
                className="fill-white dark:fill-slate-900"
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
                    IOS-994827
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
    </div>
  );
}
