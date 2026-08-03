import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateAiResearchSummary } from "@/features/research/services/research-service";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    if (!body.paperId) {
      return NextResponse.json({ error: "paperId is required" }, { status: 400 });
    }

    const result = await generateAiResearchSummary(body.paperId, session.user.id);
    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to generate AI summary" }, { status: 500 });
  }
}
