import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { generateAiProfessionalBio } from "@/features/professional/services/professional-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const targetType = (request.nextUrl.searchParams.get("type") as any) || "PROFESSIONAL";
    const bio = await generateAiProfessionalBio(session.user.id, targetType);
    return NextResponse.json({ data: bio });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to generate bio" }, { status: 500 });
  }
}
