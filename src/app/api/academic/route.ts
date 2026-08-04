import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { academicQuerySchema, academicRecordSchema } from "@/features/academic/schemas/academic-schema";
import { createAcademicRecord, getAcademicRecords, getAcademicStats } from "@/features/academic/services/academic-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getAcademicStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      educationLevel: (searchParams.get("educationLevel") as any) || undefined,
      institution: searchParams.get("institution") || undefined,
      country: searchParams.get("country") || undefined,
      currentStatus: (searchParams.get("currentStatus") as any) || undefined,
      graduated: searchParams.get("graduated") ? searchParams.get("graduated") === "true" : undefined,
      verificationStatus: (searchParams.get("verificationStatus") as any) || undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 20,
    };

    const parsedQuery = academicQuerySchema.parse(queryParams);
    const result = await getAcademicRecords(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch academic records" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = academicRecordSchema.parse(body);
    const newRecord = await createAcademicRecord(session.user.id, data);

    return NextResponse.json({ success: true, data: newRecord }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid record data" }, { status: 400 });
  }
}
