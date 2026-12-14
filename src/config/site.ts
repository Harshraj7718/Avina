/**
 * Central site configuration for AVINA DIRECT.
 * Business details below are PLACEHOLDERS — replace with real values before launch.
 */

export const siteConfig = {
  name: "AVINA DIRECT",
  legalName: "AVINA Jewels Private Limited", // TODO: confirm legal entity name
  tagline: "Manufacturer-direct 925 Sterling Silver Jewellery",
  description:
    "AVINA DIRECT is the manufacturer-direct wholesale platform for premium 925 sterling silver jewellery. Explore thousands of designs, send trade enquiries for any mix of styles and get quotations straight from our manufacturing unit.",
  url: "https://www.avina925silver.com",
  ogImage: "/opengraph-image",
  locale: "en_IN",
  foundingYear: 2008, // TODO: confirm

  director: { name: "Devang Brahmbhatt", role: "Director" },

  contact: {
    phone: "+91 92652 93092",
    phoneHref: "tel:+919265293092",
    whatsapp: "+91 92652 93092",
    whatsappHref:
      "https://wa.me/919265293092?text=Hello%20AVINA%20DIRECT%2C%20I%27d%20like%20to%20send%20a%20wholesale%20enquiry.",
    email: "devang@avina925silver.com",
    hours: "Mon – Sat · 10:00 – 19:00 IST",
  },

  address: {
    street: "Bldg No. 9 – R.K. Industrial Hub, Kuvavda Wankaner Highway",
    locality: "V. Ranpur",
    city: "Rajkot",
    region: "Gujarat",
    postalCode: "360003",
    country: "IN",
    countryName: "India",
  },

  gstin: "27AAAAA0000A1Z5", // TODO: real GSTIN

  socials: [
    { name: "Instagram", href: "https://instagram.com/avinadirect" },
    { name: "Facebook", href: "https://facebook.com/avinadirect" },
    { name: "YouTube", href: "https://youtube.com/@avinadirect" },
    { name: "LinkedIn", href: "https://linkedin.com/company/avinadirect" },
    { name: "Pinterest", href: "https://pinterest.com/avinadirect" },
  ],
} as const

export type SocialName = (typeof siteConfig.socials)[number]["name"]

export type FooterLink = { label: string; href: string }
export type FooterColumn = { title: string; links: FooterLink[] }

export const footerColumns: FooterColumn[] = [
  {
    title: "Collections",
    links: [
      { label: "All Designs", href: "/products" },
      { label: "Earrings Collection", href: "/category/earrings" },
      { label: "Rings Collection", href: "/category/rings" },
    ],
  },
  {
    title: "Categories",
    links: [
      { label: "Earrings", href: "/category/earrings" },
      { label: "Rings", href: "/category/rings" },
    ],
  },
  {
    title: "Wholesale",
    links: [
      { label: "Become a Retail Partner", href: "/#partner" },
      { label: "How Enquiries Work", href: "/#how-it-works" },
      { label: "Why AVINA Direct", href: "/#why-avina" },
      { label: "Buyer Login", href: "/access" },
      { label: "Request a Quotation", href: "/products" },
      { label: "Download Catalogue", href: "/catalogue" },
    ],
  },
  {
    title: "The Maison",
    links: [
      { label: "About AVINA", href: "/#why-avina" },
      { label: "Our Manufacturing", href: "/#manufacturing" },
      { label: "Quality & 925 Certification", href: "/#trust" },
      { label: "Shipping & Replacement", href: "/#trust" },
      { label: "Contact Us", href: "/#contact" },
    ],
  },
]

export const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/#contact" },
  { label: "Terms of Trade", href: "/#contact" },
  { label: "Shipping Policy", href: "/#trust" },
  { label: "Replacement Policy", href: "/#trust" },
  { label: "Cookie Settings", href: "/#contact" },
]

/** Lifestyle / product imagery used in the footer gallery (Unsplash, free licence). */
export const footerGallery = [
  { src: "/products/HSER001.jpg", alt: "Cupid’s Crush — 925 sterling silver CZ heart earrings", label: "Cupid’s Crush", code: "HSER001", href: "/category/earrings" },
  { src: "/products/HSR004.jpg", alt: "Deco Royale — 925 sterling silver CZ filigree ring", label: "Deco Royale", code: "HSR004", href: "/category/rings" },
  { src: "/products/HSER011.jpg", alt: "Heartburst — 925 sterling silver CZ floral heart stud earrings", label: "Heartburst", code: "HSER011", href: "/category/earrings" },
  { src: "/products/HSR009.jpg", alt: "Celeste Flow — 925 sterling silver CZ crossover ring", label: "Celeste Flow", code: "HSR009", href: "/category/rings" },
  { src: "/products/HSER012.jpg", alt: "Butterfly Effect — 925 sterling silver CZ butterfly stud earrings", label: "Butterfly Effect", code: "HSER012", href: "/category/earrings" },
  { src: "/products/HSR014.jpg", alt: "Vineora — 925 sterling silver CZ botanical vine ring", label: "Vineora", code: "HSR014", href: "/category/rings" },
] as const

/** Running credit in the footer. Remove the <DemoCredit /> line in site-footer.tsx for the live site. */
export const siteCredit = {
  notice: "This is a demo website",
  studio: "Zarivaa",
  developer: "Harsh",
} as const
