import type { Metadata } from "next"
import { Suspense } from "react"

import { AvinaLogo } from "@/components/brand/avina-logo"
import { AccessPanel } from "@/components/access/access-panel"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: "Retailer access",
  description: "AVINA DIRECT is a trade-only platform. Register your business to view designs and send wholesale enquiries.",
  robots: { index: false, follow: false },
}

export default function AccessPage() {
  const { contact, address, director } = siteConfig

  return (
    <main id="main" className="grid min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      {/* Brand panel */}
      <section className="relative flex flex-col justify-between bg-navy px-6 py-10 text-ivory md:px-12 md:py-14 lg:min-h-svh lg:px-16">
        <div>
          <AvinaLogo className="w-[220px] md:w-[300px]" />
        </div>

        <div className="my-14 max-w-md lg:my-0">
          <p className="text-[10px] tracking-[0.36em] text-ivory/55 uppercase">Buyer account</p>
          <h1 className="mt-5 font-velora text-[2.6rem] leading-[1.05] md:text-[3.4rem]">
            Browse freely. <em className="font-cormorant">Enquire with an account.</em>
          </h1>
          <p className="mt-6 text-[15px] leading-relaxed text-ivory/70">
            The AVINA 925 catalogue is open to everyone. To send an enquiry or request a quotation, create a buyer
            account for your business once — then enquire for any design, any time.
          </p>
        </div>

        <address className="flex flex-col gap-1.5 text-sm not-italic text-ivory/75">
          <span className="text-[10px] tracking-[0.28em] text-ivory/50 uppercase">
            {director.name} · {director.role}
          </span>
          <a href={contact.phoneHref} className="hover:text-ivory">{contact.phone}</a>
          <a href={`mailto:${contact.email}`} className="hover:text-ivory">{contact.email}</a>
          <span className="max-w-xs text-ivory/60">
            {address.street}, {address.locality}, {address.city} – {address.postalCode}, {address.region}, {address.countryName}
          </span>
        </address>
      </section>

      {/* Registration */}
      <section aria-labelledby="access-title" className="flex items-center bg-ivory px-6 py-12 text-navy md:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-xl">
          <p className="text-[10px] tracking-[0.34em] text-navy/55 uppercase">Retailer registration</p>
          <h2 id="access-title" className="mt-3 font-display text-4xl font-light md:text-[2.8rem]">
            Your buyer account
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-navy/65">
            A valid GSTIN is required. Your details stay with our trade desk and are used only for quotations and account setup. Already have an account? Use the Sign in tab.
          </p>
          <Suspense fallback={<p className="mt-9 text-sm text-navy/50">Loading…</p>}>
            <AccessPanel />
          </Suspense>
        </div>
      </section>
    </main>
  )
}
