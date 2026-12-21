"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { CheckCircle2 } from "lucide-react"

import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { cn } from "@/lib/utils"
import { AccessForm } from "./access-form"
import { SignInForm } from "./sign-in-form"

/** Create account / sign in for new and returning buyers; an account card once signed in. */
export function AccessPanel() {
  const { account, refreshAccount } = useEnquiry()
  const router = useRouter()
  const params = useSearchParams()
  const [tab, setTab] = useState<"register" | "signin">(params.get("mode") === "signin" ? "signin" : "register")

  if (account === undefined) return <p className="mt-9 text-sm text-navy/50">Checking your account…</p>

  if (account) {
    return (
      <div className="mt-9 flex flex-col gap-6 border border-navy/15 bg-white p-8">
        {params.get("confirmed") && <p role="status" className="bg-[#e3f1ea] px-4 py-3 text-sm text-[#17694a]">Email confirmed. Welcome to AVINA DIRECT.</p>}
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
    <div>
      {params.get("error") === "link" && (
        <p role="alert" className="mt-6 bg-red-50 px-4 py-3 text-sm text-red-700">That email link did not work. It may have expired, or been opened on a different device. Sign in below, or request a new link.</p>
      )}
      <div role="tablist" aria-label="Account" className="mt-9 flex gap-8 border-b border-navy/15">
        {([["register", "Create account"], ["signin", "Sign in"]] as const).map(([id, label]) => (
          <button
            key={id}
            role="tab"
            type="button"
            aria-selected={tab === id}
            onClick={() => setTab(id)}
            className={cn("-mb-px pb-3 text-[11px] tracking-[0.22em] uppercase", tab === id ? "border-b border-navy text-navy" : "text-navy/45 hover:text-navy")}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "register" ? (
        <AccessForm />
      ) : (
        <SignInForm
          onSignedIn={async () => {
            await refreshAccount()
            router.refresh()
          }}
        />
      )}
    </div>
  )
}
