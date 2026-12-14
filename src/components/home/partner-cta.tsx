import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { partnerImage, partnerSteps } from "@/data/home"

export function PartnerCta() {
  return (
    <section id="partner" aria-labelledby="partner-title" className="scroll-mt-20 relative overflow-hidden bg-navy text-ivory">
      <div className="absolute inset-0">
        <div data-parallax="8" className="absolute -inset-y-[10%] inset-x-0">
          <Image
            src={`${partnerImage.src}?auto=format&fit=crop&w=2400&q=80`}
            alt={partnerImage.alt}
            fill
            sizes="100vw"
            className="object-cover object-[50%_40%]"
          />
        </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/60 to-navy/20" />

      <div className="relative mx-auto flex min-h-[720px] max-w-[1500px] flex-col justify-center px-6 py-24 md:px-10">
        <div data-reveal className="max-w-2xl">
          <p data-split="eyebrow" className="text-[10px] tracking-[0.4em] text-ivory/70 uppercase">For jewellery retailers across India</p>
          <h2 id="partner-title" data-split="heading" className="mt-6 font-noir text-[2.7rem] leading-[1.05] font-normal md:text-[4.6rem]">
            Source Smarter.
            <br />
            <em>Grow Your Margins.</em>
          </h2>
          <p data-split="text" className="mt-7 max-w-lg text-[15px] leading-relaxed text-ivory/75">
            Join AVINA DIRECT to unlock manufacturer pricing, the full design library and a dedicated trade desk for
            quotations and easy reorders.
          </p>
          <Link
            href="/access"
            className="group/b relative mt-10 inline-flex h-14 items-center gap-3 overflow-hidden bg-ivory px-10 text-[11px] font-normal tracking-[0.24em] text-navy uppercase"
          >
            <span className="absolute inset-0 origin-bottom scale-y-0 bg-sand transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
            <span className="relative">Register as a Retail Partner</span>
            <ArrowRight className="relative size-4 transition-transform duration-500 group-hover/b:translate-x-1" strokeWidth={1.3} />
          </Link>
        </div>

        <ol data-reveal-stagger className="mt-20 grid max-w-3xl gap-px bg-ivory/15 sm:grid-cols-3">
          {partnerSteps.map((s, i) => (
            <li key={s.title} className="bg-navy/55 p-6 backdrop-blur-md">
              <span className="font-display text-sm text-ivory/50 italic">Step 0{i + 1}</span>
              <p className="mt-2 font-eclat text-[1.45rem]">{s.title}</p>
              <p className="mt-1 text-xs leading-relaxed text-ivory/65">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
