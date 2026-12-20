import "server-only"

import { query } from "@/lib/db"
import type { EnquiryInput } from "@/lib/validation"

export type BuyerProfile = {
  name: string
  businessName: string
  gstin: string
  phone: string
  email: string
  city: string
  businessType: string
}

/** Create or update a buyer account (keyed by email). Returns its id, or null when there is no email. */
export async function upsertBuyer(p: BuyerProfile): Promise<number | null> {
  const email = p.email.trim().toLowerCase()
  if (!email) return null
  const rows = await query<{ id: number }>(
    `insert into buyers (email,name,business_name,gstin,phone,city,business_type)
     values ($1,$2,$3,$4,$5,$6,$7)
     on conflict (email) do update set name=excluded.name, business_name=excluded.business_name, gstin=excluded.gstin,
       phone=excluded.phone, city=excluded.city, business_type=excluded.business_type
     returning id`,
    [email, p.name, p.businessName, p.gstin, p.phone, p.city, p.businessType],
  )
  return rows[0]?.id ?? null
}

/** Save a trade enquiry with its design lines; the admin panel prices it into a quotation. */
export async function recordEnquiry(d: EnquiryInput, reference: string) {
  const buyerId = await upsertBuyer(d)
  const [row] = await query<{ id: number }>(
    `insert into enquiries (reference,buyer_id,name,business_name,phone,email,city,gstin,business_type,requirement,message)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11) returning id`,
    [reference, buyerId, d.name, d.businessName, d.phone, d.email.toLowerCase(), d.city, d.gstin, d.businessType, d.requirement, d.message],
  )
  for (const i of d.items) {
    await query("insert into enquiry_items (enquiry_id,product_code,name,qty) values ($1,$2,$3,$4)", [row.id, i.code, i.name, i.qty])
  }
}
