import "server-only"

import type { BuyerAccount } from "@/lib/buyer-types"
import { dbEnabled, query } from "@/lib/db"
import { authConfigured, supabaseServer } from "@/lib/supabase/server"

export type BuyerRecord = BuyerAccount & { id: number }

type Row = { id: number; name: string; business_name: string; gstin: string; phone: string; email: string; city: string; business_type: string }

/** The buyer signed in on this request (verified from the Supabase session), or null. */
export async function getBuyer(): Promise<BuyerRecord | null> {
  if (!authConfigured() || !dbEnabled()) return null
  const supabase = await supabaseServer()
  const { data } = await supabase.auth.getClaims()
  const sub = data?.claims?.sub
  if (!sub) return null
  const [r] = await query<Row>(
    "select id,name,business_name,gstin,phone,email,city,business_type from buyers where auth_user_id=$1",
    [sub],
  )
  if (!r) return null
  return {
    id: r.id,
    name: r.name,
    businessName: r.business_name,
    gstin: r.gstin,
    phone: r.phone,
    email: r.email,
    city: r.city,
    businessType: r.business_type,
  }
}
