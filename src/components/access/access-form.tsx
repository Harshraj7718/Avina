"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, FileCheck2, Loader2 } from "lucide-react"

import { registerRetailer } from "@/app/access/actions"
import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { accessSchema, businessTypes, CARD_MAX_BYTES, CARD_TYPES, type AccessInput } from "@/lib/validation"
import { cn } from "@/lib/utils"

const inputCls =
  "w-full border-0 border-b border-navy/25 bg-transparent px-0 pt-1 pb-2.5 text-[15px] text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-navy"

export function AccessForm() {
  const { refreshAccount } = useEnquiry()
  const [pending, startTransition] = useTransition()
  const [serverError, setServerError] = useState<string | null>(null)
  const [done, setDone] = useState<string | null>(null)
  const [card, setCard] = useState<File | null>(null)
  const [cardError, setCardError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AccessInput>({
    resolver: zodResolver(accessSchema),
    defaultValues: { website: "" },
  })

  const onCard = (file: File | undefined) => {
    setCardError(null)
    if (!file) return setCard(null)
    if (!CARD_TYPES.includes(file.type)) return setCardError("Use a JPG, PNG, WebP or PDF.")
    if (file.size > CARD_MAX_BYTES) return setCardError("File must be under 5 MB.")
    setCard(file)
  }

  const onSubmit = (v: AccessInput) => {
    if (cardError) return
    setServerError(null)
    const fd = new FormData()
    for (const k of ["name", "businessName", "gstin", "phone", "email", "city", "businessType", "password", "confirmPassword", "website"] as const) {
      fd.set(k, String(v[k] ?? ""))
    }
    fd.set("consent", String(v.consent))
    if (card) fd.set("card", card)
    startTransition(async () => {
      const res = await registerRetailer(fd)
      if (res.ok) {
        if (res.message === "signed-in") await refreshAccount() // the page then shows the signed-in card
        else setDone(v.email)
      }
      else setServerError(res.error)
    })
  }

  if (done) {
    return (
      <div role="status" className="mt-9 border border-navy/15 bg-white p-8">
        <p className="text-[10px] tracking-[0.28em] text-navy/50 uppercase">One last step</p>
        <h3 className="mt-2 font-display text-2xl font-light">Check your email</h3>
        <p className="mt-3 text-sm leading-relaxed text-navy/65">
          We sent a confirmation link to <strong className="font-medium text-navy">{done}</strong>. Open it on this device to confirm your
          address. After that you can add designs to your cart and send enquiries straight away.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-9 flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input {...register("name")} autoComplete="name" className={inputCls} />
        </Field>
        <Field label="Business / store name" error={errors.businessName?.message}>
          <input {...register("businessName")} autoComplete="organization" className={inputCls} />
        </Field>
        <Field label="GSTIN" error={errors.gstin?.message}>
          <input {...register("gstin")} maxLength={15} autoCapitalize="characters" placeholder="24ABCDE1234F1Z5" className={cn(inputCls, "uppercase")} />
        </Field>
        <Field label="Business type" error={errors.businessType?.message}>
          <select {...register("businessType")} defaultValue="" className={inputCls}>
            <option value="" disabled>
              Select…
            </option>
            {businessTypes.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Mobile (WhatsApp)" error={errors.phone?.message}>
          <input {...register("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputCls} />
        </Field>
        <Field label="Business email" error={errors.email?.message}>
          <input {...register("email")} type="email" autoComplete="email" className={inputCls} />
        </Field>
        <Field label="City" error={errors.city?.message}>
          <input {...register("city")} autoComplete="address-level2" className={inputCls} />
        </Field>
        <Field label="Password" error={errors.password?.message}>
          <input {...register("password")} type="password" autoComplete="new-password" placeholder="At least 8 characters" className={inputCls} />
        </Field>
        <Field label="Confirm password" error={errors.confirmPassword?.message}>
          <input {...register("confirmPassword")} type="password" autoComplete="new-password" className={inputCls} />
        </Field>
        <Field label="Business / visiting card (optional)" error={cardError ?? undefined}>
          <label className="flex cursor-pointer items-center gap-3 border-b border-navy/25 pt-1 pb-2.5 text-[15px] text-navy/60 transition-colors hover:border-navy">
            <FileCheck2 className="size-4 shrink-0" strokeWidth={1.3} />
            <span className="truncate">{card ? card.name : "Upload JPG, PNG or PDF"}</span>
            <input type="file" accept={CARD_TYPES.join(",")} onChange={(e) => onCard(e.target.files?.[0])} className="sr-only" />
          </label>
        </Field>
      </div>

      {/* Honeypot */}
      <input {...register("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <label className="flex items-start gap-3 text-sm leading-relaxed text-navy/70">
        <input type="checkbox" {...register("consent")} className="mt-1 size-4 shrink-0 accent-[#0f1d38]" />
        <span>I confirm this is a registered business and agree to be contacted by the AVINA DIRECT trade desk.</span>
      </label>
      {errors.consent && <p className="-mt-3 text-xs text-red-700">{errors.consent.message}</p>}
      <p className="-mt-2 text-xs leading-relaxed text-navy/55">
        Signing in sets essential cookies that keep you signed in on this device.
      </p>

      {serverError && (
        <p role="alert" className="text-sm text-red-700">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group/b relative inline-flex h-[54px] items-center justify-center gap-3 overflow-hidden bg-navy px-8 text-[11px] tracking-[0.24em] text-ivory uppercase disabled:opacity-70"
      >
        <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
        <span className="relative flex items-center gap-3">
          {pending && <Loader2 className="size-4 animate-spin" />}
          {pending ? "Creating account…" : "Create account"}
          {!pending && <ArrowRight className="size-4" strokeWidth={1.3} />}
        </span>
      </button>
    </form>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.26em] text-navy/55 uppercase">{label}</span>
      {children}
      {error && <span className="text-xs text-red-700">{error}</span>}
    </div>
  )
}
