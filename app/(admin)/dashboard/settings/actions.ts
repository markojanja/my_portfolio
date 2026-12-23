"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";
import { availabilitySchema } from "@/lib/validation/settings";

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
