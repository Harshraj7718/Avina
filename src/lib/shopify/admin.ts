import "server-only"

/**
 * Shopify Admin API client. Server-only — credentials stay in the environment.
 * Uses SHOPIFY_ADMIN_TOKEN when set, otherwise exchanges SHOPIFY_CLIENT_ID /
 * SHOPIFY_CLIENT_SECRET for a short-lived token (client-credentials grant).
 */
const API_VERSION = "2025-07"

let cached: { token: string; exp: number } | null = null

export const adminConfigured = () =>
  Boolean(
    process.env.SHOPIFY_STORE_DOMAIN &&
      (process.env.SHOPIFY_ADMIN_TOKEN || (process.env.SHOPIFY_CLIENT_ID && process.env.SHOPIFY_CLIENT_SECRET)),
  )

async function accessToken(): Promise<string> {
  if (process.env.SHOPIFY_ADMIN_TOKEN) return process.env.SHOPIFY_ADMIN_TOKEN
  if (cached && cached.exp > Date.now() + 60_000) return cached.token

  const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: process.env.SHOPIFY_CLIENT_ID,
      client_secret: process.env.SHOPIFY_CLIENT_SECRET,
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Shopify token request failed (${res.status})`)
  const json = (await res.json()) as { access_token?: string; expires_in?: number }
  if (!json.access_token) throw new Error("Shopify returned no access token")
  cached = { token: json.access_token, exp: Date.now() + (json.expires_in ?? 86_000) * 1000 }
  return cached.token
}

export async function admin<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const res = await fetch(`https://${process.env.SHOPIFY_STORE_DOMAIN}/admin/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Access-Token": await accessToken() },
    body: JSON.stringify({ query, variables }),
    cache: "no-store",
  })
  if (!res.ok) throw new Error(`Shopify Admin request failed (${res.status})`)
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] }
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "))
  return json.data as T
}

export const adminUrl = (path: string) =>
  `https://admin.shopify.com/store/${(process.env.SHOPIFY_STORE_DOMAIN ?? "").replace(".myshopify.com", "")}/${path}`
