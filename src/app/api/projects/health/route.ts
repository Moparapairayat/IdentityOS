import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { analyzeProjectEngineeringHealth } from "@/features/projects/services/project-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const health = await analyzeProjectEngineeringHealth(session.user.id);
    return NextResponse.json({ data: health });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to analyze engineering health" }, { status: 500 });
  }
}
