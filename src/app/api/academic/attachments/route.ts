import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { academicAttachmentSchema } from "@/features/academic/schemas/academic-schema";
import { createAcademicAttachment, getUserAttachments } from "@/features/academic/services/academic-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || undefined;

    const attachments = await getUserAttachments(session.user.id, category);
    return NextResponse.json({ data: attachments });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch attachments" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { academicRecordId, ...attachmentValues } = body;

    if (!academicRecordId) {
      return NextResponse.json({ error: "academicRecordId is required" }, { status: 400 });
    }

    const data = academicAttachmentSchema.parse(attachmentValues);
    const newAttachment = await createAcademicAttachment(session.user.id, academicRecordId, data);

    return NextResponse.json({ success: true, data: newAttachment }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid attachment payload" }, { status: 400 });
  }
}
