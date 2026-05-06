"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: pwd }),
      });
      if (!res.ok) {
        const data = await res.json();
        setErr(data.error || "Erreur");
        return;
      }
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <form onSubmit={submit} className="w-full max-w-sm">
        <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-4">
          Sedero — Admin
        </div>
        <h1 className="font-display text-5xl font-black tracking-tight mb-8">
          Connexion.
        </h1>
        <input
          type="password"
          value={pwd}
          onChange={(e) => setPwd(e.target.value)}
          placeholder="Mot de passe"
          className="w-full border-b-2 border-ink bg-transparent py-3 text-lg focus:outline-none focus:border-accent"
          autoFocus
        />
        {err && <p className="mt-2 text-sm text-accent">{err}</p>}
        <button
          type="submit"
          disabled={loading}
          className="mt-8 bg-ink text-paper px-8 py-4 font-mono text-sm uppercase tracking-widest hover:bg-accent transition disabled:opacity-50"
        >
          {loading ? "..." : "Entrer →"}
        </button>
      </form>
    </main>
  );
}
