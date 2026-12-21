import { Suspense } from "react"
import { PublicOnly } from "@/components/site-chrome"
import { Tracker } from "@/components/analytics/tracker"
import type { Metadata, Viewport } from "next"
import {
  Allura,
  Bodoni_Moda,
  Cinzel,
  Cormorant_Garamond,
  Gilda_Display,
  Great_Vibes,
  Italiana,
  Jost,
  Libre_Caslon_Display,
  Marcellus,
  Mrs_Saint_Delafield,
  Prata,
  Space_Mono,
} from "next/font/google"
import "./globals.css"

import { siteConfig } from "@/config/site"
import { JsonLd, organizationJsonLd } from "@/lib/schema"
import { EnquiryProvider } from "@/components/enquiry/enquiry-provider"
import { INTRO_KEY } from "@/components/intro/intro-key"
import { SitePreloader } from "@/components/intro/site-preloader"
import { CookieConsent } from "@/components/consent/cookie-consent"

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
})

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  display: "swap",
})

/*
 * The 15 luxury type styles from the brand moodboard, matched to free Google
 * fonts (self-hosted by next/font). Each has one job sized for legibility:
 * sans for small UI text, serifs for headings and names, scripts only for
 * large decorative accents. Only the body and heading fonts are preloaded.
 */
// 03 Velora — modern display · hero headline
const italiana = Italiana({ variable: "--ff-velora", subsets: ["latin"], weight: "400", display: "swap" })
// 07 Radiant — elegant serif caps · "Direct · 925 Silver" logo tagline
const cinzel = Cinzel({ variable: "--ff-radiant", subsets: ["latin"], weight: ["400"], display: "swap", preload: false })
// 08 Chérie — stylish serif · big figures and stats
const bodoni = Bodoni_Moda({ variable: "--ff-cherie", subsets: ["latin"], weight: ["400"], style: ["normal", "italic"], display: "swap", preload: false })
// 09 Lys — modern display · product names
const gilda = Gilda_Display({ variable: "--ff-lys", subsets: ["latin"], weight: "400", display: "swap", preload: false })
// 11 Noir — high-contrast serif · statement CTA headline. Kept light on purpose
// (no heavy weights on the site): Bodoni Moda 400 italic + roman, shared with 08.
// 12 Éclat — modern serif · advantage and trust titles
const caslon = Libre_Caslon_Display({ variable: "--ff-eclat", subsets: ["latin"], weight: "400", display: "swap", preload: false })
// 13 Vanity — clean serif caps · navigation
const marcellus = Marcellus({ variable: "--ff-vanity", subsets: ["latin"], weight: "400", display: "swap" })
// 15 Précieuse — luxury serif · category names
const prata = Prata({ variable: "--ff-precieuse", subsets: ["latin"], weight: "400", display: "swap", preload: false })
// 02 Amalfi — signature script · signatures
const allura = Allura({ variable: "--ff-amalfi", subsets: ["latin"], weight: "400", display: "swap", preload: false })
// 10 Fleur — script · section accents
const greatVibes = Great_Vibes({ variable: "--ff-fleur", subsets: ["latin"], weight: "400", display: "swap", preload: false })
// 14 Blush — handwritten script · season film accent
const delafield = Mrs_Saint_Delafield({ variable: "--ff-blush", subsets: ["latin"], weight: "400", display: "swap", preload: false })

// Technical mono used by the admin sign-in field (only downloaded where it is used)
const spaceMono = Space_Mono({ variable: "--ff-spacemono", subsets: ["latin"], weight: "400", display: "swap", preload: false })

const fontVariables = [
  jost.variable, // 05 Aura — clean sans · body, buttons, labels
  cormorant.variable, // 01 Lumière — modern serif · section headings
  italiana.variable,
  cinzel.variable,
  bodoni.variable,
  gilda.variable,
  caslon.variable,
  marcellus.variable,
  prata.variable,
  allura.variable,
  greatVibes.variable,
  delafield.variable,
  spaceMono.variable,
].join(" ")

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — 925 Sterling Silver Jewellery, Manufacturer Direct`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "925 sterling silver jewellery wholesale",
    "silver jewellery manufacturer India",
    "wholesale silver earrings",
    "B2B jewellery wholesale enquiry",
    "silver jewellery for retailers",
    "AVINA",
  ],
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Manufacturer-direct 925 Silver Jewellery`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Manufacturer-direct 925 Silver Jewellery`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: "#0f1d38",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${fontVariables} h-full antialiased`} suppressHydrationWarning>
      <head>
        {/* Before first paint: skip the intro if it already played this session */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("${INTRO_KEY}")==="1")document.documentElement.classList.add("intro-seen")}catch(e){}`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-ivory text-navy">
        <Suspense fallback={null}>
          <PublicOnly>
            <SitePreloader />
          </PublicOnly>
        </Suspense>
        <a
          href="#main"
          className="sr-only z-[100] bg-navy px-4 py-2 text-ivory focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <EnquiryProvider>{children}</EnquiryProvider>
        <Suspense fallback={null}>
          <PublicOnly>
            <CookieConsent />
          </PublicOnly>
          <Tracker />
        </Suspense>
      </body>
    </html>
  )
}
