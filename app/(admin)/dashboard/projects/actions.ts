"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";
import { projectSchema } from "@/lib/validation/project";
import { slugify } from "@/lib/slugify";
import { after } from "next/server";
import {
  apiKey,
  cloudName,
  deleteImage,
  folder,
  signUploadParams,
} from "@/lib/cloudinary";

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

export async function createProject(
  _prevState: ProjectFormState,
  formData: FormData,
): Promise<ProjectFormState> {
  await requireSession();

  const result = parseProject(formData);
  if (!result.success) {
    return { errors: z.flattenError(result.error).fieldErrors };
  }

  const { skillIds, ...data } = result.data;
  const slug = slugify(data.name);
  if (!slug) {
    return { errors: { name: ["Use at least one letter or number."] } };
  }

  try {
    const { _max } = await prisma.project.aggregate({
      _max: { sortOrder: true },
    });

    await prisma.project.create({
      data: {
        ...data,
        slug,
        sortOrder: (_max.sortOrder ?? 0) + 1,
        skills: { connect: skillIds.map((id) => ({ id })) },
      },
    });
  } catch (error) {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2002"
    ) {
      return { errors: { name: ["A project with this name already exists."] } };
    }
    console.error("createProject: could not save", error);
    return { formError: "The project wasn't saved. Try again." };
  }

  updateTag("projects");
  redirect("/dashboard/projects");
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

  let oldImageUrl: string | null = null;

  try {
    const existing = await prisma.project.findUnique({
      where: { id },
      select: { imageUrl: true },
    });

    await prisma.project.update({
      where: { id },
      data: { ...data, skills: { set: skillIds.map((id) => ({ id })) } },
    });

    if (existing && existing.imageUrl !== data.imageUrl) {
      oldImageUrl = existing.imageUrl;
    }
  } catch (error) {
    console.error("updateProject: could not save", error);
    return { formError: "The project wasn't saved. Try again." };
  }

  if (oldImageUrl) {
    const url = oldImageUrl;
    after(() => deleteImage(url));
  }

  updateTag("projects");
  redirect("/dashboard/projects");
}

export async function deleteProject(id: string): Promise<void> {
  await requireSession();

  try {
    const { imageUrl } = await prisma.project.delete({
      where: { id },
      select: { imageUrl: true },
    });
    if (imageUrl) after(() => deleteImage(imageUrl));
  } catch (error) {
    const alreadyDeleted =
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === "P2025";
    if (!alreadyDeleted) throw error;
    console.warn("deleteProject: no project with id", id);
  }

  updateTag("projects");
  redirect("/dashboard/projects");
}

export async function getUploadSignature() {
  await requireSession();

  const timestamp = Math.round(Date.now() / 1000);
  const signature = signUploadParams({ timestamp, folder });

  return { cloudName, apiKey, timestamp, folder, signature };
}
