/**
 * Homepage content. Imagery is from Unsplash (free licence) as stand-ins —
 * replace with AVINA's own campaign and product photography before launch.
 * Figures marked TODO are placeholders.
 */

const u = (id: string) => `https://images.unsplash.com/photo-${id}`

export const announcements = [
  "Manufacturer-direct 925 sterling silver · Trade enquiries only",
  "Add any mix of designs to one enquiry — quotation within one working day",
  "GST-registered manufacturer · Custom manufacturing & private label",
]

/** Section 1 — copy from the brief; stays fixed while the campaign images rotate. */
export const heroCopy = {
  title: "Your Jewellery Business. Our Manufacturing Expertise.",
  text: "Discover premium 925 sterling silver jewellery, sourced directly from the manufacturer.",
  primary: { label: "Browse Catalog", href: "/products" },
  secondary: { label: "Become an AVINA Retail Partner", href: "/#partner" },
} as const

/** Hero slideshow — black-and-white campaign imagery, crossfading with a slow zoom. */
export const heroSlides = [
  {
    image: "/hero/slide-diamond-setting.jpg",
    alt: "Tweezers holding a diamond above a silver ring set in a bench vice",
    eyebrow: "925 sterling silver · Made for retail",
    position: "object-[55%_50%]",
  },
  {
    image: "/hero/slide-loupe-inspection.jpg",
    alt: "A jeweller inspecting a ring through a head-mounted loupe",
    eyebrow: "Every piece inspected under the loupe",
    position: "object-center",
  },
  {
    image: "/hero/slide-bench-setting.jpg",
    alt: "Tweezers holding a stone above a ring on a wooden bench peg",
    eyebrow: "Set by hand at the bench",
    position: "object-center",
  },
] as const

/**
 * "What's New in 2026" campaign film. Stand-in clip from Mixkit (free licence,
 * Mixkit #50782), re-encoded without audio — replace with AVINA's own season film.
 */
export const seasonVideo = {
  src: "/videos/factory-film-wide.mp4",
  poster: "/videos/factory-film-wide-poster.jpg",
  alt: "Scenes from the factory: melting and casting, grinding, bench work, polishing, machine cutting and plating",
  eyebrow: "Inside our workshop",
  title: "Made by hand, in Rajkot",
  subtitle: "Watch our jewellery in production",
  text: "Every design starts at the bench — shaped, soldered and set by skilled hands, then finished, plated and quality-checked before it ships. See how it’s made, then enquire for your range.",
  cta: "See how we make it",
  href: "#manufacturing",
} as const

/** Section intros (headings + supporting copy) for sections 2, 3 and 5. */
export const sectionCopy = {
  categories: {
    eyebrow: "925 Sterling Silver",
    title: "Browse by Category",
    text: "CZ-studded 925 sterling silver earrings and rings — every design coded, photographed and ready for your trade enquiry.",
  },
  manufacturing: {
    eyebrow: "Manufacturing & Craftsmanship",
    text: "Every AVINA piece is made in our own facility — from casting and finishing to polishing, plating and quality control. Owning each stage of production is how we keep quality consistent, lead times reliable and pricing manufacturer-direct.",
  },
} as const




/** Details shown on every design. Each design can override them in the admin panel. */
export const specFields = [
  { key: "purity", label: "Purity", value: "925 Sterling Silver" },
  { key: "weight", label: "Weight", value: "2 g" },
  { key: "diamonds", label: "Diamonds", value: "CZ (cubic zirconia)" },
  { key: "finish", label: "Finish", value: "Rhodium plated" },
  { key: "origin", label: "Origin", value: "Made in India" },
] as const

export type SpecKey = (typeof specFields)[number]["key"]
export type ProductSpecs = Partial<Record<SpecKey, string>>

/** The details to show for one design: its own values, falling back to the defaults. */
export const specsFor = (p: { specs?: ProductSpecs | null }) =>
  specFields.map((f) => ({ label: f.label, value: p.specs?.[f.key]?.trim() || f.value }))

/** Real AVINA 925 designs, from the trade catalogue PDFs (earrings: HSER001–012, rings: HSR001–016). */
export type Product = {
  id: string
  name: string
  /** SKU shown to the trade, e.g. HSER001 */
  code: string
  /** Descriptive line, e.g. "925 Sterling Silver CZ Floral Ring" */
  kind: string
  collection: string
  category: "Earrings" | "Rings"
  /** Local path in /public/products (or a remote URL) */
  image: string
  /** Stock flag set in the admin panel; undefined means in stock. */
  inStock?: boolean
  /** Per-design details edited in the admin panel; missing values fall back to the defaults. */
  specs?: ProductSpecs | null
}

/** Local product photos are served as-is; remote (Unsplash) images get size params. */
export const productImage = (image: string, w: number) =>
  image.includes("images.unsplash.com") ? `${image}?auto=format&fit=crop&w=${w}&q=80` : image

export const earrings: Product[] = [
  { id: "HSER001", name: "Cupid’s Crush", code: "HSER001", kind: "925 Sterling Silver CZ Heart Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER001-w.jpg" },
  { id: "HSER002", name: "Starstruck", code: "HSER002", kind: "CZ Sunburst Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER002-w.jpg" },
  { id: "HSER003", name: "Heart on Loop", code: "HSER003", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER003-w.jpg" },
  { id: "HSER004", name: "Double the Love", code: "HSER004", kind: "925 Sterling Silver CZ Heart Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER004-w.jpg" },
  { id: "HSER005", name: "Love Within", code: "HSER005", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER005-w.jpg" },
  { id: "HSER006", name: "Petal Pop", code: "HSER006", kind: "925 Sterling Silver CZ Floral Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER006-w.jpg" },
  { id: "HSER007", name: "Love Hug", code: "HSER007", kind: "925 Sterling Silver CZ Heart Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER007-w.jpg" },
  { id: "HSER008", name: "Love in Motion", code: "HSER008", kind: "925 Sterling Silver CZ Heart Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER008-w.jpg" },
  { id: "HSER009", name: "Nova Medallion", code: "HSER009", kind: "925 Sterling Silver CZ Stud Earrings", collection: "The Celestial Edit", category: "Earrings", image: "/products/HSER009-w.jpg" },
  { id: "HSER010", name: "Angel Glow", code: "HSER010", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER010-w.jpg" },
  { id: "HSER011", name: "Heartburst", code: "HSER011", kind: "925 Sterling Silver CZ Floral Heart Stud Earrings", collection: "The Love Bloom Edit", category: "Earrings", image: "/products/HSER011-w.jpg" },
  { id: "HSER012", name: "Butterfly Effect", code: "HSER012", kind: "925 Sterling Silver CZ Butterfly Stud Earrings", collection: "The Wings Edit", category: "Earrings", image: "/products/HSER012-w.jpg" },
]

export const rings: Product[] = [
  { id: "HSR001", name: "Bloom Drift", code: "HSR001", kind: "925 Sterling Silver CZ Floral Ring", collection: "The Bloom Edit", category: "Rings", image: "/products/HSR001-w.jpg" },
  { id: "HSR002", name: "Eternal Twist", code: "HSR002", kind: "925 Sterling Silver CZ Infinity Ring", collection: "The Forever Edit", category: "Rings", image: "/products/HSR002-w.jpg" },
  { id: "HSR003", name: "Sparkle Sway", code: "HSR003", kind: "925 Sterling Silver CZ Crossover Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR003-w.jpg" },
  { id: "HSR004", name: "Deco Royale", code: "HSR004", kind: "925 Sterling Silver CZ Filigree Statement Ring", collection: "The Royale Edit", category: "Rings", image: "/products/HSR004-w.jpg" },
  { id: "HSR005", name: "Crossover Crush", code: "HSR005", kind: "925 Sterling Silver CZ Statement Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR005-w.jpg" },
  { id: "HSR006", name: "Dazzle Drift", code: "HSR006", kind: "925 Sterling Silver CZ Sculptural Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR006-w.jpg" },
  { id: "HSR007", name: "Heart Halo", code: "HSR007", kind: "925 Sterling Silver CZ Heart Ring", collection: "The Love Edit", category: "Rings", image: "/products/HSR007-w.jpg" },
  { id: "HSR008", name: "Marquise Muse", code: "HSR008", kind: "925 Sterling Silver CZ Pavé Ring", collection: "The Signature Edit", category: "Rings", image: "/products/HSR008-w.jpg" },
  { id: "HSR009", name: "Celeste Flow", code: "HSR009", kind: "925 Sterling Silver CZ Crossover Ring", collection: "The Celeste Collection", category: "Rings", image: "/products/HSR009-w.jpg" },
  { id: "HSR010", name: "Orbit Kiss", code: "HSR010", kind: "925 Sterling Silver CZ Spiral Ring", collection: "The Celestial Collection", category: "Rings", image: "/products/HSR010-w.jpg" },
  { id: "HSR011", name: "Starfall", code: "HSR011", kind: "925 Sterling Silver CZ Floating Cluster Ring", collection: "The Celestial Collection", category: "Rings", image: "/products/HSR011-w.jpg" },
  { id: "HSR012", name: "Bloomfinity", code: "HSR012", kind: "925 Sterling Silver Floral CZ Ring", collection: "The Floral Luxe Collection", category: "Rings", image: "/products/HSR012-w.jpg" },
  { id: "HSR013", name: "Arabesque", code: "HSR013", kind: "925 Sterling Silver CZ Scrollwork Ring", collection: "The Royal Elegance Collection", category: "Rings", image: "/products/HSR013-w.jpg" },
  { id: "HSR014", name: "Vineora", code: "HSR014", kind: "925 Sterling Silver CZ Botanical Vine Ring", collection: "The Botanical Luxe Collection", category: "Rings", image: "/products/HSR014-w.jpg" },
  { id: "HSR015", name: "Ivyelle", code: "HSR015", kind: "925 Sterling Silver CZ Double Row Leaf Ring", collection: "The Botanical Luxe Collection", category: "Rings", image: "/products/HSR015-w.jpg" },
  { id: "HSR016", name: "Aurelle", code: "HSR016", kind: "925 Sterling Silver Double Pavé Openwork Ring", collection: "The Celestial Elegance Collection", category: "Rings", image: "/products/HSR016-w.jpg" },
]

export const allProducts: Product[] = [...earrings, ...rings]
const byCode = (code: string) => allProducts.find((p) => p.code === code)!

export const categories = [
  { label: "Earrings", href: "/category/earrings", image: "/products/HSER011-w.jpg", count: `${earrings.length} designs · In stock` },
  { label: "Rings", href: "/category/rings", image: "/products/HSR012-w.jpg", count: `${rings.length} designs · In stock` },
] as const

/** Four ways into the range — every design belongs to exactly one theme. */
export const themeDefs = [
  {
    id: "love",
    title: "The Love Edit",
    tagline: "Hearts, halos and everything in between",
    text: "Open hearts, double hearts and halo settings — the designs buyers reach for first.",
    cover: "HSER004",
    codes: ["HSER001", "HSER003", "HSER004", "HSER005", "HSER007", "HSER008", "HSER010", "HSR007"],
  },
  {
    id: "celestial",
    title: "Celestial",
    tagline: "Stars, orbits and falling light",
    text: "Sunburst studs, star medallions and spiral rings set with brilliant CZ.",
    cover: "HSER009",
    codes: ["HSER002", "HSER009", "HSR009", "HSR010", "HSR011", "HSR016"],
  },
  {
    id: "botanical",
    title: "Bloom & Botanical",
    tagline: "Petals, vines and butterfly wings",
    text: "Floral studs, leaf bands and trailing vines — fresh, feminine and easy to sell.",
    cover: "HSER011",
    codes: ["HSER006", "HSER011", "HSER012", "HSR001", "HSR012", "HSR014", "HSR015"],
  },
  {
    id: "statement",
    title: "Statement & Royale",
    tagline: "Crossovers, filigree and scrollwork",
    text: "Bolder rings with sculptural lines, ornate scrollwork and pavé detail.",
    cover: "HSR004",
    codes: ["HSR002", "HSR003", "HSR004", "HSR005", "HSR006", "HSR008", "HSR013"],
  },
] as const

/** Static fallback (used when no database is configured). The live catalogue comes from src/lib/catalog.ts. */
export const collectionThemes = themeDefs.map((t) => ({ ...t, cover: byCode(t.cover), products: t.codes.map(byCode) }))

export type ThemeDef = (typeof themeDefs)[number]
export type CollectionTheme = Omit<ThemeDef, "codes" | "cover"> & { cover: Product; products: Product[] }

export const advantages = [
  { title: "Manufacturer-direct pricing", text: "No middlemen between our workshop and your counter — better landed cost, healthier margins." },
  { title: "Premium 925 sterling silver", text: "Every piece is 92.5% pure silver, purity-tested and stamped, with rhodium or gold finishes." },
  { title: "Extensive design library", text: "Thousands of live designs across earrings, rings, chains and more — with new drops every week." },
  { title: "Mixed-design ordering", text: "Enquire design by design for your assortment. No forced sets, low minimums per style." },
  { title: "Reliable replenishment", text: "Bestsellers held in ready stock, so reorders reach you fast and your shelves never thin out." },
  { title: "Retailer-focused sourcing", text: "A dedicated trade desk, GST invoicing and quotations built around how jewellery stores buy." },
]

export const manufacturingSteps = [
  { step: "01", title: "Sketch", text: "Idea and design concepts brought to life.", image: "/process/sketch-hd.jpg", alt: "A designer sketching jewellery designs, with prototypes on the desk", color: false },
  { step: "02", title: "CAD", text: "Precise digital modelling for accuracy and production readiness.", image: "/process/cad.jpg", alt: "The earring design modelled in CAD on a laptop screen", color: false },
  { step: "03", title: "3D Mould", text: "High-precision 3D printing for master moulds and production.", image: "/process/mould.jpg", alt: "3D-printed master moulds of the earrings", color: false },
  { step: "04", title: "Wax Injection", text: "Wax patterns created through injection for exact production.", image: "/process/wax-injection.jpg", alt: "Purple wax patterns being formed by an injection nozzle", color: true },
  { step: "05", title: "Diamond Setting", text: "Skilled stone setting on wax patterns for secure and precise placement.", image: "/process/stone-setting-hd.jpg", alt: "Tweezers holding a stone above a ring set in a bench vice", color: false },
  { step: "06", title: "Casting (Lost Wax)", text: "Lost-wax casting in certified 925 sterling silver alloy for detail and purity.", image: "/process/casting-hd.jpg", alt: "Molten metal being poured from a ladle into moulds", color: false },
  { step: "07", title: "Filing", text: "Removal of sprues and refining of shape and details by hand.", image: "/process/filing-hd.jpg", alt: "A jeweller filing a piece against the bench peg", color: false },
  { step: "08", title: "Polishing", text: "Multi-stage polishing for a smooth, bright finish.", image: "/process/polishing-hd.jpg", alt: "A ring being polished with a rotary tool", color: false },
  { step: "09", title: "Rhodium Plating", text: "Rhodium plating for enhanced shine, durability and tarnish resistance.", image: "/process/rhodium-plating.jpg", alt: "Earrings suspended over the rhodium plating bath", color: false },
  { step: "10", title: "Quality Check", text: "Final inspection for purity, finish, stone security and overall quality before dispatch.", image: "/process/quality-hd.jpg", alt: "A ring being checked with a jeweller's loupe", color: false },
] as const

/** Production capabilities — TODO: confirm figures with AVINA. */
export const stats = [
  { value: 18, suffix: "+", label: "Years of manufacturing" },
  { value: 5000, suffix: "+", label: "Live designs" },
  { value: 50000, suffix: "+", label: "Pieces produced monthly" },
  { value: 1200, suffix: "+", label: "Retail partners" },
]

export const capabilities = [
  "In-house casting & finishing",
  "Rhodium, gold & oxidised plating",
  "925 purity testing on every batch",
  "Ready stock on bestsellers",
  "Custom assortments for retailers",
  "Secure pan-India dispatch",
]

export const partnerSteps = [
  { title: "Register", text: "Share your store and GST details." },
  { title: "Send an enquiry", text: "Add any mix of designs to your cart and send it." },
  { title: "Get your quotation", text: "Trade prices and lead times within one working day." },
]

export const partnerImage = {
  src: u("1673131158656-84601f4d00ea"),
  alt: "Hands wearing fine silver rings and a delicate necklace against black",
}

/** One still from each factory video, in production order. */
export const factorySlides = [
  { image: "/process/factory-01.jpg", label: "Melting", alt: "A crucible of molten metal held over the casting machine" },
  { image: "/process/factory-02.jpg", label: "Casting", alt: "A worker operating the casting machine" },
  { image: "/process/factory-03.jpg", label: "Opening the moulds", alt: "A worker breaking out castings at a press" },
  { image: "/process/factory-04.jpg", label: "Cast trees", alt: "A hand holding freshly cast pieces on their trees" },
  { image: "/process/factory-05.jpg", label: "Grinding", alt: "Hands trimming a piece on a grinding wheel" },
  { image: "/process/factory-06.jpg", label: "Bench work", alt: "Hands working on a piece at the bench" },
  { image: "/process/factory-07.jpg", label: "Polishing", alt: "Gloved hands polishing a ring on a wheel" },
  { image: "/process/factory-08.jpg", label: "Detailing", alt: "A craftsman detailing a piece with a hand tool" },
  { image: "/process/factory-09.jpg", label: "Machine cutting", alt: "A bangle being cut on a machine" },
  { image: "/process/factory-10.jpg", label: "Plating", alt: "Pieces being lowered into the plating tanks" },
] as const

/* ───────── Jewellery for your special day ───────── */


/* ───────── How wholesale enquiries work (no online ordering) ───────── */
export const enquirySteps = [
  { step: "01", title: "Shortlist designs", text: "Browse the catalogue and tap “Add to cart” on any design — mix as many styles as you like." },
  { step: "02", title: "Send your enquiry", text: "Add quantities and your store details, then send it — or share the list on WhatsApp." },
  { step: "03", title: "Receive a quotation", text: "Our trade desk replies within one working day with trade prices, stock and lead times." },
  { step: "04", title: "Confirm & we manufacture", text: "Approve the quotation — ready stock is dispatched, made-to-order pieces go into production." },
] as const

/** Wholesale terms — TODO: confirm every figure with AVINA before launch. */
export const wholesaleTerms = [
  { label: "Minimum per design", value: "6 pcs" },
  { label: "Ready-stock dispatch", value: "2–4 days" },
  { label: "Made-to-order lead time", value: "15–25 days" },
  { label: "Custom & private label", value: "From 50 pcs" },
] as const
