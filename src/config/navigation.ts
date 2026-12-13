export type NavLink = { label: string; href: string }

export const megaMenu = {
  categories: [
    { label: "Earrings", href: "/category/earrings" },
    { label: "Studs", href: "/category/studs" },
    { label: "Rings", href: "/category/rings" },
    { label: "Necklaces", href: "/category/necklaces" },
    { label: "Pendants", href: "/category/pendants" },
    { label: "Chains", href: "/category/chains" },
    { label: "Bracelets", href: "/category/bracelets" },
    { label: "Anklets", href: "/category/anklets" },
  ],
  collections: [
    { label: "All Jewellery Collections", href: "/collections" },
    { label: "Shop by Design / Collection", href: "/collections/designs" },
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Bestsellers", href: "/collections/bestsellers" },
    { label: "Lightweight Jewellery", href: "/collections/lightweight" },
    { label: "Men's Jewellery", href: "/collections/mens" },
  ],
}

export const primaryNav: (NavLink & { mega?: boolean })[] = [
  { label: "Jewellery", href: "/collections", mega: true },
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Bestsellers", href: "/collections/bestsellers" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Why AVINA Direct", href: "/why-avina-direct" },
  { label: "Become a Partner", href: "/retail-partner" },
]

/** Full site map shown in the slide-out menu (all public pages). */
export const drawerNav: { title: string; links: NavLink[] }[] = [
  { title: "Jewellery", links: [...megaMenu.collections, { label: "Shop by Category", href: "/category" }] },
  { title: "Categories", links: megaMenu.categories },
  {
    title: "AVINA",
    links: [
      { label: "About AVINA", href: "/about" },
      { label: "Our Manufacturing", href: "/manufacturing" },
      { label: "Why AVINA Direct", href: "/why-avina-direct" },
      { label: "Quality & 925 Silver Certification", href: "/quality" },
    ],
  },
  {
    title: "Trade",
    links: [
      { label: "Become a Retail Partner", href: "/retail-partner" },
      { label: "How to Order", href: "/how-to-order" },
      { label: "Shipping & Replacement Policy", href: "/shipping-replacement" },
      { label: "Contact / WhatsApp", href: "/contact" },
    ],
  },
]

export const popularSearches = ["Silver studs", "Lightweight chains", "Oxidised earrings", "Men's rings", "Bridal sets"]
