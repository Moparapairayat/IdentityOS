import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { systemApiKeySchema } from "@/features/system/schemas/system-schema";
import { createSystemApiKey, getSystemApiKeys } from "@/features/system/services/system-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const keys = await getSystemApiKeys(session.user.id);
    return NextResponse.json({ data: keys });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch API keys" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const parsed = systemApiKeySchema.parse(body);
    const result = await createSystemApiKey(session.user.id, parsed);

    return NextResponse.json({ success: true, data: result }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid API key payload" }, { status: 400 });
  }
}
