import { NextResponse } from "next/server";
import { getSetupStatus } from "@/features/setup/services/setup-service";

export async function GET() {
  const status = await getSetupStatus();
  return NextResponse.json(status);
}
