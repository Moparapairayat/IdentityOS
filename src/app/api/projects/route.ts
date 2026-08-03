import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { projectQuerySchema, projectSchema } from "@/features/projects/schemas/project-schema";
import { createProject, getProjects, getProjectStats } from "@/features/projects/services/project-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getProjectStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      projectType: (searchParams.get("projectType") as any) || undefined,
      category: (searchParams.get("category") as any) || undefined,
      status: (searchParams.get("status") as any) || undefined,
      technology: searchParams.get("technology") || undefined,
      language: searchParams.get("language") || undefined,
      isFeatured: searchParams.get("isFeatured") === "true" ? true : undefined,
      isPinned: searchParams.get("isPinned") === "true" ? true : undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 20,
    };

    const parsedQuery = projectQuerySchema.parse(queryParams);
    const result = await getProjects(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch projects" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = projectSchema.parse(body);
    const newProject = await createProject(session.user.id, data);

    return NextResponse.json({ success: true, data: newProject }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid project payload" }, { status: 400 });
  }
}
