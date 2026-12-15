import Link from "next/link"
import { ArrowRight } from "lucide-react"

/** A gold marker stroke behind the words that matter. */
const marker =
  "box-decoration-clone bg-[linear-gradient(transparent_60%,rgba(198,161,91,0.42)_60%,rgba(198,161,91,0.42)_94%,transparent_94%)] px-1"

const struck = "line-through decoration-[#a8382f] decoration-[1.5px]"

/** The factory-direct promise, straight under the hero. */
export function FactoryPromise() {
  return (
    <section aria-labelledby="promise-title" className="border-b border-navy/10 bg-sand/60 py-20 text-center text-navy md:py-28">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center px-6 md:px-10">
        <p data-reveal className="bg-navy px-5 py-2.5 font-radiant text-[10px] leading-relaxed tracking-[0.3em] text-ivory uppercase md:text-[12px]">
          Made for retailers and showrooms
        </p>

        <h2 id="promise-title" data-reveal className="mt-9 font-velora text-[2.2rem] leading-[1.2] uppercase sm:leading-[1.3] md:text-[3.6rem]">
          Straight from <span className="block py-1 font-blush text-[1.7em] leading-none text-[#8a6a2f] normal-case sm:inline sm:px-1 sm:py-0 sm:text-[1.45em] sm:leading-[0.7]">factory</span>{" "}
          to your
          retail counter
        </h2>

        <p data-reveal className="mt-7 font-cherie text-lg leading-relaxed tracking-[0.08em] uppercase md:text-2xl">
          No <span className={struck}>middlemen</span>, <span className={struck}>brokers</span>,{" "}
          <span className={struck}>wholesalers</span>.
        </p>

        <p data-reveal className="mt-8 font-display text-[2.1rem] leading-[1.15] italic md:text-[3.2rem]">
          <span className={marker}>Buy at factory prices.</span>
        </p>

        <span aria-hidden className="mt-10 block h-px w-16 bg-navy/30" />

        <p data-reveal className="mt-8 max-w-3xl font-eclat text-[1.3rem] leading-[1.7] md:text-[1.7rem]">
          Made for retailers who need <span className={marker}>range and variety</span> without spending heavy and risking{" "}
          <span className="font-vanity whitespace-nowrap text-[#a8382f] uppercase">dead stock</span> or{" "}
          <span className="font-vanity whitespace-nowrap text-[#a8382f] uppercase">non movers</span>.
        </p>

        <Link
          data-reveal
          href="/products"
          className="mt-11 inline-flex h-14 items-center gap-3 rounded-full bg-navy px-10 text-[11px] tracking-[0.24em] text-ivory uppercase transition-colors duration-500 hover:bg-navy-deep"
        >
          Browse catalog <ArrowRight className="size-4" strokeWidth={1.3} />
        </Link>
      </div>
    </section>
  )
}
