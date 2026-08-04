import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { careerQuerySchema, resumeSchema } from "@/features/career/schemas/career-schema";
import { createResume, getResumes } from "@/features/career/services/career-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const queryParams = {
      search: searchParams.get("search") || undefined,
      resumeType: (searchParams.get("resumeType") as any) || undefined,
      template: (searchParams.get("template") as any) || undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 30,
    };

    const parsedQuery = careerQuerySchema.parse(queryParams);
    const result = await getResumes(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch resumes" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = resumeSchema.parse(body);
    const newResume = await createResume(session.user.id, data);

    return NextResponse.json({ success: true, data: newResume }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid resume payload" }, { status: 400 });
  }
}
