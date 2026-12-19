"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";
import { projectSchema } from "@/lib/validation/project";

export type ProjectFormState =
  | { errors?: Record<string, string[] | undefined>; formError?: string }
  | undefined;

function parseProject(formData: FormData) {
  return projectSchema.safeParse({
    ...Object.fromEntries(formData),
    featured: formData.get("featured") === "on",
    skillIds: formData.getAll("skillIds"),
  });
}

export async function updateProject(
  id: string,
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireSession();

  const result = parseProject(formData);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const { skillIds, ...data } = result.data;

  try {
    await prisma.project.update({
      where: { id },
      data: { ...data, skills: { set: skillIds.map((id) => ({ id })) } },
    });
  } catch (error) {
    console.error("updateProject: could not save", error);
    return { formError: "The project wasn't saved. Try again." };
  }

  updateTag("projects");
  redirect("/dashboard/projects");
}
