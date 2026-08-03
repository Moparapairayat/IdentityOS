import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { archiveSkill, unarchiveSkill } from "@/features/skills/services/skill-service";

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json().catch(() => ({}));
    const action = body.action || "archive";

    if (action === "unarchive") {
      await unarchiveSkill(id, session.user.id);
      return NextResponse.json({ success: true, message: "Skill unarchived" });
    } else {
      await archiveSkill(id, session.user.id);
      return NextResponse.json({ success: true, message: "Skill archived" });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to archive skill" }, { status: 500 });
  }
}
