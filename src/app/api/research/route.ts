import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { researchQuerySchema, researchPaperSchema } from "@/features/research/schemas/research-schema";
import { createResearchPaper, getResearchPapers, getResearchStats } from "@/features/research/services/research-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getResearchStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      category: (searchParams.get("category") as any) || undefined,
      publicationType: (searchParams.get("publicationType") as any) || undefined,
      publicationStatus: (searchParams.get("publicationStatus") as any) || undefined,
      publisher: searchParams.get("publisher") || undefined,
      year: searchParams.get("year") ? parseInt(searchParams.get("year")!, 10) : undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 20,
    };

    const parsedQuery = researchQuerySchema.parse(queryParams);
    const result = await getResearchPapers(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch research papers" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = researchPaperSchema.parse(body);
    const newPaper = await createResearchPaper(session.user.id, data);

    return NextResponse.json({ success: true, data: newPaper }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid research paper payload" }, { status: 400 });
  }
}
