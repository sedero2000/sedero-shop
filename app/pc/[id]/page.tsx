import { getPC } from "@/lib/store";
import { notFound } from "next/navigation";
import Link from "next/link";
import PCDetail from "./detail";

export const dynamic = "force-dynamic";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pc = await getPC(id);
  if (!pc) return notFound();

  return (
    <main className="min-h-screen">
      <header className="border-b border-ink/10 sticky top-0 bg-paper/90 backdrop-blur-md z-40">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-black tracking-tight">SEDERO</span>
            <span className="font-mono text-[10px] tracking-[0.3em] uppercase opacity-60">company</span>
          </Link>
          <Link href="/" className="font-mono text-xs uppercase tracking-widest hover:text-accent">
            ← Retour
          </Link>
        </div>
      </header>
      <PCDetail pc={pc} />
    </main>
  );
}