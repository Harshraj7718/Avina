/**
 * Retailer access session — a signed (HMAC-SHA256) cookie, verified in proxy.ts
 * and in Server Actions. Uses Web Crypto so it runs in any Next runtime.
 *
 * NOTE: with no database yet, registering grants access immediately and the
 * profile is only carried in the signed cookie. TODO: persist profiles, send
 * them to the trade desk for approval, and add a real sign-in (OTP / password).
 */

export const ACCESS_COOKIE = "avina-access"
export const ACCESS_MAX_AGE = 60 * 60 * 24 * 90 // 90 days

export type AccessProfile = { name: string; businessName: string; gstin: string }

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

export async function signAccess(profile: AccessProfile): Promise<string> {
  const payload = b64url(enc.encode(JSON.stringify({ ...profile, exp: Date.now() + ACCESS_MAX_AGE * 1000 })))
  const sig = await crypto.subtle.sign("HMAC", await key(), enc.encode(payload))
  return `${payload}.${b64url(sig)}`
}

export async function verifyAccess(token: string | undefined): Promise<AccessProfile | null> {
  if (!token) return null
  const [payload, sig] = token.split(".")
  if (!payload || !sig) return null
  try {
    const ok = await crypto.subtle.verify("HMAC", await key(), fromB64url(sig), enc.encode(payload))
    if (!ok) return null
    const data = JSON.parse(new TextDecoder().decode(fromB64url(payload)))
    if (typeof data.exp !== "number" || data.exp < Date.now()) return null
    return { name: data.name, businessName: data.businessName, gstin: data.gstin }
  } catch {
    return null
  }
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
