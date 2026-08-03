import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { certificateQuerySchema, certificateRecordSchema } from "@/features/certificates/schemas/certificate-schema";
import { createCertificate, getCertificates, getCertificateStats } from "@/features/certificates/services/certificate-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getCertificateStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      category: (searchParams.get("category") as any) || undefined,
      issuer: searchParams.get("issuer") || undefined,
      level: (searchParams.get("level") as any) || undefined,
      status: (searchParams.get("status") as any) || undefined,
      verificationStatus: (searchParams.get("verificationStatus") as any) || undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 20,
    };

    const parsedQuery = certificateQuerySchema.parse(queryParams);
    const result = await getCertificates(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch certificates" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = certificateRecordSchema.parse(body);
    const newCertificate = await createCertificate(session.user.id, data);

    return NextResponse.json({ success: true, data: newCertificate }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid certificate payload" }, { status: 400 });
  }
}
