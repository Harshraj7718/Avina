"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { CheckCircle2 } from "lucide-react"

import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { AccessForm } from "./access-form"

/** Registration form for new buyers; a "you're signed in" card for returning ones. */
export function AccessPanel() {
  const { account, refreshAccount } = useEnquiry()
  const router = useRouter()

  if (account === undefined) return <p className="mt-9 text-sm text-navy/50">Checking your account…</p>

  if (account) {
    return (
      <div className="mt-9 flex flex-col gap-6 border border-navy/15 bg-white p-8">
        <CheckCircle2 className="size-7 text-navy" strokeWidth={1.2} />
        <div>
          <p className="text-[10px] tracking-[0.28em] text-navy/50 uppercase">Signed in</p>
          <p className="mt-1 font-display text-2xl font-light">{account.businessName}</p>
          <p className="mt-1 text-sm text-navy/60">
            {account.name} · GSTIN {account.gstin}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href="/products" className="inline-flex h-[52px] flex-1 items-center justify-center bg-navy px-6 text-[11px] tracking-[0.22em] text-ivory uppercase">
            Browse catalog
          </Link>
          <a href="/access/logout" className="inline-flex h-[52px] items-center justify-center border border-navy/25 px-6 text-[11px] tracking-[0.22em] uppercase hover:border-navy">
            Sign out
          </a>
        </div>
      </div>
    )
  }

  return (
    <AccessForm
      onSuccess={async () => {
        await refreshAccount()
        router.push("/products")
      }}
    />
  )
}
