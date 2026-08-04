import { headers } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { vaultQuerySchema, vaultDocumentSchema } from "@/features/vault/schemas/vault-schema";
import { getVaultDocuments, createVaultDocument } from "@/features/vault/services/vault-service";

export async function GET(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = request.nextUrl;
    const query = vaultQuerySchema.parse({
      search: searchParams.get("search") || undefined,
      category: searchParams.get("category") || undefined,
      securityLevel: searchParams.get("securityLevel") || undefined,
      status: searchParams.get("status") || undefined,
      isArchived: searchParams.get("isArchived") === "true",
      sortBy: searchParams.get("sortBy") || "newest",
      page: searchParams.get("page") ? Number(searchParams.get("page")) : 1,
      limit: searchParams.get("limit") ? Number(searchParams.get("limit")) : 50,
    });

    const result = await getVaultDocuments(session.user.id, query);
    return NextResponse.json(result);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to fetch vault documents" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const data = vaultDocumentSchema.parse(body);
    const result = await createVaultDocument(session.user.id, data);
    return NextResponse.json({ data: result }, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to create vault document" }, { status: 400 });
  }
}
