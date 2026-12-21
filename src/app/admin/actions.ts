"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import { updateTag } from "next/cache"
import { z } from "zod"

import { ADMIN_COOKIE, ADMIN_MAX_AGE, signAdmin } from "@/lib/access"
import { requireAdmin } from "@/lib/admin-auth"
import { query } from "@/lib/db"
import { specFields } from "@/data/home"
import { saveProductImage } from "@/lib/uploads"

const sha256 = async (s: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))

/** Checks the admin password and starts the admin session. Returns an error message instead of redirecting, so the sign-in card can show it. */
export async function adminLoginPassword(password: string): Promise<{ ok: true } | { ok: false; error: string }> {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected) return { ok: false, error: "The admin panel is not enabled yet (ADMIN_PASSWORD is not set)." }

  const [a, b] = await Promise.all([sha256(String(password ?? "")), sha256(expected)])
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  if (diff !== 0) {
    await new Promise((r) => setTimeout(r, 900)) // slows down password guessing
    return { ok: false, error: "That password is not right." }
  }

  ;(await cookies()).set(ADMIN_COOKIE, await signAdmin(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: ADMIN_MAX_AGE,
  })
  return { ok: true }
}

export async function adminLogout() {
  ;(await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" })
  redirect("/admin")
}

/* ───────── Products ───────── */

const productSchema = z.object({
  code: z.string().trim().toUpperCase().regex(/^[A-Z0-9-]{3,20}$/, "SKU must be 3–20 letters, numbers or dashes (e.g. HSER013)."),
  name: z.string().trim().min(2, "Please enter the design name.").max(80),
  kind: z.string().trim().max(120),
  collection: z.string().trim().max(80),
  category: z.enum(["Earrings", "Rings"], { error: "Choose Earrings or Rings." }),
  theme: z.string().trim().max(30),
})

export type FormState = { error?: string } | undefined

export async function saveProduct(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin()
  const idRaw = formData.get("id")
  const id = idRaw ? Number(idRaw) : null

  const parsed = productSchema.safeParse(Object.fromEntries(["code", "name", "kind", "collection", "category", "theme"].map((k) => [k, formData.get(k) ?? ""])))
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Please check the form." }
  const p = parsed.data
  // Only values that differ from the shop-wide defaults are stored
  const specs: Record<string, string> = {}
  for (const f of specFields) {
    const v = String(formData.get(`spec_${f.key}`) ?? "").trim().slice(0, 80)
    if (v && v !== f.value) specs[f.key] = v
  }
  const specsJson = Object.keys(specs).length ? JSON.stringify(specs) : null
  const inStock = formData.get("in_stock") === "on"
  const visible = formData.get("visible") === "on"

  let image = String(formData.get("image") ?? "")
  const file = formData.get("photo")
  try {
    if (file instanceof File && file.size > 0) image = await saveProductImage(file, p.code)
  } catch (e) {
    return { error: e instanceof Error ? e.message : "Photo upload failed." }
  }
  if (!image) return { error: "Please upload a photo for this design." }

  try {
    if (id) {
      await query(
        `update products set code=$1,name=$2,kind=$3,collection=$4,category=$5,theme=$6,image=$7,in_stock=$8,visible=$9,specs=$10,updated_at=now() where id=$11`,
        [p.code, p.name, p.kind, p.collection, p.category, p.theme || null, image, inStock, visible, specsJson, id],
      )
    } else {
      await query(
        `insert into products (code,name,kind,collection,category,theme,image,in_stock,visible,specs,position)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,(select coalesce(max(position),0)+1 from products))`,
        [p.code, p.name, p.kind, p.collection, p.category, p.theme || null, image, inStock, visible, specsJson],
      )
    }
  } catch (e) {
    if (e instanceof Error && /unique|duplicate/i.test(e.message)) return { error: `SKU ${p.code} already exists. Use a different code.` }
    console.error("saveProduct failed", e)
    return { error: "Could not save the design. Please try again." }
  }
  updateTag("catalog")
  redirect("/admin/products")
}

export async function toggleProduct(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get("id"))
  const field = formData.get("field")
  if (!Number.isInteger(id) || (field !== "in_stock" && field !== "visible")) return
  await query(`update products set ${field} = not ${field}, updated_at=now() where id=$1`, [id])
  updateTag("catalog")
}

export async function deleteProduct(formData: FormData) {
  await requireAdmin()
  const id = Number(formData.get("id"))
  if (!Number.isInteger(id)) return
  await query("delete from products where id=$1", [id])
  updateTag("catalog")
  redirect("/admin/products")
}

/* ───────── Enquiries ───────── */

export async function saveQuotation(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin()
  const id = Number(formData.get("id"))
  const status = String(formData.get("status"))
  if (!Number.isInteger(id) || !["new", "quoted", "won", "lost"].includes(status)) return { error: "Invalid request." }
  const note = String(formData.get("quote_note") ?? "").slice(0, 2000)

  for (const [key, value] of formData.entries()) {
    const m = /^price_(\d+)$/.exec(key)
    if (!m) continue
    const raw = String(value).trim()
    const price = raw === "" ? null : Number(raw)
    if (price !== null && (!Number.isFinite(price) || price < 0 || price > 10_000_000)) return { error: "Enter prices as plain numbers, e.g. 450 or 450.50." }
    await query("update enquiry_items set unit_price=$1 where id=$2 and enquiry_id=$3", [price, Number(m[1]), id])
  }
  await query("update enquiries set status=$1, quote_note=$2, updated_at=now() where id=$3", [status, note, id])
  redirect(`/admin/enquiries/${id}?saved=1`)
}
