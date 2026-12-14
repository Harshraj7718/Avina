"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Cookie, X } from "lucide-react"

import { CONSENT_EVENT, readConsent, saveConsent } from "@/lib/consent"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Cookie notice + preferences.
 * - Essential (always on): the signed buyer-session cookie and the saved enquiry list.
 * - Analytics (off until accepted): nothing is loaded today; wire future scripts to `analyticsAllowed()`.
 * The footer "Cookie Settings" link reopens the preferences at any time.
 */
export function CookieConsent() {
  const [banner, setBanner] = useState(false)
  const [prefs, setPrefs] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const first = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const c = readConsent()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read stored choice after hydration
    if (c) setAnalytics(c.analytics)
    else setBanner(true)
    const open = () => {
      setAnalytics(readConsent()?.analytics ?? false)
      setBanner(false)
      setPrefs(true)
    }
    window.addEventListener(CONSENT_EVENT, open)
    return () => window.removeEventListener(CONSENT_EVENT, open)
  }, [])

  useEffect(() => {
    if (!prefs) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPrefs(false)
    document.addEventListener("keydown", onKey)
    first.current?.focus()
    return () => document.removeEventListener("keydown", onKey)
  }, [prefs])

  const decide = (allowAnalytics: boolean) => {
    saveConsent(allowAnalytics)
    setAnalytics(allowAnalytics)
    setBanner(false)
    setPrefs(false)
  }

  return (
    <>
      <AnimatePresence>
        {banner && (
          <motion.section
            role="region"
            aria-label="Cookie notice"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.5, ease }}
            className="fixed inset-x-3 bottom-3 z-[110] border border-navy/15 bg-ivory p-5 text-navy shadow-[0_24px_60px_-20px_rgba(10,20,40,0.45)] sm:right-auto sm:bottom-5 sm:left-5 sm:w-[420px]"
          >
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 size-5 shrink-0 text-navy/60" strokeWidth={1.2} aria-hidden />
              <div>
                <p className="font-display text-xl leading-tight">We use cookies</p>
                <p className="mt-2 text-[13px] leading-relaxed text-navy/70">
                  Essential cookies keep you signed in and remember your enquiry list. With your OK we also use analytics to
                  improve the site. You can change this anytime from <strong className="font-normal">Cookie Settings</strong> in the footer.
                </p>
              </div>
            </div>
            <div className="mt-5 grid grid-cols-2 gap-2">
              <button type="button" onClick={() => decide(true)} className="h-11 bg-navy text-[10px] tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-navy-deep">
                Accept all
              </button>
              <button type="button" onClick={() => decide(false)} className="h-11 border border-navy/30 text-[10px] tracking-[0.2em] uppercase transition-colors hover:border-navy">
                Essential only
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                setBanner(false)
                setPrefs(true)
              }}
              className="footer-link mt-3 text-[10px] tracking-[0.2em] text-navy/60 uppercase"
            >
              Choose preferences
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {prefs && (
          <div className="fixed inset-0 z-[130] grid place-items-center p-4" role="dialog" aria-modal="true" aria-labelledby="cookie-title">
            <motion.button
              type="button"
              aria-label="Close cookie settings"
              onClick={() => setPrefs(false)}
              className="absolute inset-0 bg-navy/50 backdrop-blur-[2px]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="relative w-full max-w-lg bg-ivory p-6 text-navy shadow-2xl md:p-8"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-navy/50 uppercase">Your privacy</p>
                  <h2 id="cookie-title" className="mt-1 font-display text-3xl font-light">
                    Cookie settings
                  </h2>
                </div>
                <button ref={first} type="button" onClick={() => setPrefs(false)} aria-label="Close" className="grid size-10 place-items-center rounded-full border border-navy/15 hover:border-navy">
                  <X className="size-4" strokeWidth={1.3} />
                </button>
              </div>

              <ul className="mt-6 divide-y divide-navy/10 border-y border-navy/10">
                <li className="flex items-start justify-between gap-6 py-5">
                  <div>
                    <p className="text-sm">Essential</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-navy/65">
                      Keeps you signed in to your buyer account and remembers your enquiry list. The site can&apos;t work without these.
                    </p>
                  </div>
                  <span className="shrink-0 text-[10px] tracking-[0.2em] text-navy/50 uppercase">Always on</span>
                </li>
                <li className="flex items-start justify-between gap-6 py-5">
                  <div>
                    <p className="text-sm">Analytics</p>
                    <p className="mt-1 text-[13px] leading-relaxed text-navy/65">
                      Anonymous visit statistics that help us improve the catalogue. Not in use yet — nothing is collected unless you turn this on.
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={analytics}
                    aria-label="Analytics cookies"
                    onClick={() => setAnalytics((a) => !a)}
                    className={cn("relative mt-1 h-6 w-11 shrink-0 rounded-full transition-colors duration-300", analytics ? "bg-navy" : "bg-navy/25")}
                  >
                    <span className={cn("absolute top-0.5 left-0.5 size-5 rounded-full bg-ivory transition-transform duration-300", analytics && "translate-x-5")} />
                  </button>
                </li>
              </ul>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <button type="button" onClick={() => decide(analytics)} className="h-12 bg-navy text-[10px] tracking-[0.2em] text-ivory uppercase hover:bg-navy-deep">
                  Save preferences
                </button>
                <button type="button" onClick={() => decide(true)} className="h-12 border border-navy/30 text-[10px] tracking-[0.2em] uppercase hover:border-navy">
                  Accept all
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
