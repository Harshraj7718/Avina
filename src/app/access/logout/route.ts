import { NextResponse } from "next/server"

import { authConfigured, supabaseServer } from "@/lib/supabase/server"

export async function GET(request: Request) {
  if (authConfigured()) {
    const supabase = await supabaseServer()
    await supabase.auth.signOut()
  }
  return NextResponse.redirect(new URL("/", request.url))
}
