"use server";
import { revalidatePath } from "next/cache";
import { requireOwner } from "@/lib/auth/require-owner";
import { prisma } from "@/lib/prisma";
import {
  profileSchema,
  type ProfileValues,
} from "@/features/profile/schemas/profile-schema";

export async function updateProfile(values: ProfileValues) {
  const session = await requireOwner();
  const data = profileSchema.parse(values);
  const profile = {
    handle: data.handle,
    headline: data.headline || null,
    bio: data.bio || null,
    location: data.location || null,
    phone: data.phone || null,
    website: data.website || null,
    linkedIn: data.linkedIn || null,
    github: data.github || null,
    languages: data.languages,
    isPublic: data.isPublic,
  };
  await prisma.$transaction([
    prisma.user.update({
      where: { id: session.user.id },
      data: { name: data.name, image: data.image || null },
    }),
    prisma.ownerProfile.upsert({
      where: { userId: session.user.id },
      create: { userId: session.user.id, ...profile },
      update: profile,
    }),
  ]);
  revalidatePath("/profile");
  revalidatePath("/dashboard");
  revalidatePath("/", "layout");
}
