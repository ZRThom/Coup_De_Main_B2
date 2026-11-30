import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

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
      <form action={signOut} className="mt-4">
        <button type="submit" className="rounded bg-black p-2 text-white">Se déconnecter</button>
      </form>
    </main>
  );
}
