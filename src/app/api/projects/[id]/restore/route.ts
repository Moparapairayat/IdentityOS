import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { restoreProject } from "@/features/projects/services/project-service";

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
    await restoreProject(id, session.user.id);

    return NextResponse.json({ success: true, message: "Project restored successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to restore project" }, { status: 500 });
  }
}
