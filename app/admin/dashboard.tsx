"use client";

import { PC } from "@/lib/types";
import { formatFCFA } from "@/lib/utils";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const empty = {
  marque: "",
  modele: "",
  prix: "",
  ram: "",
  stockage: "",
  typeStockage: "SSD",
  processeur: "",
  ecran: "",
  etat: "Occasion",
  description: "",
  imagesText: "",
  enStock: true,
};

type FormState = typeof empty;

export default function AdminDashboard({ initialPcs }: { initialPcs: PC[] }) {
  const [pcs, setPcs] = useState<PC[]>(initialPcs);
  const [editing, setEditing] = useState<PC | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<FormState>(empty);
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");
  const router = useRouter();

  function startNew() {
    setEditing(null);
    setForm(empty);
    setShowForm(true);
  }

  function startEdit(pc: PC) {
    setEditing(pc);
    setForm({
      marque: pc.marque,
      modele: pc.modele,
      prix: String(pc.prix),
      ram: String(pc.ram),
      stockage: String(pc.stockage),
      typeStockage: pc.typeStockage,
      processeur: pc.processeur,
      ecran: pc.ecran,
      etat: pc.etat,
      description: pc.description,
      imagesText: pc.images.join("\n"),
      enStock: pc.enStock,
    });
    setShowForm(true);
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setErr("");
    setSaving(true);
    const payload = {
      marque: form.marque,
      modele: form.modele,
      prix: Number(form.prix),
      ram: Number(form.ram),
      stockage: Number(form.stockage),
      typeStockage: form.typeStockage,
      processeur: form.processeur,
      ecran: form.ecran,
      etat: form.etat,
      description: form.description,
      images: form.imagesText.split("\n").map((s) => s.trim()).filter(Boolean),
      enStock: form.enStock,
    };
    try {
      const url = editing ? `/api/pcs/${editing.id}` : "/api/pcs";
      const method = editing ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        setErr(d.error || "Erreur");
        return;
      }
      const saved = await res.json();
      setPcs((prev) => {
        if (editing) return prev.map((p) => (p.id === editing.id ? saved : p));
        return [saved, ...prev];
      });
      setShowForm(false);
      setEditing(null);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function remove(pc: PC) {
    if (!confirm(`Supprimer ${pc.marque} ${pc.modele} ?`)) return;
    const res = await fetch(`/api/pcs/${pc.id}`, { method: "DELETE" });
    if (res.ok) {
      setPcs((prev) => prev.filter((p) => p.id !== pc.id));
      router.refresh();
    }
  }

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    router.refresh();
  }

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink/10 bg-ink text-paper">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <div className="flex items-baseline gap-3">
            <Link href="/" className="font-display text-2xl font-black">SEDERO</Link>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">admin</span>
          </div>
          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest">
            <Link href="/" target="_blank" className="opacity-70 hover:opacity-100">Voir le site ↗</Link>
            <button onClick={logout} className="opacity-70 hover:opacity-100">Déconnexion</button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="font-mono text-[11px] tracking-[0.4em] uppercase opacity-60 mb-2">
              Tableau de bord
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-black tracking-tight">
              {pcs.length} PC en catalogue
            </h1>
          </div>
          <button
            onClick={startNew}
            className="bg-ink text-paper px-6 py-3 font-mono text-xs uppercase tracking-widest hover:bg-accent transition"
          >
            + Ajouter un PC
          </button>
        </div>

        {/* TABLE */}
        {pcs.length === 0 ? (
          <div className="border border-dashed border-ink/30 py-32 text-center">
            <p className="font-display text-2xl italic">Aucun PC pour l'instant.</p>
            <button onClick={startNew} className="mt-4 underline font-mono text-xs uppercase tracking-widest">
              Ajouter le premier
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-ink font-mono text-[10px] uppercase tracking-widest text-left">
                  <th className="py-3">PC</th>
                  <th className="py-3">Specs</th>
                  <th className="py-3">État</th>
                  <th className="py-3">Prix</th>
                  <th className="py-3">Stock</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pcs.map((pc) => (
                  <tr key={pc.id} className="border-b border-ink/10 hover:bg-ink/5">
                    <td className="py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-ink/5 overflow-hidden flex-shrink-0">
                          {pc.images[0] && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={pc.images[0]} alt="" className="w-full h-full object-cover" />
                          )}
                        </div>
                        <div>
                          <div className="font-display font-bold">{pc.modele}</div>
                          <div className="text-xs opacity-60">{pc.marque}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 text-xs opacity-70">
                      {pc.ram} Go · {pc.stockage} Go {pc.typeStockage}
                    </td>
                    <td className="py-3">
                      <span className="font-mono text-[10px] uppercase tracking-widest">{pc.etat}</span>
                    </td>
                    <td className="py-3 font-display font-bold">{formatFCFA(pc.prix)}</td>
                    <td className="py-3">
                      <span className={`font-mono text-[10px] uppercase tracking-widest ${pc.enStock ? "" : "text-accent"}`}>
                        {pc.enStock ? "✓" : "Rupture"}
                      </span>
                    </td>
                    <td className="py-3 text-right space-x-3 font-mono text-xs uppercase tracking-widest">
                      <button onClick={() => startEdit(pc)} className="hover:text-accent">Modifier</button>
                      <button onClick={() => remove(pc)} className="text-accent/80 hover:text-accent">Suppr.</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL FORMULAIRE */}
      {showForm && (
        <div className="fixed inset-0 bg-ink/80 z-50 flex items-start md:items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={save}
            className="bg-paper w-full max-w-2xl my-8 p-8 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-3xl font-black">
                {editing ? "Modifier" : "Nouveau PC"}
              </h2>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="font-mono text-xs uppercase tracking-widest opacity-60 hover:opacity-100"
              >
                Annuler ✕
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Marque *">
                <input required value={form.marque} onChange={(e) => setForm({ ...form, marque: e.target.value })} placeholder="HP, Dell, Lenovo…" className={inputCls} />
              </Field>
              <Field label="Modèle *">
                <input required value={form.modele} onChange={(e) => setForm({ ...form, modele: e.target.value })} placeholder="EliteBook 840 G6" className={inputCls} />
              </Field>
              <Field label="Prix (FCFA) *">
                <input required type="number" value={form.prix} onChange={(e) => setForm({ ...form, prix: e.target.value })} placeholder="350000" className={inputCls} />
              </Field>
              <Field label="État">
                <select value={form.etat} onChange={(e) => setForm({ ...form, etat: e.target.value })} className={inputCls}>
                  <option>Neuf</option>
                  <option>Reconditionné</option>
                  <option>Occasion</option>
                </select>
              </Field>
              <Field label="RAM (Go)">
                <input type="number" value={form.ram} onChange={(e) => setForm({ ...form, ram: e.target.value })} placeholder="8" className={inputCls} />
              </Field>
              <Field label="Stockage (Go)">
                <input type="number" value={form.stockage} onChange={(e) => setForm({ ...form, stockage: e.target.value })} placeholder="256" className={inputCls} />
              </Field>
              <Field label="Type stockage">
                <select value={form.typeStockage} onChange={(e) => setForm({ ...form, typeStockage: e.target.value })} className={inputCls}>
                  <option>SSD</option>
                  <option>HDD</option>
                  <option>SSD+HDD</option>
                </select>
              </Field>
              <Field label="Écran">
                <input value={form.ecran} onChange={(e) => setForm({ ...form, ecran: e.target.value })} placeholder='14" Full HD' className={inputCls} />
              </Field>
              <Field label="Processeur" full>
                <input value={form.processeur} onChange={(e) => setForm({ ...form, processeur: e.target.value })} placeholder="Intel Core i5-8350U" className={inputCls} />
              </Field>
              <Field label="Description" full>
                <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Détails, points forts, garantie…" className={inputCls} />
              </Field>
              <Field label="Images (1 URL par ligne)" full>
                <textarea rows={4} value={form.imagesText} onChange={(e) => setForm({ ...form, imagesText: e.target.value })} placeholder="https://exemple.com/photo1.jpg" className={`${inputCls} font-mono text-xs`} />
                <p className="text-xs opacity-60 mt-1">Astuce : héberge les photos sur Cloudinary, Imgur ou directement dans /public.</p>
              </Field>
              <Field label="Disponibilité" full>
                <label className="inline-flex items-center gap-2">
                  <input type="checkbox" checked={form.enStock} onChange={(e) => setForm({ ...form, enStock: e.target.checked })} />
                  <span className="text-sm">En stock</span>
                </label>
              </Field>
            </div>

            {err && <p className="mt-4 text-sm text-accent">{err}</p>}

            <div className="flex gap-3 mt-8">
              <button type="submit" disabled={saving} className="flex-1 bg-ink text-paper px-6 py-4 font-mono text-xs uppercase tracking-widest hover:bg-accent transition disabled:opacity-50">
                {saving ? "..." : editing ? "Enregistrer" : "Ajouter"}
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="px-6 py-4 font-mono text-xs uppercase tracking-widest border border-ink hover:bg-ink hover:text-paper transition">
                Annuler
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}

const inputCls =
  "w-full border border-ink/20 bg-transparent px-3 py-2 text-sm focus:outline-none focus:border-ink";

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <label className={`block ${full ? "md:col-span-2" : ""}`}>
      <span className="font-mono text-[10px] uppercase tracking-widest opacity-60 mb-1 block">{label}</span>
      {children}
    </label>
  );
}
