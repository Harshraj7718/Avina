import "server-only"

import { cookies } from "next/headers"

import { ADMIN_COOKIE, verifyAdmin } from "@/lib/access"

export async function isAdmin() {
  if (!process.env.ADMIN_PASSWORD) return false
  return verifyAdmin((await cookies()).get(ADMIN_COOKIE)?.value)
}

/** Every admin read and write calls this — server actions are public endpoints, so the page gate alone is not enough. */
export async function requireAdmin() {
  if (!(await isAdmin())) throw new Error("Not authorised")
}
