"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const { error } = await authClient.signUp.email({
      name: String(form.get("name")),
      email: String(form.get("email")),
      password: String(form.get("password")),
    });
    if (error) return setError(error.message ?? "Erreur d'inscription");
    router.push("/main");
  }

  return (
    <main className="mx-auto mt-40 max-w-sm p-4">
      <h1 className="mb-4 text-2xl font-bold">Inscription</h1>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input name="name" placeholder="Nom" required className="rounded border p-2" />
        <input name="email" type="email" placeholder="Email" required className="rounded border p-2" />
        <input name="password" type="password" placeholder="Mot de passe (8 car. min)" minLength={8} required className="rounded border p-2" />
        {error && <p className="text-red-600">{error}</p>}
        <button type="submit" className="rounded bg-black p-2 text-white">Créer mon compte</button>
      </form>
      <p className="mt-4">
        Déjà un compte ? <Link href="/login" className="underline">Se connecter</Link>
      </p>
    </main>
  );
}
