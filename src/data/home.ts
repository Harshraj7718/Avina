/**
 * Homepage content. Imagery is from Unsplash (free licence) as stand-ins —
 * replace with AVINA's own campaign and product photography before launch.
 * Figures marked TODO are placeholders.
 */

const u = (id: string) => `https://images.unsplash.com/photo-${id}`

export const announcements = [
  "Manufacturer-direct 925 sterling silver · Pan-India delivery",
  "Mixed-design ordering — build your assortment, piece by piece",
  "GST invoicing on every order · Register as a retail partner",
]

/** Section 1 — copy from the brief; stays fixed while the campaign images rotate. */
export const heroCopy = {
  title: "Your Jewellery Business. Our Manufacturing Expertise.",
  text: "Discover premium 925 sterling silver jewellery, sourced directly from the manufacturer.",
  primary: { label: "Explore Collections", href: "/collections" },
  secondary: { label: "Become an AVINA Retail Partner", href: "/retail-partner" },
} as const

export const heroSlides = [
  {
    image: u("1475179593777-bd12fd56b85d"),
    alt: "Model wearing sterling silver drop earrings in soft coastal light",
    eyebrow: "AVINA DIRECT · 925 Sterling Silver",
    position: "object-[50%_35%]",
  },
  {
    image: u("1633934542430-0905ccb5f050"),
    alt: "Close-up of hands layered with silver rings and fine necklaces",
    eyebrow: "Manufacturer-direct · Wholesale only",
    position: "object-center",
  },
  {
    image: u("1636972708846-7988b903a53c"),
    alt: "Model with statement drop earrings in warm evening light",
    eyebrow: "New designs every week",
    position: "object-[50%_25%]",
  },
] as const

/**
 * "What's New in 2026" campaign film. Stand-in clip from Mixkit (free licence,
 * Mixkit #50782), re-encoded without audio — replace with AVINA's own season film.
 */
export const seasonVideo = {
  src: "/videos/fall-winter-2026.mp4",
  poster: "/videos/fall-winter-2026-poster.jpg",
  alt: "Campaign film: model wearing statement jewellery from the Fall-Winter 2026 collection",
  eyebrow: "Fall–Winter",
  title: "What's New in 2026",
  subtitle: "Discover the new Fall-Winter 2026 collection",
  text: "Fresh statement and everyday designs in 925 sterling silver — available to order now for the festive and wedding season.",
  href: "/collections/fall-winter-2026",
} as const

/** Section intros (headings + supporting copy) for sections 2, 3 and 5. */
export const sectionCopy = {
  categories: {
    eyebrow: "925 Sterling Silver",
    title: "Shop by Category",
    text: "Earrings, studs, rings, necklaces, pendants and bracelets — every design photographed, specified and ready to order.",
  },
  collections: {
    eyebrow: "Curated by our studio",
    title: "Featured Collections",
    text: "Curated collections captured in editorial campaigns — cohesive design stories that are easy to merchandise and simple to reorder.",
  },
  manufacturing: {
    eyebrow: "Manufacturing & Craftsmanship",
    text: "Every AVINA piece is made in our own facility — from casting and finishing to polishing, plating and quality control. Owning each stage of production is how we keep quality consistent, lead times reliable and pricing manufacturer-direct.",
  },
} as const

export const categories = [
  { label: "Earrings", href: "/category/earrings", image: u("1713004539634-a6694a83f3d9"), count: "1,240 designs" },
  { label: "Studs", href: "/category/studs", image: u("1769151591224-2eee6793b885"), count: "860 designs" },
  { label: "Rings", href: "/category/rings", image: u("1589674781759-c21c37956a44"), count: "1,120 designs" },
  { label: "Necklaces", href: "/category/necklaces", image: u("1676329947145-99145926d3eb"), count: "640 designs" },
  { label: "Pendants", href: "/category/pendants", image: u("1598560917505-59a3ad559071"), count: "720 designs" },
  { label: "Bracelets", href: "/category/bracelets", image: u("1676301086281-e65f219c7f22"), count: "410 designs" },
] as const

export const moreCategories = [
  { label: "Chains", href: "/category/chains" },
  { label: "Anklets", href: "/category/anklets" },
  { label: "Men's Jewellery", href: "/collections/mens" },
  { label: "Lightweight Jewellery", href: "/collections/lightweight" },
]

export const featuredCollections = [
  {
    name: "Bold Collection",
    tagline: "Sculpted links, layered chains, polished weight",
    image: u("1610702422639-102e738549fd"),
    alt: "Model in a black top wearing layered sterling silver chains",
    href: "/collections/bold",
  },
  {
    name: "Tubogas Collection",
    tagline: "Flexible silver, soft light, effortless shine",
    image: u("1611652032931-10fc009c980a"),
    alt: "Model in a white shirt wearing a fine sterling silver necklace",
    href: "/collections/tubogas",
  },
] as const

export type Product = {
  id: string
  name: string
  code: string
  weight: string
  category: string
  image: string
  badge?: "New" | "Bestseller" | "Lightweight"
}

export const newArrivals: Product[] = [
  { id: "p1", name: "Orbit Hoop Earrings", code: "AVE-2041", weight: "4.2 g", category: "Earrings", image: u("1765464281313-b3844388b316"), badge: "New" },
  { id: "p2", name: "Fleur Cluster Ring", code: "AVR-1187", weight: "3.8 g", category: "Rings", image: u("1583937443566-6fe1a1c6e400"), badge: "New" },
  { id: "p3", name: "Tree of Life Pendant", code: "AVP-0932", weight: "2.6 g", category: "Pendants", image: u("1636103952204-0b738c225264"), badge: "Lightweight" },
  { id: "p4", name: "Halo Drop Pendant", code: "AVP-0957", weight: "3.1 g", category: "Pendants", image: u("1589128777073-263566ae5e4d"), badge: "New" },
  { id: "p5", name: "Classic Cable Chain", code: "AVC-0410", weight: "9.5 g", category: "Chains", image: u("1605884878538-6468614df578") },
  { id: "p6", name: "Serpentine Cuff", code: "AVB-0618", weight: "14.0 g", category: "Bracelets", image: u("1639065643006-e217c4fee12e"), badge: "New" },
  { id: "p7", name: "Ocean Sapphire Pendant", code: "AVP-0974", weight: "3.4 g", category: "Pendants", image: u("1599643477877-530eb83abc8e") },
  { id: "p8", name: "Crossover Pavé Ring", code: "AVR-1203", weight: "4.6 g", category: "Rings", image: u("1550368566-f9cc32d7392d"), badge: "New" },
]

export const bestsellers: Product[] = [
  { id: "b1", name: "Filigree Dome Studs", code: "AVS-0311", weight: "2.9 g", category: "Studs", image: u("1713004539634-a6694a83f3d9"), badge: "Bestseller" },
  { id: "b2", name: "Petal Halo Studs", code: "AVS-0288", weight: "1.8 g", category: "Studs", image: u("1769151591224-2eee6793b885"), badge: "Lightweight" },
  { id: "b3", name: "Twin Pavé Band", code: "AVR-0902", weight: "4.1 g", category: "Rings", image: u("1589674781759-c21c37956a44"), badge: "Bestseller" },
  { id: "b4", name: "Heart Station Necklace", code: "AVN-0544", weight: "3.6 g", category: "Necklaces", image: u("1676329947145-99145926d3eb"), badge: "Bestseller" },
  { id: "b5", name: "Cushion Solitaire Pendant", code: "AVP-0711", weight: "3.3 g", category: "Pendants", image: u("1598560917505-59a3ad559071") },
  { id: "b6", name: "Heart Charm Bracelet", code: "AVB-0472", weight: "6.8 g", category: "Bracelets", image: u("1676301086281-e65f219c7f22"), badge: "Bestseller" },
  { id: "b7", name: "Laurel Statement Earrings", code: "AVE-1720", weight: "7.4 g", category: "Earrings", image: u("1693212793204-bcea856c75fe") },
  { id: "b8", name: "Blossom Cluster Ring", code: "AVR-0866", weight: "5.2 g", category: "Rings", image: u("1762505464779-17f78cbfa8b4"), badge: "Bestseller" },
]

export const advantages = [
  { title: "Manufacturer-direct pricing", text: "No middlemen between our workshop and your counter — better landed cost, healthier margins." },
  { title: "Premium 925 sterling silver", text: "Every piece is 92.5% pure silver, purity-tested and stamped, with rhodium or gold finishes." },
  { title: "Extensive design library", text: "Thousands of live designs across earrings, rings, chains and more — with new drops every week." },
  { title: "Mixed-design ordering", text: "Build your assortment design by design. No forced sets, low minimums per style." },
  { title: "Reliable replenishment", text: "Bestsellers held in ready stock, so reorders reach you fast and your shelves never thin out." },
  { title: "Retailer-focused sourcing", text: "A dedicated trade desk, GST invoicing and quotations built around how jewellery stores buy." },
]

export const manufacturingSteps = [
  { step: "01", title: "Casting", text: "Precision lost-wax casting in certified 925 sterling silver alloy, batch-tested for purity.", image: u("1623304741393-54f6c11c0da6"), alt: "Craftsman working a piece of cast metal" },
  { step: "02", title: "Finishing", text: "Sprues removed, edges filed and every surface hand-shaped at the jeweller's bench.", image: u("1786840320410-a7bec09c393c"), alt: "Jeweller using a saw to shape a silver ring" },
  { step: "03", title: "Polishing", text: "Multi-stage tumbling and hand polishing for a clean, mirror-bright surface.", image: u("1628058494685-6c2f796ac24a"), alt: "Hands holding a jewellery tool while polishing" },
  { step: "04", title: "Plating", text: "Rhodium, gold and oxidised finishes applied in-house for lasting colour and shine.", image: u("1764760214881-69e2a3198c11"), alt: "Craftsman in an apron working in the plating workshop" },
  { step: "05", title: "Quality Control", text: "Purity, weight, stone-setting, clasp and finish checks on every piece before dispatch.", image: u("1772470091578-534d72103823"), alt: "Craftsman with magnifying loupes inspecting work" },
  { step: "06", title: "Production & Dispatch", text: "Ready stock on bestsellers, scheduled production runs and secure packing for pan-India delivery.", image: u("1772442125267-7640b4b5f2fe"), alt: "Artisan finishing pieces at a jewellery workbench" },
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
  { title: "Order & reorder", text: "Build mixed-design orders anytime." },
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
    title: "The Daylight Set",
    image: u("1611653842967-39eb011b2ca3"),
    alt: "Model in a white shirt wearing silver drop earrings and a fine beaded necklace",
    hotspots: [
      { x: 51, y: 45, product: { id: "l1", name: "Crystal Drop Earrings", code: "AVE-2210", weight: "3.4 g", category: "Earrings", image: u("1713004539634-a6694a83f3d9") } },
      { x: 44, y: 74, product: { id: "l2", name: "Satellite Bead Necklace", code: "AVN-0618", weight: "4.9 g", category: "Necklaces", image: u("1676329947145-99145926d3eb") } },
    ],
  },
  {
    id: "look-evening",
    title: "The Evening Set",
    image: u("1632325707710-2bce161b7642"),
    alt: "Model wearing a halo stud earring and a fine silver pendant necklace",
    hotspots: [
      { x: 80, y: 23, product: { id: "l3", name: "Halo Drop Studs", code: "AVS-0352", weight: "2.2 g", category: "Studs", image: u("1769151591224-2eee6793b885") } },
      { x: 49, y: 89, product: { id: "l4", name: "Emerald-Cut Halo Pendant", code: "AVP-1012", weight: "3.0 g", category: "Pendants", image: u("1598560917505-59a3ad559071") } },
      { x: 74, y: 64, product: { id: "l5", name: "Fine Diamond-Cut Chain", code: "AVC-0455", weight: "2.8 g", category: "Chains", image: u("1605884878538-6468614df578") } },
    ],
  },
]

/* ───────── Jewellery for your special day ───────── */

export const specialDay = {
  title: "Bridal & Ceremony",
  image: u("1740674570259-a47d713a2976"),
  alt: "Bride in a maroon lehenga wearing a statement silver and pearl necklace set",
  href: "/collections/bridal",
  products: [
    { id: "s1", name: "Solitaire Bridal Duo", code: "AVR-1301", weight: "5.6 g", category: "Rings", image: u("1587947330318-88fcd9055420") },
    { id: "s2", name: "Oval Halo Ring", code: "AVR-1288", weight: "3.9 g", category: "Rings", image: u("1499899833954-5ecd9439d17f") },
    { id: "s3", name: "Cascade Bridal Necklace", code: "AVN-0802", weight: "28.5 g", category: "Necklaces", image: u("1744369382892-eb5b6a2fdc6f") },
    { id: "s4", name: "Pear Halo Ring", code: "AVR-1294", weight: "4.2 g", category: "Rings", image: u("1605100804567-1ffe942b5cd6") },
    { id: "s5", name: "Crystal Tennis Bracelet", code: "AVB-0705", weight: "11.2 g", category: "Bracelets", image: u("1573408301185-9146fe634ad0") },
    { id: "s6", name: "Cushion Halo Ring", code: "AVR-1276", weight: "4.4 g", category: "Rings", image: u("1613945407943-59cd755fd69e") },
  ] satisfies Product[],
}
