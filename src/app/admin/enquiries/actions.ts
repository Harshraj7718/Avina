"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

import { ADMIN_COOKIE, ADMIN_MAX_AGE, signAdmin } from "@/lib/access"

async function sha256(s: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))
}

export async function adminLogin(_prev: { error?: string } | undefined, formData: FormData): Promise<{ error?: string }> {
  const expected = process.env.ENQUIRIES_ADMIN_PASSWORD
  if (!expected) return { error: "The private page is not enabled yet." }

  const [a, b] = await Promise.all([sha256(String(formData.get("password") ?? "")), sha256(expected)])
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  if (diff !== 0) {
    await new Promise((r) => setTimeout(r, 900)) // slow down guessing
    return { error: "Incorrect password." }
  }

  ;(await cookies()).set(ADMIN_COOKIE, await signAdmin(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: ADMIN_MAX_AGE,
  })
  redirect("/admin/enquiries")
}

export async function adminLogout() {
  ;(await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" })
  redirect("/admin/enquiries")
}
