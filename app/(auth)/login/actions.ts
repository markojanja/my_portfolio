"use server";

import { APIError } from "better-auth/api";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { isRateLimited } from "@/lib/rate-limit";

export type SignInState = { error: string } | undefined;

export async function signIn(
  _prevState: SignInState,
  formData: FormData,
): Promise<SignInState> {
  const email = formData.get("email");
  const password = formData.get("password");
  if (await isRateLimited("login")) {
    return {
      error: "Too many sign-in attempts. Try again in a few minutes.",
    };
  }
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email ||
    !password
  ) {
    return { error: "Enter your email and password." };
  }

  try {
    await auth.api.signInEmail({ body: { email, password } });
  } catch (error) {
    if (error instanceof APIError) {
      return { error: "Wrong email or password." };
    }
    throw error;
  }

  redirect("/dashboard");
}
