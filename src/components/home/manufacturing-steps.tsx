"use client"

import { useRef } from "react"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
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
        <p className="text-[10px] tracking-[0.38em] text-ivory/55 uppercase">Our manufacturing process</p>
        <p className="mt-3 font-display text-4xl leading-[1.05] font-light text-ivory">
          Ten stages. <em>One standard.</em>
        </p>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">
          From concept to dispatch — keep scrolling to follow a design all the way to your counter.
        </p>
      </div>

      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] motion-safe:snap-none motion-safe:overflow-visible motion-safe:pr-[10vw] motion-safe:pb-0 md:gap-6 md:px-10 lg:pr-[10vw] lg:pl-[38vw] [&::-webkit-scrollbar]:hidden"
      >
        {manufacturingSteps.map((s) => (
          <article key={s.step} className="w-[min(72vw,calc(100svh_-_26rem))] shrink-0 snap-start sm:w-[42vw] lg:w-[24vw] xl:w-[21vw]">
            <div className="relative aspect-square bg-navy-deep">
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={productImage(s.image, 1000)}
                  alt={s.alt}
                  fill
                  sizes="(min-width:1280px) 21vw, (min-width:1024px) 24vw, 72vw"
                  className={s.color ? "object-cover" : "object-cover grayscale contrast-[1.05]"}
                />
              </div>
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-navy-deep/75 to-transparent" />
              <span className="absolute top-4 left-4 font-cherie text-4xl text-ivory md:text-5xl">{s.step}</span>
              <span aria-hidden className="absolute -right-4 -bottom-4 z-10 grid size-8 place-items-center rounded-full border border-ivory/60 bg-navy text-ivory md:-right-[1.15rem]">
                <ArrowRight className="size-4" strokeWidth={1.4} />
              </span>
            </div>
            <h3 className="mt-5 font-eclat text-[1.6rem] text-ivory md:mt-6 md:text-[1.7rem]">{s.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">{s.text}</p>
          </article>
        ))}

        {/* Closing frame — the AVINA wordmark ends the row */}
        <article
          aria-label="AVINA Direct — 925 Silver"
          className="w-[min(72vw,calc(100svh_-_26rem))] shrink-0 snap-start sm:w-[42vw] lg:w-[24vw] xl:w-[21vw]"
        >
          <div className="relative flex aspect-square flex-col items-center justify-center overflow-hidden border border-ivory/25 bg-navy-deep px-[12%] text-center text-ivory">
            <div className="pointer-events-none absolute inset-3 border border-ivory/10" aria-hidden />
            <AvinaLogo className="w-full" />
            <span className="mt-5 block h-px w-10 bg-ivory/30" aria-hidden />
            <p className="mt-4 font-blush text-3xl leading-none text-ivory/80">Crafted for retail</p>
          </div>
          <h3 className="mt-5 font-eclat text-[1.6rem] text-ivory md:mt-6 md:text-[1.7rem]">From our bench to your counter</h3>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">Ten stages, one standard — and one maker behind every piece.</p>
        </article>
      </div>

      {/* Fixed intro panel inside the pinned area (desktop) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[34vw] flex-col justify-center bg-gradient-to-r from-navy from-80% to-navy/0 pr-16 pl-10 lg:flex xl:pl-16">
        <p className="text-[10px] tracking-[0.38em] text-ivory/55 uppercase">Our manufacturing process</p>
        <p data-split="heading" className="mt-5 font-display text-4xl leading-[1.05] font-light text-ivory xl:text-5xl">
          Ten stages. <em>One standard.</em>
        </p>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
          From concept to dispatch — sketch, CAD, mould, wax, setting, casting, filing, polishing, rhodium and quality check.
        </p>
      </div>
    </div>
  )
}
