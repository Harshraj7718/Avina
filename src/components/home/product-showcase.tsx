"use client"

import { useRef, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft, ArrowRight } from "lucide-react"

import type { Product } from "@/data/home"
import { cn } from "@/lib/utils"
import { ProductCard } from "./product-card"

export function ProductShowcase({ earrings, rings }: { earrings: Product[]; rings: Product[] }) {
  const tabs = [
    { id: "earrings", label: "Earrings", products: earrings, href: "/category/earrings" },
    { id: "rings", label: "Rings", products: rings, href: "/category/rings" },
  ] as const
  const [active, setActive] = useState<(typeof tabs)[number]["id"]>("earrings")
  const scroller = useRef<HTMLDivElement>(null)
  const tab = tabs.find((t) => t.id === active)!

  const scrollBy = (dir: 1 | -1) => {
    const el = scroller.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section aria-labelledby="ps-title" className="overflow-hidden bg-white py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div data-reveal className="flex flex-col items-center gap-8 text-center">
          <p className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">The wholesale catalogue</p>
          <h2 id="ps-title" className="sr-only">
            Earrings and Rings
          </h2>
          <div role="tablist" aria-label="Product lists" className="flex items-center gap-8 md:gap-14">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active === t.id}
                aria-controls={`panel-${t.id}`}
                onClick={() => {
                  setActive(t.id)
                  scroller.current?.scrollTo({ left: 0 })
                }}
                className={cn(
                  "relative pb-3 font-display text-3xl font-light transition-colors duration-300 md:text-5xl",
                  active === t.id ? "text-navy" : "text-navy/30 hover:text-navy/60"
                )}
              >
                {t.label}
                {active === t.id && (
                  <motion.span layoutId="tab-underline" className="absolute inset-x-0 bottom-0 h-px bg-navy" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 mb-8 flex items-center justify-between md:mt-14">
          <p className="text-xs text-navy/55">
            {tab.products.length} CZ designs in 925 sterling silver · enquire for any mix, low MOQ per design
          </p>
          <div className="flex gap-2">
            <ArrowButton label="Previous products" onClick={() => scrollBy(-1)}>
              <ArrowLeft className="size-4" strokeWidth={1.3} />
            </ArrowButton>
            <ArrowButton label="Next products" onClick={() => scrollBy(1)}>
              <ArrowRight className="size-4" strokeWidth={1.3} />
            </ArrowButton>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          id={`panel-${active}`}
          role="tabpanel"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-6 [scrollbar-width:none] md:scroll-px-10 md:gap-6 md:px-10 [&::-webkit-scrollbar]:hidden"
          >
            {tab.products.map((p) => (
              <ProductCard key={p.id} product={p} className="w-[70vw] shrink-0 snap-start sm:w-[42vw] md:w-[30vw] xl:w-[calc((100vw-80px-72px)/4)] 2xl:max-w-[370px]" />
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      <div data-reveal className="mt-14 flex flex-col items-center gap-4">
        <Link
          href={tab.href}
          className="group/b relative inline-flex h-[52px] min-w-[300px] items-center justify-center gap-3 overflow-hidden bg-navy px-10 text-[11px] font-normal tracking-[0.24em] text-ivory uppercase"
        >
          <span className="absolute inset-0 origin-left scale-x-0 bg-navy-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-x-100" />
          <span className="relative">Browse the wholesale catalogue</span>
          <ArrowRight className="relative size-4 transition-transform duration-500 group-hover/b:translate-x-1" strokeWidth={1.3} />
        </Link>
        <Link href="/#how-it-works" className="footer-link text-[11px] tracking-[0.2em] text-navy/60 uppercase">
          How wholesale enquiries work
        </Link>
      </div>
    </section>
  )
}

function ArrowButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-navy/20 text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-ivory"
    >
      {children}
    </button>
  )
}
