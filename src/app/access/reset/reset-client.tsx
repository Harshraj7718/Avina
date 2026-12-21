"use client"

import Link from "next/link"
import { useState } from "react"

import { ResetPasswordForm } from "@/components/access/sign-in-form"

export function ResetClient() {
  const [done, setDone] = useState(false)
  if (done) {
    return (
      <div role="status" className="mt-9">
        <p className="text-sm text-navy/70">Your password has been changed. You are signed in.</p>
        <Link href="/products" className="mt-6 inline-flex h-[52px] items-center bg-navy px-8 text-[11px] tracking-[0.22em] text-ivory uppercase">Browse catalog</Link>
      </div>
    )
  }
  return <ResetPasswordForm onDone={() => setDone(true)} />
}
