import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { skillQuerySchema, skillSchema } from "@/features/skills/schemas/skill-schema";
import { createSkill, getSkills, getSkillStats } from "@/features/skills/services/skill-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getSkillStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      category: (searchParams.get("category") as any) || undefined,
      level: (searchParams.get("level") as any) || undefined,
      verificationStatus: (searchParams.get("verificationStatus") as any) || undefined,
      isFeatured: searchParams.get("isFeatured") === "true" ? true : undefined,
      isPinned: searchParams.get("isPinned") === "true" ? true : undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "confidence",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 30,
    };

    const parsedQuery = skillQuerySchema.parse(queryParams);
    const result = await getSkills(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch skills" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = skillSchema.parse(body);
    const newSkill = await createSkill(session.user.id, data);

    return NextResponse.json({ success: true, data: newSkill }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid skill payload" }, { status: 400 });
  }
}
