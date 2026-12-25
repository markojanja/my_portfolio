import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { getCv } from "@/lib/queries/cv";

export async function GET() {
  await connection();

  const cv = await getCv();
  if (!cv) notFound();

  redirect(cv.url);
}
