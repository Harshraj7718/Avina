"use server"

import { headers } from "next/headers"

import { dbEnabled } from "@/lib/db"
import { upsertBuyer } from "@/lib/enquiries"
import { authConfigured, supabaseServer } from "@/lib/supabase/server"
import { accessSchema, CARD_MAX_BYTES, CARD_TYPES, signInSchema } from "@/lib/validation"

export type AuthResult = { ok: true; message?: string } | { ok: false; error: string }

async function origin() {
  const h = await headers()
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000"
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https")
  return `${proto}://${host}`
}

const NOT_READY: AuthResult = { ok: false, error: "Buyer accounts are not available right now. Please contact the trade desk." }
const ready = () => authConfigured() && dbEnabled()

export async function registerRetailer(formData: FormData): Promise<AuthResult> {
  if (!ready()) return NOT_READY
  const parsed = accessSchema.safeParse({
    name: formData.get("name"),
    businessName: formData.get("businessName"),
    gstin: formData.get("gstin"),
    phone: formData.get("phone"),
    email: formData.get("email"),
    city: formData.get("city"),
    businessType: formData.get("businessType"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    consent: formData.get("consent") === "true",
    website: formData.get("website") ?? "",
  })
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check the form and try again." }
  if (parsed.data.website) return { ok: false, error: "Could not complete registration." }

  const card = formData.get("card")
  if (card instanceof File && card.size > 0) {
    if (!CARD_TYPES.includes(card.type)) return { ok: false, error: "Business card must be a JPG, PNG, WebP or PDF." }
    if (card.size > CARD_MAX_BYTES) return { ok: false, error: "Business card file must be under 5 MB." }
    // TODO: store the file and attach it to the buyer record.
  }

  const { password } = parsed.data
  const profile = { name: parsed.data.name, businessName: parsed.data.businessName, gstin: parsed.data.gstin, phone: parsed.data.phone, email: parsed.data.email, city: parsed.data.city, businessType: parsed.data.businessType }
  const supabase = await supabaseServer()
  const { data, error } = await supabase.auth.signUp({
    email: profile.email,
    password,
    options: { emailRedirectTo: `${await origin()}/auth/callback`, data: { name: profile.name } },
  })
  if (error) {
    if (error.code === "over_email_send_rate_limit") return { ok: false, error: "Too many sign-up emails were sent just now. Please try again in an hour." }
    if (error.code === "weak_password") return { ok: false, error: "Please choose a stronger password." }
    if (error.code === "user_already_exists") return { ok: false, error: "This email is already registered. Please sign in instead." }
    console.error("signUp failed", error.code)
    return { ok: false, error: "Could not create your account. Please try again." }
  }
  // Supabase hides duplicate emails by returning a user with no identities.
  if (!data.user || data.user.identities?.length === 0) return { ok: false, error: "This email is already registered. Please sign in instead." }

  try {
    await upsertBuyer(profile, data.user.id)
  } catch (e) {
    console.error("Could not save buyer record", e)
    return { ok: false, error: "Could not save your business details. Please try again." }
  }
  // With email confirmation switched off Supabase signs the buyer in straight away; with it on they must open the emailed link.
  return { ok: true, message: data.session ? "signed-in" : "confirm-email" }
}

export async function signInBuyer(input: unknown): Promise<AuthResult> {
  if (!ready()) return NOT_READY
  const parsed = signInSchema.safeParse(input)
  if (!parsed.success) return { ok: false, error: parsed.error.issues[0]?.message ?? "Please check your details." }
  const supabase = await supabaseServer()
  const { error } = await supabase.auth.signInWithPassword(parsed.data)
  if (error) {
    if (error.code === "email_not_confirmed") return { ok: false, error: "Please confirm your email first. We sent you a link when you registered." }
    return { ok: false, error: "Incorrect email or password." }
  }
  return { ok: true }
}

export async function requestPasswordReset(input: unknown): Promise<AuthResult> {
  if (!ready()) return NOT_READY
  const parsed = signInSchema.pick({ email: true }).safeParse(input)
  if (!parsed.success) return { ok: false, error: "Please enter your email." }
  const supabase = await supabaseServer()
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${await origin()}/auth/callback?next=${encodeURIComponent("/access/reset")}`,
  })
  if (error?.code === "over_email_send_rate_limit") return { ok: false, error: "Too many emails were sent just now. Please try again in an hour." }
  // Same answer whether or not the email exists, so accounts can't be probed.
  return { ok: true, message: "If that email has an account, a reset link is on its way." }
}

export async function updatePassword(input: unknown): Promise<AuthResult> {
  if (!ready()) return NOT_READY
  const password = (input as { password?: unknown })?.password
  if (typeof password !== "string" || password.length < 8 || password.length > 72) return { ok: false, error: "Use 8 to 72 characters." }
  const supabase = await supabaseServer()
  const { error } = await supabase.auth.updateUser({ password })
  if (error) return { ok: false, error: "Could not change the password. Open the reset link from your email again." }
  return { ok: true }
}
