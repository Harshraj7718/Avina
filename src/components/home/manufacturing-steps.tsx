"use client"

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

import { AvinaLogo } from "@/components/brand/avina-logo"
import { manufacturingSteps, productImage } from "@/data/home"

gsap.registerPlugin(ScrollTrigger, useGSAP)
// Phones: don't re-measure the pin every time the address bar shows or hides
ScrollTrigger.config({ ignoreMobileResize: true })

/**
 * Pinned horizontal scroll through the production stages (GSAP ScrollTrigger) on every screen size:
 * scrolling down moves the row sideways. Reduced motion: a native swipeable row with scroll-snap.
 */
export function ManufacturingSteps() {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth + (window.innerWidth < 1024 ? 24 : 0)
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            anticipatePin: 1,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
      })
      return () => mm.revert()
    },
    { scope: section }
  )

  return (
    <div
      ref={section}
      className="relative overflow-hidden motion-safe:flex motion-safe:h-svh motion-safe:flex-col motion-safe:justify-center motion-safe:gap-8 lg:flex-row lg:items-center lg:gap-0 motion-safe:lg:justify-start"
    >
      {/* Intro — stacked above the row on phones and tablets */}
      <div className="px-6 md:px-10 lg:hidden">
        <p className="text-[10px] tracking-[0.38em] text-ivory/55 uppercase">Inside our facility</p>
        <p className="mt-3 font-display text-4xl leading-[1.05] font-light text-ivory">
          Six stages. <em>One standard.</em>
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">
          Casting to dispatch — keep scrolling to follow a piece from metal to your counter.
        </p>
      </div>

      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] motion-safe:snap-none motion-safe:overflow-visible motion-safe:pr-[10vw] motion-safe:pb-0 md:gap-6 md:px-10 lg:pr-[10vw] lg:pl-[38vw] [&::-webkit-scrollbar]:hidden"
      >
        {manufacturingSteps.map((s) => (
          <article key={s.step} className="w-[min(72vw,calc((100svh_-_24rem)*0.8))] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-deep">
              <div className="absolute inset-0">
                <Image
                  src={productImage(s.image, 1000)}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1024px) 30vw, 78vw"
                  className="object-cover grayscale contrast-[1.05]"
                />
              </div>
              <span className="absolute top-5 left-5 font-cherie text-5xl text-ivory/90">{s.step}</span>
            </div>
            <h3 className="mt-5 font-eclat text-[1.6rem] text-ivory md:mt-6 md:text-[1.7rem]">{s.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">{s.text}</p>
          </article>
        ))}

        {/* Closing frame — the AVINA wordmark ends the row */}
        <article
          aria-label="AVINA Direct — 925 Silver"
          className="w-[min(72vw,calc((100svh_-_24rem)*0.8))] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]"
        >
          <div className="relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden border border-ivory/25 bg-navy-deep px-[12%] text-center text-ivory">
            <div className="pointer-events-none absolute inset-3 border border-ivory/10" aria-hidden />
            <AvinaLogo className="w-full" title="AVINA" />
            <p className="mt-6 font-radiant text-[9px] tracking-[0.5em] text-ivory/70 md:text-[10px]">DIRECT · 925 SILVER</p>
            <span className="mt-8 block h-px w-10 bg-ivory/30" aria-hidden />
            <p className="mt-6 font-blush text-3xl leading-none text-ivory/80 md:text-4xl">Crafted for retail</p>
          </div>
          <h3 className="mt-5 font-eclat text-[1.6rem] text-ivory md:mt-6 md:text-[1.7rem]">From our bench to your counter</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">Six stages, one standard — and one maker behind every piece.</p>
        </article>
      </div>

      {/* Fixed intro panel inside the pinned area (desktop) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[34vw] flex-col justify-center bg-gradient-to-r from-navy from-80% to-navy/0 pr-16 pl-10 lg:flex xl:pl-16">
        <p className="text-[10px] tracking-[0.38em] text-ivory/55 uppercase">Inside our facility</p>
        <p data-split="heading" className="mt-5 font-display text-4xl leading-[1.05] font-light text-ivory xl:text-5xl">
          Six stages. <em>One standard.</em>
        </p>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
          Casting, finishing, polishing, plating and quality control — scroll to follow a piece from metal to dispatch.
        </p>
      </div>
    </div>
  )
}
