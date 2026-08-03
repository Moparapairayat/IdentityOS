import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { skillEvidenceSchema } from "@/features/skills/schemas/skill-schema";
import { addEvidenceToSkill } from "@/features/skills/services/skill-service";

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
    const body = await request.json();
    const evidenceData = skillEvidenceSchema.parse(body);

    const newEvidence = await addEvidenceToSkill(id, session.user.id, evidenceData);

    return NextResponse.json({ success: true, data: newEvidence }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to attach evidence" }, { status: 400 });
  }
}
