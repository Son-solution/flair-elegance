import type { Service, ServiceCategory } from "../types";

/**
 * Verified price list — source: Preisliste-Flair.pdf (link4all.s3…/Preisliste-Flair.pdf).
 * All prices are "ab" prices. Durations are unknown and intentionally null.
 * Category audiences are the default assignment and will be editable
 * in the dashboard ("Leistungen & Preise").
 */
export const categories: ServiceCategory[] = [
  { id: "cat-damen", slug: "damen", name: "Damen", audiences: ["damen"], sortOrder: 1, active: true },
  { id: "cat-herren", slug: "herren", name: "Herren", audiences: ["herren"], sortOrder: 2, active: true },
  { id: "cat-farbe", slug: "farbe", name: "Farbe", audiences: ["damen", "herren"], sortOrder: 3, active: true },
  { id: "cat-beauty", slug: "beauty", name: "Beauty", audiences: ["damen", "herren"], sortOrder: 4, active: true },
  { id: "cat-kinder", slug: "kinder", name: "Kinder", audiences: ["damen", "herren"], sortOrder: 5, active: true },
];

const s = (
  id: string,
  categoryId: string,
  name: string,
  euros: number,
  sortOrder: number,
  extra: Partial<Service> = {},
): Service => ({
  id,
  categoryId,
  name,
  priceFromCents: euros * 100,
  priceIsFrom: true,
  durationMinutes: null,
  bufferAfterMinutes: null,
  sortOrder,
  active: true,
  ...extra,
});

export const services: Service[] = [
  s("d-wsf", "cat-damen", "Waschen · Schneiden · Föhnen", 50, 1),
  s("d-wst", "cat-damen", "Waschen · Schneiden · Trocken", 35, 2),
  s("d-wfs", "cat-damen", "Waschen · Föhnen · Styling", 33, 3),
  s("d-neu", "cat-damen", "Neuschnitt / Langhaar ab Schulter", 60, 4),

  s("h-wsf", "cat-herren", "Waschen · Schneiden · Föhnen", 28, 1),

  s("k-schnitt", "cat-kinder", "Haarschnitt", 20, 1),

  s("f-ansatz", "cat-farbe", "Ansatzfarbe inkl. Kur", 41, 1),
  s("f-komplett", "cat-farbe", "Komplettfarbe inkl. Kur", 55, 2),
  s("f-straehnen", "cat-farbe", "Strähnen / Halber Kopf", 50, 3),
  s("f-glossing", "cat-farbe", "Glossing", 20, 4),
  s("f-balayage", "cat-farbe", "Balayage / Glossing inkl. Kur", 200, 5, { audiences: ["damen"] }),
  s("f-dauerwelle", "cat-farbe", "Dauerwelle", 48, 6),
  s("f-kur", "cat-farbe", "Kur", 8, 7),

  s("b-steck", "cat-beauty", "Steckfrisur / Make-up", 75, 1, { audiences: ["damen"] }),
  s("b-brauen", "cat-beauty", "Augenbrauen formen", 8, 2),
  s("b-braunfarbe", "cat-beauty", "Augenbrauenfarbe", 10, 3),
  s("b-wimpern", "cat-beauty", "Wimpern färben", 12, 4),
  s("b-brauen-lippe", "cat-beauty", "Augenbrauen & Oberlippe", 15, 5, { audiences: ["damen"] }),
];
