import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCareerAnalytics } from "@/features/career/services/career-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const analytics = await getCareerAnalytics(session.user.id);
    return NextResponse.json({ data: analytics });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch career analytics" }, { status: 500 });
  }
}
