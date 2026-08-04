import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import {
  analyzeSkillIntelligence,
  generateSkillGapAnalysis,
  generateCareerReadinessReport,
  generateSkillRecommendations,
  generateSkillLearningPlan,
} from "@/features/skills/services/skill-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const type = request.nextUrl.searchParams.get("type") || "intelligence";

    let data: any;
    switch (type) {
      case "gap":
        data = await generateSkillGapAnalysis(session.user.id);
        break;
      case "career":
        data = await generateCareerReadinessReport(session.user.id);
        break;
      case "recommendations":
        data = await generateSkillRecommendations(session.user.id);
        break;
      case "plan":
        data = await generateSkillLearningPlan(session.user.id);
        break;
      case "intelligence":
      default:
        data = await analyzeSkillIntelligence(session.user.id);
        break;
    }

    return NextResponse.json({ data });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Skills intelligence error" }, { status: 500 });
  }
}
