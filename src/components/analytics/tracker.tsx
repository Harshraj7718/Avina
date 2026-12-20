"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

import { analyticsAllowed } from "@/lib/consent"

type Ev = { type: string; path: string; section?: string; label?: string; href?: string; pos?: number }

const ENDPOINT = "/api/track"
const queue: Ev[] = []
let timer: ReturnType<typeof setTimeout> | undefined

const rand = () => Math.random().toString(36).slice(2) + Date.now().toString(36)

function ids() {
  let session = ""
  let visitor: string | null = null
  try {
    session = sessionStorage.getItem("avina-sid") ?? ""
    if (!session) sessionStorage.setItem("avina-sid", (session = rand()))
    // A returning-visitor id is only stored once analytics cookies were accepted
    if (analyticsAllowed()) {
      visitor = localStorage.getItem("avina-vid")
      if (!visitor) localStorage.setItem("avina-vid", (visitor = rand()))
    }
  } catch {
    session = session || rand()
  }
  return { session, visitor }
}

function flush() {
  timer = undefined
  if (!queue.length) return
  const body = JSON.stringify({
    ...ids(),
    device: innerWidth < 768 ? "mobile" : innerWidth < 1100 ? "tablet" : "desktop",
    referrer: (() => {
      try {
        const r = document.referrer ? new URL(document.referrer) : null
        return r && r.host !== location.host ? r.host : ""
      } catch {
        return ""
      }
    })(),
    events: queue.splice(0, 20),
  })
  if (!navigator.sendBeacon?.(ENDPOINT, new Blob([body], { type: "text/plain" }))) {
    fetch(ENDPOINT, { method: "POST", body, keepalive: true }).catch(() => {})
  }
  if (queue.length) flush()
}

function push(e: Ev) {
  queue.push(e)
  timer ??= setTimeout(flush, 3000)
}

const clean = (s: string | null | undefined, n = 80) => (s ?? "").replace(/\s+/g, " ").trim().slice(0, n)

function sectionName(el: Element | null) {
  const s = el?.closest("section[aria-labelledby], section[aria-label], section[id], footer")
  if (!s) return ""
  const by = s.getAttribute("aria-labelledby")
  const heading = by ? document.getElementById(by.split(" ")[0])?.textContent : null
  return clean(heading || s.getAttribute("aria-label") || s.id || (s.tagName === "FOOTER" ? "Footer" : ""), 60)
}

/** Anonymous page, section and click analytics for the admin panel. Skips the admin area and obvious bots. */
export function Tracker() {
  const path = usePathname()

  useEffect(() => {
    if (path.startsWith("/admin") || navigator.webdriver) return
    push({ type: "pageview", path })

    // Which sections of the page get scrolled into view
    const seen = new Set<string>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (!en.isIntersecting) continue
          const el = en.target as HTMLElement
          const label = sectionName(el)
          if (label && !seen.has(label)) {
            seen.add(label)
            push({ type: "section", path, section: label, pos: Number(el.dataset.trackPos ?? 0) })
          }
          io.unobserve(el)
        }
      },
      { threshold: 0.35 },
    )
    const scan = () => {
      document.querySelectorAll("main section[aria-labelledby], main section[aria-label], main section[id], footer").forEach((el, i) => {
        const h = el as HTMLElement
        if (h.dataset.trackPos) return
        h.dataset.trackPos = String(i + 1)
        io.observe(h)
      })
    }
    const t1 = setTimeout(scan, 1200)
    const t2 = setTimeout(scan, 4000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      io.disconnect()
    }
  }, [path])

  useEffect(() => {
    if (location.pathname.startsWith("/admin") || navigator.webdriver) return
    const onClick = (ev: MouseEvent) => {
      const el = (ev.target as Element | null)?.closest("a, button")
      if (!el) return
      const aria = el.getAttribute("aria-label") ?? ""
      const label = clean(aria || el.textContent, 70)
      if (!label) return
      const type = /^Add .+ to cart$/.test(aria) ? "cart" : "click"
      push({ type, path: location.pathname, section: sectionName(el), label, href: clean(el.getAttribute("href"), 120) })
    }
    const onCustom = (ev: Event) => {
      const d = (ev as CustomEvent<{ type: string; label: string }>).detail
      push({ type: d.type, path: location.pathname, label: clean(d.label, 80) })
    }
    const onHide = () => document.visibilityState === "hidden" && flush()
    document.addEventListener("click", onClick, { capture: true })
    window.addEventListener("avina:track", onCustom)
    document.addEventListener("visibilitychange", onHide)
    return () => {
      document.removeEventListener("click", onClick, { capture: true })
      window.removeEventListener("avina:track", onCustom)
      document.removeEventListener("visibilitychange", onHide)
    }
  }, [])

  return null
}
