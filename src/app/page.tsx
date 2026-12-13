import type { Metadata } from "next"

import { SiteHeader } from "@/components/header/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { ScrollReveal } from "@/components/motion/scroll-reveal"
import { HeroSlider } from "@/components/home/hero-slider"
import { CategoryGrid } from "@/components/home/category-grid"
import { FeaturedCollections } from "@/components/home/featured-collections"
import { WhyAvina } from "@/components/home/why-avina"
import { Manufacturing } from "@/components/home/manufacturing"
import { ProductShowcase } from "@/components/home/product-showcase"
import { CompleteLooks } from "@/components/home/complete-looks"
import { SeasonVideo } from "@/components/home/season-video"
import { SpecialDay } from "@/components/home/special-day"
import { PartnerCta } from "@/components/home/partner-cta"
import { TrustService } from "@/components/home/trust-service"
import { JsonLd } from "@/lib/schema"
import { categories, newArrivals } from "@/data/home"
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
      name: "Shop by Category",
      itemListElement: categories.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.label,
        url: `${siteConfig.url}${c.href}`,
      })),
    },
    {
      "@type": "ItemList",
      name: "New Arrivals",
      itemListElement: newArrivals.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Product",
          name: p.name,
          sku: p.code,
          image: `${p.image}?w=800`,
          category: p.category,
          material: "925 Sterling Silver",
          brand: { "@type": "Brand", name: "AVINA" },
          weight: { "@type": "QuantitativeValue", value: parseFloat(p.weight), unitCode: "GRM" },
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
          {/* 1 — Premium hero banner */}
          <HeroSlider />
          {/* 2 — Shop by category */}
          <CategoryGrid />
          {/* 3 — Featured collections: campaign banners, complete looks, special day */}
          <FeaturedCollections />
          <SeasonVideo />
          <CompleteLooks />
          <SpecialDay />
          {/* 4 — Why AVINA Direct */}
          <WhyAvina />
          {/* 5 — Manufacturing & craftsmanship */}
          <Manufacturing />
          {/* 6 — New arrivals / bestsellers */}
          <ProductShowcase />
          {/* 7 — Retail partner CTA */}
          <PartnerCta />
          {/* 8 — Trust & service */}
          <TrustService />
        </main>
      </ScrollReveal>
      {/* 9 — Footer */}
      <SiteFooter showTrust={false} />
    </>
  )
}
