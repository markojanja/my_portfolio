import "server-only";
import * as Si from "react-icons/si";
import { z } from "zod";
import { SkillCategory } from "@/lib/generated/prisma/client";

export const skillSchema = z.object({
  name: z.string().trim().min(1, "Enter a name."),
  icon: z
    .string()
    .trim()
    .refine((icon) => Object.hasOwn(Si, icon), {
      error: "No icon has this name. Names look like SiReact.",
    }),
  category: z.enum(SkillCategory, { error: "Choose a category." }),
});
