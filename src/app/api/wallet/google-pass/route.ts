import { NextResponse } from "next/server";
import crypto from "crypto";

function base64url(input: string | Buffer): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf-8") : input;
  return buf
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

export async function POST(req: Request) {
  try {
    const { passportData } = await req.json();

    const issuerId = process.env.GOOGLE_WALLET_ISSUER_ID || "3388000000023181265";
    const clientEmail = process.env.GOOGLE_WALLET_CLIENT_EMAIL || "google-wallet-issuer@identity-os-504802.iam.gserviceaccount.com";
    const rawPrivateKey = process.env.GOOGLE_WALLET_PRIVATE_KEY || "";

    if (!rawPrivateKey || rawPrivateKey.trim() === "") {
      return NextResponse.json({
        success: false,
        message: "GOOGLE_WALLET_PRIVATE_KEY missing in .env"
      });
    }

    // Format Private Key string safely
    let privateKey = rawPrivateKey.trim();
    if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
      privateKey = privateKey.slice(1, -1);
    }
    privateKey = privateKey.replace(/\\n/g, "\n");

    const now = Math.floor(Date.now() / 1000);
    const uniqueSuffix = now.toString().slice(-6);
    const baseToken = passportData.verificationToken ? passportData.verificationToken.replace(/[^a-zA-Z0-9_-]/g, "_") : "id_pass";
    const passId = `${baseToken}_${uniqueSuffix}`;
    const classId = `${issuerId}.identityos_academic_passport`;
    const objectId = `${issuerId}.${passId}`;

    // Official Emerald Green Fingerprint Emblem Logo (#064e3b Theme)
    const logoUri = "https://img.icons8.com/material-rounded/512/064e3b/fingerprint.png";

    const verifyUrl = passportData?.verifyUrl || "https://identityos.pro.bd";

    const payload = {
      iss: clientEmail,
      aud: "google",
      typ: "savetowallet",
      iat: now,
      origins: ["http://localhost:3000", "http://localhost", "https://identityos.pro.bd"],
      payload: {
        genericObjects: [
          {
            id: objectId,
            classId: classId,
            state: "ACTIVE",
            cardTitle: {
              defaultValue: { language: "en-US", value: "IdentityOS Pass" }
            },
            header: {
              defaultValue: { language: "en-US", value: passportData?.name || "Academic Student" }
            },
            subheader: {
              defaultValue: { language: "en-US", value: passportData?.academicDegree || "Sovereign Credential" }
            },
            logo: {
              sourceUri: {
                uri: logoUri
              },
              contentDescription: {
                defaultValue: { language: "en-US", value: "IdentityOS Fingerprint Emblem" }
              }
            },
            hexBackgroundColor: "#064e3b",
            barcode: {
              type: "QR_CODE",
              value: verifyUrl,
              alternateText: passportData?.verificationToken || "VERIFIED"
            },
            textModulesData: [
              {
                id: "head",
                header: "CHIEF REGISTRAR & HEAD",
                body: "Mopara Pair Ayat (Head of Protocol)"
              },
              {
                id: "issuer",
                header: "ISSUING AUTHORITY",
                body: "IdentityOS Sovereign Identity Council"
              },
              {
                id: "signature",
                header: "DIGITAL SIGNATURE SEAL",
                body: "Signed & Sealed by Head Mopara Pair Ayat"
              },
              {
                id: "token",
                header: "VERIFICATION HASH",
                body: passportData?.verificationToken || "256-BIT SIGNED"
              },
              {
                id: "handle",
                header: "IDENTITY HANDLE",
                body: passportData?.handle || "@student"
              },
              {
                id: "security",
                header: "SECURITY STANDARD",
                body: "256-Bit RSA-SHA256 Encrypted"
              },
              {
                id: "proofs",
                header: "VERIFIED PROOFS",
                body: `${passportData?.verifiedCount || 1} Cryptographic Certificates`
              },
              {
                id: "jurisdiction",
                header: "JURISDICTION",
                body: "Bangladesh (Global Registry)"
              }
            ],
            linksModuleData: {
              uris: [
                {
                  id: "verify_link",
                  uri: verifyUrl,
                  description: "Verify Credential Online"
                },
                {
                  id: "sig_link",
                  uri: verifyUrl,
                  description: "Verify Head Authority Signature & Seal"
                },
                {
                  id: "network_link",
                  uri: "https://identityos.pro.bd",
                  description: "Official Sovereign Trust Network"
                }
              ]
            }
          }
        ]
      }
    };

    const header = { alg: "RS256", typ: "JWT" };
    const unsignedToken = `${base64url(JSON.stringify(header))}.${base64url(JSON.stringify(payload))}`;

    const signer = crypto.createSign("RSA-SHA256");
    signer.update(unsignedToken);
    const signatureBuffer = signer.sign(privateKey);
    const jwt = `${unsignedToken}.${base64url(signatureBuffer)}`;

    const saveUrl = `https://pay.google.com/gp/v/save/${jwt}`;

    return NextResponse.json({
      success: true,
      saveUrl,
      jwt
    });
  } catch (err: any) {
    console.error("Google Wallet JWT Signing Error:", err);
    return NextResponse.json(
      { success: false, error: err?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
