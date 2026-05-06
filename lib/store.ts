import { PC } from "./types";
import fs from "fs/promises";
import path from "path";

const USE_REDIS = !!process.env.KV_REST_API_URL;
const DATA_FILE = path.join(process.cwd(), "data", "pcs.json");
const KEY = "sedero:pcs";

async function getRedis() {
  const { Redis } = await import("@upstash/redis");
  return new Redis({
    url: process.env.KV_REST_API_URL!,
    token: process.env.KV_REST_API_TOKEN!,
  });
}

async function readFile(): Promise<PC[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeFile(pcs: PC[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(pcs, null, 2), "utf-8");
}

export async function getAllPCs(): Promise<PC[]> {
  if (USE_REDIS) {
    const redis = await getRedis();
    const pcs = (await redis.get<PC[]>(KEY)) || [];
    return pcs;
  }
  return readFile();
}

export async function savePCs(pcs: PC[]) {
  if (USE_REDIS) {
    const redis = await getRedis();
    await redis.set(KEY, pcs);
    return;
  }
  await writeFile(pcs);
}

export async function getPC(id: string): Promise<PC | null> {
  const pcs = await getAllPCs();
  return pcs.find((p) => p.id === id) || null;
}

export async function addPC(pc: PC) {
  const pcs = await getAllPCs();
  pcs.unshift(pc);
  await savePCs(pcs);
}

export async function updatePC(id: string, updates: Partial<PC>) {
  const pcs = await getAllPCs();
  const idx = pcs.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  pcs[idx] = { ...pcs[idx], ...updates, id };
  await savePCs(pcs);
  return pcs[idx];
}

export async function deletePC(id: string) {
  const pcs = await getAllPCs();
  const filtered = pcs.filter((p) => p.id !== id);
  await savePCs(filtered);
}