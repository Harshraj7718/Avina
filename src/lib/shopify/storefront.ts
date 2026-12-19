import "server-only"

/**
 * Shopify Storefront API client. Server-only: the token is read from the
 * environment here and never reaches the browser bundle (the `server-only`
 * import makes the build fail if a client component ever imports this file).
 */
const API_VERSION = "2025-07"

export const shopifyConfigured = () => Boolean(process.env.SHOPIFY_STORE_DOMAIN && process.env.SHOPIFY_STOREFRONT_TOKEN)

export async function storefront<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN
  const token = process.env.SHOPIFY_STOREFRONT_TOKEN
  if (!domain || !token) throw new Error("Shopify is not configured")

  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Shopify-Storefront-Access-Token": token },
    body: JSON.stringify({ query, variables }),
    next: { revalidate: 60 },
  })
  if (!res.ok) throw new Error(`Shopify request failed (${res.status})`)
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] }
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "))
  return json.data as T
}
