import { z } from "zod";

const emptyToNull = (value: unknown) => (value === "" ? null : value);

const day = z.iso.date("Pick a date.").transform((value) => new Date(value));

const optionalUrl = z.preprocess(
  emptyToNull,
  z
    .url({
      protocol: /^https?$/,
      error: "Enter a full link, starting with https://.",
    })
    .nullable(),
);
const screenshotUrl = z.preprocess(
  emptyToNull,
  z
    .url({
      protocol: /^https$/,
      hostname: /^res\.cloudinary\.com$/,
      error: "Upload the image with this form.",
    })
    .nullable(),
);

export const projectSchema = z
  .object({
    name: z.string().trim().min(1, "Enter a name."),
    excerpt: z.string().trim().min(1, "Enter a short summary."),
    description: z.string().trim().min(1, "Enter a description."),
    liveUrl: optionalUrl,
    repoUrl: optionalUrl,
    imageUrl: screenshotUrl,
    startedAt: day,
    endedAt: z.preprocess(emptyToNull, day.nullable()),
    featured: z.boolean(),
    skillIds: z.array(z.cuid()),
  })
  .refine((data) => !data.endedAt || data.endedAt >= data.startedAt, {
    path: ["endedAt"],
    error: "The end date must be after the start date.",
  });
