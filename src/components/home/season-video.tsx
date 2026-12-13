"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Pause, Play } from "lucide-react"

import { seasonVideo } from "@/data/home"

/**
 * "What's New in 2026" — a muted, looping campaign film with a white card
 * overlapping its right edge. The film only plays while on screen and starts
 * paused for visitors who prefer reduced motion.
 */
export function SeasonVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  // Nothing is downloaded until the section is about a screen away
  const [near, setNear] = useState(false)
  const userPaused = useRef(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) userPaused.current = true

    const nearIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          nearIo.disconnect()
        }
      },
      { rootMargin: "100% 0px" },
    )
    nearIo.observe(video)

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !userPaused.current) {
          video.play().catch(() => {})
        } else if (!entry.isIntersecting) {
          video.pause()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(video)
    return () => {
      io.disconnect()
      nearIo.disconnect()
    }
  }, [])

  function toggle() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      userPaused.current = false
      video.play().catch(() => {})
    } else {
      userPaused.current = true
      video.pause()
    }
  }

  return (
    <section aria-labelledby="season-title" className="relative bg-white pb-20 md:pb-28">
      <div className="relative lg:grid lg:grid-cols-12 lg:items-center">
        <div data-clip className="relative aspect-[4/5] overflow-hidden bg-navy sm:aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:h-[82vh] lg:max-h-[820px] lg:min-h-[560px]">
          <video
            ref={videoRef}
            className="absolute inset-0 size-full object-cover object-[50%_16%]"
            src={near ? seasonVideo.src : undefined}
            poster={near ? seasonVideo.poster : undefined}
            muted
            loop
            playsInline
            preload={near ? "auto" : "none"}
            aria-label={seasonVideo.alt}
            onLoadedData={(e) => {
              // Source arrived while already on screen: start playing now
              const r = e.currentTarget.getBoundingClientRect()
              if (!userPaused.current && r.top < window.innerHeight && r.bottom > 0) e.currentTarget.play().catch(() => {})
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/30 via-transparent to-transparent" />

          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute top-4 right-4 inline-flex h-11 items-center gap-2.5 bg-white px-4 text-[11px] font-normal tracking-[0.22em] text-navy uppercase transition-colors duration-300 hover:bg-ivory lg:top-auto lg:right-auto lg:bottom-8 lg:left-8"
          >
            {playing ? <Pause className="size-3.5 fill-current" strokeWidth={0} aria-hidden /> : <Play className="size-3.5 fill-current" strokeWidth={0} aria-hidden />}
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        {/* Card — overlaps the film on desktop, sits under it on mobile */}
        <div className="relative z-10 mx-4 -mt-20 sm:mx-10 lg:col-span-4 lg:mx-0 lg:mt-0">
          <div
            data-reveal
            className="bg-white px-8 py-12 text-center shadow-[0_30px_60px_-30px_rgba(10,20,40,0.35)] md:px-12 md:py-16 lg:-ml-[30%] lg:px-10 lg:w-[118%] lg:max-w-[520px] lg:shadow-none"
          >
            <p className="font-blush text-[3.2rem] leading-[0.9] text-navy/55 md:text-[3.8rem]">{seasonVideo.eyebrow}</p>
            <h2 id="season-title" data-split="heading" className="mt-2 font-display text-[2.4rem] leading-[1.05] font-light text-navy md:text-[2.7rem] lg:whitespace-nowrap">
              {seasonVideo.title}
            </h2>
            <p className="mt-5 text-[12px] font-normal tracking-[0.2em] text-navy/80 uppercase">{seasonVideo.subtitle}</p>
            <p className="mx-auto mt-5 max-w-xs text-sm leading-relaxed text-navy/60">{seasonVideo.text}</p>
            <Link
              href={seasonVideo.href}
              className="group/b relative mt-9 inline-flex h-[52px] items-center justify-center overflow-hidden bg-navy px-10 text-[11px] font-normal tracking-[0.24em] text-ivory uppercase"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
              <span className="relative">Discover now</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
