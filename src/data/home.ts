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
  src: "/videos/silver-production.mp4",
  poster: "/videos/silver-production-poster.jpg",
  alt: "A jeweller heating and soldering a piece with a torch at a workshop bench",
  eyebrow: "Inside our workshop",
  title: "Made by hand, in Rajkot",
  subtitle: "Watch AVINA 925 silver jewellery in production",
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
}

/** Local product photos are served as-is; remote (Unsplash) images get size params. */
export const productImage = (image: string, w: number) =>
  image.startsWith("/") ? image : `${image}?auto=format&fit=crop&w=${w}&q=80`

export const earrings: Product[] = [
  { id: "HSER001", name: "Cupid’s Crush", code: "HSER001", kind: "925 Sterling Silver CZ Heart Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER001.jpg" },
  { id: "HSER002", name: "Starstruck", code: "HSER002", kind: "CZ Sunburst Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER002.jpg" },
  { id: "HSER003", name: "Heart on Loop", code: "HSER003", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER003.jpg" },
  { id: "HSER004", name: "Double the Love", code: "HSER004", kind: "925 Sterling Silver CZ Heart Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER004.jpg" },
  { id: "HSER005", name: "Love Within", code: "HSER005", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER005.jpg" },
  { id: "HSER006", name: "Petal Pop", code: "HSER006", kind: "925 Sterling Silver CZ Floral Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER006.jpg" },
  { id: "HSER007", name: "Love Hug", code: "HSER007", kind: "925 Sterling Silver CZ Heart Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER007.jpg" },
  { id: "HSER008", name: "Love in Motion", code: "HSER008", kind: "925 Sterling Silver CZ Heart Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER008.jpg" },
  { id: "HSER009", name: "Nova Medallion", code: "HSER009", kind: "925 Sterling Silver CZ Stud Earrings", collection: "The Celestial Edit", category: "Earrings", image: "/products/HSER009.jpg" },
  { id: "HSER010", name: "Angel Glow", code: "HSER010", kind: "925 Sterling Silver CZ Stud Earrings", collection: "CZ Collection", category: "Earrings", image: "/products/HSER010.jpg" },
  { id: "HSER011", name: "Heartburst", code: "HSER011", kind: "925 Sterling Silver CZ Floral Heart Stud Earrings", collection: "The Love Bloom Edit", category: "Earrings", image: "/products/HSER011.jpg" },
  { id: "HSER012", name: "Butterfly Effect", code: "HSER012", kind: "925 Sterling Silver CZ Butterfly Stud Earrings", collection: "The Wings Edit", category: "Earrings", image: "/products/HSER012.jpg" },
]

export const rings: Product[] = [
  { id: "HSR001", name: "Bloom Drift", code: "HSR001", kind: "925 Sterling Silver CZ Floral Ring", collection: "The Bloom Edit", category: "Rings", image: "/products/HSR001.jpg" },
  { id: "HSR002", name: "Eternal Twist", code: "HSR002", kind: "925 Sterling Silver CZ Infinity Ring", collection: "The Forever Edit", category: "Rings", image: "/products/HSR002.jpg" },
  { id: "HSR003", name: "Sparkle Sway", code: "HSR003", kind: "925 Sterling Silver CZ Crossover Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR003.jpg" },
  { id: "HSR004", name: "Deco Royale", code: "HSR004", kind: "925 Sterling Silver CZ Filigree Statement Ring", collection: "The Royale Edit", category: "Rings", image: "/products/HSR004.jpg" },
  { id: "HSR005", name: "Crossover Crush", code: "HSR005", kind: "925 Sterling Silver CZ Statement Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR005.jpg" },
  { id: "HSR006", name: "Dazzle Drift", code: "HSR006", kind: "925 Sterling Silver CZ Sculptural Ring", collection: "The Statement Edit", category: "Rings", image: "/products/HSR006.jpg" },
  { id: "HSR007", name: "Heart Halo", code: "HSR007", kind: "925 Sterling Silver CZ Heart Ring", collection: "The Love Edit", category: "Rings", image: "/products/HSR007.jpg" },
  { id: "HSR008", name: "Marquise Muse", code: "HSR008", kind: "925 Sterling Silver CZ Pavé Ring", collection: "The Signature Edit", category: "Rings", image: "/products/HSR008.jpg" },
  { id: "HSR009", name: "Celeste Flow", code: "HSR009", kind: "925 Sterling Silver CZ Crossover Ring", collection: "The Celeste Collection", category: "Rings", image: "/products/HSR009.jpg" },
  { id: "HSR010", name: "Orbit Kiss", code: "HSR010", kind: "925 Sterling Silver CZ Spiral Ring", collection: "The Celestial Collection", category: "Rings", image: "/products/HSR010.jpg" },
  { id: "HSR011", name: "Starfall", code: "HSR011", kind: "925 Sterling Silver CZ Floating Cluster Ring", collection: "The Celestial Collection", category: "Rings", image: "/products/HSR011.jpg" },
  { id: "HSR012", name: "Bloomfinity", code: "HSR012", kind: "925 Sterling Silver Floral CZ Ring", collection: "The Floral Luxe Collection", category: "Rings", image: "/products/HSR012.jpg" },
  { id: "HSR013", name: "Arabesque", code: "HSR013", kind: "925 Sterling Silver CZ Scrollwork Ring", collection: "The Royal Elegance Collection", category: "Rings", image: "/products/HSR013.jpg" },
  { id: "HSR014", name: "Vineora", code: "HSR014", kind: "925 Sterling Silver CZ Botanical Vine Ring", collection: "The Botanical Luxe Collection", category: "Rings", image: "/products/HSR014.jpg" },
  { id: "HSR015", name: "Ivyelle", code: "HSR015", kind: "925 Sterling Silver CZ Double Row Leaf Ring", collection: "The Botanical Luxe Collection", category: "Rings", image: "/products/HSR015.jpg" },
  { id: "HSR016", name: "Aurelle", code: "HSR016", kind: "925 Sterling Silver Double Pavé Openwork Ring", collection: "The Celestial Elegance Collection", category: "Rings", image: "/products/HSR016.jpg" },
]

export const allProducts: Product[] = [...earrings, ...rings]
const byCode = (code: string) => allProducts.find((p) => p.code === code)!

export const categories = [
  { label: "Earrings", href: "/category/earrings", image: "/products/HSER011.jpg", count: `${earrings.length} designs` },
  { label: "Rings", href: "/category/rings", image: "/products/HSR012.jpg", count: `${rings.length} designs` },
] as const

/** Four ways into the range — every design belongs to exactly one theme. */
export const collectionThemes = [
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
].map((t) => ({ ...t, cover: byCode(t.cover), products: t.codes.map(byCode) }))

export type CollectionTheme = (typeof collectionThemes)[number]

export const advantages = [
  { title: "Manufacturer-direct pricing", text: "No middlemen between our workshop and your counter — better landed cost, healthier margins." },
  { title: "Premium 925 sterling silver", text: "Every piece is 92.5% pure silver, purity-tested and stamped, with rhodium or gold finishes." },
  { title: "Extensive design library", text: "Thousands of live designs across earrings, rings, chains and more — with new drops every week." },
  { title: "Mixed-design ordering", text: "Enquire design by design for your assortment. No forced sets, low minimums per style." },
  { title: "Reliable replenishment", text: "Bestsellers held in ready stock, so reorders reach you fast and your shelves never thin out." },
  { title: "Retailer-focused sourcing", text: "A dedicated trade desk, GST invoicing and quotations built around how jewellery stores buy." },
]

export const manufacturingSteps = [
  { step: "01", title: "Casting", text: "Precision lost-wax casting in certified 925 sterling silver alloy, batch-tested for purity.", image: "/process/casting.jpg", alt: "Molten metal pouring from a crucible during casting" },
  { step: "02", title: "Finishing", text: "Sprues removed, edges filed and every surface hand-shaped at the jeweller's bench.", image: "/process/finishing.jpg", alt: "A jeweller filing a metal piece at the finishing bench" },
  { step: "03", title: "Polishing", text: "Multi-stage tumbling and hand polishing for a clean, mirror-bright surface.", image: "/process/polishing.jpg", alt: "Hands polishing a silver chain with a rotary tool" },
  { step: "04", title: "Plating", text: "Rhodium, gold and oxidised finishes applied in-house for lasting colour and shine.", image: "/process/plating.jpg", alt: "Gloved hands holding a ring at the plating station" },
  { step: "05", title: "Quality Control", text: "Purity, weight, stone-setting, clasp and finish checks on every piece before dispatch.", image: "/process/quality-loupe.jpg", alt: "A jeweller holding a silver ring and a loupe for the final quality check" },
  { step: "06", title: "Production & Dispatch", text: "Ready stock on bestsellers, scheduled production runs and secure packing for pan-India delivery.", image: "/process/avina-packaging.jpg", alt: "AVINA Direct 925 Silver branded packaging: shopping bag, ribboned gift box and ring box" },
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
  { title: "Get approved", text: "Unlock trade pricing within 24 hours." },
  { title: "Enquire & reorder", text: "Send enquiries for any mix of designs; we quote within a day." },
]

export const partnerImage = {
  src: u("1673131158656-84601f4d00ea"),
  alt: "Hands wearing fine silver rings and a delicate necklace against black",
}

export const manufacturingHero = {
  src: u("1772442126046-29faff1ad234"),
  alt: "Artisan working at a jewellery-making bench",
}

/* ───────── Discover the complete looks (shop-the-look hotspots) ───────── */

export type LookHotspot = { x: number; y: number; product: Product }

export const completeLooks: { id: string; title: string; image: string; alt: string; hotspots: LookHotspot[] }[] = [
  {
    id: "look-daylight",
    title: "The Daylight Look",
    image: u("1611653842967-39eb011b2ca3"),
    alt: "Model in a white shirt wearing silver earrings",
    hotspots: [{ x: 51, y: 45, product: byCode("HSER005") }],
  },
  {
    id: "look-evening",
    title: "The Evening Look",
    image: u("1632325707710-2bce161b7642"),
    alt: "Model wearing a sparkling silver stud earring",
    hotspots: [{ x: 80, y: 23, product: byCode("HSER011") }],
  },
]

/* ───────── Jewellery for your special day ───────── */


/* ───────── How wholesale enquiries work (no online ordering) ───────── */
export const enquirySteps = [
  { step: "01", title: "Shortlist designs", text: "Browse the catalogue and tap “Add to enquiry” on any design — mix as many styles as you like." },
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
