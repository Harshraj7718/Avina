"use client"

import Image from "next/image"
import { AnimatePresence, motion } from "motion/react"
import { Check, Plus } from "lucide-react"

import { productImage, type Product } from "@/data/home"
import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { cn } from "@/lib/utils"

export function ProductCard({ product, className }: { product: Product; className?: string }) {
  const { toggle, has } = useEnquiry()
  const added = has(product.id)

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative aspect-square overflow-hidden bg-[#f3e6e1]">
        <div className="absolute inset-0">
          <Image
            src={productImage(product.image, 800)}
            alt={`${product.name} — ${product.kind}`}
            fill
            sizes="(min-width:1280px) 22vw, (min-width:768px) 30vw, 70vw"
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
          />
        </div>
        <button
          type="button"
          onClick={() => toggle(product)}
          aria-pressed={added}
          aria-label={added ? `Remove ${product.name} from enquiry` : `Add ${product.name} to enquiry`}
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
              {added ? "In enquiry" : "Add to enquiry"}
            </motion.span>
          </AnimatePresence>
        </button>
      </div>

      <div className="mt-5 flex flex-col items-center gap-1.5 text-center">
        <p className="text-[10px] tracking-[0.24em] text-navy/45 uppercase">
          {product.code} · {product.collection}
        </p>
        <h3 className="font-lys text-lg text-navy">{product.name}</h3>
        <p className="text-[10px] tracking-[0.2em] text-navy/60 uppercase">Trade price on enquiry</p>
      </div>
    </article>
  )
}
