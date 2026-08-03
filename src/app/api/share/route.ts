import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { shareLinkSchema, shareQuerySchema } from "@/features/share/schemas/share-schema";
import { createShareLink, getShareLinks, getShareStats } from "@/features/share/services/share-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);

    if (searchParams.get("stats") === "true") {
      const stats = await getShareStats(session.user.id);
      return NextResponse.json({ data: stats });
    }

    const queryParams = {
      search: searchParams.get("search") || undefined,
      recipientType: (searchParams.get("recipientType") as any) || undefined,
      permissionType: (searchParams.get("permissionType") as any) || undefined,
      isActive: searchParams.get("isActive") === "true" ? true : undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: (searchParams.get("sortBy") as any) || "newest",
      page: searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1,
      limit: searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 30,
    };

    const parsedQuery = shareQuerySchema.parse(queryParams);
    const result = await getShareLinks(session.user.id, parsedQuery);

    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch share links" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = shareLinkSchema.parse(body);
    const newLink = await createShareLink(session.user.id, data);

    return NextResponse.json({ success: true, data: newLink }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid share payload" }, { status: 400 });
  }
}
