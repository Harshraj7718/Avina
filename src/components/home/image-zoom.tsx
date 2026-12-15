"use client"

import { useEffect, useRef } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { motion } from "motion/react"
import { X } from "lucide-react"

import { productImage, type Product } from "@/data/home"
import { StockBadge } from "./stock-badge"

/**
 * Enlarged product photo. Rendered into <body> so carousels and transforms
 * around the card can't clip it. Closes on the button, backdrop or Escape.
 */
export function ImageZoom({ product, onClose, children }: { product: Product; onClose: () => void; children?: React.ReactNode }) {
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null
    const overflow = document.documentElement.style.overflow
    document.documentElement.style.overflow = "hidden"
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      document.documentElement.style.overflow = overflow
      opener?.focus({ preventScroll: true })
    }
  }, [onClose])

  return createPortal(
    <div className="fixed inset-0 z-[125] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={`${product.name} — enlarged photo`}>
      <motion.div
        className="absolute inset-0 bg-navy-deep/85 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        aria-hidden
      />
      <motion.figure
        className="relative w-full max-w-[min(92vw,72vh,820px)]"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative aspect-square overflow-hidden bg-[#f3e6e1]">
          <Image
            src={productImage(product.image, 1600)}
            alt={`${product.name} — ${product.kind}`}
            fill
            sizes="(min-width:900px) 820px, 92vw"
            quality={75}
            className="object-contain"
          />
          <StockBadge className="absolute top-3 left-3" />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close enlarged photo"
            className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-ivory/95 text-navy transition-colors hover:bg-navy hover:text-ivory"
          >
            <X className="size-4" strokeWidth={1.5} />
          </button>
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-3 bg-ivory px-5 py-4 text-navy">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-navy/50 uppercase">
              {product.code} · {product.collection}
            </p>
            <p className="font-lys text-xl">{product.name}</p>
          </div>
          {children}
        </figcaption>
      </motion.figure>
    </div>,
    document.body,
  )
}
