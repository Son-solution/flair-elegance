import type { BeforeAfterPair, ServiceMedia } from "../types";

/**
 * Service photography — the ONLY images the future dashboard will manage.
 *
 * Every entry belongs to one individual service (Service.id from ./services.ts),
 * so each service can carry its own gallery, its own main photograph, its own
 * order and its own before/after pairs. In Phase 3 this file is replaced by the
 * Supabase tables `service_media` / `before_after_pairs` + storage uploads; the
 * public site reads it exclusively through src/lib/repository.ts.
 *
 * Source: real salon photographs supplied by the owners (client-assets, 2026-12-18).
 * Social-media UI overlays were cropped off, metadata removed. Alt texts describe
 * only what is visible — no claims about the customer or the exact treatment.
 */
const S = "/images/salon/";

export const serviceMedia = [
  // ── Herren · Waschen · Schneiden · Föhnen ──
  { id: "m-herren-locken", serviceId: "h-wsf", src: `${S}arbeit-herren-locken.webp`, width: 1240, height: 1408, alt: "Herrenhaarschnitt: dunkle Locken am Oberkopf mit kurzem Übergang im Nacken, von hinten", sortOrder: 1, isMain: true, active: true, source: "client", audiences: ["herren"] },

  // ── Farbe · Balayage / Glossing inkl. Kur ──
  { id: "m-balayage-blond", serviceId: "f-balayage", src: `${S}arbeit-balayage-blond.webp`, width: 977, height: 1408, alt: "Lange, wellige Haare mit weich verlaufenden aschblonden Partien, von hinten", sortOrder: 1, isMain: true, active: true, source: "client", audiences: ["damen"] },
  { id: "m-balayage-brunette", serviceId: "f-balayage", src: `${S}arbeit-balayage-brunette.webp`, width: 970, height: 1408, alt: "Lange, glatte brünette Haare mit hellerem Verlauf in den Längen, von hinten", sortOrder: 2, isMain: false, active: true, source: "client", audiences: ["damen"] },

  // ── Farbe · Strähnen / Halber Kopf ──
  { id: "m-straehnen-lob", serviceId: "f-straehnen", src: `${S}arbeit-straehnen-lob.webp`, width: 1254, height: 1408, alt: "Schulterlanger, gerader Schnitt mit hellen Strähnen, von hinten", sortOrder: 1, isMain: true, active: true, source: "client", audiences: ["damen"] },
  { id: "m-straehnen-asch", serviceId: "f-straehnen", src: `${S}arbeit-straehnen-asch.webp`, width: 861, height: 1408, alt: "Lange, glatte Haare in kühlem Aschbraun mit feinen hellen Strähnen", sortOrder: 2, isMain: false, active: true, source: "client", audiences: ["damen"], assignmentNeedsReview: true },

  // ── Farbe · Komplettfarbe inkl. Kur (Zuordnung zu bestätigen) ──
  { id: "m-kupfer", serviceId: "f-komplett", src: `${S}arbeit-kupfer.webp`, width: 973, height: 1408, alt: "Lange, gewellte Haare in leuchtendem Kupfer, von hinten", sortOrder: 1, isMain: true, active: true, source: "client", audiences: ["damen"], assignmentNeedsReview: true },

  // ── Damen · Waschen · Schneiden · Föhnen (Zuordnung zu bestätigen) ──
  { id: "m-foehnfrisur", serviceId: "d-wsf", src: `${S}arbeit-foehnfrisur.webp`, width: 649, height: 1540, alt: "Gestufter, schulterlanger Schnitt in Honigblond, schwungvoll geföhnt", sortOrder: 1, isMain: true, active: true, source: "client", audiences: ["damen"], assignmentNeedsReview: true },

  // ── Portfolio, Leistung noch nicht bestätigt (nur „Unsere Arbeiten“) ──
  { id: "m-platinblond", serviceId: null, src: `${S}arbeit-platinblond.webp`, width: 1156, height: 1408, alt: "Lange, glatte Haare in hellem Platinblond, von hinten", sortOrder: 1, isMain: false, active: true, source: "client", audiences: ["damen"], assignmentNeedsReview: true },
  { id: "m-hellblond", serviceId: null, src: `${S}arbeit-hellblond.webp`, width: 1052, height: 1408, alt: "Lange, glatte Haare in hellem Goldblond vor dunkler Wand", sortOrder: 2, isMain: false, active: true, source: "client", audiences: ["damen"], assignmentNeedsReview: true },
] as const satisfies readonly ServiceMedia[];

export type ServiceMediaId = (typeof serviceMedia)[number]["id"];

const R = "/images/salon/_review/"; // git-ignored: never deployed until approved

/**
 * Before/after pairs. Nothing here is public until status === "verified".
 * Matching is visual only (same clothing / setting) — the owners must confirm
 * that both photos show the same customer and the named treatment.
 */
export const beforeAfterPairs: BeforeAfterPair[] = [
  {
    id: "ba-straehnen-lob",
    serviceId: "f-straehnen",
    before: { src: `${S}vorher-straehnen-lob.webp`, width: 1225, height: 1408, alt: "Vorher: schulterlange, ungleichmäßig braune Haare, von hinten" },
    after: { src: `${S}arbeit-straehnen-lob.webp`, width: 1254, height: 1408, alt: "Nachher: gerader Schnitt mit hellen Strähnen, von hinten" },
    status: "verified",
    sortOrder: 1,
    active: true,
    note: "Auf Wunsch des Auftraggebers veröffentlicht (2026-12-21). Gleiches türkisfarbenes Oberteil, gleicher Spiegel, gleiche Länge – visuell dieselbe Kundin. Endgültige Bestätigung + Einverständnis der Kundin durch die Inhaberinnen noch ausstehend.",
  },
  {
    id: "ba-foehnfrisur",
    serviceId: "d-wsf",
    before: { src: `${R}vorher-07.webp`, width: 739, height: 987, alt: "Vorher: lange, gewellte Haare mit aufgehellten Spitzen" },
    after: { src: `${S}arbeit-foehnfrisur.webp`, width: 649, height: 1540, alt: "Nachher: gestufter, schulterlanger Schnitt in Honigblond" },
    status: "candidate",
    sortOrder: 2,
    active: true,
    note: "Ähnliche Oberteilfarbe, aber Perspektive und Länge sehr unterschiedlich – Zuordnung unsicher.",
  },
  {
    id: "ba-hellblond",
    serviceId: null,
    before: { src: `${R}vorher-17.webp`, width: 1245, height: 1325, alt: "Vorher: dunkler Ansatz, helle Längen" },
    after: { src: `${S}arbeit-hellblond.webp`, width: 1052, height: 1408, alt: "Nachher: durchgehend helles Goldblond" },
    status: "candidate",
    sortOrder: 3,
    active: true,
    note: "Beide mit dunklem Oberteil, Hintergrund verschieden – Zuordnung unsicher.",
  },
  {
    id: "ba-balayage-blond",
    serviceId: "f-balayage",
    before: { src: `${R}unklar-26-kupferbraun.webp`, width: 931, height: 1408, alt: "Vorher: lange, gewellte Haare in Kupferbraun" },
    after: { src: `${S}arbeit-balayage-blond.webp`, width: 977, height: 1408, alt: "Nachher: lange Wellen mit aschblondem Verlauf" },
    status: "candidate",
    sortOrder: 4,
    active: true,
    note: "Ähnliche Wellen und weißes Oberteil – unklar, ob Vorher-Bild oder eigenständiges Ergebnis.",
  },
  {
    id: "ba-platinblond",
    serviceId: null,
    before: { src: `${R}vorher-16.webp`, width: 979, height: 1408, alt: "Vorher: herausgewachsene Strähnen mit dunklem Ansatz" },
    after: { src: `${S}arbeit-platinblond.webp`, width: 1156, height: 1408, alt: "Nachher: helles Platinblond" },
    status: "candidate",
    sortOrder: 5,
    active: true,
    note: "Keine eindeutigen gemeinsamen Merkmale – reine Vermutung.",
  },
  {
    id: "ba-kupfer",
    serviceId: "f-komplett",
    before: { src: `${R}vorher-23.webp`, width: 973, height: 1408, alt: "Vorher: lange, aufgehellte Haare mit Gelbstich" },
    after: { src: `${S}arbeit-kupfer.webp`, width: 973, height: 1408, alt: "Nachher: leuchtendes Kupfer in Wellen" },
    status: "candidate",
    sortOrder: 6,
    active: true,
    note: "Gleiche Bildserie (gleiche Aufnahmegröße), Kleidung nicht vergleichbar – unsicher.",
  },
];
