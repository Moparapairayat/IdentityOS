import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  getPresignedUploadUrlR2,
  uploadFileToR2,
  isR2Configured,
  getPublicFileUrlR2,
} from "@/lib/storage/r2";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const contentTypeHeader = request.headers.get("content-type") || "";

    // 1. JSON Request for Presigned Upload URL
    if (contentTypeHeader.includes("application/json")) {
      const body = await request.json();
      const fileName = body.fileName || `doc_${Date.now()}.pdf`;
      const contentType = body.contentType || "application/octet-stream";

      const fileKey = `users/${session.user.id}/${Date.now()}-${fileName.replace(/[^a-zA-Z0-9._-]/g, "_")}`;

      const presignedData = await getPresignedUploadUrlR2({
        key: fileKey,
        contentType,
        expiresInSeconds: 3600,
      });

      return NextResponse.json({
        success: true,
        fileKey,
        ...presignedData,
      });
    }

    // 2. FormData Direct Upload
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const category = (formData.get("category") as string) || "vault";

    if (!file) {
      return NextResponse.json({ error: "No file uploaded in form data" }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const safeFileName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
    const fileKey = `${category}/${session.user.id}/${Date.now()}-${safeFileName}`;

    if (!isR2Configured()) {
      const mimeType = file.type || (file.name.endsWith(".pdf") ? "application/pdf" : "application/octet-stream");
      const base64Data = `data:${mimeType};base64,${buffer.toString("base64")}`;
      return NextResponse.json({
        fileKey,
        fileName: file.name,
        fileType: file.name.split(".").pop() || "bin",
        fileSize: file.size,
        mimeType,
        url: base64Data,
        fileUrl: base64Data,
      });
    }

    const uploadResult = await uploadFileToR2({
      key: fileKey,
      fileBuffer: buffer,
      contentType: file.type || "application/octet-stream",
      metadata: {
        ownerId: session.user.id,
        originalName: file.name,
      },
    });

    return NextResponse.json({
      fileKey,
      fileName: file.name,
      fileType: file.name.split(".").pop() || "bin",
      fileSize: file.size,
      mimeType: file.type,
      ...uploadResult,
    });
  } catch (error: any) {
    console.error("R2 Upload Endpoint Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process Cloudflare R2 upload" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const configured = isR2Configured();
  return NextResponse.json({
    status: configured ? "ONLINE" : "UNCONFIGURED",
    provider: "Cloudflare R2 Object Storage",
    isConfigured: configured,
  });
}
