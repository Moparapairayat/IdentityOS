import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { archiveAcademicRecord, unarchiveAcademicRecord } from "@/features/academic/services/academic-service";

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
      await unarchiveAcademicRecord(id, session.user.id);
      return NextResponse.json({ success: true, message: "Record unarchived" });
    } else {
      await archiveAcademicRecord(id, session.user.id);
      return NextResponse.json({ success: true, message: "Record archived" });
    }
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to update archive status" }, { status: 500 });
  }
}
