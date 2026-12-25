import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";

export async function getCv() {
  "use cache";
  cacheLife("hours");
  cacheTag("cv");

  return prisma.cv.findUnique({
    where: { id: "main" },
    select: { url: true },
  });
}
