import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { archiveProject, unarchiveProject } from "@/features/projects/services/project-service";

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
      await unarchiveProject(id, session.user.id);
      return NextResponse.json({ success: true, message: "Project unarchived" });
    } else {
      await archiveProject(id, session.user.id);
      return NextResponse.json({ success: true, message: "Project archived" });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to archive project" }, { status: 500 });
  }
}
