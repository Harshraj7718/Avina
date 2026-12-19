"use server"

import { cookies } from "next/headers"

import { ACCESS_COOKIE, ACCESS_MAX_AGE, signAccess, verifyAccess } from "@/lib/access"
import { adminConfigured } from "@/lib/shopify/admin"
import { recordEnquiry, upsertBuyer } from "@/lib/shopify/enquiries"
import { accessSchema, CARD_MAX_BYTES, CARD_TYPES, enquirySchema, tradeNewsletterSchema } from "@/lib/validation"

export type ActionResult = { ok: true } | { ok: false; error: string }

export async function subscribeToTradeUpdates(input: unknown): Promise<ActionResult> {
  const parsed = tradeNewsletterSchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid submission." }
  }

  // TODO: connect to CRM / email provider (e.g. Resend, HubSpot, Zoho).
  await new Promise((r) => setTimeout(r, 600))
  return { ok: true }
}


export type EnquiryResult = { ok: true; reference: string } | { ok: false; error: string }

/**
 * Receives a trade enquiry. AVINA DIRECT does not take orders online: the
 * trade desk replies with a quotation, then the order is confirmed offline.
 */
export async function submitEnquiry(input: unknown): Promise<EnquiryResult> {
  // Browsing is open, but sending an enquiry needs a buyer account.
  const account = await verifyAccess((await cookies()).get(ACCESS_COOKIE)?.value)
  if (!account) return { ok: false, error: "Please create your buyer account to send an enquiry." }

  const parsed = enquirySchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }
  }
  if (parsed.data.website) return { ok: true, reference: "ENQ-RECEIVED" } // silently drop bots

  const d = new Date()
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`
  const reference = `ENQ-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`

  // Saved in Shopify as a draft order (the quotation request) linked to the buyer's customer record.
  if (adminConfigured()) {
    try {
      await recordEnquiry(parsed.data, reference)
    } catch (err) {
      console.error("Could not save enquiry to Shopify", err)
      return { ok: false, error: "We couldn't save your enquiry just now. Please try again in a moment, or message us on WhatsApp." }
    }
    return { ok: true, reference }
  }

  // Shopify not connected yet: enquiry is accepted but not stored anywhere.
  await new Promise((r) => setTimeout(r, 700))
  return { ok: true, reference }
}

/* ───────── Retailer registration → unlocks the site ───────── */



export async function registerRetailer(formData: FormData): Promise<ActionResult> {
  const parsed = accessSchema.safeParse({
    name: formData.get("name"),
    businessName: formData.get("businessName"),
    gstin: formData.get("gstin"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    businessType: formData.get("businessType"),
    consent: formData.get("consent") === "true",
    website: formData.get("website") ?? "",
  })
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }
  }
  if (parsed.data.website) return { ok: false, error: "Could not complete registration." }

  // Optional visiting / business card (image or PDF)
  const card = formData.get("card")
  if (card instanceof File && card.size > 0) {
    if (!CARD_TYPES.includes(card.type)) return { ok: false, error: "Business card must be a JPG, PNG, WebP or PDF." }
    if (card.size > CARD_MAX_BYTES) return { ok: false, error: "Business card file must be under 5 MB." }
    // TODO: store the file (S3 / Cloudflare R2 / Vercel Blob) and attach it to the profile.
  }

  // Create the buyer's customer record in Shopify. Never blocks registration if Shopify is unreachable.
  if (adminConfigured()) {
    try {
      await upsertBuyer(parsed.data)
    } catch (err) {
      console.error("Could not save buyer to Shopify", err)
    }
  }

  const { name, businessName, gstin } = parsed.data
  const store = await cookies()
  store.set(ACCESS_COOKIE, await signAccess({ name, businessName, gstin }), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ACCESS_MAX_AGE,
  })
  return { ok: true }
}
