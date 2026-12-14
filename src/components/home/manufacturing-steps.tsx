"use client"

import { useRef } from "react"
import Image from "next/image"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

import { manufacturingSteps, productImage } from "@/data/home"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Desktop: pinned horizontal scroll through the production stages (GSAP ScrollTrigger).
 * Mobile / reduced motion: a native swipeable row with scroll-snap.
 */
export function ManufacturingSteps() {
  const section = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!
        const distance = () => el.scrollWidth - window.innerWidth
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        })
        gsap.utils.toArray<HTMLElement>("[data-step-img]").forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.18 },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img,
                containerAnimation: tween,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            }
          )
        })
      })
      return () => mm.revert()
    },
    { scope: section }
  )

  return (
    <div ref={section} className="relative overflow-hidden lg:flex lg:h-screen lg:items-center">
      <div
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] md:gap-6 md:px-10 lg:snap-none lg:overflow-visible lg:pr-[10vw] lg:pb-0 lg:pl-[38vw] [&::-webkit-scrollbar]:hidden"
      >
        {manufacturingSteps.map((s) => (
          <article key={s.step} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26vw]">
            <div className="relative aspect-[4/5] overflow-hidden bg-navy-deep">
              <div data-step-img className="absolute inset-0">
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
            <h3 className="mt-6 font-eclat text-[1.7rem] text-ivory">{s.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-ivory/60">{s.text}</p>
          </article>
        ))}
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
