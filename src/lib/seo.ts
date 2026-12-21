import type { Metadata } from "next";
import { openingHours, site } from "./site";
import { categories, services } from "./data/services";

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} · ${site.shortName}`,
      description,
      url: path,
      siteName: site.name,
      locale: site.locale,
      type: "website",
    },
  };
}

/** schema.org HairSalon (LocalBusiness) with verified data only. */
export function localBusinessJsonLd() {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  return {
    "@context": "https://schema.org",
    "@type": "HairSalon",
    "@id": `${site.url}/#salon`,
    name: site.name,
    url: site.url,
    telephone: "+49 611 25402",
    email: site.email,
    hasMap: site.google.mapsUrl,
    areaServed: { "@type": "City", name: "Wiesbaden" },
    description: "Friseursalon in Wiesbaden-Schierstein für Damen, Herren und Kinder: Schnitt, Farbe, Balayage, Styling, Pflege und Beauty.",
    image: `${site.url}/brand/logo-original-source.png`,
    logo: `${site.url}/brand/logo-original-source.png`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      postalCode: site.address.zip,
      addressLocality: `${site.address.city}-${site.address.district}`,
      addressRegion: "Hessen",
      addressCountry: "DE",
    },
    openingHoursSpecification: openingHours
      .filter((h) => h.open)
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${days[h.day]}`,
        opens: h.open,
        closes: h.close,
      })),
    sameAs: [site.social.instagram, site.social.facebook],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Preisliste",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        itemListElement: services
          .filter((s) => s.categoryId === c.id && s.active)
          .map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name },
            priceSpecification: {
              "@type": "PriceSpecification",
              minPrice: s.priceFromCents / 100,
              priceCurrency: "EUR",
            },
          })),
      })),
    },
  };
}

export function jsonLdScript(data: unknown) {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}
