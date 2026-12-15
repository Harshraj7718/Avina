import type { Metadata } from "next"

import { SiteHeader } from "@/components/header/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import { HeroSlider } from "@/components/home/hero-slider"
import { CategoryGrid } from "@/components/home/category-grid"
import { CollectionThemes } from "@/components/home/collection-themes"
import { WholesaleEnquiry } from "@/components/home/wholesale-enquiry"
import { WhyAvina } from "@/components/home/why-avina"
import { Manufacturing } from "@/components/home/manufacturing"
import { ProductShowcase } from "@/components/home/product-showcase"
import { SeasonVideo } from "@/components/home/season-video"
import { PartnerCta } from "@/components/home/partner-cta"
import { TrustService } from "@/components/home/trust-service"
import { FactoryPromise } from "@/components/home/factory-promise"
import { JsonLd } from "@/lib/schema"
import { allProducts, categories } from "@/data/home"
import { siteConfig } from "@/config/site"

export const metadata: Metadata = {
  title: { absolute: `${siteConfig.name} — 925 Sterling Silver Jewellery, Manufacturer Direct` },
  alternates: { canonical: "/" },
}

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ItemList",
      name: "Wholesale categories",
      itemListElement: categories.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        url: `${siteConfig.url}${c.href}`,
      })),
    },
    {
      "@type": "ItemList",
      name: "AVINA 925 wholesale designs",
      itemListElement: allProducts.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.name,
          sku: p.code,
          image: `${siteConfig.url}${p.image}`,
          description: p.kind,
          category: p.category,
          material: "925 Sterling Silver, rhodium plated, CZ stones",
          weight: { "@type": "QuantitativeValue", value: 2, unitCode: "GRM" },
          countryOfOrigin: { "@type": "Country", name: "India" },
          offers: { "@type": "Offer", availability: "https://schema.org/InStock", businessFunction: "http://purl.org/goodrelations/v1#Sell" },
          brand: { "@type": "Brand", name: "AVINA" },
        },
      })),
    },
  ],
}

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd} />
      <SiteHeader overlay />
      <ScrollReveal>
        <main id="main">
          {/* B2B order of emphasis: product → manufacturing → wholesale process → editorial */}
          {/* 1 — Premium hero banner */}
          <HeroSlider />
          {/* Factory-direct promise */}
          <FactoryPromise />
          {/* 2 — Browse by category */}
          <CategoryGrid />
          {/* 3 — Wholesale catalogue: new arrivals / bestsellers */}
          <ProductShowcase />
          {/* 4 — Manufacturing & craftsmanship */}
          <Manufacturing />
          {/* 5 — How wholesale enquiries work (no online ordering) */}
          <WholesaleEnquiry />
          {/* 6 — Why AVINA Direct */}
          <WhyAvina />
          {/* 7 — Collections & campaigns: banners, season film, complete sets, bridal range */}
          <CollectionThemes />
          <SeasonVideo />
          {/* 8 — Retail partner CTA */}
          <PartnerCta />
          {/* 9 — Trust & service */}
          <TrustService />
        </main>
      </ScrollReveal>
      {/* 10 — Footer */}
      <SiteFooter showTrust={false} />
    </>
  )
}
