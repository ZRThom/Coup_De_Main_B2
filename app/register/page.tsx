"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import Input from "@/components/layout/Input";
import Btn from "@/components/layout/Btn";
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

    <div className="grid md:grid-cols-2 h-screen">

      <div className="h-screen w-full bg-primary hidden md:block">
      </div>

       <div className="h-full flex items-center justify-center">
        <div className="w-sm">
          <h1 className="mb-4 text-2xl">Inscription</h1>
          <form onSubmit={onSubmit} className="flex flex-col gap-3">
            <Input name="name" placeholder="Nom" required />
            <Input name="email" type="email" placeholder="Email" required />
            <Input name="password" type="password" placeholder="Mot de passe (8 car. min)" minLength={8} required />
            {error && <p className="text-red-600">{error}</p>}
            <Btn type="submit" className="rounded bg-primary p-2 text-white">Créer mon compte</Btn>
          </form>
          <p className="mt-4">
            Déjà un compte ? <Link href="/login" className="underline">Se connecter</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
