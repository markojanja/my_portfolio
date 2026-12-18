import { cache } from "react";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

// cache() dedupes per request — page, layout, sidebar can all call this
// and the session is only looked up once.
export const getSession = cache(async () => {
  return auth.api.getSession({ headers: await headers() });
});

// Call at the top of every dashboard page and Server Action. This is the
// real auth check — it validates the session against the database.
export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}
