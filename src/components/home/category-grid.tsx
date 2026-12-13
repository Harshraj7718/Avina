import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { categories, moreCategories, sectionCopy } from "@/data/home"
import { SectionHeading } from "./section-heading"

export function CategoryGrid() {
  return (
    <section id="categories" aria-labelledby="cat-title" className="scroll-mt-28 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-4 md:px-10">
        <SectionHeading
          eyebrow={sectionCopy.categories.eyebrow}
          title={<span id="cat-title">{sectionCopy.categories.title}</span>}
          text={sectionCopy.categories.text}
          className="mb-14 md:mb-20"
        />

        <ul data-reveal-stagger className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 md:gap-y-14">
          {categories.map((c) => (
            <li key={c.label}>
              <Link href={c.href} className="group block">
                <div className="relative aspect-square overflow-hidden bg-[#efede9]">
                  <Image
                    src={`${c.image}?auto=format&fit=crop&w=1000&q=80`}
                    alt={`${c.label} in 925 sterling silver`}
                    fill
                    sizes="(min-width:768px) 31vw, 48vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ivory/90 py-3 text-[10px] tracking-[0.26em] text-navy uppercase backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">
                    Shop now <ArrowRight className="size-3.5" strokeWidth={1.3} />
                  </span>
                </div>
                <div className="mt-5 flex flex-col items-center gap-1 text-center">
                  <h3 className="font-precieuse text-[17px] tracking-[0.06em] text-navy md:text-xl">{c.label}</h3>
                  <p className="text-xs text-navy/50">{c.count}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div data-reveal className="mt-16 flex flex-wrap items-center justify-center gap-3">
          <span className="mr-2 text-[10px] tracking-[0.3em] text-navy/50 uppercase">Also explore</span>
          {moreCategories.map((m) => (
            <Link
              key={m.href}
              href={m.href}
              className="rounded-full border border-navy/20 px-5 py-2 text-xs text-navy transition-colors duration-300 hover:border-navy hover:bg-navy hover:text-ivory"
            >
              {m.label}
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
