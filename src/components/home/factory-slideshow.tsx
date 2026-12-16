"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

import { factorySlides } from "@/data/home"
import { cn } from "@/lib/utils"

const DURATION = 3500

/**
 * One still from each factory video, crossfading. Runs only while on screen,
 * holds on hover or keyboard focus, and doesn't auto-advance for reduced motion.
 */
export function FactorySlideshow() {
  const root = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(0)
  const [seen, setSeen] = useState<number[]>([0])
  const [visible, setVisible] = useState(false)
  const [held, setHeld] = useState(false)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  // Keep the current and the next photo loaded, nothing more up front
  useEffect(() => {
    if (!visible) return
    const next = (index + 1) % factorySlides.length
    // eslint-disable-next-line react-hooks/set-state-in-effect -- preload the upcoming slide
    setSeen((s) => (s.includes(index) && s.includes(next) ? s : [...new Set([...s, index, next])]))
  }, [index, visible])

  useEffect(() => {
    if (!visible || held || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % factorySlides.length), DURATION)
    return () => clearTimeout(t)
  }, [index, visible, held])

  return (
    <div
      ref={root}
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos from our factory"
      className="relative"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="relative aspect-[5/4] overflow-hidden">
      {factorySlides.map((s, i) =>
        seen.includes(i) ? (
          <Image
            key={s.image}
            src={s.image}
            alt={i === index ? s.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="(min-width:1024px) 45vw, 100vw"
            className={cn("object-cover transition-opacity duration-1000", i === index ? "opacity-100" : "opacity-0")}
          />
        ) : null,
      )}
      </div>
      <div className="flex items-center justify-between gap-3 pt-2 text-ivory sm:absolute sm:inset-x-0 sm:bottom-0 sm:items-end sm:bg-gradient-to-t sm:from-black/60 sm:to-transparent sm:px-4 sm:pt-10 sm:pb-3">
        <p className="text-[10px] tracking-[0.24em] uppercase">{factorySlides[index].label}</p>
        <div className="flex gap-1">
          {factorySlides.map((s, i) => (
            <button
              key={s.image}
              type="button"
              aria-label={`Photo ${i + 1}: ${s.label}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className="py-2"
            >
              <span className={cn("block h-px w-3 transition-colors md:w-4", i === index ? "bg-ivory" : "bg-ivory/35")} />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
