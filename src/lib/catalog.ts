import "server-only"

import { cacheTag } from "next/cache"

import { allProducts, themeDefs, type CollectionTheme, type Product, type ProductSpecs } from "@/data/home"
import { dbEnabled, query } from "@/lib/db"

export type Catalog = {
  products: Product[]
  earrings: Product[]
  rings: Product[]
  themes: CollectionTheme[]
}

type ProductRow = {
  code: string
  name: string
  kind: string
  collection: string
  category: "Earrings" | "Rings"
  theme: string | null
  image: string
  in_stock: boolean
  specs: ProductSpecs | null
}

const staticTheme = (code: string) => themeDefs.find((t) => (t.codes as readonly string[]).includes(code))?.id ?? null

/** The live catalogue: from the database when there is one, else the built-in list. Tagged so admin edits refresh it. */
export async function getCatalog(): Promise<Catalog> {
  "use cache"
  cacheTag("catalog")

  let rows: (ProductRow)[]
  if (dbEnabled()) {
    rows = await query<ProductRow>(
      "select code,name,kind,collection,category,theme,image,in_stock,specs from products where visible order by position, id",
    )
  } else {
    rows = allProducts.map((p) => ({ ...p, theme: staticTheme(p.code), in_stock: true, specs: null }))
  }

  const products: Product[] = rows.map((r) => ({
    id: r.code,
    code: r.code,
    name: r.name,
    kind: r.kind,
    collection: r.collection,
    category: r.category,
    image: r.image,
    inStock: r.in_stock,
    specs: r.specs,
  }))
  const themeOf = new Map(rows.map((r) => [r.code, r.theme]))

  const themes: CollectionTheme[] = themeDefs
    .map((t) => {
      const list = products.filter((p) => themeOf.get(p.code) === t.id)
      return { id: t.id, title: t.title, tagline: t.tagline, text: t.text, products: list, cover: list.find((p) => p.code === t.cover) ?? list[0] }
    })
    .filter((t): t is CollectionTheme => Boolean(t.cover))

  return {
    products,
    earrings: products.filter((p) => p.category === "Earrings"),
    rings: products.filter((p) => p.category === "Rings"),
    themes,
  }
}
