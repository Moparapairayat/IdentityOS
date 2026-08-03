import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiQuerySchema } from "@/features/ai/schemas/ai-schema";
import { queryPersonalAiAssistant } from "@/features/ai/services/ai-service";

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = aiQuerySchema.parse(body);
    const result = await queryPersonalAiAssistant(session.user.id, parsed.query);

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid AI query payload" }, { status: 400 });
  }
}
