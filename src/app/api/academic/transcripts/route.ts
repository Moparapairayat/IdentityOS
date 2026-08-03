import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { academicTranscriptSchema } from "@/features/academic/schemas/academic-schema";
import { createAcademicTranscript, getUserTranscripts } from "@/features/academic/services/academic-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const transcripts = await getUserTranscripts(session.user.id);
    return NextResponse.json({ data: transcripts });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch transcripts" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { academicRecordId, ...transcriptValues } = body;
    
    if (!academicRecordId) {
      return NextResponse.json({ error: "academicRecordId is required" }, { status: 400 });
    }

    const data = academicTranscriptSchema.parse(transcriptValues);
    const newTranscript = await createAcademicTranscript(session.user.id, academicRecordId, data);

    return NextResponse.json({ success: true, data: newTranscript }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid transcript payload" }, { status: 400 });
  }
}
