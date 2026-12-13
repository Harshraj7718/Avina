"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { Check, Plus, ShoppingBag } from "lucide-react"

import { completeLooks, type LookHotspot } from "@/data/home"
import { useOrderList } from "@/components/order/order-list-provider"
import { cn } from "@/lib/utils"

const ease = [0.22, 1, 0.36, 1] as const

export function CompleteLooks() {
  return (
    <section aria-labelledby="looks-title" className="overflow-x-clip bg-ivory py-24 md:py-32">
      <div data-reveal className="mb-12 flex flex-col items-center gap-4 px-6 text-center md:mb-16">
        <p aria-hidden className="-mb-3 font-fleur text-[2.6rem] leading-none text-navy/45 md:text-[3.2rem]">Shop the look</p>
        <h2 id="looks-title" data-split="heading" className="font-display text-4xl font-light text-navy md:text-[3.2rem]">
          Discover the complete looks
        </h2>
        <p data-split="text" className="text-sm text-navy/70 md:text-[15px]">
          Be inspired by the signature style of AVINA jewellery — and stock the whole set.
        </p>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 md:grid-cols-2 md:gap-x-[10vw] md:px-10 lg:gap-x-[14vw]">
        {completeLooks.map((look) => (
          <Look key={look.id} look={look} />
        ))}
      </div>
    </section>
  )
}

function Look({ look }: { look: (typeof completeLooks)[number] }) {
  const [open, setOpen] = useState<number | null>(null)
  const { add, has } = useOrderList()
  const ref = useRef<HTMLDivElement>(null)
  const setAdded = look.hotspots.every((h) => has(h.product.id))
  const active = open === null ? null : look.hotspots[open]

  // Close the popover on outside click.
  useEffect(() => {
    if (open === null) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(null)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [open])

  return (
    <article data-reveal aria-label={look.title}>
      <div ref={ref} className="relative aspect-[4/5] bg-[#efede9]">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={`${look.image}?auto=format&fit=crop&w=1000&h=1250&q=80`}
            alt={look.alt}
            fill
            sizes="(min-width:768px) 38vw, 100vw"
            className="object-cover"
          />
        </div>

        {look.hotspots.map((h, i) => (
          <HotspotButton
            key={h.product.id}
            hotspot={h}
            index={i}
            open={open === i}
            controls={`${look.id}-card`}
            onToggle={() => setOpen(open === i ? null : i)}
          />
        ))}

        <AnimatePresence>
          {active && (
            <ProductPopover
              key={active.product.id}
              id={`${look.id}-card`}
              hotspot={active}
              added={has(active.product.id)}
              onAdd={() => add(active.product.id)}
            />
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => look.hotspots.forEach((h) => !has(h.product.id) && add(h.product.id))}
          className={cn(
            "absolute right-4 bottom-4 z-10 inline-flex h-14 items-center gap-3 px-6 text-[11px] tracking-[0.24em] uppercase shadow-[0_10px_30px_-12px_rgba(15,29,56,0.35)] transition-colors duration-500 md:right-6 md:bottom-6 md:px-8",
            setAdded ? "bg-navy text-ivory" : "bg-white text-navy hover:bg-navy hover:text-ivory"
          )}
        >
          {setAdded ? <Check className="size-4" strokeWidth={1.4} /> : <ShoppingBag className="size-4" strokeWidth={1.3} />}
          {setAdded ? "Set in order list" : "Buy the set"}
        </button>
      </div>
      <p className="mt-4 text-[10px] tracking-[0.28em] text-navy/50 uppercase">
        {look.title} · {look.hotspots.length} designs
      </p>
    </article>
  )
}

function HotspotButton({
  hotspot,
  index,
  open,
  controls,
  onToggle,
}: {
  hotspot: LookHotspot
  index: number
  open: boolean
  controls: string
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      aria-label={`View ${hotspot.product.name}`}
      onClick={onToggle}
      style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
      className="group absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <span
        className="absolute inset-0 animate-ping rounded-full bg-white/60 [animation-duration:2.4s]"
        style={{ animationDelay: `${index * 0.6}s` }}
      />
      <span className="relative grid size-9 place-items-center rounded-full bg-white shadow-[0_4px_18px_-4px_rgba(15,29,56,0.4)] transition-transform duration-300 group-hover:scale-110">
        <span className={cn("block size-2.5 rotate-45 bg-navy transition-transform duration-300", open && "scale-125")} />
      </span>
    </button>
  )
}

/**
 * Mobile: a card pinned across the top of the image.
 * md+: floats beside the hotspot, flipped to stay inside the image.
 */
function ProductPopover({
  id,
  hotspot,
  added,
  onAdd,
}: {
  id: string
  hotspot: LookHotspot
  added: boolean
  onAdd: () => void
}) {
  const { x, y, product } = hotspot
  const slug = product.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
  const alignRight = x > 55
  const above = y > 60

  return (
    <motion.div
      id={id}
      role="dialog"
      aria-label={product.name}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, ease }}
      style={{ "--x": `${x}%`, "--y": `${y}%` } as React.CSSProperties}
      className={cn(
        "absolute inset-x-3 top-3 z-30 flex gap-4 bg-white p-3 text-navy shadow-[0_24px_60px_-20px_rgba(15,29,56,0.45)]",
        "md:inset-x-auto md:top-(--y) md:left-(--x) md:w-[260px]",
        alignRight ? "md:-translate-x-[calc(100%+24px)]" : "md:translate-x-6",
        above ? "md:-translate-y-[calc(100%+12px)]" : "md:translate-y-3"
      )}
    >
      <div className="relative size-20 shrink-0 overflow-hidden bg-[#efede9]">
        <Image src={`${product.image}?auto=format&fit=crop&w=240&h=240&q=80`} alt="" fill sizes="80px" className="object-cover" />
      </div>
      <div className="flex min-w-0 flex-col">
        <p className="text-[9px] tracking-[0.22em] text-navy/50 uppercase">
          {product.code} · {product.weight}
        </p>
        <Link href={`/product/${slug}`} className="mt-1 font-lys text-[17px] leading-tight hover:underline">
          {product.name}
        </Link>
        <button
          type="button"
          onClick={onAdd}
          className="mt-auto inline-flex items-center gap-1.5 self-start pt-2 text-[10px] tracking-[0.2em] uppercase underline-offset-4 hover:underline"
        >
          {added ? <Check className="size-3" strokeWidth={1.8} /> : <Plus className="size-3" strokeWidth={1.8} />}
          {added ? "Added" : "Add to order"}
        </button>
      </div>
    </motion.div>
  )
}
