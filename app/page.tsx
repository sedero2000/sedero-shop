import { getAllPCs } from "@/lib/store";
import Catalogue from "./catalogue";

export const dynamic = "force-dynamic";

export default async function Home() {
  const pcs = await getAllPCs();
  return <Catalogue pcs={pcs} />;
}