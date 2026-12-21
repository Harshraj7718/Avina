"use server"

import { getBuyer } from "@/lib/buyer"
import { dbEnabled } from "@/lib/db"
import { recordEnquiry } from "@/lib/enquiries"
import { enquirySchema, tradeNewsletterSchema } from "@/lib/validation"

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
  // Browsing is open, but sending an enquiry needs a signed-in buyer account.
  const buyer = await getBuyer()
  if (!buyer) return { ok: false, error: "Please sign in to your buyer account to send an enquiry." }

  const parsed = enquirySchema.safeParse(input)
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }
  }
  if (parsed.data.website) return { ok: true, reference: "ENQ-RECEIVED" } // silently drop bots
  // Buyer details always come from the verified account, never from the form.
  const details = { ...parsed.data, name: buyer.name, businessName: buyer.businessName, gstin: buyer.gstin, phone: buyer.phone, email: buyer.email, city: buyer.city, businessType: buyer.businessType as typeof parsed.data.businessType }

  const d = new Date()
  const stamp = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`
  const reference = `ENQ-${stamp}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`

  // Saved in the database; the trade desk sees it in the admin panel and prices it into a quotation.
  if (dbEnabled()) {
    try {
      await recordEnquiry(details, reference, buyer.id)
    } catch (err) {
      console.error("Could not save enquiry", err)
      return { ok: false, error: "We couldn't save your enquiry just now. Please try again in a moment, or message us on WhatsApp." }
    }
    return { ok: true, reference }
  }

  // No database configured: the enquiry is accepted but not stored anywhere.
  await new Promise((r) => setTimeout(r, 700))
  return { ok: true, reference }
}
