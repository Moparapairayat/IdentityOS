import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getSkillGraph } from "@/features/skills/services/skill-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const graph = await getSkillGraph(session.user.id);
    return NextResponse.json({ data: graph });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch skill graph" }, { status: 500 });
  }
}
