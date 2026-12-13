"use server"

import { tradeNewsletterSchema } from "@/lib/validation"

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
