"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"

import { productImage, type CollectionTheme } from "@/data/home"
import { cn } from "@/lib/utils"
import { SectionHeading } from "./section-heading"

/**
 * "Four ways into the range" — an expanding-panel gallery. On desktop the panel
 * under the pointer (or keyboard focus) opens to reveal its story and a strip of
 * designs; on mobile every theme is a stacked card. Each links to the filtered catalogue.
 */
export function CollectionThemes({ themes }: { themes: CollectionTheme[] }) {
  const [active, setActive] = useState(0)

  return (
    <section id="collections" aria-labelledby="themes-title" className="scroll-mt-24 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-4 md:px-10">
        <SectionHeading
          eyebrow="Browse by collection"
          title={<span id="themes-title">Four ways into the AVINA 925 range</span>}
          text="Every design in the catalogue belongs to a story — pick a theme to see it all, then add your favourites to one enquiry."
          className="mb-14 md:mb-20"
        />

        <ul className="flex flex-col gap-4 lg:h-[640px] lg:flex-row lg:gap-3" onMouseLeave={() => setActive(0)}>
          {themes.map((t, i) => {
            const open = active === i
            return (
              <li
                key={t.id}
                className={cn(
                  "group relative flex flex-col overflow-hidden bg-navy transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] lg:block lg:basis-0 lg:bg-white",
                  open ? "lg:grow-[3.4]" : "lg:grow-[1]",
                )}
                onMouseEnter={() => setActive(i)}
                onFocusCapture={() => setActive(i)}
              >
                <Link href={`/products#${t.id}`} aria-label={`${t.title} — view ${t.products.length} designs`} className="absolute inset-0 z-10" />
                <div className="relative aspect-square overflow-hidden bg-white lg:absolute lg:inset-0 lg:aspect-auto">
                <Image
                  src={productImage(t.cover.image, 1000)}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 40vw, 92vw"
                  className={cn(
                    "object-cover object-[50%_20%] transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(.22,1,.36,1)]",
                    open ? "lg:scale-[1.04] lg:grayscale-0" : "lg:scale-[1.25] lg:grayscale",
                  )}
                />
                </div>
                <div className="absolute inset-0 hidden bg-gradient-to-t from-navy/90 via-navy/25 via-40% to-transparent lg:block" />

                <div className="flex flex-col gap-3 p-6 text-ivory md:p-8 lg:absolute lg:inset-x-0 lg:bottom-0">
                  <p className="text-[10px] tracking-[0.3em] opacity-70 uppercase">
                    0{i + 1} · {t.products.length} designs · In stock
                  </p>
                  <h3 className={cn("font-display text-3xl leading-[1.05] font-light transition-[font-size] duration-700 md:text-[2.4rem]", open ? "lg:text-[2.4rem]" : "lg:text-[1.7rem]")}>
                    {t.title}
                  </h3>
                  <div
                    className={cn(
                      "flex flex-col gap-4 overflow-hidden transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)]",
                      open ? "lg:max-h-60 lg:opacity-100" : "lg:max-h-0 lg:opacity-0",
                    )}
                  >
                    <p className="font-blush text-[2.1rem] leading-[1] text-ivory/90">{t.tagline}</p>
                    <p className="max-w-sm text-sm leading-relaxed text-ivory/80">{t.text}</p>
                    <div className="flex items-center gap-2">
                      {t.products.slice(0, 4).map((p) => (
                        <span key={p.id} className="relative size-14 overflow-hidden border border-ivory/40 bg-white/10">
                          <Image src={productImage(p.image, 200)} alt="" fill sizes="56px" className="object-cover" />
                        </span>
                      ))}
                      <span className="ml-2 inline-flex items-center gap-1.5 text-[11px] tracking-[0.22em] uppercase">
                        View designs <ArrowUpRight className="size-4" strokeWidth={1.3} />
                      </span>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
