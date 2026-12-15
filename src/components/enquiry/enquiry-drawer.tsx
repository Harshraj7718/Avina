"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { ArrowRight, Check, ClipboardList, Loader2, Minus, Plus, Trash2, X } from "lucide-react"

import { submitEnquiry } from "@/app/actions"
import { productImage } from "@/data/home"
import { StockBadge } from "@/components/home/stock-badge"
import { AccessForm } from "@/components/access/access-form"
import { WhatsAppIcon } from "@/components/footer/social-icons"
import { siteConfig } from "@/config/site"
import { businessTypes, enquirySchema, requirementTypes, type EnquiryInput } from "@/lib/validation"
import { cn } from "@/lib/utils"
import { useEnquiry, type EnquiryLine } from "./enquiry-provider"

const ease = [0.22, 1, 0.36, 1] as const
const waBase = siteConfig.contact.whatsappHref.split("?")[0]

/** Prefilled WhatsApp message listing the designs — an alternative to the form. */
function whatsappLink(items: EnquiryLine[], reference?: string) {
  const lines = [
    "Hello AVINA DIRECT, I'd like a wholesale quotation" + (reference ? ` (ref ${reference})` : "") + ".",
    ...(items.length ? ["", ...items.map((l) => `• ${l.code} ${l.name} — ${l.qty} pcs`)] : []),
  ]
  return `${waBase}?text=${encodeURIComponent(lines.join("\n"))}`
}

type FormValues = Omit<EnquiryInput, "items">

export function EnquiryDrawer() {
  const { items, isOpen, close, remove, setQty, clear, account, refreshAccount } = useEnquiry()
  const [reference, setReference] = useState<string | null>(null)
  const [sentItems, setSentItems] = useState<EnquiryLine[]>([])
  const [serverError, setServerError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()
  const closeRef = useRef<HTMLButtonElement>(null)

  const form = useForm<FormValues>({
    resolver: zodResolver(enquirySchema.omit({ items: true })),
    defaultValues: {
      name: account?.name ?? "",
      businessName: account?.businessName ?? "",
      phone: "",
      email: "",
      city: "",
      gstin: account?.gstin ?? "",
      businessType: undefined,
      requirement: items.length ? "Ready stock (listed designs)" : undefined,
      message: "",
      website: "",
    },
  })
  const { register, handleSubmit, formState } = form
  const errors = formState.errors

  // Prefill the buyer's details once the account is known
  const accountName = account?.name
  const accountBusiness = account?.businessName
  const accountGstin = account?.gstin
  useEffect(() => {
    if (!accountName) return
    form.setValue("name", accountName)
    form.setValue("businessName", accountBusiness ?? "")
    form.setValue("gstin", accountGstin ?? "")
  }, [accountName, accountBusiness, accountGstin, form])

  // Esc to close, lock page scroll, focus the close button
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close()
    document.addEventListener("keydown", onKey)
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    closeRef.current?.focus()
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = prev
    }
  }, [isOpen, close])

  const onSubmit = (values: FormValues) => {
    setServerError(null)
    const payload: EnquiryInput = {
      ...values,
      items: items.map(({ id, code, name, qty }) => ({ id, code, name, qty })),
    }
    startTransition(async () => {
      const res = await submitEnquiry(payload)
      if (res.ok) {
        setSentItems(items)
        setReference(res.reference)
        clear()
        form.reset()
      } else {
        setServerError(res.error)
      }
    })
  }

  const totalPcs = items.reduce((n, l) => n + l.qty, 0)

  return (
    <AnimatePresence
      onExitComplete={() => {
        setReference(null)
        setServerError(null)
      }}
    >
      {isOpen && (
        <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-labelledby="enquiry-title">
          <motion.button
            type="button"
            aria-label="Close enquiry"
            onClick={close}
            className="absolute inset-0 bg-navy/45 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          />
          <motion.aside
            className="absolute inset-y-0 right-0 flex w-full max-w-[540px] flex-col bg-ivory text-navy shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-navy/10 px-6 py-5 md:px-8">
              <div>
                <p className="text-[10px] tracking-[0.32em] text-navy/50 uppercase">Trade enquiry · no online orders</p>
                <h2 id="enquiry-title" className="mt-1 font-display text-3xl font-light">
                  {reference ? "Enquiry received" : "Your cart"}
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="grid size-10 place-items-center rounded-full border border-navy/15 transition-colors hover:border-navy"
              >
                <X className="size-4" strokeWidth={1.3} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain">
              {reference ? (
                <Success reference={reference} items={sentItems} onClose={close} />
              ) : (
                <>
                  {/* Designs */}
                  <section aria-label="Designs in this enquiry" className="border-b border-navy/10 px-6 py-6 md:px-8">
                    {items.length === 0 ? (
                      <div className="flex items-start gap-4 bg-white/60 p-5">
                        <ClipboardList className="mt-0.5 size-5 shrink-0 text-navy/50" strokeWidth={1.2} />
                        <p className="text-sm leading-relaxed text-navy/70">
                          No designs added yet. Tap <strong className="font-normal text-navy">“Add to cart”</strong> on any
                          design — or send a general enquiry below for catalogues, custom manufacturing or private label.
                        </p>
                      </div>
                    ) : (
                      <>
                        <div className="mb-4 flex items-baseline justify-between text-[10px] tracking-[0.26em] text-navy/55 uppercase">
                          <span>
                            {items.length} design{items.length > 1 ? "s" : ""} · {totalPcs} pcs
                          </span>
                          <button type="button" onClick={clear} className="footer-link">
                            Clear list
                          </button>
                        </div>
                        <ul className="divide-y divide-navy/10">
                          {items.map((l) => (
                            <li key={l.id} className="flex gap-4 py-4">
                              <div className="relative size-[72px] shrink-0 overflow-hidden bg-[#efede9]">
                                <Image src={productImage(l.image, 200)} alt="" fill sizes="72px" className="object-cover" />
                              </div>
                              <div className="flex min-w-0 flex-1 flex-col justify-between">
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <p className="text-[10px] tracking-[0.22em] text-navy/45 uppercase">
                                      {l.code} · {l.collection}
                                    </p>
                                    <p className="truncate font-lys text-[17px]">{l.name}</p>
                                    <StockBadge className="mt-1 bg-transparent px-0 py-0 text-navy/70" />
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => remove(l.id)}
                                    aria-label={`Remove ${l.name}`}
                                    className="text-navy/40 transition-colors hover:text-navy"
                                  >
                                    <Trash2 className="size-4" strokeWidth={1.3} />
                                  </button>
                                </div>
                                <QtyStepper line={l} onChange={(q) => setQty(l.id, q)} />
                              </div>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </section>

                  {account === null ? (
                    <section aria-label="Create your buyer account" className="px-6 py-7 md:px-8">
                      <p className="text-[10px] tracking-[0.3em] text-navy/55 uppercase">One more step</p>
                      <h3 className="mt-2 font-display text-2xl font-light">Create your buyer account to send this enquiry</h3>
                      <p className="mt-3 text-sm leading-relaxed text-navy/65">
                        Browsing is open to everyone. To request a quotation we need your business profile and GSTIN — your list
                        above is saved and will be waiting.
                      </p>
                      <AccessForm onSuccess={refreshAccount} />
                    </section>
                  ) : account === undefined ? (
                    <p className="px-6 py-10 text-sm text-navy/50 md:px-8">Checking your account…</p>
                  ) : (
                  <>
                  {/* Details */}
                  <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5 px-6 py-7 md:px-8">
                    <p className="text-sm leading-relaxed text-navy/65">
                      Share your business details — our trade desk replies with a quotation and availability within one
                      working day. Prices are quoted, not shown online.
                    </p>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Your name" error={errors.name?.message}>
                        <input {...register("name")} autoComplete="name" className={inputCls} />
                      </Field>
                      <Field label="Business / store name" error={errors.businessName?.message}>
                        <input {...register("businessName")} autoComplete="organization" className={inputCls} />
                      </Field>
                      <Field label="Mobile (WhatsApp)" error={errors.phone?.message}>
                        <input {...register("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputCls} />
                      </Field>
                      <Field label="Email (optional)" error={errors.email?.message}>
                        <input {...register("email")} type="email" autoComplete="email" className={inputCls} />
                      </Field>
                      <Field label="City" error={errors.city?.message}>
                        <input {...register("city")} autoComplete="address-level2" className={inputCls} />
                      </Field>
                      <Field label="GSTIN (optional)" error={errors.gstin?.message}>
                        <input {...register("gstin")} autoCapitalize="characters" maxLength={15} className={cn(inputCls, "uppercase")} />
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
                      <Field label="I'm looking for" error={errors.requirement?.message}>
                        <select {...register("requirement")} className={inputCls}>
                          <option value="" disabled>
                            Select…
                          </option>
                          {requirementTypes.map((r) => (
                            <option key={r}>{r}</option>
                          ))}
                        </select>
                      </Field>
                    </div>
                    <Field label="Message (optional)" error={errors.message?.message}>
                      <textarea
                        {...register("message")}
                        rows={3}
                        placeholder="Finishes, sizes, target price band, delivery timeline…"
                        className={cn(inputCls, "resize-none")}
                      />
                    </Field>
                    {/* Honeypot */}
                    <input {...register("website")} tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

                    {serverError && (
                      <p role="alert" className="text-sm text-red-700">
                        {serverError}
                      </p>
                    )}

                    <div className="mt-2 flex flex-col gap-3">
                      <button
                        type="submit"
                        disabled={pending}
                        className="group/b relative inline-flex h-[52px] items-center justify-center gap-3 overflow-hidden bg-navy px-8 text-[11px] tracking-[0.24em] text-ivory uppercase disabled:opacity-70"
                      >
                        <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
                        <span className="relative flex items-center gap-3">
                          {pending ? <Loader2 className="size-4 animate-spin" /> : null}
                          {pending ? "Sending…" : items.length ? "Send enquiry for quotation" : "Send enquiry"}
                          {!pending && <ArrowRight className="size-4" strokeWidth={1.3} />}
                        </span>
                      </button>
                      <a
                        href={whatsappLink(items)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-[52px] items-center justify-center gap-3 border border-navy/25 px-8 text-[11px] tracking-[0.22em] uppercase transition-colors hover:border-navy"
                      >
                        <WhatsAppIcon className="size-4" /> Enquire on WhatsApp instead
                      </a>
                    </div>
                  </form>
                  </>
                  )}
                </>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}

const inputCls =
  "w-full border-0 border-b border-navy/25 bg-transparent px-0 pt-1 pb-2.5 text-[15px] text-navy outline-none transition-colors placeholder:text-navy/30 focus:border-navy"

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-[10px] tracking-[0.26em] text-navy/55 uppercase">{label}</span>
      {children}
      {error && <span className="text-xs text-red-700">{error}</span>}
    </label>
  )
}

function QtyStepper({ line, onChange }: { line: EnquiryLine; onChange: (q: number) => void }) {
  return (
    <div className="mt-2 flex items-center gap-3">
      <span className="text-[10px] tracking-[0.22em] text-navy/50 uppercase">Qty</span>
      <div className="flex items-center border border-navy/20">
        <button type="button" aria-label={`Fewer ${line.name}`} onClick={() => onChange(line.qty - 1)} className="grid size-8 place-items-center hover:bg-navy/5">
          <Minus className="size-3" strokeWidth={1.5} />
        </button>
        <input
          type="number"
          min={1}
          value={line.qty}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={`Quantity for ${line.name} in pieces`}
          className="h-8 w-14 border-x border-navy/20 bg-transparent text-center text-sm tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
        />
        <button type="button" aria-label={`More ${line.name}`} onClick={() => onChange(line.qty + 1)} className="grid size-8 place-items-center hover:bg-navy/5">
          <Plus className="size-3" strokeWidth={1.5} />
        </button>
      </div>
      <span className="text-xs text-navy/50">pcs</span>
    </div>
  )
}

function Success({ reference, items, onClose }: { reference: string; items: EnquiryLine[]; onClose: () => void }) {
  return (
    <div className="flex flex-col items-start gap-6 px-6 py-10 md:px-8">
      <span className="grid size-14 place-items-center rounded-full border border-navy/20">
        <Check className="size-6" strokeWidth={1.2} />
      </span>
      <div>
        <p className="text-[10px] tracking-[0.3em] text-navy/50 uppercase">Reference</p>
        <p className="mt-1 font-cherie text-3xl tabular-nums">{reference}</p>
      </div>
      <p className="max-w-sm text-[15px] leading-relaxed text-navy/70">
        Thank you — our trade desk will contact you within one working day with a quotation
        {items.length ? ` for ${items.length} design${items.length > 1 ? "s" : ""}` : ""}, availability and lead times.
        No order is placed until you confirm the quotation.
      </p>
      <div className="flex w-full flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink(items, reference)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 flex-1 items-center justify-center gap-3 bg-navy px-6 text-[11px] tracking-[0.22em] text-ivory uppercase"
        >
          <WhatsAppIcon className="size-4" /> Follow up on WhatsApp
        </a>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-12 flex-1 items-center justify-center border border-navy/25 px-6 text-[11px] tracking-[0.22em] uppercase hover:border-navy"
        >
          Continue browsing
        </button>
      </div>
    </div>
  )
}
