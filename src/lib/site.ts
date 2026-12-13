/**
 * Verified business information.
 * Sources: flyer, https://qr-link4all.com/flair-elegance, https://qr-link4all.com/flair-impressum
 * Do not add unverified data here.
 */
export const site = {
  name: "Hair Salon – Flair and Elegance",
  shortName: "Flair and Elegance",
  /* set NEXT_PUBLIC_SITE_URL once the official domain is connected; on Vercel the
     deployment URL is used meanwhile (canonical/OG links then match the preview host) */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
    (process.env.VERCEL_URL && `https://${process.env.VERCEL_URL}`) ||
    "http://localhost:3000",
  locale: "de_DE",
  address: {
    street: "Heinrich-Zille-Straße 25",
    zip: "65201",
    city: "Wiesbaden",
    district: "Schierstein",
    country: "DE",
  },
  phone: { display: "0611 25402", href: "tel:+4961125402" },
  email: "emma.funda@gmx.de",
  legalEntity: "Funda Toksun und Eman Batrus Mekhaeel GbR",
  social: {
    instagram: "https://www.instagram.com/flair_and_elegance",
    facebook: "https://www.facebook.com/share/16ERdzuNUL/",
    whatsapp: "https://whatsapp.com/channel/0029Vb4c4ZRJpe8dHYi2UR24",
  },
  google: {
    placeId: "ChIJNfcZIn2VvUcRcQPcBkWacMo",
    reviewUrl:
      "https://search.google.com/local/writereview?placeid=ChIJNfcZIn2VvUcRcQPcBkWacMo",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Heinrich-Zille-Stra%C3%9Fe+25+65201+Wiesbaden&query_place_id=ChIJNfcZIn2VvUcRcQPcBkWacMo",
  },
  /** Shown while temporary stock imagery and preview features are in use. */
  previewMode: true,
} as const;

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sonntag

/** Opening hours (Europe/Berlin). Future source: Supabase `salon_hours`. */
export const openingHours: { day: Weekday; label: string; short: string; open?: string; close?: string }[] = [
  { day: 1, label: "Montag", short: "Mo" },
  { day: 2, label: "Dienstag", short: "Di", open: "09:00", close: "18:00" },
  { day: 3, label: "Mittwoch", short: "Mi", open: "09:00", close: "18:00" },
  { day: 4, label: "Donnerstag", short: "Do", open: "09:00", close: "18:00" },
  { day: 5, label: "Freitag", short: "Fr", open: "09:00", close: "18:00" },
  { day: 6, label: "Samstag", short: "Sa", open: "09:00", close: "14:00" },
  { day: 0, label: "Sonntag", short: "So" },
];

export const hoursSummary = [
  { days: "Dienstag – Freitag", time: "09:00 – 18:00" },
  { days: "Samstag", time: "09:00 – 14:00" },
  { days: "Sonntag & Montag", time: "geschlossen" },
];

export type NavItem = { href: string; label: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  { href: "/", label: "Startseite" },
  {
    href: "/damen",
    label: "Damen",
    children: [
      { href: "/damen/leistungen", label: "Leistungen" },
      { href: "/damen/preise", label: "Preise" },
      { href: "/damen/galerie", label: "Galerie" },
      { href: "/damen/faq", label: "FAQ" },
      { href: "/damen/termin-buchen", label: "Termin buchen" },
    ],
  },
  {
    href: "/herren",
    label: "Herren",
    children: [
      { href: "/herren/leistungen", label: "Leistungen" },
      { href: "/herren/preise", label: "Preise" },
      { href: "/herren/galerie", label: "Galerie" },
      { href: "/herren/faq", label: "FAQ" },
      { href: "/herren/termin-buchen", label: "Termin buchen" },
    ],
  },
  { href: "/ueber-uns", label: "Über uns" },
  { href: "/unsere-arbeiten", label: "Unsere Arbeiten" },
  { href: "/bewertungen", label: "Bewertungen" },
  { href: "/termin-buchen", label: "Online-Terminbuchung" },
  { href: "/kontakt", label: "Kontakt & Anfahrt" },
];

export const legalNav: NavItem[] = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutz" },
];
