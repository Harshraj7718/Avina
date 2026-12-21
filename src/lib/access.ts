/**
 * Admin (trade desk) session — a signed (HMAC-SHA256) cookie verified in the admin area and its Server Actions.
 * Buyer accounts use Supabase Auth instead (see src/lib/buyer.ts). Uses Web Crypto so it runs in any Next runtime.
 */
const enc = new TextEncoder()

function secret() {
  const s = process.env.ACCESS_SECRET
  if (s) return s
  if (process.env.NODE_ENV === "production") throw new Error("ACCESS_SECRET is not set")
  return "avina-dev-only-secret-change-me"
}

const b64url = (buf: ArrayBuffer | Uint8Array) =>
  btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")

const fromB64url = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0))

async function key() {
  return crypto.subtle.importKey("raw", enc.encode(secret()), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"])
}

/* ───────── Trade-desk (owner) session for the private enquiries page ───────── */

export const ADMIN_COOKIE = "avina-admin"
export const ADMIN_MAX_AGE = 60 * 60 * 8

export async function signAdmin(): Promise<string> {
  const payload = b64url(enc.encode(JSON.stringify({ role: "admin", exp: Date.now() + ADMIN_MAX_AGE * 1000 })))
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload))
  return `${payload}.${b64url(sig)}`
}

export async function verifyAdmin(token: string | undefined): Promise<boolean> {
  if (!token) return false
  const [payload, sig] = token.split(".")
  if (!payload || !sig) return false
  try {
    if (!(await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(payload)))) return false
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)))
    return data.role === "admin" && typeof data.exp === "number" && data.exp > Date.now()
  } catch {
    return false
  }
}
