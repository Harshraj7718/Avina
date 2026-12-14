"use client"

import { openCookieSettings } from "@/lib/consent"

/** Footer link that reopens the cookie preferences. */
export function CookieSettingsButton({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      {children}
    </button>
  )
}
