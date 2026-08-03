"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, QrCode, Check, Copy } from "lucide-react";

interface DigitalIdentityPassportProps {
  name: string;
  handle?: string;
  headline?: string;
  avatarUrl?: string;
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
  trustIndex = 98,
  verificationToken = "IDV-99482757933",
  verifiedCount = 14,
  academicDegree = "M.SC COMPUTER SCIENCE",
  vaultSecurity = "256-BIT AES ENCRYPTED",
  className = "",
}: DigitalIdentityPassportProps) {
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState("https://identityos.io");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const verifyUrl = `${origin}/access/${verificationToken}`;

  const handleCopyToken = () => {
    navigator.clipboard.writeText(verificationToken);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const defaultAvatar = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80";
  const displayAvatar = avatarUrl || defaultAvatar;
  const initial = name ? name.charAt(0).toUpperCase() : "U";

  // Clean Natural Data Fields
  const dataFields = [
    { label: "HOLDER NAME", value: name.toUpperCase() },
    { label: "IDENTITY HANDLE", value: `@${handle}` },
    { label: "DOCUMENT TYPE", value: "TYPE P (DIGITAL)" },
    { label: "TRUST INDEX", value: `${trustIndex}% OPTIMAL` },
    { label: "VERIFIED PROOFS", value: `${verifiedCount} CERTIFICATES` },
    { label: "ACADEMIC DEGREE", value: academicDegree },
    { label: "ISSUE DATE", value: "03 AUG 2026" },
    { label: "REGISTRATION NO.", value: verificationToken },
  ];

  return (
    <div
      className={`rounded-3xl border border-slate-300 dark:border-slate-800 bg-[#f4f3ee] dark:bg-[#0b1614] text-slate-900 dark:text-slate-100 p-4 shadow-xl flex flex-col justify-between overflow-hidden h-full min-h-0 relative ${className}`}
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
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
        <ShieldCheck className="size-64 text-teal-900 dark:text-teal-200" />
      </div>



      {/* ── PHOTO & BRAND EMBLEM BANNER (#064e3b Dark Emerald Green with Wavy Lines) ── */}
      <div className="relative z-10 my-auto py-1 space-y-2">
        <div className="relative overflow-hidden bg-[#064e3b] text-white rounded-2xl p-3.5 flex items-center justify-between gap-3 shadow-lg border border-emerald-500/30">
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
          <div className="relative z-10 w-20 h-25 sm:w-22 sm:h-28 rounded-2xl border-2 border-emerald-300 bg-[#022c22] flex items-center justify-center font-black text-3xl text-emerald-200 shrink-0 overflow-hidden shadow-xl">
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
          <div className="relative z-10 min-w-0 flex-1 text-right space-y-1">
            <div className="flex justify-end items-center gap-1">
              <div className="size-7 rounded-full bg-emerald-800/80 border border-emerald-300/60 text-white flex items-center justify-center shadow-xs">
                <ShieldCheck className="size-4 text-emerald-200" />
              </div>
            </div>
            <span className="text-[8.5px] font-black tracking-widest text-emerald-200 uppercase block">
              ROOT CA AUTHORITY
            </span>
            <h4 className="text-sm font-black tracking-wider text-white uppercase leading-tight">
              IDENTITYOS
            </h4>
          </div>
        </div>

        {/* ── AUTHENTIC PRISMA DB DATA FIELDS LIST + LARGE PROMINENT QR CODE ── */}
        <div className="rounded-xl border border-slate-300/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/60 p-3 space-y-1.5 text-xs">
          {dataFields.map((field, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-800/60 pb-1 last:border-0 last:pb-0"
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
          <div className="pt-2.5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col items-center text-center space-y-1.5">
            <div className="size-24 aspect-square rounded-2xl bg-white p-2 border-2 border-emerald-400/80 shadow-md flex items-center justify-center shrink-0">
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
      </div>

      {/* ── FOOTER: Official IdentityOS Passport Number Floating Button ── */}
      <div className="relative z-10 space-y-1 shrink-0 pt-1">
        <button
          onClick={handleCopyToken}
          className="w-full bg-[#1c786c] hover:bg-[#156056] text-white font-extrabold shadow-md rounded-xl py-2 px-3 flex items-center justify-between transition-all cursor-pointer border-0"
        >
          <div className="flex items-center gap-2">
            <QrCode className="size-4 shrink-0 text-teal-200" />
            <div className="text-left leading-none">
              <span className="text-[7.5px] font-bold uppercase tracking-wider text-teal-200/80 block">
                IDENTITYOS PASSPORT NO.
              </span>
              <span className="text-xs font-mono font-black tracking-wider block mt-0.5">
                IOS-994827
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 bg-white/15 px-2 py-1 rounded-lg text-[9px] font-bold text-white shrink-0">
            {copied ? <Check className="size-3 text-emerald-300" /> : <Copy className="size-3" />}
            <span>{copied ? "Copied!" : "Copy Key"}</span>
          </div>
        </button>
      </div>
    </div>
  );
}
