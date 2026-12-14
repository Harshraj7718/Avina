export type NavLink = { label: string; href: string }

export const megaMenu = {
  categories: [
    { label: "Earrings", href: "/category/earrings" },
    { label: "Rings", href: "/category/rings" },
  ],
  collections: [
    { label: "All Designs", href: "/products" },
    { label: "Trade Catalogues (PDF)", href: "/catalogue" },
  ],
}

export const primaryNav: (NavLink & { mega?: boolean })[] = [
  { label: "Jewellery", href: "/products", mega: true },
  { label: "Earrings", href: "/category/earrings" },
  { label: "Rings", href: "/category/rings" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Manufacturing", href: "/#manufacturing" },
  { label: "Why AVINA Direct", href: "/#why-avina" },
  { label: "Become a Partner", href: "/#partner" },
]

/** Full site map shown in the slide-out menu (all public pages). */
export const drawerNav: { title: string; links: NavLink[] }[] = [
  { title: "Jewellery", links: [...megaMenu.collections] },
  { title: "Categories", links: megaMenu.categories },
  {
    title: "AVINA",
    links: [
      { label: "About AVINA", href: "/#why-avina" },
      { label: "Our Manufacturing", href: "/#manufacturing" },
      { label: "Why AVINA Direct", href: "/#why-avina" },
      { label: "Quality & 925 Silver Certification", href: "/#trust" },
    ],
  },
  {
    title: "Trade",
    links: [
      { label: "Become a Retail Partner", href: "/#partner" },
      { label: "How Wholesale Enquiries Work", href: "/#how-it-works" },
      { label: "Shipping & Replacement Policy", href: "/#trust" },
      { label: "Contact / WhatsApp", href: "/#contact" },
    ],
  },
]

export const popularSearches = ["CZ stud earrings", "Heart earrings", "Floral rings", "Statement rings", "Butterfly studs"]
