import { NextRequest, NextResponse } from "next/server";
import { verifyIntegrityBadge } from "@/features/share/services/verification-service";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;
    const ip = request.headers.get("x-forwarded-for") || "127.0.0.1";
    const verification = await verifyIntegrityBadge(token, ip);

    return NextResponse.json({ data: verification });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Verification check failed" }, { status: 500 });
  }
}
