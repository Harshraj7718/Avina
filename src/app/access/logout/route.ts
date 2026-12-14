import { NextResponse } from "next/server"

import { ACCESS_COOKIE } from "@/lib/access"

export async function GET(request: Request) {
  const res = NextResponse.redirect(new URL("/", request.url))
  res.cookies.delete(ACCESS_COOKIE)
  return res
}
