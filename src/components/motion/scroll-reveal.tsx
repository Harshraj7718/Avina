"use client"

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Wraps server-rendered content and adds GSAP scroll effects via data attributes:
 * - [data-reveal]          fade-up on enter
 * - [data-reveal-stagger]  children fade-up in sequence
 * - [data-clip]            image unveils with a clip-path wipe
 * - [data-gallery-img] / [data-parallax]  scrubbed vertical parallax
 * - [data-wordmark] > span letters rise
 * All effects are skipped for prefers-reduced-motion.
 */
export function ScrollReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          })
        })

        gsap.utils.toArray<HTMLElement>("[data-reveal-stagger]").forEach((group) => {
          gsap.from(group.children, {
            y: 28,
            autoAlpha: 0,
            duration: 0.9,
            ease: "power3.out",
            stagger: 0.08,
            scrollTrigger: { trigger: group, start: "top 90%", once: true },
          })
        })

        gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
          gsap.fromTo(
            el,
            { clipPath: "inset(12% 8% 12% 8%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.6,
              ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            }
          )
        })

        gsap.utils.toArray<HTMLElement>("[data-gallery-img], [data-parallax]").forEach((img) => {
          const amount = Number(img.dataset.parallax ?? 6)
          gsap.fromTo(
            img,
            { yPercent: -amount },
            {
              yPercent: amount,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            }
          )
        })

        gsap.utils.toArray<HTMLElement>("[data-wordmark]").forEach((wm) => {
          gsap.from(wm.children, {
            yPercent: 110,
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.06,
            scrollTrigger: { trigger: wm, start: "top 95%", once: true },
          })
        })
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
