import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import Link from "next/link";

export default async function MainPage() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/login");

  async function signOut() {
    "use server";
    await auth.api.signOut({ headers: await headers() });
    redirect("/login");
  }

  return (
    <main className="mx-auto mt-40 max-w-sm p-4">
      <h1 className="text-2xl font-bold">Bonjour {session.user.name} 👋</h1>
      <Link href="/missions" className="mt-4 inline-block rounded bg-primary p-2 text-white">Créer une mission</Link>
      <Link href="/dashboard" className="mt-4 ml-2 inline-block rounded border border-border p-2">Voir toutes les missions</Link>
      <form action={signOut} className="mt-4">
        <button type="submit" className="rounded bg-black p-2 text-white">Se déconnecter</button>
      </form>
    </main>
  );
}
