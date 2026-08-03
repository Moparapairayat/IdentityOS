import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { sharePackageSchema } from "@/features/share/schemas/share-schema";
import { createSharePackage, getSharePackages } from "@/features/share/services/share-service";

export async function GET(_request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const packages = await getSharePackages(session.user.id);
    return NextResponse.json({ data: packages });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch packages" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = sharePackageSchema.parse(body);
    const newPackage = await createSharePackage(session.user.id, data);

    return NextResponse.json({ success: true, data: newPackage }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Invalid package payload" }, { status: 400 });
  }
}
