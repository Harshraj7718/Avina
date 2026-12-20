"use client"

import { usePathname } from "next/navigation"

/** Hides public-site chrome (intro, cookie banner) inside the private admin area. */
export function PublicOnly({ children }: { children: React.ReactNode }) {
  return usePathname().startsWith("/admin") ? null : children
}
