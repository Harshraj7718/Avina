"use client"

import { useEffect, useMemo, useState } from "react"
import { ArrowRight, Search, ShoppingCart, X } from "lucide-react"

import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { flyToCart } from "@/lib/fly-to-cart"
import { ProductCard } from "@/components/home/product-card"
import type { CollectionTheme, Product } from "@/data/home"
import { track } from "@/lib/track"
import { cn } from "@/lib/utils"

type Filter = "All" | Product["category"]
const filters: Filter[] = ["All", "Earrings", "Rings"]

/** Full catalogue grid: filter by category, search by name / SKU / collection, add designs to the cart. */
export function ProductBrowser({ products, themes, initial = "All" }: { products: Product[]; themes: CollectionTheme[]; initial?: Filter }) {
  const { count, items, addMany, open } = useEnquiry()
  const [filter, setFilter] = useState<Filter>(initial)
  const [query, setQuery] = useState("")
  const [theme, setTheme] = useState<string | null>(null)

  // Deep links like /products#love from the homepage collections
  useEffect(() => {
    const read = () => {
      const id = window.location.hash.slice(1)
      setTheme(themes.some((t) => t.id === id) ? id : null)
    }
    read()
    window.addEventListener("hashchange", read)
    return () => window.removeEventListener("hashchange", read)
  }, [themes])

  // Report what buyers search for (after they stop typing)
  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(() => track("search", q), 1200)
    return () => clearTimeout(t)
  }, [query])

  const pickTheme = (id: string | null) => {
    setTheme(id)
    history.replaceState(null, "", id ? `#${id}` : window.location.pathname)
  }

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter(
      (p) =>
        (filter === "All" || p.category === filter) &&
        (!theme || themes.find((t) => t.id === theme)?.products.some((x) => x.code === p.code)) &&
        (!q || [p.name, p.code, p.collection, p.kind].some((t) => t.toLowerCase().includes(q))),
    )
  }, [products, themes, filter, query, theme])

  const notAdded = visible.filter((p) => !items.some((l) => l.id === p.id))
  const counts: Record<Filter, number> = {
    All: products.length,
    Earrings: products.filter((p) => p.category === "Earrings").length,
    Rings: products.filter((p) => p.category === "Rings").length,
  }

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={cn(
                "h-11 border px-6 text-[11px] tracking-[0.22em] uppercase transition-colors duration-300",
                filter === f ? "border-navy bg-navy text-ivory" : "border-navy/20 text-navy hover:border-navy",
              )}
            >
              {f} <span className="ml-1 opacity-60">{counts[f]}</span>
            </button>
          ))}
        </div>
        <label className="relative block md:w-80">
          <span className="sr-only">Search designs</span>
          <Search className="pointer-events-none absolute top-1/2 left-0 size-4 -translate-y-1/2 text-navy/40" strokeWidth={1.3} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, SKU or collection"
            className="h-11 w-full border-0 border-b border-navy/25 bg-transparent pr-7 pl-7 text-[15px] text-navy outline-none placeholder:text-navy/35 focus:border-navy"
          />
          {query && (
            <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute top-1/2 right-0 -translate-y-1/2 text-navy/50 hover:text-navy">
              <X className="size-4" strokeWidth={1.3} />
            </button>
          )}
        </label>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by collection">
        <span className="mr-2 text-[10px] tracking-[0.28em] text-navy/50 uppercase">Collection</span>
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={theme === t.id}
            onClick={() => pickTheme(theme === t.id ? null : t.id)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs transition-colors duration-300",
              theme === t.id ? "border-navy bg-navy text-ivory" : "border-navy/20 text-navy hover:border-navy",
            )}
          >
            {t.title}
          </button>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-navy/55">
        <p aria-live="polite">
          Showing {visible.length} design{visible.length === 1 ? "" : "s"}
        </p>
        {notAdded.length > 0 && visible.length > 1 && (
          <button type="button" onClick={() => {
              // send the first few photos on screen into the cart, one after another
              const photos = [...document.querySelectorAll("main article")].filter((a) => {
                const r = a.getBoundingClientRect()
                return r.bottom > 80 && r.top < window.innerHeight - 80
              })
              photos.slice(0, 4).forEach((a, i) => flyToCart(a, i * 110))
              addMany(visible)
            }} className="footer-link text-[11px] tracking-[0.2em] text-navy uppercase">
            Add all {visible.length} to cart
          </button>
        )}
      </div>

      {/* Grid */}
      {visible.length ? (
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14 xl:grid-cols-4">
          {visible.map((p) => (
            <li key={p.id}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-16 text-center text-sm text-navy/60">No designs match “{query}”. Try a SKU like HSR004 or a name like “Bloom”.</p>
      )}

      {/* Sticky enquiry bar */}
      <div
        className={cn(
          "pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-4 transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          count ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
        )}
      >
        <button
          type="button"
          onClick={open}
          tabIndex={count ? 0 : -1}
          className="pointer-events-auto inline-flex h-14 items-center gap-4 bg-navy px-7 text-[11px] tracking-[0.22em] text-ivory uppercase shadow-[0_18px_50px_-18px_rgba(10,20,40,0.7)] transition-colors hover:bg-navy-deep"
        >
          <ShoppingCart className="size-4" strokeWidth={1.3} />
          {count} design{count === 1 ? "" : "s"} in your cart
          <span className="flex items-center gap-2 border-l border-ivory/25 pl-4">
            Review &amp; send <ArrowRight className="size-4" strokeWidth={1.3} />
          </span>
        </button>
      </div>
    </div>
  )
}
