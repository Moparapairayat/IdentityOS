import { Resend } from "resend";
import { getServerEnv } from "@/lib/env";

export function getResendClient() {
  const env = getServerEnv();
  return env.RESEND_API_KEY ? new Resend(env.RESEND_API_KEY) : null;
}

export async function sendEmail({
  to,
  subject,
  html,
  text,
}: {
  to: string;
  subject: string;
  html: string;
  text?: string;
}) {
  const resend = getResendClient();
  if (!resend) {
    console.warn("[Email Service] RESEND_API_KEY is not set. Email not sent:", { to, subject });
    return { success: false, error: "RESEND_API_KEY is missing in environment variables." };
  }
  const env = getServerEnv();
  const from = env.RESEND_FROM_EMAIL || "IdentityOS <onboarding@resend.dev>";
  try {
    const data = await resend.emails.send({ from, to, subject, html, text });
    return { success: true, data };
  } catch (error: any) {
    console.error("[Email Service] Failed to send email via Resend:", error);
    return { success: false, error: error?.message || "Failed to send email." };
  }
}

// ─── FINGERPRINT ICON SVG ──────────────────────────────────────────
const FINGERPRINT_SVG = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:middle;">
  <path d="M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4"/>
  <path d="M14 13.12c0 2.38 0 6.38-1 8.88"/>
  <path d="M17.29 21.02c.12-.6.43-2.3.5-3.02"/>
  <path d="M2 12a10 10 0 0 1 18-6"/>
  <path d="M2 17.5c1-1.5 1.3-3.5 1-5.5"/>
  <path d="M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2"/>
  <path d="M8.65 22c.21-.66.45-1.32.57-2"/>
  <path d="M9 6.8a6 6 0 0 1 9 5.2v2"/>
</svg>`;

// ─── GUILLOCHE WAVE SVG ────────────────────────────────────────────
const GUILLOCHE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="60" viewBox="0 0 600 60" preserveAspectRatio="none" style="display:block;">
  ${Array.from({ length: 9 }, (_, i) =>
    `<path d="M-20 ${8 + i * 6} Q 150 ${-5 + i * 5}, 300 ${30 + i * 3} T 620 ${8 + i * 6}" fill="none" stroke="#6ee7b7" stroke-width="1.1" opacity="0.45"/>`
  ).join("")}
</svg>`;

// ─── SEAL STAMP SVG ────────────────────────────────────────────────
const SEAL_SVG = `<svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="34" cy="34" r="32" stroke="#064e3b" stroke-width="2.5" stroke-dasharray="5 3" opacity="0.5"/>
  <circle cx="34" cy="34" r="25" stroke="#064e3b" stroke-width="1.5" opacity="0.35"/>
  <text x="34" y="29" text-anchor="middle" font-size="7" font-family="monospace" font-weight="700" fill="#064e3b" letter-spacing="1" opacity="0.7">VERIFIED</text>
  <text x="34" y="39" text-anchor="middle" font-size="6" font-family="monospace" font-weight="700" fill="#064e3b" letter-spacing="0.5" opacity="0.7">ACADEMIC</text>
  <text x="34" y="48" text-anchor="middle" font-size="6" font-family="monospace" font-weight="700" fill="#064e3b" letter-spacing="0.5" opacity="0.7">VAULT</text>
</svg>`;

/**
 * Base Academic Passport Card Email Layout
 */
function renderPassportEmailLayout({
  title,
  noticeLabel,
  bodyHtml,
  mrzLine1 = "IDNOS<<SOVEREIGN<NODE<OWNER<<<<<<<",
  mrzLine2 = "0000001<2026<08<05<<<<<<<<<<<<<<<<",
}: {
  title: string;
  noticeLabel: string;
  bodyHtml: string;
  mrzLine1?: string;
  mrzLine2?: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .passport-card { padding: 0 8px 20px 8px !important; }
      .card-body { padding: 20px 16px !important; }
      .header-title { font-size: 19px !important; }
      .action-btn { width: 100% !important; display: block !important; box-sizing: border-box !important; text-align: center !important; }
      .seal-col { display: none !important; }
      .mrz-zone { font-size: 9px !important; letter-spacing: 0.5px !important; }
    }
  </style>
</head>
<body style="margin:0;padding:0;background-color:#eef0f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">

  <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color:#eef0f4;padding:32px 12px;">
    <tr>
      <td align="center">

        <!-- PASSPORT CARD OUTER WRAPPER -->
        <table class="passport-card" width="100%" border="0" cellspacing="0" cellpadding="0"
          style="max-width:580px;background:#ffffff;border-radius:18px;overflow:hidden;border:1.5px solid #cbd5e1;box-shadow:0 12px 40px -8px rgba(0,0,0,0.12);">

          <!-- ── PASSPORT COVER STRIP (Emerald + Guilloche) ── -->
          <tr>
            <td style="background-color:#064e3b;padding:0;margin:0;">
              <!-- Guilloche wave layer — fixed height, no overlap -->
              <div style="line-height:0;font-size:0;height:40px;overflow:hidden;opacity:0.5;">
                ${GUILLOCHE_SVG}
              </div>
              <!-- Brand row inside cover — separated from waves -->
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="padding:10px 24px 18px 24px;">
                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                      <tr>
                        <!-- Left: Logo mark + name -->
                        <td style="vertical-align:middle;">
                          <table border="0" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="width:36px;height:36px;background-color:rgba(255,255,255,0.12);border:1.5px solid rgba(255,255,255,0.3);border-radius:9px;text-align:center;vertical-align:middle;">
                                ${FINGERPRINT_SVG}
                              </td>
                              <td style="padding-left:12px;vertical-align:middle;">
                                <div style="font-size:16px;font-weight:800;color:#ffffff;letter-spacing:-0.3px;line-height:1.1;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;">IdentityOS</div>
                                <div style="font-size:9px;font-family:'Courier New',monospace;font-weight:700;color:#6ee7b7;letter-spacing:2px;text-transform:uppercase;margin-top:3px;">ACADEMIC VAULT</div>
                              </td>
                            </tr>
                          </table>
                        </td>
                        <!-- Right: Notice label -->
                        <td style="text-align:right;vertical-align:middle;">
                          <div style="font-size:9px;font-family:'Courier New',monospace;font-weight:700;color:rgba(255,255,255,0.85);letter-spacing:1.5px;text-transform:uppercase;">${noticeLabel}</div>
                          <div style="font-size:8px;font-family:'Courier New',monospace;color:rgba(255,255,255,0.4);margin-top:4px;letter-spacing:0.5px;">NODE DOCUMENT</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── LEFT PERFORATION DOTS + CARD BODY ── -->
          <tr>
            <td style="padding:0;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <!-- Perforation dots column -->
                  <td style="width:18px;background-color:#f8fafc;border-right:2px dashed #e2e8f0;padding:0;vertical-align:top;">
                    <div style="width:18px;">&nbsp;</div>
                  </td>

                  <!-- Main card content -->
                  <td class="card-body" style="padding:28px 24px;">
                    ${bodyHtml}
                  </td>

                  <!-- Seal stamp column -->
                  <td class="seal-col" style="width:80px;padding:20px 12px 0 0;vertical-align:top;text-align:center;">
                    ${SEAL_SVG}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- ── MRZ MACHINE READABLE ZONE ── -->
          <tr>
            <td style="background-color:#f1f5f9;border-top:2px solid #e2e8f0;padding:14px 20px;">
              <div style="font-size:10px;font-family:'Courier New',Courier,monospace;color:#64748b;letter-spacing:2px;line-height:1.8;overflow:hidden;class:mrz-zone">
                <div>${mrzLine1}</div>
                <div>${mrzLine2}</div>
              </div>
            </td>
          </tr>

          <!-- ── FOOTER ── -->
          <tr>
            <td style="background-color:#ffffff;padding:14px 24px;border-top:1px solid #f1f5f9;">
              <table width="100%" border="0" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="color:#94a3b8;font-size:11px;">
                    <span style="color:#064e3b;font-weight:700;">● IdentityOS Protected Node</span> · 256-Bit Encrypted
                  </td>
                  <td style="text-align:right;color:#cbd5e1;font-size:10px;font-family:'Courier New',monospace;">
                    ${new Date().getFullYear()} · IDNOS
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

// ─── 1. PASSWORD RESET ──────────────────────────────────────────────
export async function sendPasswordResetEmail({
  to,
  resetUrl,
  userName = "Node Owner",
}: {
  to: string;
  resetUrl: string;
  userName?: string;
}) {
  const bodyHtml = `
    <h1 class="header-title" style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 10px 0;letter-spacing:-0.4px;">Reset your Password 🔐</h1>

    <div style="display:inline-block;background-color:#fef3c7;border:1px solid #fcd34d;border-radius:6px;padding:3px 10px;font-size:10px;font-family:'Courier New',monospace;font-weight:700;color:#92400e;letter-spacing:1px;text-transform:uppercase;margin-bottom:18px;">
      SECURITY NOTICE
    </div>

    <p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 24px 0;">
      Hello <strong>${userName}</strong>,<br>
      A password reset has been requested for your IdentityOS sovereign node account. Use the secure link below to set a new password.
    </p>

    <div style="margin:24px 0;">
      <a href="${resetUrl}" class="action-btn" style="background-color:#064e3b;color:#ffffff;padding:13px 30px;text-decoration:none;border-radius:9999px;font-weight:700;font-size:14px;display:inline-block;box-shadow:0 4px 12px rgba(6,78,59,0.3);">
        Reset My Password →
      </a>
    </div>

    <div style="background-color:#f8fafc;border:1px solid #e2e8f0;border-left:3px solid #064e3b;border-radius:8px;padding:12px 16px;margin-bottom:20px;">
      <div style="font-size:10px;font-weight:700;color:#64748b;text-transform:uppercase;letter-spacing:0.8px;margin-bottom:4px;">Secure Direct Link</div>
      <div style="font-size:11px;color:#0284c7;word-break:break-all;"><a href="${resetUrl}" style="color:#0284c7;">${resetUrl}</a></div>
    </div>

    <p style="color:#94a3b8;font-size:11px;line-height:1.6;margin:0;border-top:1px dashed #e2e8f0;padding-top:14px;">
      This link expires in <strong>1 hour</strong>. If you did not request this, your account remains secure — no action needed.
    </p>
  `;
  return sendEmail({
    to,
    subject: "Password Reset — IdentityOS Academic Vault",
    html: renderPassportEmailLayout({
      title: "Password Reset — IdentityOS",
      noticeLabel: "SECURITY NOTICE",
      bodyHtml,
      mrzLine1: "IDNOS<<PASSWORD<RESET<REQUEST<<<<<",
      mrzLine2: `SECURE<<${new Date().toISOString().split("T")[0].replace(/-/g, "<")}<<<<<<<<<<<<`,
    }),
  });
}

// ─── 2. EMAIL VERIFICATION ──────────────────────────────────────────
export async function sendEmailVerificationEmail({
  to,
  verifyUrl,
  userName = "User",
}: {
  to: string;
  verifyUrl: string;
  userName?: string;
}) {
  const bodyHtml = `
    <h1 class="header-title" style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 10px 0;letter-spacing:-0.4px;">Verify your Email ✨</h1>

    <div style="display:inline-block;background-color:#d1fae5;border:1px solid #6ee7b7;border-radius:6px;padding:3px 10px;font-size:10px;font-family:'Courier New',monospace;font-weight:700;color:#065f46;letter-spacing:1px;text-transform:uppercase;margin-bottom:18px;">
      EMAIL VERIFICATION
    </div>

    <p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 24px 0;">
      Hello <strong>${userName}</strong>,<br>
      Confirm your email address to activate your sovereign IdentityOS credential vault.
    </p>

    <div style="margin:24px 0;">
      <a href="${verifyUrl}" class="action-btn" style="background-color:#064e3b;color:#ffffff;padding:13px 30px;text-decoration:none;border-radius:9999px;font-weight:700;font-size:14px;display:inline-block;box-shadow:0 4px 12px rgba(6,78,59,0.3);">
        Verify Email Address →
      </a>
    </div>

    <p style="color:#94a3b8;font-size:11px;line-height:1.6;margin:0;border-top:1px dashed #e2e8f0;padding-top:14px;">
      This link expires in <strong>24 hours</strong>.
    </p>
  `;
  return sendEmail({
    to,
    subject: "Verify Email — IdentityOS Academic Vault",
    html: renderPassportEmailLayout({
      title: "Verify Email — IdentityOS",
      noticeLabel: "EMAIL VERIFICATION",
      bodyHtml,
      mrzLine1: "IDNOS<<EMAIL<VERIFICATION<REQUEST<",
      mrzLine2: `ACTIVE<<${new Date().toISOString().split("T")[0].replace(/-/g, "<")}<<<<<<<<<<<<`,
    }),
  });
}

// ─── 3. ACADEMIC CERTIFICATE SHARE ─────────────────────────────────
export async function sendCertificateShareEmail({
  to,
  recipientName,
  certificateTitle,
  shareUrl,
  issuerName = "IdentityOS Issuer",
}: {
  to: string;
  recipientName: string;
  certificateTitle: string;
  shareUrl: string;
  issuerName?: string;
}) {
  const bodyHtml = `
    <h1 class="header-title" style="font-size:21px;font-weight:800;color:#0f172a;margin:0 0 10px 0;letter-spacing:-0.4px;">Verified Academic Credential 🎓</h1>

    <div style="display:inline-block;background-color:#d1fae5;border:1px solid #6ee7b7;border-radius:6px;padding:3px 10px;font-size:10px;font-family:'Courier New',monospace;font-weight:700;color:#065f46;letter-spacing:1px;text-transform:uppercase;margin-bottom:18px;">
      OFFICIAL ACADEMIC RECORD
    </div>

    <p style="color:#475569;font-size:14px;line-height:1.7;margin:0 0 20px 0;">
      Hello <strong>${recipientName}</strong>,<br>
      A cryptographically verified academic credential has been issued to you:
    </p>

    <!-- CREDENTIAL PASSPORT-STYLE CARD -->
    <div style="background:linear-gradient(135deg,#f0fdf4 0%,#ecfdf5 100%);border:1.5px solid #a7f3d0;border-radius:12px;padding:20px;margin-bottom:24px;position:relative;">
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
          <td>
            <div style="font-size:9px;font-family:'Courier New',monospace;font-weight:700;color:#059669;text-transform:uppercase;letter-spacing:2px;margin-bottom:8px;">OFFICIAL ACADEMIC PASSPORT</div>
            <div style="font-size:17px;font-weight:800;color:#064e3b;margin-bottom:4px;">${certificateTitle}</div>
            <div style="font-size:12px;color:#15803d;">Issued by <strong>${issuerName}</strong></div>
          </td>
          <td style="width:50px;text-align:right;vertical-align:top;">
            <div style="width:44px;height:44px;background-color:#064e3b;border-radius:9px;text-align:center;line-height:44px;font-size:22px;">🎓</div>
          </td>
        </tr>
      </table>
    </div>

    <div style="margin:24px 0;">
      <a href="${shareUrl}" class="action-btn" style="background-color:#064e3b;color:#ffffff;padding:13px 30px;text-decoration:none;border-radius:9999px;font-weight:700;font-size:14px;display:inline-block;box-shadow:0 4px 12px rgba(6,78,59,0.3);">
        View Verified Credential →
      </a>
    </div>
  `;
  return sendEmail({
    to,
    subject: `Academic Credential: ${certificateTitle} — IdentityOS`,
    html: renderPassportEmailLayout({
      title: certificateTitle,
      noticeLabel: "ACADEMIC RECORD",
      bodyHtml,
      mrzLine1: `IDNOS<<${certificateTitle.toUpperCase().replace(/\s/g, "<").slice(0, 26)}<<`,
      mrzLine2: `ISSUED<<${new Date().toISOString().split("T")[0].replace(/-/g, "<")}<<<<<<<<<<<`,
    }),
  });
}
