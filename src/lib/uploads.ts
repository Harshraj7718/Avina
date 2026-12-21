import "server-only"

import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

import { createClient } from "@supabase/supabase-js"

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024

/** Save a product photo: Supabase Storage when its keys are set, otherwise /public/products/uploads when running locally. */
export async function saveProductImage(file: File, code: string): Promise<string> {
  const ext = TYPES[file.type]
  if (!ext) throw new Error("Photo must be a JPG, PNG or WebP image.")
  if (file.size > IMAGE_MAX_BYTES) throw new Error("Photo must be under 5 MB.")
  const name = `${code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}.${ext}`

  if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SECRET_KEY) {
    // Server-only client: the secret key never reaches the browser.
    const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } })
    const { error } = await supabase.storage.from("products").upload(name, file, { contentType: file.type, cacheControl: "31536000" })
    if (error) throw new Error("Photo upload failed. Please try again.")
    return supabase.storage.from("products").getPublicUrl(name).data.publicUrl
  }
  if (process.env.NODE_ENV === "development") {
    const dir = path.join(process.cwd(), "public", "products", "uploads")
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()))
    return `/products/uploads/${name}`
  }
  throw new Error("Photo upload needs SUPABASE_SECRET_KEY (Supabase Storage).")
}
