import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { categories, productImage, sectionCopy } from "@/data/home"
import { SectionHeading } from "./section-heading"

export function CategoryGrid({ counts }: { counts: { Earrings: number; Rings: number } }) {
  return (
    <section id="categories" aria-labelledby="cat-title" className="scroll-mt-28 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-4 md:px-10">
        <SectionHeading
          eyebrow={sectionCopy.categories.eyebrow}
          title={<span id="cat-title">{sectionCopy.categories.title}</span>}
          text={sectionCopy.categories.text}
          className="mb-14 md:mb-20"
        />

        <ul data-reveal-stagger className="mx-auto grid max-w-4xl grid-cols-2 gap-x-3 gap-y-10 md:gap-x-8 md:gap-y-14">
          {categories.map((c) => (
            <li key={c.label}>
              <Link href={c.href} className="group block">
                <div className="relative aspect-square overflow-hidden bg-[#efede9]">
                  <Image
                    src={productImage(c.image, 1000)}
                    alt={`AVINA 925 sterling silver ${c.label.toLowerCase()}`}
                    fill
                    sizes="(min-width:1024px) 440px, 48vw"
                    className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-x-0 bottom-0 flex translate-y-full items-center justify-center gap-2 bg-ivory/90 py-3 text-[10px] tracking-[0.26em] text-navy uppercase backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:translate-y-0">
                    View designs <ArrowRight className="size-3.5" strokeWidth={1.3} />
                  </span>
                </div>
                <div className="mt-5 flex flex-col items-center gap-1 text-center">
                  <h3 className="font-precieuse text-[17px] tracking-[0.06em] text-navy md:text-xl">{c.label}</h3>
                  <p className="text-xs text-navy/50">{counts[c.label]} designs</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
