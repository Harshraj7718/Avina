"use client"

import { useState, useTransition } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { AnimatePresence, motion } from "motion/react"
import { ArrowRight, Check, LoaderCircle } from "lucide-react"

import { subscribeToTradeUpdates } from "@/app/actions"
import { businessTypes, tradeNewsletterSchema, type TradeNewsletterInput } from "@/lib/validation"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function NewsletterForm() {
  const [isPending, startTransition] = useTransition()
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle")
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TradeNewsletterInput>({
    resolver: zodResolver(tradeNewsletterSchema),
    defaultValues: { email: "", businessType: undefined, consent: undefined },
    mode: "onTouched",
  })

  const onSubmit = (values: TradeNewsletterInput) => {
    setServerError(null)
    startTransition(async () => {
      const res = await subscribeToTradeUpdates(values)
      if (res.ok) {
        setStatus("success")
        reset()
      } else {
        setStatus("error")
        setServerError(res.error)
      }
    })
  }

  return (
    <div className="relative min-h-[196px]">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease }}
            className="flex flex-col items-start gap-4"
            role="status"
          >
            <span className="grid size-11 place-items-center rounded-full border border-ivory/30">
              <Check className="size-5 text-ivory" strokeWidth={1.4} />
            </span>
            <p className="font-display text-2xl text-ivory">Grazie — you&apos;re on the list.</p>
            <p className="max-w-sm text-sm leading-relaxed text-ivory/60">
              Expect our weekly trade edit: new designs, restocks and partner-only pricing.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="text-[11px] tracking-[0.22em] text-ivory/70 uppercase underline-offset-4 hover:text-ivory hover:underline"
            >
              Subscribe another email
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease }}
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            aria-label="Subscribe to AVINA trade updates"
            className="flex flex-col gap-5"
          >
            <div className="grid gap-5 sm:grid-cols-[1.4fr_1fr]">
              <Field label="Business email" error={errors.email?.message} id="nl-email">
                <input
                  id="nl-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@yourstore.in"
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "nl-email-error" : undefined}
                  className="peer w-full border-0 border-b border-ivory/25 bg-transparent px-0 pt-1 pb-3 text-[15px] text-ivory outline-none placeholder:text-ivory/30 transition-colors focus:border-ivory aria-invalid:border-red-300/70"
                  {...register("email")}
                />
              </Field>

              <Field label="I am a" error={errors.businessType?.message} id="nl-type">
                <select
                  id="nl-type"
                  defaultValue=""
                  aria-invalid={!!errors.businessType}
                  aria-describedby={errors.businessType ? "nl-type-error" : undefined}
                  className="w-full appearance-none border-0 border-b border-ivory/25 bg-transparent bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%2212%22%20height=%2212%22%20fill=%22none%22%20stroke=%22%23f7f3ec%22%20stroke-width=%221.2%22><path%20d=%22m2%204%204%204%204-4%22/></svg>')] bg-[right_2px_center] bg-no-repeat px-0 pt-1 pb-3 text-[15px] text-ivory outline-none transition-colors focus:border-ivory aria-invalid:border-red-300/70 [&>option]:text-navy"
                  {...register("businessType")}
                >
                  <option value="" disabled>
                    Select business type
                  </option>
                  {businessTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <label className="group flex max-w-sm cursor-pointer items-start gap-3 text-xs leading-relaxed text-ivory/60">
                <input
                  type="checkbox"
                  className="peer sr-only"
                  aria-label="I agree to receive trade communications from AVINA"
                  aria-invalid={!!errors.consent}
                  {...register("consent")}
                />
                <span
                  aria-hidden
                  className="mt-0.5 grid size-4 shrink-0 place-items-center border border-ivory/40 transition-colors peer-checked:border-ivory peer-checked:bg-ivory peer-focus-visible:ring-2 peer-focus-visible:ring-ivory/50 [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100"
                >
                  <Check className="size-3 text-navy" strokeWidth={2.2} />
                </span>
                <span>
                  I agree to receive trade communications from AVINA and accept the{" "}
                  <a href="/legal/privacy" className="text-ivory/85 underline underline-offset-2 hover:text-ivory">
                    Privacy Policy
                  </a>
                  .
                  {errors.consent && (
                    <span className="mt-1 block text-red-300/90">{errors.consent.message}</span>
                  )}
                </span>
              </label>

              <motion.button
                type="submit"
                disabled={isPending}
                whileTap={{ scale: 0.98 }}
                className={cn(
                  "group/btn relative inline-flex h-12 shrink-0 items-center justify-center gap-3 overflow-hidden border border-ivory px-8 text-[11px] font-normal tracking-[0.24em] text-navy uppercase",
                  "bg-ivory transition-colors duration-500 hover:text-ivory disabled:opacity-70"
                )}
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/btn:scale-y-100" />
                <span className="relative">{isPending ? "Subscribing" : "Subscribe"}</span>
                {isPending ? (
                  <LoaderCircle className="relative size-4 animate-spin" strokeWidth={1.5} />
                ) : (
                  <ArrowRight
                    className="relative size-4 transition-transform duration-500 group-hover/btn:translate-x-1"
                    strokeWidth={1.4}
                  />
                )}
              </motion.button>
            </div>

            {status === "error" && serverError && (
              <p role="alert" className="text-xs text-red-300/90">
                {serverError}
              </p>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

function Field({
  label,
  error,
  id,
  children,
}: {
  label: string
  error?: string
  id: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-[10px] tracking-[0.26em] text-ivory/50 uppercase">
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="text-xs text-red-300/90"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
