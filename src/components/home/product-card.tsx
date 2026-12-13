"use client"

import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { Check, Plus } from "lucide-react"

import type { Product } from "@/data/home"
import { useOrderList } from "@/components/order/order-list-provider"
import { cn } from "@/lib/utils"

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { add, has } = useOrderList()
  const added = has(product.id)
  const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#efede9]">
        <Link href={`/product/${slug}`} aria-label={product.name} className="absolute inset-0">
          <Image
            src={`${product.image}?auto=format&fit=crop&w=800&q=80`}
            alt={`${product.name} — 925 sterling silver ${product.category.toLowerCase()}`}
            fill
            sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 70vw"
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
        </Link>
        {product.badge && (
          <span className="pointer-events-none absolute top-4 left-4 bg-ivory/90 px-2.5 py-1 text-[9px] tracking-[0.24em] text-navy uppercase">
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={added ? `${product.name} added to order list` : `Add ${product.name} to order list`}
          className={cn(
            "absolute inset-x-4 bottom-4 flex h-11 items-center justify-center gap-2 text-[10px] tracking-[0.24em] uppercase transition-all duration-500",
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
              {added ? "In order list" : "Add to order list"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
        <p className="text-[10px] tracking-[0.24em] text-navy/45 uppercase">
          {product.code} · {product.weight}
        </p>
        <h3 className="font-lys text-lg text-navy">
          <Link href={`/product/${slug}`} className="footer-link">
            {product.name}
          </Link>
        </h3>
        <Link href="/account/login" className="text-[10px] tracking-[0.2em] text-navy/70 uppercase underline-offset-4 hover:underline">
          Login for wholesale price
        </Link>
      </div>
    </article>
  )
}
