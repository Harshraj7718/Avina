import Link from "next/link"
import { advantages } from "@/data/home"

export function WhyAvina() {
  return (
    <section id="why-avina" aria-labelledby="why-title" className="scroll-mt-20 bg-ivory py-24 md:py-36">
      <div className="mx-auto grid max-w-[1400px] gap-16 px-6 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div data-reveal className="lg:sticky lg:top-40">
            <p data-split="eyebrow" className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">Why AVINA Direct</p>
            <h2 id="why-title" data-split="heading" className="mt-5 font-display text-4xl leading-[1.05] font-light text-navy md:text-[3.6rem]">
              The manufacturer&apos;s advantage, <em>on your counter.</em>
            </h2>
            <p data-split="text" className="mt-6 max-w-md text-[15px] leading-relaxed text-navy/65">
              AVINA DIRECT connects jewellery retailers straight to our workshop — so you source better, stock smarter and
              reorder without friction.
            </p>
            <Link
              href="#why-avina"
              className="mt-10 inline-flex h-12 items-center border border-navy px-8 text-[11px] tracking-[0.24em] text-navy uppercase transition-colors duration-500 hover:bg-navy hover:text-ivory"
            >
              Why retailers choose us
            </Link>
          </div>
        </div>

        <ol data-reveal-stagger className="grid border-t border-navy/15 sm:grid-cols-2 lg:col-span-7">
          {advantages.map((a, i) => (
            <li
              key={a.title}
              className="group border-b border-navy/15 py-10 sm:px-8 sm:odd:border-r sm:odd:pl-0 sm:even:pr-0"
            >
              <span className="font-cherie text-lg text-navy/40">0{i + 1}</span>
              <h3 className="mt-4 font-eclat text-[1.6rem] leading-tight text-navy">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/60">{a.text}</p>
              <span className="mt-6 block h-px w-8 bg-navy/40 transition-all duration-700 group-hover:w-20 group-hover:bg-navy" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
