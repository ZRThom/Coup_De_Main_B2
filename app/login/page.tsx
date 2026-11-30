"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { error } = await authClient.signIn.email({
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) return setError(error.message ?? "Erreur de connexion");
    router.push("/main");
  }

  return (
    <main className="mx-auto mt-40 max-w-sm p-4">
      <h1 className="mb-4 text-2xl font-bold">Connexion</h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
        <input name="password" type="password" placeholder="Mot de passe" required className="rounded border p-2" />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" className="rounded bg-black p-2 text-white">Se connecter</button>
      </form>
      <p className="mt-4">
        Pas de compte ? <Link href="/register" className="underline">S&apos;inscrire</Link>
      </p>
    </main>
  );
}
