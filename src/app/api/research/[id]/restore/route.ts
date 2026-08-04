import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { restoreResearchPaper } from "@/features/research/services/research-service";

export async function POST(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await restoreResearchPaper(id, session.user.id);

    return NextResponse.json({ success: true, message: "Research paper restored successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to restore paper" }, { status: 500 });
  }
}
