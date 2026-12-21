import { z } from "zod"

export const businessTypes = [
  "Jewellery retailer",
  "Boutique / concept store",
  "Online seller",
  "Distributor",
  "Other",
] as const

/** Shared between the client form (React Hook Form) and the Server Action. */
export const tradeNewsletterSchema = z.object({
  email: z.email({ error: "Please enter a valid business email." }),
  businessType: z.enum(businessTypes, { error: "Please choose your business type." }),
  consent: z.literal(true, { error: "Please accept to receive trade updates." }),
})

export type TradeNewsletterInput = z.infer<typeof tradeNewsletterSchema>

/* ───────── Trade enquiry (no online ordering — enquiries only) ───────── */

export const requirementTypes = [
  "Ready stock (listed designs)",
  "Custom manufacturing",
  "Private label / own branding",
  "Catalogue & trade price list",
] as const

export const enquiryItemSchema = z.object({
  id: z.string().min(1),
  code: z.string().min(1),
  name: z.string().min(1),
  qty: z.number().int().min(1, { error: "Minimum 1 piece." }).max(10000),
})

/** Shared by the enquiry form (React Hook Form) and the submitEnquiry Server Action. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name." }),
  businessName: z.string().trim().min(2, { error: "Please enter your business / store name." }),
  phone: z
    .string()
    .trim()
    .regex(/^(\+?91[\s-]?)?[6-9]\d{9}$/, { error: "Enter a valid 10-digit Indian mobile number." }),
  email: z.union([z.literal(""), z.email({ error: "Please enter a valid email." })]),
  city: z.string().trim().min(2, { error: "Please enter your city." }),
  gstin: z.union([
    z.literal(""),
    z
      .string()
      .trim()
      .toUpperCase()
      .regex(/^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/, { error: "GSTIN looks incorrect (15 characters)." }),
  ]),
  businessType: z.enum(businessTypes, { error: "Please choose your business type." }),
  requirement: z.enum(requirementTypes, { error: "Please choose what you need." }),
  message: z.string().trim().max(1000, { error: "Please keep the message under 1,000 characters." }),
  items: z.array(enquiryItemSchema).max(200),
  /** Honeypot — must stay empty (bots fill every field). */
  website: z.string().max(0).optional(),
})

export type EnquiryInput = z.infer<typeof enquirySchema>
export type EnquiryItem = z.infer<typeof enquiryItemSchema>

/* ───────── Retailer registration (site is locked until registered) ───────── */

const GSTIN_RE = /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/

export const accessSchema = z.object({
  name: z.string().trim().min(2, { error: "Please enter your name." }),
  businessName: z.string().trim().min(2, { error: "Please enter your business / store name." }),
  gstin: z
    .string()
    .trim()
    .toUpperCase()
    .regex(GSTIN_RE, { error: "Enter a valid 15-character GSTIN (e.g. 24ABCDE1234F1Z5)." }),
  phone: z.string().trim().regex(/^(\+?91[\s-]?)?[6-9]\d{9}$/, { error: "Enter a valid 10-digit Indian mobile number." }),
  email: z.email({ error: "Please enter a valid business email." }),
  city: z.string().trim().min(2, { error: "Please enter your city." }),
  businessType: z.enum(businessTypes, { error: "Please choose your business type." }),
  password: z.string().min(8, { error: "Use at least 8 characters." }).max(72, { error: "Use at most 72 characters." }),
  confirmPassword: z.string(),
  consent: z.literal(true, { error: "Please confirm to continue." }),
  /** Honeypot */
  website: z.string().max(0).optional(),
}).refine((d) => d.password === d.confirmPassword, { path: ["confirmPassword"], error: "Passwords do not match." })

export const signInSchema = z.object({
  email: z.email({ error: "Please enter your email." }),
  password: z.string().min(1, { error: "Please enter your password." }),
})

export type AccessInput = z.infer<typeof accessSchema>

export const CARD_MAX_BYTES = 5 * 1024 * 1024
export const CARD_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"]
