import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getR2StorageHealth } from "@/lib/storage/r2";

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const health = getR2StorageHealth();
    return NextResponse.json({ success: true, data: health });
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Failed to fetch storage health" },
      { status: 500 }
    );
  }
}
