import { notFound, redirect } from "next/navigation";
import { getCv } from "@/lib/queries/cv";

export async function GET() {
  const cv = await getCv();
  if (!cv) notFound();

  redirect(cv.url);
}
