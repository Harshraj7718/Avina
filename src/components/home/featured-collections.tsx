import Image from "next/image"
import Link from "next/link"

import { featuredCollections, sectionCopy } from "@/data/home"
import { SectionHeading } from "./section-heading"

/**
 * Two portrait campaign images side by side, each with the collection name on
 * the left and an underlined "Discover and shop" call to action on the right.
 */
export function FeaturedCollections() {
  return (
    <section aria-labelledby="fc-title" className="bg-white py-24 md:py-32">
      <SectionHeading
        eyebrow={sectionCopy.collections.eyebrow}
        title={<span id="fc-title">{sectionCopy.collections.title}</span>}
        text={sectionCopy.collections.text}
        className="mb-14 px-6 md:mb-20"
      />

      <div className="mx-auto grid max-w-[1500px] gap-16 px-4 md:grid-cols-2 md:gap-x-[8vw] md:px-10 lg:gap-x-[12vw]">
        {featuredCollections.map((c, i) => (
          <article key={c.href} data-reveal className={i === 1 ? "md:mt-24" : undefined}>
            <Link href={c.href} className="group block" aria-label={`${c.name} — discover and shop`}>
              <div data-clip className="relative aspect-[4/5] overflow-hidden bg-[#efede9]">
                <Image
                  src={`${c.image}?auto=format&fit=crop&w=1200&h=1500&q=80`}
                  alt={c.alt}
                  fill
                  sizes="(min-width:768px) 40vw, 100vw"
                  className="object-cover transition-transform duration-[1800ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]"
                />
              </div>
            </Link>

            <div className="mt-5 flex items-start justify-between gap-6">
              <div>
                <h3 className="font-soleil text-[1.8rem] leading-none text-navy md:text-[2.15rem]">
                  <Link href={c.href}>{c.name}</Link>
                </h3>
                <p className="mt-2 text-xs text-navy/60">{c.tagline}</p>
              </div>
              <Link
                href={c.href}
                className="group/cta relative mt-2 shrink-0 pb-2 text-[10px] font-normal tracking-[0.24em] text-navy uppercase md:text-[11px]"
              >
                Discover and shop
                <span className="absolute inset-x-0 bottom-0 h-px bg-navy/30" />
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-navy transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/cta:scale-x-100" />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
