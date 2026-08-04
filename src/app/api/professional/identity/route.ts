import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { analyzeProfessionalIdentityScore } from "@/features/professional/services/professional-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const identity = await analyzeProfessionalIdentityScore(session.user.id);
    return NextResponse.json({ data: identity });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to analyze identity score" }, { status: 500 });
  }
}
