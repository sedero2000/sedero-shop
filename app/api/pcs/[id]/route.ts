import { NextRequest, NextResponse } from "next/server";
import { deletePC, getPC, updatePC } from "@/lib/store";
import { isAuthed } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const pc = await getPC(id);
  if (!pc) return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  return NextResponse.json(pc);
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { id } = await params;
  const body = await req.json();
  const updated = await updatePC(id, body);
  if (!updated) return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAuthed())) return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  const { id } = await params;
  await deletePC(id);
  return NextResponse.json({ ok: true });
}