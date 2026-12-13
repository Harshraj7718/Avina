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
