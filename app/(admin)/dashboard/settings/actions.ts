"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";
import { availabilitySchema, cvSchema } from "@/lib/validation/settings";
import { changePasswordSchema } from "@/lib/validation/passwords";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { deleteCv } from "@/lib/cloudinary";
import { after } from "next/server";
import { Prisma } from "@/lib/generated/prisma/client";

export type SettingsFormState =
  | {
      success?: boolean;
      errors?: Record<string, string[] | undefined>;
      formError?: string;
    }
  | undefined;

export async function updateAvailability(
  _prevState: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await requireSession();

  const result = availabilitySchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  try {
    await prisma.availability.upsert({
      where: { id: "main" },
      update: result.data,
      create: { id: "main", ...result.data },
    });
  } catch (error) {
    console.error("updateAvailability: could not save", error);
    return { formError: "Your status wasn't saved. Try again." };
  }

  updateTag("availability");
  refresh();
  return { success: true };
}

export async function updateCv(
  _prevState: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await requireSession();
  const result = cvSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }
  let oldUrl: string | null = null;
  try {
    const existing = await prisma.cv.findUnique({
      where: { id: "main" },
      select: { url: true },
    });

    await prisma.cv.upsert({
      where: { id: "main" },
      update: result.data,
      create: { id: "main", ...result.data },
    });
    if (existing && existing.url !== result.data.url) {
      oldUrl = existing.url;
    }
  } catch (error) {
    console.error("updateCv: could not save", error);
    return { formError: "Your CV wasn't saved. Try again." };
  }
  if (oldUrl) {
    const url = oldUrl;
    after(() => deleteCv(url));
  }

  updateTag("cv");
  refresh();
  return { success: true };
}

export async function removeCv(): Promise<void> {
  await requireSession();

  try {
    const { url } = await prisma.cv.delete({
      where: { id: "main" },
      select: { url: true },
    });
    after(() => deleteCv(url));
  } catch (error) {
    const alreadyDeleted =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025";
    if (!alreadyDeleted) throw error;
    console.warn("removeCv: there was no CV to delete");
  }

  updateTag("cv");
  refresh();
}

export async function changePassword(
  _prevState: SettingsFormState,
  formData: FormData,
): Promise<SettingsFormState> {
  await requireSession();
  const result = changePasswordSchema.safeParse({
    confirmPassword: formData.get("confirmPassword"),
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
  });
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const requestHeaders = await headers();
  try {
    await auth.api.changePassword({
      body: {
        currentPassword: result.data.currentPassword,
        newPassword: result.data.newPassword,
      },
      headers: requestHeaders,
    });
  } catch (error) {
    if (error instanceof APIError && error.body?.code === "INVALID_PASSWORD") {
      return {
        errors: { currentPassword: ["That's not your current password."] },
      };
    }

    console.error("changePassword: could not change", error);
    return { formError: "Your password wasn't changed. Try again." };
  }
  await auth.api.revokeSessions({ headers: requestHeaders });
  redirect("/login");
}
