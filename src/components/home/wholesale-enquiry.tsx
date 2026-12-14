"use client"

import { ArrowRight, ClipboardList } from "lucide-react"

import { useEnquiry } from "@/components/enquiry/enquiry-provider"
import { WhatsAppIcon } from "@/components/footer/social-icons"
import { siteConfig } from "@/config/site"
import { enquirySteps, wholesaleTerms } from "@/data/home"

/**
 * Explains the B2B flow: AVINA DIRECT never takes orders online — retailers
 * send an enquiry, receive a quotation and confirm offline.
 */
export function WholesaleEnquiry() {
  const { open, count } = useEnquiry()

  return (
    <section id="how-it-works" aria-labelledby="wholesale-title" className="scroll-mt-28 bg-sand/60 py-24 md:py-32">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <p data-split="eyebrow" className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">
              Wholesale only · No online orders
            </p>
            <h2 id="wholesale-title" data-split="heading" className="mt-5 font-display text-4xl leading-[1.05] font-light text-navy md:text-[3.4rem]">
              Enquire. Get a quotation. <em>We manufacture.</em>
            </h2>
            <p data-split="text" className="mt-6 max-w-md text-[15px] leading-relaxed text-navy/65">
              AVINA DIRECT is a trade platform, not a shop. Shortlist designs, send one enquiry for your whole assortment
              and our trade desk comes back with prices, stock and timelines — straight from the manufacturing unit.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={open}
                className="group/b relative inline-flex h-[52px] items-center justify-center gap-3 overflow-hidden whitespace-nowrap bg-navy px-8 text-[11px] tracking-[0.24em] text-ivory uppercase"
              >
                <span className="absolute inset-0 origin-bottom scale-y-0 bg-navy-deep transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/b:scale-y-100" />
                <span className="relative flex items-center gap-3">
                  <ClipboardList className="size-4" strokeWidth={1.3} />
                  {count ? `Send enquiry (${count})` : "Start an enquiry"}
                  <ArrowRight className="size-4" strokeWidth={1.3} />
                </span>
              </button>
              <a
                href={siteConfig.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[52px] items-center justify-center gap-3 whitespace-nowrap border border-navy/30 px-8 text-[11px] tracking-[0.22em] text-navy uppercase transition-colors hover:border-navy"
              >
                <WhatsAppIcon className="size-4" /> WhatsApp trade desk
              </a>
            </div>
          </div>

          <ol data-reveal-stagger className="grid gap-px bg-navy/10 sm:grid-cols-2 lg:col-span-7">
            {enquirySteps.map((s) => (
              <li key={s.step} className="flex flex-col bg-ivory p-8 md:p-10">
                <span className="font-cherie text-2xl text-navy/35">{s.step}</span>
                <h3 className="mt-6 font-eclat text-[1.5rem] text-navy">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-navy/65">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <dl data-reveal-stagger className="mt-16 grid grid-cols-2 border-t border-navy/15 lg:grid-cols-4">
          {wholesaleTerms.map((t) => (
            <div key={t.label} className="flex flex-col border-b border-navy/15 py-8 pr-6 lg:border-b-0 lg:border-l lg:pl-10 lg:first:border-l-0 lg:first:pl-0">
              <dt className="order-2 mt-2 text-[10px] tracking-[0.28em] text-navy/55 uppercase">{t.label}</dt>
              <dd className="font-cherie text-3xl text-navy md:text-4xl">{t.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
