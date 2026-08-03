import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateAiResumeSummary } from "@/features/career/services/career-service";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json().catch(() => ({}));
    const targetRole = body.targetRole || "Principal Software Architect";
    const result = await generateAiResumeSummary(session.user.id, targetRole);

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to generate AI summary" }, { status: 500 });
  }
}
