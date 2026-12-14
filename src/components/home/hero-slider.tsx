"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import { ChevronDown } from "lucide-react"

import { heroCopy, heroSlides } from "@/data/home"
import { cn } from "@/lib/utils"
import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { DemoCredit } from "@/components/footer/demo-credit"

const DURATION = 7000
const ease = [0.22, 1, 0.36, 1] as const

/** Black-and-white campaign slideshow: crossfade + slow zoom, with a fixed headline and CTAs. */
export function HeroSlider() {
  const { account, count, open: openEnquiry } = useEnquiry()
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const slide = heroSlides[index]

  const go = useCallback((i: number) => setIndex((i + heroSlides.length) % heroSlides.length), [])

  useEffect(() => {
    if (paused) return
    const t = setTimeout(() => go(index + 1), DURATION)
    return () => clearTimeout(t)
  }, [index, paused, go])

  return (
    <section
      aria-roledescription="carousel"
      aria-label="AVINA campaign"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-black text-ivory"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 1.4 } }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: DURATION / 1000 + 1.5, ease: "linear" }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              preload={index === 0}
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="100vw"
              className={cn("object-cover", slide.position)}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-black/35 to-black/80 md:via-black/20" />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col items-center justify-end px-6 pb-36 text-center md:pb-40">
        <div className="relative mb-6 h-4 w-full overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={index}
              initial={{ y: 14, opacity: 0 }}
              animate={{ y: 0, opacity: 0.85 }}
              exit={{ y: -14, opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0 text-[10px] tracking-[0.42em] uppercase md:text-[11px]"
            >
              {slide.eyebrow}
            </motion.p>
          </AnimatePresence>
        </div>
        <h1 className="hero-rise max-w-6xl font-velora text-[2.3rem] leading-[1.06] tracking-[0.02em] uppercase md:text-[3.3rem] xl:text-[3.8rem]">
          {heroCopy.title}
        </h1>
        <p className="hero-rise mt-6 max-w-xl text-sm leading-relaxed text-ivory/85 [animation-delay:120ms] md:text-base">{heroCopy.text}</p>
        <div className="hero-rise mt-10 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
          <Link
            href={heroCopy.primary.href}
            className="group/b relative inline-flex h-[56px] min-w-[220px] items-center justify-center overflow-hidden rounded-full bg-ivory px-9 text-[11px] font-normal tracking-[0.24em] text-navy uppercase"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-sand transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
            <span className="relative">{heroCopy.primary.label}</span>
          </Link>
          {account ? (
            <button
              type="button"
              onClick={openEnquiry}
              className="inline-flex h-[56px] min-w-[220px] items-center justify-center rounded-full border border-ivory/80 px-9 text-[11px] font-normal tracking-[0.24em] uppercase backdrop-blur-[2px] transition-colors duration-500 hover:bg-ivory hover:text-navy"
            >
              My enquiry{count ? ` (${count})` : ""}
            </button>
          ) : (
            <Link
              href="/access"
              className="inline-flex h-[56px] min-w-[220px] items-center justify-center rounded-full border border-ivory/80 px-9 text-[11px] font-normal tracking-[0.24em] uppercase backdrop-blur-[2px] transition-colors duration-500 hover:bg-ivory hover:text-navy"
            >
              Buyer Login
            </Link>
          )}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-14 z-10 mx-auto flex max-w-[1600px] items-end justify-between px-6 md:px-10">
        <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
          {heroSlides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Slide ${i + 1}: ${s.eyebrow}`}
              onClick={() => go(i)}
              className="group py-3"
            >
              <span className="relative block h-px w-8 overflow-hidden bg-ivory/30 md:w-14">
                {i === index && (
                  <motion.span
                    key={`${index}-${paused}`}
                    className="absolute inset-y-0 left-0 bg-ivory"
                    initial={{ width: "0%" }}
                    animate={{ width: paused ? "0%" : "100%" }}
                    transition={{ duration: paused ? 0 : DURATION / 1000, ease: "linear" }}
                  />
                )}
                {i < index && <span className="absolute inset-0 bg-ivory/70" />}
              </span>
            </button>
          ))}
          <span className="ml-2 font-cherie text-sm tabular-nums opacity-80">
            0{index + 1} / 0{heroSlides.length}
          </span>
        </div>
        <a href="#categories" aria-label="Scroll to categories" className="hidden flex-col items-center gap-2 md:flex">
          <ChevronDown className="size-5 animate-bounce" strokeWidth={1.2} />
        </a>
        <span className="hidden text-[10px] tracking-[0.32em] uppercase opacity-70 md:block">Manufacturer Direct</span>
      </div>

      <DemoCredit variant="hero" className="absolute inset-x-0 bottom-0 z-20" />
    </section>
  )
}
