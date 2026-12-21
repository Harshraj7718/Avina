import { NextResponse } from "next/server"

import { getBuyer } from "@/lib/buyer"

/** Who is signed in (if anyone)? Read by the client so pages can stay static. */
export async function GET() {
  const buyer = await getBuyer().catch(() => null)
  const account = buyer
    ? { name: buyer.name, businessName: buyer.businessName, gstin: buyer.gstin, phone: buyer.phone, email: buyer.email, city: buyer.city, businessType: buyer.businessType }
    : null
  return NextResponse.json({ account }, { headers: { "Cache-Control": "no-store" } })
}
