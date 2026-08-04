import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { professionalQuerySchema, professionalProfileSchema } from "@/features/professional/schemas/professional-schema";
import { createProfile, getProfiles, getProfileStats } from "@/features/professional/services/professional-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getProfileStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      platform: (searchParams.get("platform") as any) || undefined,
      group: (searchParams.get("group") as any) || undefined,
      verificationStatus: (searchParams.get("verificationStatus") as any) || undefined,
      isFeatured: searchParams.get("isFeatured") === "true" ? true : undefined,
      isPinned: searchParams.get("isPinned") === "true" ? true : undefined,
      isFavorite: searchParams.get("isFavorite") === "true" ? true : undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "order",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 30,
    };

    const parsedQuery = professionalQuerySchema.parse(queryParams);
    const result = await getProfiles(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch professional profiles" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = professionalProfileSchema.parse(body);
    const newProfile = await createProfile(session.user.id, data);

    return NextResponse.json({ success: true, data: newProfile }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid profile payload" }, { status: 400 });
  }
}
