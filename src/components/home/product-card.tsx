"use client"

import { useCallback, useRef, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { Check, Expand, Plus } from "lucide-react"

import { productImage, specsFor, type Product } from "@/data/home"
import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { flyToCart } from "@/lib/fly-to-cart"
import { cn } from "@/lib/utils"
import { ImageZoom } from "./image-zoom"
import { StockBadge } from "./stock-badge"

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { toggle, has } = useEnquiry()
  const added = has(product.id)
  const soldOut = product.inStock === false
  const [zoomed, setZoomed] = useState(false)
  const photo = useRef<HTMLButtonElement>(null)
  const closeZoom = useCallback(() => setZoomed(false), [])

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative">
      <div className="relative aspect-square overflow-hidden border border-navy/10 bg-white">
        <button ref={photo} type="button" onClick={() => setZoomed(true)} aria-label={`Enlarge photo of ${product.name}`} className="absolute inset-0 cursor-zoom-in">
          <Image
            src={productImage(product.image, 800)}
            alt={`${product.name} — ${product.kind}`}
            fill
            sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 70vw"
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
        </button>
        <span className="pointer-events-none absolute top-2 right-2 grid size-7 place-items-center rounded-full bg-ivory/90 text-navy md:top-3 md:right-3" aria-hidden>
          <Expand className="size-3.5" strokeWidth={1.5} />
        </span>
        <StockBadge inStock={product.inStock !== false} className="pointer-events-none absolute top-2 left-2 md:top-3 md:left-3" />
      </div>
        <button
          type="button"
          onClick={() => {
            if (!added) flyToCart(photo.current)
            toggle(product)
          }}
          aria-pressed={added}
          disabled={soldOut && !added}
          aria-label={added ? `Remove ${product.name} from cart` : `Add ${product.name} to cart`}
          className={cn(
            "disabled:cursor-not-allowed disabled:opacity-50",
            "mt-2 flex h-11 w-full items-center justify-center gap-2 border border-navy/20 text-[10px] tracking-[0.24em] uppercase transition-all duration-500 md:absolute md:inset-x-4 md:bottom-4 md:mt-0 md:w-auto md:border-0",
            "translate-y-0 opacity-100 lg:translate-y-3 lg:opacity-0 lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100",
            added ? "bg-navy text-ivory" : "bg-ivory/95 text-navy hover:bg-navy hover:text-ivory"
          )}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={added ? "added" : "add"}
              initial={{ y: 8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -8, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2"
            >
              {added ? <Check className="size-3.5" strokeWidth={1.6} /> : <Plus className="size-3.5" strokeWidth={1.6} />}
              {added ? "In cart" : soldOut ? "Out of stock" : "Add to cart"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
        <p className="text-[10px] tracking-[0.24em] text-navy/45 uppercase">
          {product.code} · {product.collection}
        </p>
        <h3 className="font-lys text-lg text-navy">{product.name}</h3>
        <dl className="mt-2 w-full max-w-[17rem] border-t border-navy/10 text-[11px] leading-snug">
          {specsFor(product).map((s) => (
            <div key={s.label} className="flex items-baseline justify-between gap-2 border-b border-navy/10 py-1.5">
              <dt className="shrink-0 text-navy/50">{s.label}</dt>
              <dd className="text-right text-navy/85">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-1.5 text-[10px] tracking-[0.2em] text-navy/60 uppercase">Trade price on enquiry</p>
      </div>

      <AnimatePresence>
        {zoomed && (
          <ImageZoom product={product} onClose={closeZoom}>
            <button
              type="button"
              onClick={(e) => {
                if (!added) flyToCart(e.currentTarget.closest("figure"))
                toggle(product)
              }}
              aria-pressed={added}
              className={cn(
                "inline-flex h-11 items-center gap-2 px-6 text-[10px] tracking-[0.22em] uppercase transition-colors",
                added ? "bg-navy text-ivory" : "border border-navy/30 hover:bg-navy hover:text-ivory",
              )}
            >
              {added ? <Check className="size-3.5" strokeWidth={1.6} /> : <Plus className="size-3.5" strokeWidth={1.6} />}
              {added ? "In cart" : "Add to cart"}
            </button>
          </ImageZoom>
        )}
      </AnimatePresence>
    </article>
  )
}
