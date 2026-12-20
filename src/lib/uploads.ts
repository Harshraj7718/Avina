import "server-only"

import { mkdir, writeFile } from "node:fs/promises"
import path from "node:path"

import { put } from "@vercel/blob"

const TYPES: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" }
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024

/** Save a product photo. Vercel Blob in production, /public/products/uploads when running locally. */
export async function saveProductImage(file: File, code: string): Promise<string> {
  const ext = TYPES[file.type]
  if (!ext) throw new Error("Photo must be a JPG, PNG or WebP image.")
  if (file.size > IMAGE_MAX_BYTES) throw new Error("Photo must be under 5 MB.")
  const name = `${code.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}.${ext}`

  if (process.env.BLOB_READ_WRITE_TOKEN) {
    const blob = await put(`products/${name}`, file, { access: "public", addRandomSuffix: false })
    return blob.url
  }
  if (process.env.NODE_ENV === "development") {
    const dir = path.join(process.cwd(), "public", "products", "uploads")
    await mkdir(dir, { recursive: true })
    await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()))
    return `/products/uploads/${name}`
  }
  throw new Error("Photo upload needs BLOB_READ_WRITE_TOKEN (Vercel Blob storage).")
}
