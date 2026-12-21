"use server";

import { refresh, updateTag } from "next/cache";
import { z } from "zod";
import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";
import { slugify } from "@/lib/slugify";
import { skillSchema } from "@/lib/validation/skill";

export type SkillFormState =
  | {
      success?: boolean;
      errors?: Record<string, string[] | undefined>;
      formError?: string;
    }
  | undefined;

export async function createSkill(
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  await requireSession();

  const result = skillSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const slug = slugify(result.data.name);
  if (!slug) {
    return { errors: { name: ["Use at least one letter or number."] } };
  }

  try {
    const { _max } = await prisma.skill.aggregate({
      _max: { sortOrder: true },
    });
    await prisma.skill.create({
      data: { ...result.data, slug, sortOrder: (_max.sortOrder ?? 0) + 1 },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { errors: { name: ["A skill with this name already exists."] } };
    }
    console.error("createSkill: could not save", error);
    return { formError: "The skill wasn't saved. Try again." };
  }

  updateTag("skills");
  refresh();
  return { success: true };
}

export async function updateSkill(
  id: string,
  _prevState: SkillFormState,
  formData: FormData,
): Promise<SkillFormState> {
  await requireSession();

  const result = skillSchema.safeParse(Object.fromEntries(formData));
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  try {
    await prisma.skill.update({ where: { id }, data: result.data });
  } catch (error) {
    console.error("updateSkill: could not save", error);
    return { formError: "The skill wasn't saved. Try again." };
  }

  updateTag("skills");
  updateTag("projects");
  refresh();
  return { success: true };
}

export async function deleteSkill(id: string): Promise<void> {
  await requireSession();

  try {
    await prisma.skill.delete({ where: { id } });
  } catch (error) {
    const alreadyDeleted =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025";
    if (!alreadyDeleted) throw error;
    console.warn("deleteSkill: no skill with id", id);
  }

  updateTag("skills");
  updateTag("projects");
  refresh();
}
