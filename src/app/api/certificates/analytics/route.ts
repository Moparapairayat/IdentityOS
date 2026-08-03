import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCertificateAnalytics } from "@/features/certificates/services/certificate-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const analytics = await getCertificateAnalytics(session.user.id);
    return NextResponse.json({ data: analytics });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch certificate analytics" }, { status: 500 });
  }
}
