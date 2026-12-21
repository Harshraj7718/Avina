import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

/** Keeps a signed-in buyer's Supabase session fresh. Visitors with no session cookie pass straight through. */
export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
  const hasSession = request.cookies.getAll().some((c) => c.name.startsWith("sb-"))
  if (!url || !key || !hasSession) return NextResponse.next()

  let response = NextResponse.next({ request })
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        for (const { name, value } of list) request.cookies.set(name, value)
        response = NextResponse.next({ request })
        for (const { name, value, options } of list) response.cookies.set(name, value, options)
      },
    },
  })
  await supabase.auth.getClaims() // refreshes the token when it has expired
  return response
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon.png|products/|process/|videos/|brand/|hero/|catalogue/|.*\\.(?:svg|png|jpg|jpeg|webp|avif|mp4|pdf|ico)$).*)"],
}
