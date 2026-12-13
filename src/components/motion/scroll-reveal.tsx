"use client"

import { useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

/** Text reveal presets: headings move further and slower than body copy. */
const SPLIT = {
  heading: { yPercent: 115, duration: 1.15, stagger: 0.1, delay: 0 },
  text: { yPercent: 100, duration: 0.9, stagger: 0.06, delay: 0.2 },
  eyebrow: { yPercent: 100, duration: 0.8, stagger: 0, delay: 0 },
}

/**
 * Wraps server-rendered content and adds GSAP scroll effects via data attributes:
 * - [data-reveal]          fade-up on enter
 * - [data-reveal-stagger]  children fade-up in sequence
 * - [data-clip]            image unveils with a clip-path wipe
 * - [data-gallery-img] / [data-parallax]  scrubbed vertical parallax
 * - [data-wordmark] > span letters rise
 * - [data-split="heading" | "text" | "eyebrow"]  text revealed line by line,
 *   each line sliding up out of its own mask (GSAP SplitText; re-splits on
 *   resize and once web fonts load, so lines always match the layout)
 * - [data-rise]            a single line (e.g. a line holding the logo) rising
 *   out of its overflow-hidden parent
 * All effects are skipped for prefers-reduced-motion.
 */
export function ScrollReveal({ children, className }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-split]").forEach((el) => {
          const preset = SPLIT[(el.dataset.split as keyof typeof SPLIT) ?? "heading"] ?? SPLIT.heading
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: preset.yPercent,
                duration: preset.duration,
                delay: preset.delay,
                stagger: preset.stagger,
                ease: "expo.out",
                scrollTrigger: { trigger: el, start: "top 90%", once: true },
              }),
          })
        })

        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((el) => {
          gsap.from(el, {
            yPercent: 115,
            duration: 1.15,
            delay: 0.12,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          })
        })

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          // Blocks holding split text: the text animates itself; fade up only the rest (buttons, lists…)
          if (el.querySelector("[data-split], [data-rise]")) {
            const rest = Array.from(el.children).filter(
              (c) => !c.matches("[data-split], [data-rise]") && !c.querySelector("[data-split], [data-rise]"),
            )
            if (rest.length)
              gsap.from(rest, {
                y: 24,
                autoAlpha: 0,
                duration: 1,
                delay: 0.35,
                stagger: 0.08,
                ease: "power3.out",
                scrollTrigger: { trigger: el, start: "top 88%", once: true },
              })
            return
          }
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
