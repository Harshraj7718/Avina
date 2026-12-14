import { cookies } from "next/headers"
import { NextResponse } from "next/server"

import { ACCESS_COOKIE, verifyAccess } from "@/lib/access"

/** Who is signed in (if anyone)? Read by the client so pages can stay static. */
export async function GET() {
  const profile = await verifyAccess((await cookies()).get(ACCESS_COOKIE)?.value)
  return NextResponse.json({ account: profile }, { headers: { "Cache-Control": "no-store" } })
}
