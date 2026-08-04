import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateGeminiContent, isGeminiConfigured } from "@/lib/ai/gemini";

export interface ScanResult {
  title: string;
  category: string;
  issuer: string;
  documentNumber: string;
  issuingCountry: string;
  expiryDate?: string;
  hasExpiry: boolean;
  securityLevel: string;
  tags: string[];
  description: string;
  confidence: number;
}

function parseSmartHeuristics(fileName: string, fileType: string): ScanResult {
  const cleanName = fileName.toLowerCase().replace(/[^a-z0-9]/g, " ");
  const baseName = fileName.split(".")[0].replace(/[-_]/g, " ");

  // Default fallback values
  let result: ScanResult = {
    title: baseName.charAt(0).toUpperCase() + baseName.slice(1),
    category: "CUSTOM",
    issuer: "",
    documentNumber: "",
    issuingCountry: "",
    hasExpiry: false,
    securityLevel: "CONFIDENTIAL",
    tags: ["#document", "#vault"],
    description: `Encrypted ${fileType.toUpperCase()} document uploaded to secure vault.`,
    confidence: 85,
  };

  // Passport
  if (cleanName.includes("passport") || cleanName.includes("pass port")) {
    result = {
      title: "Passport Document",
      category: "PASSPORT",
      issuer: cleanName.includes("bangladesh") ? "Government of the People's Republic of Bangladesh" : "Department of Foreign Affairs",
      documentNumber: "",
      issuingCountry: cleanName.includes("bangladesh") ? "Bangladesh" : "",
      hasExpiry: true,
      expiryDate: "",
      securityLevel: "CONFIDENTIAL",
      tags: ["#passport", "#identity", "#travel"],
      description: "Official biometric passport document for international identity & travel verification.",
      confidence: 96,
    };
  }
  // National ID / NID
  else if (cleanName.includes("nid") || cleanName.includes("national id") || cleanName.includes("identity card") || cleanName.includes("voter")) {
    result = {
      title: "National Identity Card (NID)",
      category: "NATIONAL_ID",
      issuer: cleanName.includes("bangladesh") || cleanName.includes("bd") ? "Election Commission Bangladesh" : "National Registration Authority",
      documentNumber: "",
      issuingCountry: cleanName.includes("bangladesh") || cleanName.includes("bd") ? "Bangladesh" : "",
      hasExpiry: false,
      securityLevel: "CONFIDENTIAL",
      tags: ["#nid", "#identity", "#national_id"],
      description: "Government-issued sovereign national identity card.",
      confidence: 98,
    };
  }
  // Driving License
  else if (cleanName.includes("driving") || cleanName.includes("license") || cleanName.includes("dl") || cleanName.includes("brta")) {
    result = {
      title: "Driving License",
      category: "DRIVING_LICENSE",
      issuer: cleanName.includes("brta") ? "Bangladesh Road Transport Authority (BRTA)" : "Department of Motor Vehicles",
      documentNumber: "",
      issuingCountry: cleanName.includes("brta") || cleanName.includes("bangladesh") ? "Bangladesh" : "",
      hasExpiry: true,
      securityLevel: "CONFIDENTIAL",
      tags: ["#driving_license", "#brta", "#permit"],
      description: "Official motor vehicle driving permit & identification credential.",
      confidence: 95,
    };
  }
  // Educational Certificate / Degree
  else if (
    cleanName.includes("certificate") ||
    cleanName.includes("degree") ||
    cleanName.includes("diploma") ||
    cleanName.includes("bsc") ||
    cleanName.includes("msc") ||
    cleanName.includes("phd") ||
    cleanName.includes("graduation")
  ) {
    result = {
      title: baseName.charAt(0).toUpperCase() + baseName.slice(1) + " Certificate",
      category: "DEGREE_CERTIFICATE",
      issuer: cleanName.includes("dhaka") ? "University of Dhaka" : cleanName.includes("buet") ? "BUET" : "Academic Institution",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: false,
      securityLevel: "INTERNAL",
      tags: ["#certificate", "#education", "#degree"],
      description: "Verified academic degree credential & graduation record.",
      confidence: 92,
    };
  }
  // Academic Transcript
  else if (cleanName.includes("transcript") || cleanName.includes("marksheet") || cleanName.includes("grade")) {
    result = {
      title: "Academic Transcript Record",
      category: "TRANSCRIPT",
      issuer: "Academic Registrar",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: false,
      securityLevel: "INTERNAL",
      tags: ["#transcript", "#grades", "#academic"],
      description: "Official cumulative academic transcript and course grade breakdown.",
      confidence: 94,
    };
  }
  // Tax / Financial
  else if (
    cleanName.includes("tax") ||
    cleanName.includes("tin") ||
    cleanName.includes("bank") ||
    cleanName.includes("statement") ||
    cleanName.includes("salary") ||
    cleanName.includes("payslip")
  ) {
    result = {
      title: cleanName.includes("tax") ? "Tax Return & TIN Certificate" : "Bank & Financial Statement",
      category: "TAX_DOCUMENT",
      issuer: cleanName.includes("tax") ? "National Board of Revenue (NBR)" : "Financial Institution",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: true,
      securityLevel: "SECRET",
      tags: ["#financial", "#tax", "#bank_statement"],
      description: "Encrypted financial documentation and tax compliance record.",
      confidence: 93,
    };
  }
  // Medical
  else if (cleanName.includes("medical") || cleanName.includes("health") || cleanName.includes("report") || cleanName.includes("vaccine")) {
    result = {
      title: "Medical & Health Record",
      category: "MEDICAL_REPORT",
      issuer: "Health Authority / Hospital",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: false,
      securityLevel: "CONFIDENTIAL",
      tags: ["#medical", "#health", "#record"],
      description: "Private health record & medical report documentation.",
      confidence: 91,
    };
  }
  // Contract / Employment
  else if (cleanName.includes("contract") || cleanName.includes("employment") || cleanName.includes("offer") || cleanName.includes("joining")) {
    result = {
      title: "Employment Contract & Agreement",
      category: "EMPLOYMENT_CONTRACT",
      issuer: "Human Resources Department",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: true,
      securityLevel: "CONFIDENTIAL",
      tags: ["#contract", "#employment", "#career"],
      description: "Binding employment contract and professional appointment letter.",
      confidence: 90,
    };
  }
  // Legal
  else if (cleanName.includes("legal") || cleanName.includes("deed") || cleanName.includes("attorney") || cleanName.includes("court")) {
    result = {
      title: "Legal Document & Agreement",
      category: "LEGAL",
      issuer: "Legal Authority / Notary",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: false,
      securityLevel: "SECRET",
      tags: ["#legal", "#official", "#agreement"],
      description: "Sworn legal document and notarized identity proof.",
      confidence: 92,
    };
  }
  // Security Key / Tech Cert
  else if (cleanName.includes("ssh") || cleanName.includes("key") || cleanName.includes("pem") || cleanName.includes("cert")) {
    result = {
      title: "Cryptographic Security Certificate / Key",
      category: "SECURITY_CERTIFICATE",
      issuer: "Certificate Authority / IdentityOS Key Vault",
      documentNumber: "",
      issuingCountry: "",
      hasExpiry: true,
      securityLevel: "TOP_SECRET",
      tags: ["#security", "#crypto", "#key_backup"],
      description: "Encrypted cryptographic key backup & security certificate.",
      confidence: 95,
    };
  }

  return result;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fileName = "document.pdf", fileType = "pdf", fileSize = 0, fileDataUrl } = body;

    let scanResult = parseSmartHeuristics(fileName, fileType);

    // If Gemini AI Key is configured, enrich extraction with Gemini Vision/Text LLM
    if (isGeminiConfigured()) {
      try {
        let inlineData: { mimeType: string; data: string } | undefined = undefined;
        if (fileDataUrl && typeof fileDataUrl === "string" && fileDataUrl.includes("data:")) {
          const parts = fileDataUrl.split(";base64,");
          if (parts.length === 2) {
            const mimeType = parts[0].replace("data:", "");
            const base64Data = parts[1];
            inlineData = { mimeType, data: base64Data };
          }
        }

        const prompt = `
You are IdentityOS Document Extraction AI. Analyze this uploaded document image / file metadata:
File Name: "${fileName}"
File Extension: "${fileType}"

Carefully read all visual text in the document image (Passport, National ID, Driving License, Degree, Certificate, Tax Document, Medical Report, Contract).
Extract exact metadata in raw valid JSON format matching this schema:
{
  "title": "Human readable document title (e.g., Passport of [Name], National ID Card, etc.)",
  "category": "One of [IDENTITY, PASSPORT, NATIONAL_ID, DRIVING_LICENSE, DEGREE_CERTIFICATE, TRANSCRIPT, TAX_DOCUMENT, MEDICAL_REPORT, EMPLOYMENT_CONTRACT, LEGAL, SECURITY_CERTIFICATE, CUSTOM]",
  "issuer": "Issuing organization, government body, or authority (e.g. Government of Bangladesh, Election Commission, University Name)",
  "documentNumber": "Passport Number / NID Number / License Number / Registration ID if present",
  "issuingCountry": "Issuing country name if present",
  "expiryDate": "Expiry date YYYY-MM-DD if present or blank",
  "hasExpiry": boolean,
  "securityLevel": "One of [PUBLIC, INTERNAL, CONFIDENTIAL, SECRET, TOP_SECRET]",
  "tags": ["#tag1", "#tag2", "#tag3"],
  "description": "Short 1-sentence summary"
}

Output raw JSON only without markdown formatting.
`;
        const aiResponse = await generateGeminiContent({ prompt, inlineData });
        if (aiResponse) {
          const cleanJson = aiResponse.replace(/```json/g, "").replace(/```/g, "").trim();
          const parsed = JSON.parse(cleanJson);
          scanResult = {
            ...scanResult,
            ...parsed,
            confidence: 99,
          };
        }
      } catch (geminiErr) {
        console.warn("Gemini Document AI Extraction Error, using smart heuristic result:", geminiErr);
      }
    }

    return NextResponse.json({
      success: true,
      data: scanResult,
    });
  } catch (error: any) {
    console.error("Scan Document API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to scan document" },
      { status: 500 }
    );
  }
}
