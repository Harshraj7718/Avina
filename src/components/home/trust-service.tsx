import Link from "next/link"
import { BadgeCheck, Factory, FileCheck2, RefreshCw, ShieldCheck, Truck } from "lucide-react"

import { siteConfig } from "@/config/site"
import { SectionHeading } from "./section-heading"

const items = [
  {
    icon: FileCheck2,
    title: "GST Registered Business",
    text: `Proper GST invoicing on every order. GSTIN ${siteConfig.gstin}.`,
    href: "/#why-avina",
  },
  {
    icon: BadgeCheck,
    title: "925 Silver Specifications",
    text: "92.5% pure sterling silver, purity-stamped, with weight and finish listed for every design.",
    href: "/#manufacturing",
  },
  {
    icon: ShieldCheck,
    title: "Quality Assurance Process",
    text: "Purity, weight, stone-setting, plating and finish checks before anything leaves our floor.",
    href: "/#manufacturing",
  },
  {
    icon: Truck,
    title: "Shipping Information",
    text: "Insured, tracked dispatch to every pin code in India, with clear timelines on each order.",
    href: "/shipping-replacement#shipping",
  },
  {
    icon: RefreshCw,
    title: "Replacement Policy",
    text: "Manufacturing defects replaced quickly — a transparent policy written for retailers.",
    href: "/shipping-replacement#replacement",
  },
  {
    icon: Factory,
    title: "Manufacturing Experience",
    text: `Crafting silver jewellery since ${siteConfig.foundingYear}, from design to dispatch under one roof.`,
    href: "/#manufacturing",
  },
]

export function TrustService() {
  return (
    <section id="trust" aria-labelledby="trust-title" className="scroll-mt-20 bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <SectionHeading
          eyebrow="Trust & Service"
          title={<span id="trust-title">Built on transparency.</span>}
          text="Everything a jewellery retailer needs to source with confidence."
          className="mb-16 md:mb-20"
        />
        <ul data-reveal-stagger className="grid gap-px bg-navy/12 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text, href }) => (
            <li key={title} className="bg-ivory">
              <Link href={href} className="group flex h-full flex-col gap-5 p-8 transition-colors duration-500 hover:bg-white md:p-10">
                <span className="grid size-14 place-items-center rounded-full border border-navy/15 transition-colors duration-500 group-hover:border-navy group-hover:bg-navy group-hover:text-ivory">
                  <Icon className="size-6" strokeWidth={1.1} aria-hidden />
                </span>
                <h3 className="font-eclat text-[1.4rem] text-navy">{title}</h3>
                <p className="text-sm leading-relaxed text-navy/60">{text}</p>
                <span className="mt-auto text-[10px] tracking-[0.26em] text-navy/50 uppercase transition-colors group-hover:text-navy">
                  Learn more →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
