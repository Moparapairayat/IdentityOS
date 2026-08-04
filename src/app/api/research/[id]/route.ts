import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { researchPaperSchema } from "@/features/research/schemas/research-schema";
import {
  getResearchPaperById,
  softDeleteResearchPaper,
  updateResearchPaper,
} from "@/features/research/services/research-service";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const paper = await getResearchPaperById(id, session.user.id);

    if (!paper) {
      return NextResponse.json({ error: "Research paper not found" }, { status: 404 });
    }

    return NextResponse.json({ data: paper });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Server error" }, { status: 500 });
  }
}

export async function PUT(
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
    const data = researchPaperSchema.partial().parse(body);
    const updated = await updateResearchPaper(id, session.user.id, data);

    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid update data" }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await softDeleteResearchPaper(id, session.user.id);

    return NextResponse.json({ success: true, message: "Research paper deleted successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to delete paper" }, { status: 500 });
  }
}
