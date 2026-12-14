import Image from "next/image"
import Link from "next/link"

import { Check } from "lucide-react"

import { capabilities, manufacturingHero, sectionCopy, stats } from "@/data/home"
import { AvinaLogo } from "@/components/brand/avina-logo"
import { ManufacturingSteps } from "./manufacturing-steps"
import { StatCounter } from "./stat-counter"

export function Manufacturing() {
  return (
    <section id="manufacturing" aria-labelledby="mfg-title" className="scroll-mt-20 bg-navy text-ivory">
      {/* Intro: editorial split */}
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-6 pt-24 pb-20 md:px-10 md:pt-36 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 lg:order-2">
          <div data-clip className="relative aspect-[5/4] overflow-hidden">
            <div data-parallax="6" className="absolute -inset-y-[8%] inset-x-0">
              <Image
                src={`${manufacturingHero.src}?auto=format&fit=crop&w=1600&q=80`}
                alt={manufacturingHero.alt}
                fill
                sizes="(min-width:1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
        <div data-reveal className="lg:col-span-6 lg:order-1 lg:pr-10">
          <p data-split="eyebrow" className="text-[10px] tracking-[0.38em] text-ivory/55 uppercase">{sectionCopy.manufacturing.eyebrow}</p>
          <h2 id="mfg-title" className="mt-5 font-display text-[2.6rem] leading-[1.02] font-light md:text-[4.2rem]">
            <span data-split="heading" className="block">Designed for Retail.</span>
            <span className="block overflow-hidden pb-[0.12em]">
            <span data-rise className="mt-2 inline-flex items-baseline gap-[0.28em] font-amalfi text-[2.7rem] leading-[1.1] whitespace-nowrap sm:text-[3.1rem] md:text-[4.6rem]">
              Crafted by
              {/* Same wordmark as the header; sr-only text keeps the heading readable as "Crafted by AVINA." */}
              <AvinaLogo decorative className="w-[2.9em] translate-y-[0.04em] self-baseline" />
              <span className="sr-only">{" "}AVINA.</span>
            </span>
            </span>
          </h2>
          <p data-split="text" className="mt-7 max-w-lg text-[15px] leading-relaxed text-ivory/65">{sectionCopy.manufacturing.text}</p>
          <ul className="mt-8 grid max-w-lg gap-x-6 gap-y-3 sm:grid-cols-2">
            {capabilities.map((c) => (
              <li key={c} className="flex items-start gap-3 text-sm text-ivory/80">
                <Check className="mt-0.5 size-4 shrink-0 text-ivory/50" strokeWidth={1.4} aria-hidden />
                {c}
              </li>
            ))}
          </ul>
          <Link
            href="#manufacturing"
            className="mt-10 inline-flex h-12 items-center border border-ivory/60 px-8 text-[11px] tracking-[0.24em] uppercase transition-colors duration-500 hover:bg-ivory hover:text-navy"
          >
            Inside our manufacturing
          </Link>
        </div>
      </div>

      <ManufacturingSteps />

      {/* Production capabilities */}
      <div className="mx-auto max-w-[1500px] px-6 pt-10 pb-24 md:px-10 md:pb-32">
        <dl data-reveal-stagger className="grid grid-cols-2 border-t border-ivory/15 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col border-b border-ivory/15 py-10 pr-6 lg:border-b-0 lg:border-l lg:pl-10 lg:first:border-l-0 lg:first:pl-0">
              <dt className="order-2 mt-3 text-[10px] tracking-[0.3em] text-ivory/55 uppercase">{s.label}</dt>
              <dd className="font-cherie text-4xl sm:text-5xl md:text-6xl">
                <StatCounter value={s.value} suffix={s.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
