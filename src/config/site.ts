/**
 * Central site configuration for AVINA DIRECT.
 * Business details below are PLACEHOLDERS — replace with real values before launch.
 */

export const siteConfig = {
  name: "AVINA DIRECT",
  legalName: "AVINA Jewels Private Limited", // TODO: confirm legal entity name
  tagline: "Manufacturer-direct 925 Sterling Silver Jewellery",
  description:
    "AVINA DIRECT is the manufacturer-direct wholesale platform for premium 925 sterling silver jewellery. Discover designs, build mixed-design orders and reorder with ease.",
  url: "https://www.avinadirect.com", // TODO: production domain
  ogImage: "/opengraph-image",
  locale: "en_IN",
  foundingYear: 2008, // TODO: confirm

  contact: {
    phone: "+91 98765 43210", // TODO
    phoneHref: "tel:+919876543210",
    whatsapp: "+91 98765 43210", // TODO
    whatsappHref:
      "https://wa.me/919876543210?text=Hello%20AVINA%20DIRECT%2C%20I%27d%20like%20to%20know%20more%20about%20wholesale%20ordering.",
    email: "trade@avinadirect.com", // TODO
    hours: "Mon – Sat · 10:00 – 19:00 IST",
  },

  address: {
    street: "Plot 21, Jewellery Manufacturing Zone", // TODO
    locality: "Andheri East",
    city: "Mumbai",
    region: "Maharashtra",
    postalCode: "400093",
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
      { label: "All Jewellery Collections", href: "/collections" },
      { label: "Shop by Design", href: "/collections/designs" },
      { label: "New Arrivals", href: "/collections/new-arrivals" },
      { label: "Bestsellers", href: "/collections/bestsellers" },
      { label: "Lightweight Jewellery", href: "/collections/lightweight" },
      { label: "Men's Jewellery", href: "/collections/mens" },
    ],
  },
  {
    title: "Shop by Category",
    links: [
      { label: "Earrings", href: "/category/earrings" },
      { label: "Studs", href: "/category/studs" },
      { label: "Rings", href: "/category/rings" },
      { label: "Necklaces", href: "/category/necklaces" },
      { label: "Pendants", href: "/category/pendants" },
      { label: "Chains", href: "/category/chains" },
      { label: "Bracelets", href: "/category/bracelets" },
      { label: "Anklets", href: "/category/anklets" },
    ],
  },
  {
    title: "Wholesale",
    links: [
      { label: "Become a Retail Partner", href: "/retail-partner" },
      { label: "How to Order", href: "/how-to-order" },
      { label: "Why AVINA Direct", href: "/why-avina-direct" },
      { label: "Retailer Login", href: "/account/login" },
      { label: "Request a Quotation", href: "/quotation" },
      { label: "Download Catalogue", href: "/catalogue" },
    ],
  },
  {
    title: "The Maison",
    links: [
      { label: "About AVINA", href: "/about" },
      { label: "Our Manufacturing", href: "/manufacturing" },
      { label: "Quality & 925 Certification", href: "/quality" },
      { label: "Shipping & Replacement", href: "/shipping-replacement" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
]

export const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Trade", href: "/legal/terms" },
  { label: "Shipping Policy", href: "/shipping-replacement#shipping" },
  { label: "Replacement Policy", href: "/shipping-replacement#replacement" },
  { label: "Cookie Settings", href: "/legal/cookies" },
]

/** Lifestyle / product imagery used in the footer gallery (Unsplash, free licence). */
export const footerGallery = [
  { src: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d", alt: "Sterling silver heart pendant on a fine chain", label: "Pendants", href: "/category/pendants" },
  { src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908", alt: "Silver drop earrings with blue stones", label: "Earrings", href: "/category/earrings" },
  { src: "https://images.unsplash.com/photo-1605100804763-247f67b3557e", alt: "Silver halo ring with brilliant-cut centre stone", label: "Rings", href: "/category/rings" },
  { src: "https://images.unsplash.com/photo-1611652022419-a9419f74343d", alt: "Model wearing layered fine necklaces", label: "Necklaces", href: "/category/necklaces" },
  { src: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0", alt: "Sterling silver link bracelet set with crystals", label: "Bracelets", href: "/category/bracelets" },
  { src: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338", alt: "Pearl necklace with silver clasp in a gift box", label: "New Arrivals", href: "/collections/new-arrivals" },
] as const

/** Running credit in the footer. Remove the <DemoCredit /> line in site-footer.tsx for the live site. */
export const siteCredit = {
  notice: "This is a demo website",
  studio: "Zarivaa",
  developer: "Harsh",
} as const
