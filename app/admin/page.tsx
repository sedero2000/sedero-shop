import { isAuthed } from "@/lib/auth";
import { getAllPCs } from "@/lib/store";
import AdminLogin from "./login";
import AdminDashboard from "./dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!isAuthed()) {
    return <AdminLogin />;
  }
  const pcs = await getAllPCs();
  return <AdminDashboard initialPcs={pcs} />;
}
