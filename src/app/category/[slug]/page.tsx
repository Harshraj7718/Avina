import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { SiteHeader } from "@/components/header/site-header"
import { SiteFooter } from "@/components/footer/site-footer"
import { ProductBrowser } from "@/components/products/product-browser"
import { getCatalog } from "@/lib/catalog"

const categories = { earrings: "Earrings", rings: "Rings" } as const
type Slug = keyof typeof categories

export function generateStaticParams() {
  return Object.keys(categories).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params
  const name = categories[slug as Slug]
  return name
    ? { title: `${name} — wholesale designs`, description: `AVINA 925 sterling silver CZ ${name.toLowerCase()} for retailers. Add designs to your cart.` }
    : {}
}

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params
  const name = categories[slug as Slug]
  if (!name) notFound()
  const { products, themes } = await getCatalog()

  return (
    <>
      <SiteHeader />
      <main id="main" className="bg-ivory pt-40 pb-28 md:pt-48">
        <div className="mx-auto max-w-[1500px] px-4 md:px-10">
          <header className="mb-12 max-w-2xl md:mb-16">
            <p className="text-[10px] tracking-[0.38em] text-navy/60 uppercase">925 Sterling Silver · CZ</p>
            <h1 className="mt-4 font-display text-4xl font-light text-navy md:text-6xl">{name}</h1>
            <p className="mt-5 text-[15px] leading-relaxed text-navy/65">
              Add the designs you want to your cart — quantities and details come next, prices are quoted by our trade desk.
            </p>
          </header>
          <ProductBrowser products={products} themes={themes} initial={name} />
        </div>
      </main>
      <SiteFooter showTrust={false} />
    </>
  )
}
