"use client";

import { QrCode, Download, Printer, ExternalLink, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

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
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border p-12 text-center bg-card">
        <QrCode className="size-8 text-primary mb-2" />
        <h3 className="text-lg font-semibold">No QR Codes Generated</h3>
        <p className="text-sm text-muted-foreground max-w-sm mt-1">
          Create share links to generate instant, scannable QR verification badges for physical resumes and cards.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-border/60 pb-3">
        <h3 className="text-lg font-bold flex items-center gap-2 text-foreground">
          <QrCode className="size-5 text-primary" />
          Scannable QR Verification & Access Badges
        </h3>
        <p className="text-xs text-muted-foreground">
          High-resolution QR code tokens for instant camera scanning, physical resume printing, and verification badges
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {records.map((link) => {
          const qrUrl = link.qrCodeUrl || `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=https://identityos.org/access/${link.token}`;

          return (
            <div key={link.id} className="rounded-2xl border border-border bg-card p-5 shadow-sm flex flex-col items-center text-center space-y-3">
              <div className="rounded-xl border border-border/80 bg-white p-3 shadow-inner">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={qrUrl} alt={link.title} className="size-40 object-contain" />
              </div>

              <div>
                <h4 className="font-bold text-sm text-foreground">{link.title}</h4>
                {link.targetRecipient && <p className="text-xs font-semibold text-primary">{link.targetRecipient}</p>}
                <Badge variant="outline" className="text-[9px] font-mono mt-1">
                  ID: {link.verificationId || link.token}
                </Badge>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-border/60 w-full justify-center">
                <a
                  href={qrUrl}
                  download={`QR_${link.title}.png`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-primary border border-border px-3 py-1.5 rounded-xl hover:bg-muted"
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
