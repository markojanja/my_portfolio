import { redirect } from "next/navigation";
import { getSession } from "@/lib/sessions";

export async function RedirectIfSignedIn() {
  if (await getSession()) redirect("/dashboard");
  return null;
}
