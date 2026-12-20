import type { Metadata } from "next"
import Image from "next/image"
import { Download, Eye } from "lucide-react"

import { SiteHeader } from "@/components/header/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { ScrollReveal } from "@/components/motion/scroll-reveal"

export const metadata: Metadata = {
  title: "Trade catalogues",
  description: "Download the AVINA 925 sterling silver earrings and rings trade catalogues (PDF).",
  robots: { index: false, follow: false },
}

/** The PDFs are fixed documents, so these counts describe what is printed in them. */
const earrings = { length: 12 }
const rings = { length: 16 }

const catalogues = [
  {
    title: "Earrings Collection",
    text: "CZ stud earrings in 925 sterling silver — hearts, florals, celestial and butterfly designs with screw-back fittings.",
    count: earrings.length,
    codes: `HSER001 – HSER${String(earrings.length).padStart(3, "0")}`,
    pdf: "/catalogue/avina-925-silver-earrings-catalogue.pdf",
    cover: "/catalogue/earrings-cover.jpg",
    size: "4.8 MB",
  },
  {
    title: "Rings Collection",
    text: "Statement, floral, botanical, celestial and royal-elegance CZ rings in 925 sterling silver.",
    count: rings.length,
    codes: `HSR001 – HSR${String(rings.length).padStart(3, "0")}`,
    pdf: "/catalogue/avina-925-silver-rings-catalogue.pdf",
    cover: "/catalogue/rings-cover.jpg",
    size: "6.5 MB",
  },
]

export default function CataloguePage() {
  return (
    <>
      <SiteHeader />
      <ScrollReveal>
        <main id="main" className="bg-ivory pt-44 pb-24 md:pt-52 md:pb-32">
          <div className="mx-auto max-w-[1200px] px-6 md:px-10">
            <div data-reveal className="mx-auto max-w-2xl text-center">
              <p data-split="eyebrow" className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">
                Trade catalogues
              </p>
              <h1 data-split="heading" className="mt-5 font-display text-4xl font-light text-navy md:text-6xl">
                The AVINA 925 catalogue
              </h1>
              <p data-split="text" className="mt-6 text-[15px] leading-relaxed text-navy/65">
                Browse or download our latest design catalogues with every SKU. Note the codes of the designs you like
                and send them in an enquiry — our trade desk replies with trade prices and lead times.
              </p>
            </div>

            <ul data-reveal-stagger className="mt-16 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-14">
              {catalogues.map((c) => (
                <li key={c.pdf} className="flex flex-col bg-white p-6 md:p-8">
                  <a href={c.pdf} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.title} PDF`} className="group relative block aspect-[3/4] overflow-hidden bg-[#f3e6e1]">
                    <Image
                      src={c.cover}
                      alt={`${c.title} catalogue cover`}
                      fill
                      sizes="(min-width:768px) 540px, 90vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.03]"
                    />
                  </a>
                  <p className="mt-7 text-[10px] tracking-[0.28em] text-navy/50 uppercase">
                    {c.count} designs · In stock · {c.codes}
                  </p>
                  <h2 className="mt-2 font-display text-3xl font-light text-navy">{c.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{c.text}</p>
                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={c.pdf}
                      download
                      className="inline-flex h-[52px] flex-1 items-center justify-center gap-3 bg-navy px-6 text-[11px] tracking-[0.22em] whitespace-nowrap text-ivory uppercase transition-colors hover:bg-navy-deep"
                    >
                      <Download className="size-4" strokeWidth={1.3} /> Download PDF · {c.size}
                    </a>
                    <a
                      href={c.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-[52px] items-center justify-center gap-3 border border-navy/25 px-6 text-[11px] tracking-[0.22em] text-navy uppercase transition-colors hover:border-navy"
                    >
                      <Eye className="size-4" strokeWidth={1.3} /> View
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </main>
      </ScrollReveal>
      <SiteFooter showTrust={false} />
    </>
  )
}
