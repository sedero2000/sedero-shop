"use client";

import { PC } from "@/lib/types";
import { formatFCFA, whatsappLink } from "@/lib/utils";
import { useState } from "react";

export default function PCDetail({ pc }: { pc: PC }) {
  const [active, setActive] = useState(0);
  const wa = whatsappLink(pc);

  return (
    <article className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12 lg:gap-20">
      {/* GALERIE */}
      <div>
        <div className="aspect-[4/3] bg-ink/5 mb-3 overflow-hidden">
          {pc.images[active] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={pc.images[active]} alt="" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center font-display italic text-4xl opacity-30">
              Sedero
            </div>
          )}
        </div>
        {pc.images.length > 1 && (
          <div className="grid grid-cols-5 gap-2">
            {pc.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`aspect-square overflow-hidden border-2 transition ${
                  active === i ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* INFOS */}
      <div>
        <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-4">
          {pc.etat} · {pc.marque} · Réf. {pc.id.slice(0, 8)}
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight leading-[0.95] mb-6">
          {pc.modele}
        </h1>
        <div className="font-display text-4xl font-black mb-8">
          {formatFCFA(pc.prix)}
        </div>

        {pc.description && (
          <p className="text-base leading-relaxed mb-8 opacity-80">{pc.description}</p>
        )}

        {/* SPECS */}
        <div className="border-t border-ink/10">
          {[
            ["Processeur", pc.processeur],
            ["RAM", `${pc.ram} Go`],
            ["Stockage", `${pc.stockage} Go ${pc.typeStockage}`],
            ["Écran", pc.ecran],
            ["État", pc.etat],
            ["Disponibilité", pc.enStock ? "En stock" : "Sur commande"],
          ].map(([k, v]) => v ? (
            <div key={k} className="grid grid-cols-2 py-3 border-b border-ink/10 text-sm">
              <span className="font-mono text-xs uppercase tracking-widest opacity-60">{k}</span>
              <span className="font-medium">{v}</span>
            </div>
          ) : null)}
        </div>

        {/* CTA */}
        <div className="mt-10 flex gap-3 flex-wrap">
          <a
            href={wa}
            target="_blank"
            className="flex-1 min-w-[200px] bg-ink text-paper px-8 py-5 font-mono text-sm uppercase tracking-widest text-center hover:bg-accent transition"
          >
            Commander sur WhatsApp →
          </a>
        </div>
        <p className="mt-4 text-xs opacity-60 font-mono">
          Réponse rapide · Livraison à Parakou · Paiement Mobile Money accepté
        </p>
      </div>
    </article>
  );
}
