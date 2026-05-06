"use client";

import { PC } from "@/lib/types";
import { formatFCFA, whatsappLink } from "@/lib/utils";
import Link from "next/link";
import { useMemo, useState } from "react";

export default function Catalogue({ pcs }: { pcs: PC[] }) {
  const [marque, setMarque] = useState<string>("Toutes");
  const [ramMin, setRamMin] = useState<number>(0);
  const [prixMax, setPrixMax] = useState<number>(0);
  const [etat, setEtat] = useState<string>("Tous");
  const [q, setQ] = useState("");

  const marques = useMemo(
    () => ["Toutes", ...Array.from(new Set(pcs.map((p) => p.marque))).sort()],
    [pcs]
  );

  const filtered = useMemo(() => {
    return pcs.filter((p) => {
      if (marque !== "Toutes" && p.marque !== marque) return false;
      if (ramMin > 0 && p.ram < ramMin) return false;
      if (prixMax > 0 && p.prix > prixMax) return false;
      if (etat !== "Tous" && p.etat !== etat) return false;
      if (q && !`${p.marque} ${p.modele} ${p.processeur}`.toLowerCase().includes(q.toLowerCase()))
        return false;
      return true;
    });
  }, [pcs, marque, ramMin, prixMax, etat, q]);

  return (
    <main className="min-h-screen">
      {/* HEADER */}
      <header className="border-b border-ink/10 sticky top-0 bg-paper/90 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-black tracking-tight">SEDERO</span>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">company</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest">
            <a href="#catalogue" className="hover:text-accent transition">Catalogue</a>
            <a href="#contact" className="hover:text-accent transition">Contact</a>
            <Link href="/admin" className="opacity-50 hover:opacity-100 transition">Admin</Link>
          </nav>
        </div>
      </header>

      {/* HERO */}
      <section className="border-b border-ink/10">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-32 grid md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8 animate-fadeup">
            <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-6">
              Parakou — Bénin — depuis 2024
            </div>
            <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9] font-black tracking-tighter">
              Des machines<br/>
              <span className="italic font-light">qui travaillent</span><br/>
              <span className="text-accent">pour vous.</span>
            </h1>
          </div>
          <div className="md:col-span-4 md:text-right animate-fadeup" style={{ animationDelay: ".15s" }}>
            <p className="text-sm leading-relaxed max-w-sm md:ml-auto opacity-80">
              Ordinateurs portables et de bureau, neufs, reconditionnés ou d'occasion — sélectionnés et garantis par Sedero Company.
            </p>
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 mt-6 font-mono text-xs uppercase tracking-widest border-b border-ink pb-1 hover:text-accent hover:border-accent transition"
            >
              Voir le catalogue ↓
            </a>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-b border-ink/10 overflow-hidden py-4 bg-ink text-paper">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(2).fill(0).map((_, i) => (
            <div key={i} className="flex items-center gap-12 px-6 font-display text-2xl font-light italic">
              {["Livraison Parakou", "Garantie incluse", "Paiement Mobile Money", "Conseil personnalisé", "Service après-vente"].map((t, j) => (
                <span key={j} className="flex items-center gap-12">
                  <span>★</span>
                  <span>{t}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* CATALOGUE */}
      <section id="catalogue" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-2">01 — Catalogue</div>
            <h2 className="font-display text-4xl md:text-5xl font-black tracking-tight">
              {filtered.length} machine{filtered.length > 1 ? "s" : ""} disponible{filtered.length > 1 ? "s" : ""}
            </h2>
          </div>
        </div>

        {/* FILTRES */}
        <div className="grid md:grid-cols-5 gap-3 mb-10 p-4 bg-ink text-paper rounded-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher…"
            className="bg-paper/10 border border-paper/20 px-3 py-2 text-sm placeholder:text-paper/50 focus:outline-none focus:border-accent"
          />
          <select
            value={marque}
            onChange={(e) => setMarque(e.target.value)}
            className="bg-paper/10 border border-paper/20 px-3 py-2 text-sm focus:outline-none focus:border-accent"
          >
            {marques.map((m) => <option key={m} className="bg-ink">{m}</option>)}
          </select>
          <select
            value={ramMin}
            onChange={(e) => setRamMin(Number(e.target.value))}
            className="bg-paper/10 border border-paper/20 px-3 py-2 text-sm focus:outline-none focus:border-accent"
          >
            <option value={0} className="bg-ink">RAM (min)</option>
            <option value={4} className="bg-ink">≥ 4 Go</option>
            <option value={8} className="bg-ink">≥ 8 Go</option>
            <option value={16} className="bg-ink">≥ 16 Go</option>
            <option value={32} className="bg-ink">≥ 32 Go</option>
          </select>
          <select
            value={etat}
            onChange={(e) => setEtat(e.target.value)}
            className="bg-paper/10 border border-paper/20 px-3 py-2 text-sm focus:outline-none focus:border-accent"
          >
            <option className="bg-ink">Tous</option>
            <option className="bg-ink">Neuf</option>
            <option className="bg-ink">Reconditionné</option>
            <option className="bg-ink">Occasion</option>
          </select>
          <input
            type="number"
            value={prixMax || ""}
            onChange={(e) => setPrixMax(Number(e.target.value) || 0)}
            placeholder="Prix max (FCFA)"
            className="bg-paper/10 border border-paper/20 px-3 py-2 text-sm placeholder:text-paper/50 focus:outline-none focus:border-accent"
          />
        </div>

        {/* GRILLE */}
        {filtered.length === 0 ? (
          <div className="border border-dashed border-ink/30 py-32 text-center">
            <p className="font-display text-2xl italic">Aucun PC ne correspond.</p>
            <p className="mt-2 text-sm opacity-60">Modifiez les filtres ou contactez-nous directement.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10">
            {filtered.map((pc, i) => (
              <PCCard key={pc.id} pc={pc} idx={i} />
            ))}
          </div>
        )}
      </section>

      {/* CONTACT / FOOTER */}
      <footer id="contact" className="border-t border-ink/10 mt-20 bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2">
            <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-4">Contact</div>
            <h3 className="font-display text-4xl md:text-6xl font-black leading-[1] tracking-tight">
              Une machine<br/>
              <span className="italic font-light text-accent">en tête ?</span><br/>
              Parlons-en.
            </h3>
          </div>
          <div className="space-y-4 font-mono text-sm">
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "22900000000"}`}
              target="_blank"
              className="block border border-paper/20 hover:bg-accent hover:border-accent transition px-4 py-3"
            >
              → WhatsApp
            </a>
            <p className="opacity-60 leading-relaxed">
              Sedero Company<br/>
              Parakou, Bénin
            </p>
          </div>
        </div>
        <div className="border-t border-paper/10 px-6 py-4 flex justify-between text-xs font-mono opacity-50">
          <span>© {new Date().getFullYear()} SEDERO COMPANY</span>
          <span>Made in Parakou</span>
        </div>
      </footer>
    </main>
  );
}

function PCCard({ pc, idx }: { pc: PC; idx: number }) {
  const cover = pc.images[0];
  return (
    <Link
      href={`/pc/${pc.id}`}
      className="group bg-paper p-6 hover:bg-ink hover:text-paper transition-colors duration-300 flex flex-col animate-fadeup"
      style={{ animationDelay: `${Math.min(idx * 0.05, 0.4)}s` }}
    >
      <div className="aspect-[4/3] bg-ink/5 group-hover:bg-paper/10 mb-4 overflow-hidden flex items-center justify-center">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={cover} alt={`${pc.marque} ${pc.modele}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
        ) : (
          <span className="font-display italic text-3xl opacity-30">Sedero</span>
        )}
      </div>
      <div className="flex items-start justify-between gap-2 mb-1">
        <div className="font-mono text-[10px] tracking-widest uppercase opacity-60">
          {pc.etat} · {pc.marque}
        </div>
        {!pc.enStock && (
          <span className="font-mono text-[10px] uppercase tracking-widest text-accent">Rupture</span>
        )}
      </div>
      <h3 className="font-display text-2xl font-bold leading-tight mb-2">{pc.modele}</h3>
      <p className="text-xs opacity-70 mb-4 line-clamp-2">
        {pc.processeur} · {pc.ram} Go RAM · {pc.stockage} Go {pc.typeStockage} · {pc.ecran}
      </p>
      <div className="mt-auto flex items-end justify-between">
        <span className="font-display text-2xl font-black">{formatFCFA(pc.prix)}</span>
        <span className="font-mono text-xs uppercase tracking-widest opacity-60 group-hover:opacity-100">
          Voir →
        </span>
      </div>
    </Link>
  );
}
