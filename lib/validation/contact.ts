import { z } from "zod";

export const messageSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Enter your name.")
    .max(50, "Your name can be up to 50 characters."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .pipe(
      z
        .email("Enter an email address like name@example.com.")
        .max(200, "Your email address can be up to 200 characters."),
    ),
  message: z
    .string()
    .trim()
    .min(1, "Write a message.")
    .min(10, "Your message needs at least 10 characters.")
    .max(5000, "Your message can be up to 5,000 characters."),
});

export type MessageInput = z.infer<typeof messageSchema>;
