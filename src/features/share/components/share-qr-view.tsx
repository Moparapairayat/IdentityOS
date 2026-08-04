"use client";

import { QrCode, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ShareLinkItem {
  id: string;
  token: string;
  title: string;
  targetRecipient?: string | null;
  qrCodeUrl?: string | null;
  verificationId?: string | null;
}

interface ShareQrViewProps {
  records: ShareLinkItem[];
}

export function ShareQrView({ records }: ShareQrViewProps) {
  if (records.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 dark:border-slate-800 p-12 text-center bg-white/50 dark:bg-slate-900/30 space-y-3">
        <div className="size-12 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
          <QrCode className="size-6" />
        </div>
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">No QR Codes Generated</h3>
        <p className="text-xs text-muted-foreground max-w-sm">
          Create share links to generate instant, scannable QR verification badges for physical resumes and cards.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2.5 border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
        <div className="size-9 rounded-2xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 flex items-center justify-center font-bold">
          <QrCode className="size-4.5" />
        </div>
        <div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-slate-100">QR Verification Center</h3>
          <p className="text-xs text-muted-foreground">High-resolution QR code tokens for instant camera scanning and physical print badges</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {records.map((link) => {
          const qrUrl = link.qrCodeUrl || `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://identityos.org/access/${link.token}`;

          return (
            <div key={link.id} className="rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 p-5 shadow-sm hover:shadow-md hover:border-emerald-500/40 transition-all flex flex-col items-center text-center space-y-3.5">
              <div className="size-44 aspect-square rounded-2xl bg-white p-3 border-2 border-emerald-400/80 shadow-md flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qrUrl} alt={link.title} className="size-full object-contain" />
              </div>

              <div className="space-y-1">
                <h4 className="font-extrabold text-sm text-slate-900 dark:text-slate-100">{link.title}</h4>
                {link.targetRecipient && <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{link.targetRecipient}</p>}
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700 inline-block mt-1">
                  ID: {link.verificationId || link.token}
                </span>
              </div>

              <div className="pt-2 border-t border-slate-200/60 dark:border-slate-800/60 w-full flex justify-center">
                <a
                  href={qrUrl}
                  download={`QR_${link.title}.png`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-8 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs inline-flex items-center gap-1.5 shadow-2xs transition-colors"
                >
                  <Download className="size-3.5" /> Download QR
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
