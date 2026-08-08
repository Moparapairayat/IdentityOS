"use server";

import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";
import { passportSchema } from "@/features/identity/schemas/passport-schema";

export interface PassportUpdateValues {
  name: string;
  avatarUrl?: string;
  handle: string;
  location?: string;
  phone?: string;
  academicDegree?: string;
  githubUrl?: string;
  linkedInUrl?: string;
}

export async function updatePassportAction(values: PassportUpdateValues) {
  const session = await requireOwner();
  const userId = session.user.id;

  const parsed = passportSchema.partial().safeParse(values);
  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message || "Invalid passport form values.");
  }

  const cleanHandle = values.handle ? values.handle.replace(/^@+/, "") : "identity";

  const existingProfile = await prisma.ownerProfile.findUnique({
    where: { userId },
    select: { headline: true },
  });

  const headlineToSave = existingProfile?.headline || values.academicDegree || "IdentityOS Sovereign Owner";

  await prisma.$transaction([
    prisma.user.update({
      where: { id: userId },
      data: {
        name: values.name,
        ...(values.avatarUrl !== undefined ? { image: values.avatarUrl } : {}),
      },
    }),
    prisma.ownerProfile.upsert({
      where: { userId },
      create: {
        userId,
        handle: cleanHandle,
        location: values.location || null,
        phone: values.phone || null,
        headline: headlineToSave,
        github: values.githubUrl || null,
        linkedIn: values.linkedInUrl || null,
      },
      update: {
        handle: cleanHandle,
        location: values.location || null,
        phone: values.phone || null,
        headline: headlineToSave,
        github: values.githubUrl || null,
        linkedIn: values.linkedInUrl || null,
      },
    }),
    prisma.systemAuditLog.create({
      data: {
        userId,
        action: "PASSPORT_UPDATED",
        resource: "Academic Digital Passport",
        details: `Updated passport card configuration for ${values.name}`,
      },
    }),
  ]);

  revalidatePath("/passport");
  revalidatePath("/dashboard");
  revalidatePath("/profile");
  revalidatePath("/access/[token]", "page");
  revalidatePath("/[handle]", "page");
  revalidatePath("/", "layout");

  return { success: true };
}
