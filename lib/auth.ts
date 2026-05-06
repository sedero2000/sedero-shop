import { cookies } from "next/headers";

export const COOKIE_NAME = "sedero_admin";

export async function isAuthed() {
  const cookieStore = await cookies();
  const c = cookieStore.get(COOKIE_NAME);
  return c?.value === process.env.ADMIN_PASSWORD;
}

export async function requireAuth() {
  if (!(await isAuthed())) {
    throw new Error("UNAUTHORIZED");
  }
}