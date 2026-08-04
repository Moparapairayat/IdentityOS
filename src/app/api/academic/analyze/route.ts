import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { analyzeTranscriptData } from "@/features/academic/services/academic-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const analysis = await analyzeTranscriptData(session.user.id);
    return NextResponse.json({ data: analysis });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to analyze transcript data" }, { status: 500 });
  }
}
