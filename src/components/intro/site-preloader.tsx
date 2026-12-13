"use client"

import { useEffect, useState } from "react"

import { AvinaLogo } from "@/components/brand/avina-logo"
import { siteConfig } from "@/config/site"

import { INTRO_KEY } from "./intro-key"

/** Shortest time the intro stays up, and the longest it may wait for the page. */
const MIN_MS = 1100
const MAX_MS = 2500

type Phase = "loading" | "leaving" | "done"

/**
 * Branded intro shown once per browser session.
 *
 * The entrance is pure CSS (see `.preloader-*` in globals.css), so it is on
 * screen in the very first paint, before React hydrates. A tiny script in
 * <head> hides it straight away on repeat visits in the same session, and a
 * CSS fallback removes it even if JavaScript never runs.
 */
export function SitePreloader() {
  const [phase, setPhase] = useState<Phase>("loading")
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1"
    } catch {}
    if (seen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- sync with sessionStorage after hydration
      setPhase("done")
      return
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const min = reduce ? 400 : MIN_MS
    const start = performance.now()
    let raf = 0
    let loaded = document.readyState === "complete"
    const onLoad = () => (loaded = true)
    window.addEventListener("load", onLoad)

    const tick = () => {
      const elapsed = performance.now() - start
      // Ease the counter towards 100; it only completes once the page has loaded.
      const target = loaded || elapsed > MAX_MS ? 100 : 92
      const pct = Math.min(target, Math.round((1 - Math.pow(1 - Math.min(elapsed / min, 1), 3)) * target))
      setProgress(pct)
      if (pct >= 100 && elapsed >= min) {
        setPhase("leaving")
        try {
          sessionStorage.setItem(INTRO_KEY, "1")
        } catch {}
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("load", onLoad)
    }
  }, [])

  if (phase === "done") return null

  return (
    <div
      className="site-preloader"
      data-phase={phase}
      role="status"
      aria-live="polite"
      aria-label="Loading AVINA DIRECT"
      onAnimationEnd={(e) => {
        if (phase === "leaving" && e.animationName === "preloader-lift") setPhase("done")
      }}
    >
      {/* Trailing sand panel for a two-layer curtain */}
      <div className="preloader-under" aria-hidden />
      <div className="preloader-panel">
        <div className="preloader-content" aria-hidden>
          <p className="preloader-eyebrow">Est. {siteConfig.foundingYear} · Manufacturer Direct</p>
          <div className="preloader-logo">
            <AvinaLogo decorative className="w-[min(72vw,520px)] text-ivory" />
          </div>
          <div className="preloader-line">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <div className="preloader-meta">
            <span>925 Sterling Silver</span>
            <span className="font-cherie tabular-nums">{String(progress).padStart(3, "0")}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
