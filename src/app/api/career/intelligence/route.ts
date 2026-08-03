import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  analyzeCareerIntelligence,
  analyzeJobDescriptionMatch,
  generateInterviewPrep,
  buildCareerTimeline,
} from "@/features/career/services/career-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const type = request.nextUrl.searchParams.get("type") || "overview";
    const role = request.nextUrl.searchParams.get("role") || undefined;

    let data: any;
    switch (type) {
      case "timeline":
        data = await buildCareerTimeline(session.user.id);
        break;
      case "interview":
        data = await generateInterviewPrep(session.user.id, role);
        break;
      case "overview":
      default:
        data = await analyzeCareerIntelligence(session.user.id);
        break;
    }

    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Career intelligence error" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { jobDescription } = body;
    if (!jobDescription) {
      return NextResponse.json({ error: "jobDescription is required" }, { status: 400 });
    }

    const data = await analyzeJobDescriptionMatch(session.user.id, jobDescription);
    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Job match analysis error" }, { status: 500 });
  }
}
