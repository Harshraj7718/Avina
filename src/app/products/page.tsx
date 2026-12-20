import type { Metadata } from "next"

import { SiteHeader } from "@/components/header/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { ProductBrowser } from "@/components/products/product-browser"
import { getCatalog } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "All designs",
  description: "Every AVINA 925 sterling silver earring and ring design. Add designs to your cart and send an enquiry for a wholesale quotation.",
}

export default async function ProductsPage() {
  const { products, themes } = await getCatalog()
  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ivory pt-40 pb-28 md:pt-48">
        <div className="mx-auto max-w-[1500px] px-4 md:px-10">
          <header className="mb-12 max-w-2xl md:mb-16">
            <p className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">The wholesale catalogue</p>
            <h1 className="mt-4 font-display text-4xl font-light text-navy md:text-6xl">All designs</h1>
            <p className="mt-5 text-[15px] leading-relaxed text-navy/65">
              Tap <strong className="font-normal text-navy">Add to cart</strong> on every design you want, set quantities in your
              cart and send it as an enquiry — our trade desk replies with trade prices and lead times. No online payment.
            </p>
          </header>
          <ProductBrowser products={products} themes={themes} />
        </div>
      </main>
      <SiteFooter showTrust={false} />
    </>
  )
}
