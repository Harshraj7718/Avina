import { siteConfig } from "@/config/site"

/** Organization + LocalBusiness structured data (schema.org) for the whole site. */
export function organizationJsonLd() {
  const { address, contact } = siteConfig
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        url: siteConfig.url,
        logo: `${siteConfig.url}/brand/avina-925-logo.png`,
        description: siteConfig.description,
        foundingDate: String(siteConfig.foundingYear),
        email: contact.email,
        telephone: contact.phone,
        taxID: siteConfig.gstin,
        sameAs: siteConfig.socials.map((s) => s.href),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            telephone: contact.phone,
            email: contact.email,
            areaServed: "IN",
            availableLanguage: ["en", "hi"],
          },
        ],
      },
      {
        "@type": "JewelryStore",
        "@id": `${siteConfig.url}/#store`,
        name: siteConfig.name,
        parentOrganization: { "@id": `${siteConfig.url}/#organization` },
        url: siteConfig.url,
        telephone: contact.phone,
        image: `${siteConfig.url}${siteConfig.ogImage}`,
        priceRange: "₹₹",
        address: {
          "@type": "PostalAddress",
          streetAddress: `${address.street}, ${address.locality}`,
          addressLocality: address.city,
          addressRegion: address.region,
          postalCode: address.postalCode,
          addressCountry: address.country,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "10:00",
          closes: "19:00",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        publisher: { "@id": `${siteConfig.url}/#organization` },
        inLanguage: "en-IN",
      },
    ],
  }
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  )
}
