import { NextRequest, NextResponse } from "next/server";
import { addPC, getAllPCs } from "@/lib/store";
import { isAuthed } from "@/lib/auth";
import { PC } from "@/lib/types";

export async function GET() {
  const pcs = await getAllPCs();
  return NextResponse.json(pcs);
}

export async function POST(req: NextRequest) {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }
  const body = await req.json();

  const pc: PC = {
    id: crypto.randomUUID(),
    marque: String(body.marque || "").trim(),
    modele: String(body.modele || "").trim(),
    prix: Number(body.prix) || 0,
    ram: Number(body.ram) || 0,
    stockage: Number(body.stockage) || 0,
    typeStockage: body.typeStockage || "SSD",
    processeur: String(body.processeur || "").trim(),
    ecran: String(body.ecran || "").trim(),
    etat: body.etat || "Occasion",
    description: String(body.description || "").trim(),
    images: Array.isArray(body.images) ? body.images.filter(Boolean) : [],
    enStock: body.enStock !== false,
    createdAt: Date.now(),
  };

  if (!pc.marque || !pc.modele || pc.prix <= 0) {
    return NextResponse.json({ error: "Marque, modèle et prix requis" }, { status: 400 });
  }

  await addPC(pc);
  return NextResponse.json(pc, { status: 201 });
}