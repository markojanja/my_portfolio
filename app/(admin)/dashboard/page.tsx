import { requireSession } from "@/lib/sessions";

export default async function Dashboard() {
  const session = await requireSession();

  return <h1>Signed in as {session.user.name}</h1>;
}
