import "server-only";
import { Prisma } from "@/lib/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { requireSession } from "@/lib/sessions";

const availabilitySelect = {
  status: true,
  message: true,
} satisfies Prisma.AvailabilitySelect;

export type AvailabilityItem = Prisma.AvailabilityGetPayload<{
  select: typeof availabilitySelect;
}>;

export async function getAvailabilityForEdit() {
  await requireSession();

  return prisma.availability.findUnique({
    where: { id: "main" },
    select: availabilitySelect,
  });
}

const cvSelect = {
  url: true,
  updatedAt: true,
} satisfies Prisma.CvSelect;

export type CvItem = Prisma.CvGetPayload<{
  select: typeof cvSelect;
}>;

export async function getCvForEdit() {
  await requireSession();
  return prisma.cv.findUnique({
    where: { id: "main" },
    select: cvSelect,
  });
}
