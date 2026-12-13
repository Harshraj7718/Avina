"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion } from "motion/react"
import { ArrowLeft, ArrowRight, Heart } from "lucide-react"

import { specialDay } from "@/data/home"
import { cn } from "@/lib/utils"

/**
 * Left: tall ceremonial campaign image with title + CTA overlay.
 * Right: soft grey panel with the heading and a carousel of white product cards.
 */
export function SpecialDay() {
  const rail = useRef<HTMLUListElement>(null)
  const [saved, setSaved] = useState<Set<string>>(new Set())

  const scroll = (dir: 1 | -1) => {
    const el = rail.current
    if (!el) return
    const card = el.querySelector("li")
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 240) + 16), behavior: "smooth" })
  }

  const toggle = (id: string) =>
    setSaved((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <section aria-labelledby="special-title" className="grid bg-[#f3f4f6] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      {/* Campaign image */}
      <Link href={specialDay.href} className="group relative block min-h-[560px] overflow-hidden lg:min-h-[640px]">
        <div data-parallax="5" className="absolute -inset-y-[6%] inset-x-0">
          <Image
            src={`${specialDay.image}?auto=format&fit=crop&w=1400&q=80`}
            alt={specialDay.alt}
            fill
            sizes="(min-width:1024px) 42vw, 100vw"
            className="object-cover object-[50%_20%] transition-transform duration-[1800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col items-center p-10 text-center text-white md:p-14">
          <p className="font-bellevue text-[2.8rem] leading-[1.1] md:text-[3.6rem]">{specialDay.title}</p>
          <span className="mt-6 inline-flex h-12 items-center bg-white px-8 text-[11px] font-normal tracking-[0.22em] text-navy uppercase transition-colors duration-500 group-hover:bg-navy group-hover:text-white">
            Discover and shop
          </span>
        </div>
      </Link>

      {/* Product rail */}
      <div className="flex min-w-0 flex-col justify-center py-16 lg:py-20">
        <div data-reveal className="mb-10 flex flex-col items-center gap-3 px-6 text-center">
          <h2 id="special-title" data-split="heading" className="font-display text-4xl font-light text-navy md:text-[3rem]">
            Jewellery for your special day
          </h2>
          <p data-split="text" className="max-w-md text-sm text-navy/60">
            Weddings, engagements and festive ceremonies — bridal designs your customers will treasure.
          </p>
        </div>

        <div className="relative">
          <ul
            ref={rail}
            className="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] lg:scroll-px-10 lg:px-10 [&::-webkit-scrollbar]:hidden"
          >
            {specialDay.products.map((p) => {
              const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
              const isSaved = saved.has(p.id)
              return (
                <li key={p.id} className="w-[62vw] shrink-0 snap-start sm:w-[38vw] md:w-[28vw] lg:w-[calc((58vw-80px-48px)/4)]">
                  <article className="group relative flex h-full flex-col bg-white p-4 transition-shadow duration-500 hover:shadow-[0_20px_50px_-24px_rgba(15,29,56,0.35)]">
                    <button
                      type="button"
                      onClick={() => toggle(p.id)}
                      aria-pressed={isSaved}
                      aria-label={isSaved ? `Remove ${p.name} from wishlist` : `Save ${p.name} to wishlist`}
                      className="absolute top-3 right-3 z-10 grid size-8 place-items-center text-navy/70 hover:text-navy"
                    >
                      <motion.span animate={{ scale: isSaved ? [1, 1.3, 1] : 1 }} transition={{ duration: 0.35 }}>
                        <Heart className={cn("size-[18px]", isSaved && "fill-navy text-navy")} strokeWidth={1.2} />
                      </motion.span>
                    </button>
                    <Link href={`/product/${slug}`} className="flex flex-1 flex-col">
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={`${p.image}?auto=format&fit=crop&w=600&h=600&q=80`}
                          alt={`${p.name} — 925 sterling silver ${p.category.toLowerCase()}`}
                          fill
                          sizes="(min-width:1024px) 13vw, 40vw"
                          className="object-cover transition-transform duration-[1200ms] group-hover:scale-105"
                        />
                      </div>
                      <p className="mt-4 text-center font-lys text-[15px] leading-snug text-navy">{p.name}</p>
                      <p className="mt-1 text-center text-[10px] tracking-[0.2em] text-navy/45 uppercase">
                        {p.code} · {p.weight}
                      </p>
                    </Link>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="mt-8 flex items-center justify-center gap-3">
          <RailButton label="Previous designs" onClick={() => scroll(-1)}>
            <ArrowLeft className="size-4" strokeWidth={1.3} />
          </RailButton>
          <Link href={specialDay.href} className="footer-link mx-4 text-[11px] tracking-[0.24em] text-navy uppercase">
            View bridal edit
          </Link>
          <RailButton label="Next designs" onClick={() => scroll(1)}>
            <ArrowRight className="size-4" strokeWidth={1.3} />
          </RailButton>
        </div>
      </div>
    </section>
  )
}

function RailButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="grid size-11 place-items-center rounded-full border border-navy/20 text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-white"
    >
      {children}
    </button>
  )
}
