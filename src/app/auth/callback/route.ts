import { NextResponse } from "next/server"

import { supabaseServer } from "@/lib/supabase/server"

/** Landing point for the links in Supabase emails (confirm email, reset password). */
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get("code")
  const next = searchParams.get("next") ?? "/access?confirmed=1"
  const safeNext = next.startsWith("/") && !next.startsWith("//") ? next : "/access"

  if (code) {
    const supabase = await supabaseServer()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (!error) return NextResponse.redirect(`${origin}${safeNext}`)
  }
  return NextResponse.redirect(`${origin}/access?error=link`)
}
