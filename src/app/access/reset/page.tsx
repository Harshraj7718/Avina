import type { Metadata } from "next"

import { ResetClient } from "./reset-client"

export const metadata: Metadata = { title: "Reset password", robots: { index: false, follow: false } }

export default function ResetPage() {
  return (
    <main id="main" className="mx-auto max-w-md px-6 py-24">
      <p className="text-[10px] tracking-[0.34em] text-navy/55 uppercase">Buyer account</p>
      <h1 className="mt-3 font-display text-4xl font-light">Choose a new password</h1>
      <ResetClient />
    </main>
  )
}
