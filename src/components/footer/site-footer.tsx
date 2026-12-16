import Image from "next/image"
import Link from "next/link"
import {
  ArrowUpRight,
  BadgeCheck,
  Factory,
  FileCheck2,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react"

import { footerColumns, footerGallery, legalLinks, siteConfig } from "@/config/site"
import { BackToTop } from "./back-to-top"
import { CookieSettingsButton } from "@/components/consent/cookie-settings-button"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import { NewsletterForm } from "./newsletter-form"
import { socialIconMap, WhatsAppIcon } from "./social-icons"
import { AvinaLogo } from "@/components/brand/avina-logo"
import { StockBadge } from "@/components/home/stock-badge"


const trustItems = [
  { icon: FileCheck2, title: "GST Registered", text: `GSTIN ${siteConfig.gstin}` },
  { icon: BadgeCheck, title: "925 Sterling Silver", text: "Hallmarked & purity certified" },
  { icon: ShieldCheck, title: "Quality Assured", text: "Multi-stage QC on every piece" },
  { icon: Truck, title: "Pan-India Shipping", text: "Insured, tracked dispatch" },
  { icon: RefreshCw, title: "Easy Replacement", text: "Manufacturing defects covered" },
  { icon: Factory, title: `Since ${siteConfig.foundingYear}`, text: "In-house manufacturing" },
]

/**
 * AVINA DIRECT site footer — a Server Component.
 * Only the newsletter form, back-to-top button and GSAP reveal wrapper ship JS.
 */
async function getCurrentYear() {
  "use cache"
  return new Date().getFullYear()
}

export async function SiteFooter({ showTrust = true }: { showTrust?: boolean } = {}) {
  const year = await getCurrentYear()
  const { address, contact } = siteConfig

  return (
    <ScrollReveal>
      <footer aria-labelledby="footer-heading" className="mt-auto">
        <h2 id="footer-heading" className="sr-only">
          AVINA DIRECT footer
        </h2>

        {/* ───────────── 1 · Editorial gallery ───────────── */}
        <section aria-label="The AVINA design edit" className="bg-ivory pt-24 md:pt-32">
          <div data-reveal className="mx-auto mb-12 flex max-w-[1440px] flex-col items-center gap-4 px-6 text-center md:mb-16">
            <p className="text-[10px] tracking-[0.36em] text-navy/55 uppercase">From the AVINA 925 catalogue</p>
            <p data-split="heading" className="font-display text-4xl leading-[1.05] text-navy md:text-6xl">
              Crafted in silver, <em className="font-light">styled for retail.</em>
            </p>
          </div>

          <ul data-reveal-stagger className="grid grid-cols-2 gap-px bg-navy/10 sm:grid-cols-3 lg:grid-cols-6">
            {footerGallery.map((item) => (
              <li key={item.src} className="group relative overflow-hidden bg-ivory sm:aspect-square sm:bg-sand">
                <Link href={item.href} className="block sm:absolute sm:inset-0" aria-label={`View ${item.label} (${item.code})`}>
                  <div className="relative aspect-square overflow-hidden bg-sand sm:absolute sm:inset-0 sm:aspect-auto">
                  <div data-gallery-img className="absolute -inset-y-[8%] inset-x-0">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(min-width:1024px) 17vw, (min-width:640px) 33vw, 50vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.06]"
                    />
                  </div>
                  </div>
                  <span className="absolute inset-0 hidden bg-gradient-to-t from-navy/75 via-navy/10 to-transparent opacity-90 transition-opacity duration-700 group-hover:opacity-100 sm:block" />
                  <StockBadge className="absolute top-2 left-2 md:top-3 md:left-3" />
                  <span className="flex items-center justify-between px-3 py-3 text-navy sm:absolute sm:inset-x-0 sm:bottom-0 sm:px-5 sm:pt-0 sm:pb-5 sm:text-ivory">
                    <span className="flex flex-col gap-0.5">
                      <span className="text-[10px] tracking-[0.24em] whitespace-nowrap uppercase opacity-70">{item.code}</span>
                      <span className="text-[11px] tracking-[0.2em] whitespace-nowrap uppercase">{item.label}</span>
                    </span>
                    <ArrowUpRight
                      className="size-4 translate-y-1 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
                      strokeWidth={1.3}
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* ───────────── 2 · Trust & service strip ───────────── */}
        {showTrust && (
        <section aria-label="Trust and service" className="border-b border-navy/10 bg-ivory">
          <ul
            data-reveal-stagger
            className="mx-auto grid max-w-[1440px] grid-cols-2 divide-navy/10 px-6 md:grid-cols-3 md:px-10 xl:grid-cols-6 xl:divide-x"
          >
            {trustItems.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col items-center gap-3 px-4 py-10 text-center">
                <Icon className="size-6 text-navy" strokeWidth={1.1} aria-hidden />
                <p className="text-[11px] font-normal tracking-[0.22em] text-navy uppercase">{title}</p>
                <p className="text-xs leading-relaxed text-navy/55">{text}</p>
              </li>
            ))}
          </ul>
        </section>
        )}

        {/* ───────────── 3 · Navy main footer ───────────── */}
        <div id="contact" className="relative scroll-mt-16 overflow-hidden bg-navy text-ivory">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10">
            {/* Newsletter + partner CTA */}
            <div className="grid gap-16 border-b border-ivory/10 py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
              <div data-reveal className="lg:col-span-7 lg:pr-16">
                <p className="mb-5 text-[10px] tracking-[0.36em] text-ivory/50 uppercase">The Trade Edit</p>
                <h3 data-split="heading" className="mb-4 font-display text-4xl leading-[1.05] md:text-5xl">
                  New designs, every week — <em className="font-light text-ivory/75">first to retailers.</em>
                </h3>
                <p className="mb-10 max-w-lg text-sm leading-relaxed text-ivory/60">
                  Weekly drops, restock alerts and partner-only pricing from our manufacturing floor, straight to your inbox.
                </p>
                <NewsletterForm />
              </div>

              <aside
                data-reveal
                aria-label="Trade desk"
                className="relative flex flex-col justify-between gap-10 border border-ivory/15 p-8 md:p-10 lg:col-span-5"
              >
                <div>
                  <p className="mb-5 text-[10px] tracking-[0.36em] text-ivory/50 uppercase">Trade Desk</p>
                  <h3 className="font-display text-3xl leading-tight md:text-[2.5rem]">
                    Speak with our
                    <br />
                    wholesale team.
                  </h3>
                  <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
                    Quotations, custom assortments, order tracking and reorders — our trade desk replies within one working day.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <Link
                    href="/access"
                    className="group/cta relative inline-flex h-12 items-center justify-center gap-3 overflow-hidden bg-ivory px-6 text-[11px] font-normal tracking-[0.22em] text-navy uppercase"
                  >
                    <span className="absolute inset-0 origin-left scale-x-0 bg-sand transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/cta:scale-x-100" />
                    <span className="relative">Retailer Login</span>
                    <ArrowUpRight className="relative size-4" strokeWidth={1.3} />
                  </Link>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-3 border border-ivory/30 px-6 text-[11px] tracking-[0.22em] uppercase transition-colors duration-500 hover:border-ivory hover:bg-ivory/5"
                  >
                    <WhatsAppIcon className="size-4" />
                    WhatsApp Us
                  </a>
                </div>
              </aside>
            </div>

            {/* Link columns + business details */}
            <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
              <div data-reveal className="lg:col-span-4 lg:pr-12">
                <Link href="/" aria-label="AVINA DIRECT — home" className="inline-flex flex-col">
                  <AvinaLogo decorative className="w-[230px]" />
                </Link>
                <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">{siteConfig.tagline}. Designed for retail, crafted by AVINA.</p>

                <address className="mt-8 flex flex-col gap-4 text-sm not-italic text-ivory/75">
                  <span className="text-[10px] tracking-[0.26em] text-ivory/50 uppercase">
                    {siteConfig.director.name} · {siteConfig.director.role}
                  </span>
                  <span className="flex gap-3">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-ivory/40" strokeWidth={1.3} aria-hidden />
                    <span>
                      {address.street}, {address.locality}
                      <br />
                      {address.city}, {address.region} {address.postalCode}, {address.countryName}
                    </span>
                  </span>
                  <a href={contact.phoneHref} className="flex gap-3 transition-colors hover:text-ivory">
                    <Phone className="mt-0.5 size-4 shrink-0 text-ivory/40" strokeWidth={1.3} aria-hidden />
                    {contact.phone}
                  </a>
                  <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="flex gap-3 transition-colors hover:text-ivory">
                    <WhatsAppIcon className="mt-0.5 size-4 shrink-0 text-ivory/40" />
                    WhatsApp {contact.whatsapp}
                  </a>
                  <a href={`mailto:${contact.email}`} className="flex gap-3 transition-colors hover:text-ivory">
                    <Mail className="mt-0.5 size-4 shrink-0 text-ivory/40" strokeWidth={1.3} aria-hidden />
                    {contact.email}
                  </a>
                </address>
                <p className="mt-6 text-[10px] tracking-[0.22em] text-ivory/40 uppercase">{contact.hours}</p>
              </div>

              <nav aria-label="Footer" className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-4 md:col-span-1 lg:col-span-8">
                {footerColumns.map((col) => (
                  <div key={col.title} data-reveal>
                    <h3 className="mb-6 text-[10px] tracking-[0.32em] text-ivory/45 uppercase">{col.title}</h3>
                    <ul className="flex flex-col gap-3.5">
                      {col.links.map((link) => (
                        <li key={link.label}>
                          <Link href={link.href} className="footer-link text-sm text-ivory/80 hover:text-ivory">
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </nav>
            </div>

            {/* Socials + back to top */}
            <div className="flex flex-col items-start justify-between gap-8 border-t border-ivory/10 py-8 sm:flex-row sm:items-center">
              <div className="flex flex-col items-start gap-4 min-[380px]:flex-row min-[380px]:items-center min-[380px]:gap-6">
                <span className="text-[10px] tracking-[0.32em] text-ivory/45 uppercase">Follow</span>
                <ul className="flex items-center gap-2">
                  {siteConfig.socials.map(({ name, href }) => {
                    const Icon = socialIconMap[name]
                    return (
                      <li key={name}>
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`AVINA on ${name}`}
                          className="grid size-10 place-items-center rounded-full border border-ivory/15 text-ivory/75 transition-all duration-500 hover:-translate-y-0.5 hover:border-ivory hover:bg-ivory hover:text-navy"
                        >
                          <Icon className="size-[18px]" />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
              <BackToTop />
            </div>
          </div>

          {/* Oversized wordmark */}
          <div aria-hidden className="pointer-events-none select-none overflow-hidden px-4">
            <div data-wordmark className="mx-auto max-w-[1500px] pt-4 text-ivory/[0.07]">
              <AvinaLogo decorative variant="wordmark" className="w-full" />
            </div>
          </div>

          {/* Legal bar */}
          <div className="border-t border-ivory/10 bg-navy-deep">
            <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-6 py-6 text-[11px] text-ivory/45 md:px-10 lg:flex-row lg:items-center lg:justify-between">
              <p>
                © {year} {siteConfig.legalName}. All rights reserved. · GSTIN {siteConfig.gstin}
              </p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {legalLinks.map((l) => (
                  <li key={l.label}>
                    {l.label === "Cookie Settings" ? (
                      <CookieSettingsButton className="transition-colors hover:text-ivory">{l.label}</CookieSettingsButton>
                    ) : (
                      <Link href={l.href} className="transition-colors hover:text-ivory">
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </ScrollReveal>
  )
}
