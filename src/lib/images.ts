// Image registry = PROTECTED DESIGN ASSETS (hero, brand/cinematic photographs, backgrounds,
// salon and owner portraits). Not editable through the future dashboard.
// Stock entries (source "stock") are licensed Unsplash placeholders — never salon work.
// Client entries (source "client") are real photographs supplied by the salon.
// Dashboard-managed service photographs live in ./data/service-media.ts and are merged
// into the lookup below so every existing component can render them unchanged.
import { serviceMedia, type ServiceMediaId } from "./data/service-media";
import type { ImageSource } from "./types";
export type DesignImageKey = "damen-hero" | "damen-haar" | "damen-portrait-1" | "damen-portrait-2" | "damen-portrait-3" | "damen-portrait-4" | "damen-portrait-5" | "damen-detail" | "damen-wind" | "damen-portrait-6" | "damen-locken" | "damen-locken-2" | "herren-hero" | "herren-profil" | "herren-portrait-1" | "herren-portrait-2" | "herren-profil-2" | "herren-portrait-3" | "herren-portrait-4" | "herren-portrait-5" | "herren-werkzeug" | "herren-charakter" | "herren-auge" | "salon-waschplatz" | "salon-raum" | "salon-stuhl" | "salon-licht" | "salon-foehn" | "salon-schnitt" | "salon-schnitt-2" | "salon-styling" | "farbe-balayage" | "farbe-verlauf" | "farbe-straehnen" | "farbe-glanz" | "damen-verlauf" | "pflege-locken" | "pflege-locken-2" | "pflege-waschen" | "styling-locken" | "styling-steckfrisur" | "styling-foehnen" | "salon-spiegel" | "herren-schnitt" | "herren-fade" | "herren-schere" | "inhaberin-1" | "inhaberin-2" | "salon-aussen" | "salon-empfang" | "salon-plaetze" | "salon-plaetze-2" | "salon-wartebereich";
export type ImageKey = DesignImageKey | ServiceMediaId;

/**
 * tone = what the file really contains. "mono" files are genuine black-and-white
 * photographs (never colourised); "color" files carry their natural colours and can
 * be shown monochrome, in colour, or fade from monochrome into colour (see toneClass).
 */
export interface SiteImage { src: string; width: number; height: number; alt: string; credit: { photographer: string; url: string }; placeholder: boolean; tone?: "mono" | "color"; source?: ImageSource }

const designImages: Record<DesignImageKey, SiteImage> = {
  "damen-hero": { src: "/images/damen-hero.webp", width: 2000, height: 2500, alt: "Frau mit fliegendem Haar in Bewegung", credit: { photographer: "Jayden Staines", url: "https://unsplash.com/photos/T6MG9eICujo" }, placeholder: true },
  "damen-haar": { src: "/images/damen-haar.webp", width: 1800, height: 2467, alt: "Langes Haar fällt über ein Gesicht", credit: { photographer: "Alexander Krivitskiy", url: "https://unsplash.com/photos/1f7WL1qrrdE" }, placeholder: true },
  "damen-portrait-1": { src: "/images/damen-portrait-1.webp", width: 1600, height: 2400, alt: "Porträt einer Frau mit langem, welligem Haar", credit: { photographer: "Alexander Krivitskiy", url: "https://unsplash.com/photos/1klE4VqGw-A" }, placeholder: true },
  "damen-portrait-2": { src: "/images/damen-portrait-2.webp", width: 1600, height: 2000, alt: "Porträt einer Frau mit dunklen Locken", credit: { photographer: "Navid Sohrabi", url: "https://unsplash.com/photos/6Z57z0wgu_E" }, placeholder: true },
  "damen-portrait-3": { src: "/images/damen-portrait-3.webp", width: 1600, height: 2400, alt: "Frau mit langem blondem Haar, Hände im Haar", credit: { photographer: "Alexander Krivitskiy", url: "https://unsplash.com/photos/29iRkbuiOfo" }, placeholder: true },
  "damen-portrait-4": { src: "/images/damen-portrait-4.webp", width: 1600, height: 2123, alt: "Porträt einer Frau mit langem dunklem Haar im Profil", credit: { photographer: "Ana Itonishvili", url: "https://unsplash.com/photos/VQ0_RQ4TMds" }, placeholder: true },
  "damen-portrait-5": { src: "/images/damen-portrait-5.webp", width: 1800, height: 1350, alt: "Frau mit Haarsträhne über dem Gesicht", credit: { photographer: "Alex Anna", url: "https://unsplash.com/photos/rKfB2XTYLo0" }, placeholder: true },
  "damen-detail": { src: "/images/damen-detail.webp", width: 1400, height: 2489, alt: "Nahaufnahme von Haarsträhnen und Gesicht", credit: { photographer: "Özgür Avşar", url: "https://unsplash.com/photos/1sDsJHLPGoI" }, placeholder: true },
  "damen-wind": { src: "/images/damen-wind.webp", width: 2000, height: 1333, alt: "Helles Haar weht im Wind", credit: { photographer: "engin akyurt", url: "https://unsplash.com/photos/0bgCyhlq9oU" }, placeholder: true },
  "damen-portrait-6": { src: "/images/damen-portrait-6.webp", width: 1400, height: 2114, alt: "Porträt einer Frau im Schatten", credit: { photographer: "M.T ElGassier", url: "https://unsplash.com/photos/bnjithUssAs" }, placeholder: true },
  "damen-locken": { src: "/images/damen-locken.webp", width: 1800, height: 1200, alt: "Frau mit voluminösen Locken", credit: { photographer: "Alex Sheldon", url: "https://unsplash.com/photos/ft7CC9alJ3E" }, placeholder: true },
  "damen-locken-2": { src: "/images/damen-locken-2.webp", width: 1400, height: 2100, alt: "Frau mit hellen Locken, entspannt", credit: { photographer: "Tatev Arsh", url: "https://unsplash.com/photos/MQxN1brxRGM" }, placeholder: true },
  "herren-hero": { src: "/images/herren-hero.webp", width: 2000, height: 3068, alt: "Porträt eines Mannes mit gepflegtem Haar im Halbschatten", credit: { photographer: "omid armin", url: "https://unsplash.com/photos/wH3DddKXPoQ" }, placeholder: true, tone: "color" },
  "herren-profil": { src: "/images/herren-profil.webp", width: 1600, height: 2134, alt: "Männerprofil im dramatischen Licht", credit: { photographer: "Parthiv Sailesh", url: "https://unsplash.com/photos/5VUI8uR8yy8" }, placeholder: true },
  "herren-portrait-1": { src: "/images/herren-portrait-1.webp", width: 1600, height: 2400, alt: "Porträt eines Mannes vor dunklem Hintergrund", credit: { photographer: "Lukas Kaufmann", url: "https://unsplash.com/photos/wNB3DFN3u9Q" }, placeholder: true },
  "herren-portrait-2": { src: "/images/herren-portrait-2.webp", width: 1600, height: 2400, alt: "Mann mit kurzem Haarschnitt, frontal", credit: { photographer: "Alyona Grishina", url: "https://unsplash.com/photos/BBmi4nJjKk8" }, placeholder: true },
  "herren-profil-2": { src: "/images/herren-profil-2.webp", width: 1600, height: 2400, alt: "Mann mit Bart im Profil", credit: { photographer: "Florian Krumm", url: "https://unsplash.com/photos/euZ2n8dGUcQ" }, placeholder: true },
  "herren-portrait-3": { src: "/images/herren-portrait-3.webp", width: 1600, height: 1989, alt: "Porträt eines jungen Mannes", credit: { photographer: "Aurelien Thomas", url: "https://unsplash.com/photos/XpejolzYGvc" }, placeholder: true },
  "herren-portrait-4": { src: "/images/herren-portrait-4.webp", width: 2000, height: 1333, alt: "Mann im Schatten, dunkles Shirt", credit: { photographer: "Christopher Campbell", url: "https://unsplash.com/photos/Xo4YvBp6IBM" }, placeholder: true },
  "herren-portrait-5": { src: "/images/herren-portrait-5.webp", width: 2000, height: 1333, alt: "Porträt eines Mannes mit Seitenscheitel", credit: { photographer: "Payton Tuttle", url: "https://unsplash.com/photos/RFFR1JjkJx8" }, placeholder: true },
  "herren-werkzeug": { src: "/images/herren-werkzeug.webp", width: 2000, height: 1333, alt: "Kamm und Schere in der Hand eines Friseurs", credit: { photographer: "Stefan Schauberger", url: "https://unsplash.com/photos/Tper6bHeSUo" }, placeholder: true },
  "herren-charakter": { src: "/images/herren-charakter.webp", width: 1600, height: 2400, alt: "Porträt eines älteren Mannes mit Schnurrbart", credit: { photographer: "Mehdi Raad", url: "https://unsplash.com/photos/aul0guZL1Og" }, placeholder: true },
  "herren-auge": { src: "/images/herren-auge.webp", width: 2000, height: 1333, alt: "Nahaufnahme eines Auges und der Gesichtskontur", credit: { photographer: "Christopher Burns", url: "https://unsplash.com/photos/QaGNhezu_5Q" }, placeholder: true },
  "salon-waschplatz": { src: "/images/salon-waschplatz.webp", width: 2000, height: 1333, alt: "Reihe von Waschplätzen im Salon", credit: { photographer: "Giorgio Trovato", url: "https://unsplash.com/photos/k5xtu6DApUk" }, placeholder: true },
  "salon-raum": { src: "/images/salon-raum.webp", width: 2000, height: 1335, alt: "Salonstühle vor hellen Fenstern", credit: { photographer: "Adam Winger", url: "https://unsplash.com/photos/M4R8iaqPVp8" }, placeholder: true, tone: "color" },
  "salon-stuhl": { src: "/images/salon-stuhl.webp", width: 2000, height: 1333, alt: "Friseurstuhl am Fenster", credit: { photographer: "Giorgio Trovato", url: "https://unsplash.com/photos/XBcURNhKeog" }, placeholder: true, tone: "color" },
  "salon-licht": { src: "/images/salon-licht.webp", width: 2000, height: 1500, alt: "Heller Salon mit großen Fenstern", credit: { photographer: "Adam Winger", url: "https://unsplash.com/photos/VjRpkGtS55w" }, placeholder: true },
  "salon-foehn": { src: "/images/salon-foehn.webp", width: 2000, height: 1334, alt: "Föhnen von lockigem Haar", credit: { photographer: "Anabelle Carite", url: "https://unsplash.com/photos/_wofGSSFb1Q" }, placeholder: true },
  "salon-schnitt": { src: "/images/salon-schnitt.webp", width: 1600, height: 1315, alt: "Haarschnitt mit Kamm und Schere", credit: { photographer: "Gabriela", url: "https://unsplash.com/photos/151p8tr5jkQ" }, placeholder: true },
  "salon-schnitt-2": { src: "/images/salon-schnitt-2.webp", width: 2000, height: 1264, alt: "Haarschnitt mit Folien im Salon", credit: { photographer: "Gabriela", url: "https://unsplash.com/photos/el9O2EEmp0k" }, placeholder: true },
  "salon-styling": { src: "/images/salon-styling.webp", width: 2000, height: 1333, alt: "Frau beim Styling im Salon", credit: { photographer: "Brendan Church", url: "https://unsplash.com/photos/tX_WLctdhvw" }, placeholder: true },
  // natural-colour photography (Phase 2.2, Unsplash License)
  "farbe-balayage": { src: "/images/farbe-balayage.webp", width: 2000, height: 2000, alt: "Zwei Frauen mit welligem Haar in Blond- und Brauntönen, von hinten", credit: { photographer: "Yovanka Loria Salon", url: "https://unsplash.com/photos/RpFQdgJ9gQw" }, placeholder: true, tone: "color" },
  "farbe-verlauf": { src: "/images/farbe-verlauf.webp", width: 1600, height: 1646, alt: "Friseurin prüft den Farbverlauf in langem, welligem Haar", credit: { photographer: "Yovanka Loria Salon", url: "https://unsplash.com/photos/e900d39_6No" }, placeholder: true, tone: "color" },
  "farbe-straehnen": { src: "/images/farbe-straehnen.webp", width: 1600, height: 2400, alt: "Strähnen in Folie während einer Farbbehandlung", credit: { photographer: "Lera Kogan", url: "https://unsplash.com/photos/B1B-53ZBgng" }, placeholder: true, tone: "color" },
  "farbe-glanz": { src: "/images/farbe-glanz.webp", width: 1600, height: 2846, alt: "Glattes, glänzendes Haar in warmem Kupferton", credit: { photographer: "Lu", url: "https://unsplash.com/photos/TcWwRcf92GY" }, placeholder: true, tone: "color" },
  "damen-verlauf": { src: "/images/damen-verlauf.webp", width: 1600, height: 2400, alt: "Porträt einer Frau mit langem, hell verlaufendem Haar", credit: { photographer: "Rafaella Mendes Diniz", url: "https://unsplash.com/photos/et_78QkMMQs" }, placeholder: true, tone: "color" },
  "pflege-locken": { src: "/images/pflege-locken.webp", width: 1600, height: 2123, alt: "Frau mit dunklen Locken im Profil", credit: { photographer: "ALMA", url: "https://unsplash.com/photos/lxsduAdWXy4" }, placeholder: true, tone: "color" },
  "pflege-locken-2": { src: "/images/pflege-locken-2.webp", width: 1600, height: 2400, alt: "Dunkle Locken fallen ins Gesicht", credit: { photographer: "Juli Kosolapova", url: "https://unsplash.com/photos/ZYjgFrgHYkg" }, placeholder: true, tone: "color" },
  "pflege-waschen": { src: "/images/pflege-waschen.webp", width: 1600, height: 2400, alt: "Haarwäsche am Waschbecken im Salon", credit: { photographer: "juan saav", url: "https://unsplash.com/photos/dBWlSGZsVyw" }, placeholder: true, tone: "color" },
  "styling-locken": { src: "/images/styling-locken.webp", width: 2000, height: 1333, alt: "Friseurin formt Locken mit dem Lockenstab", credit: { photographer: "Giorgio Trovato", url: "https://unsplash.com/photos/wSpkThmoZQc" }, placeholder: true, tone: "color" },
  "styling-steckfrisur": { src: "/images/styling-steckfrisur.webp", width: 1600, height: 2400, alt: "Steckfrisur mit Blütenschmuck wird gesteckt", credit: { photographer: "Alexander Mass", url: "https://unsplash.com/photos/N-B81aqO7ms" }, placeholder: true, tone: "color" },
  "styling-foehnen": { src: "/images/styling-foehnen.webp", width: 2000, height: 1335, alt: "Föhnen mit Rundbürste im Salon", credit: { photographer: "Adam Winger", url: "https://unsplash.com/photos/FkAZqQJTbXM" }, placeholder: true, tone: "color" },
  "salon-spiegel": { src: "/images/salon-spiegel.webp", width: 2000, height: 1388, alt: "Salonstühle vor runden Spiegeln an dunkler Wand", credit: { photographer: "Greg Trowman", url: "https://unsplash.com/photos/jsuWg7IXx1k" }, placeholder: true, tone: "color" },
  "herren-schnitt": { src: "/images/herren-schnitt.webp", width: 1600, height: 2400, alt: "Herrenhaarschnitt mit Effilierschere und Kamm", credit: { photographer: "Gulom Nazarov", url: "https://unsplash.com/photos/DrG4V5skbMY" }, placeholder: true, tone: "color" },
  "herren-fade": { src: "/images/herren-fade.webp", width: 2000, height: 1333, alt: "Präziser Übergang beim Herrenhaarschnitt", credit: { photographer: "Michael DeMoya", url: "https://unsplash.com/photos/Q82AM6BWBPM" }, placeholder: true, tone: "color" },
  "herren-schere": { src: "/images/herren-schere.webp", width: 1600, height: 2000, alt: "Schnitt mit Schere über dem Kamm", credit: { photographer: "Nate Johnston", url: "https://unsplash.com/photos/tgPrIYnW3g4" }, placeholder: true, tone: "color" },
  // real salon photographs (client-assets, 2026-12-18) — protected design assets
  "inhaberin-1": { src: "/images/salon/inhaberin-1.webp", width: 633, height: 542, alt: "Inhaberin von Flair and Elegance beim Föhnen einer Kundin im Salon", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "inhaberin-2": { src: "/images/salon/inhaberin-2.webp", width: 1109, height: 1600, alt: "Porträt einer Inhaberin von Flair and Elegance im Salon", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "salon-aussen": { src: "/images/salon/salon-aussen.webp", width: 1200, height: 1600, alt: "Eingang des Salons in der Heinrich-Zille-Straße 25 mit Schild „Hair Salon – Flair and Elegance“", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "salon-empfang": { src: "/images/salon/salon-empfang.webp", width: 1200, height: 1600, alt: "Empfang und Fensterfront im Salon Flair and Elegance", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "salon-plaetze": { src: "/images/salon/salon-plaetze.webp", width: 1600, height: 1200, alt: "Bedienplätze mit runden Spiegeln im Salon Flair and Elegance", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "salon-plaetze-2": { src: "/images/salon/salon-plaetze-2.webp", width: 1600, height: 1200, alt: "Friseurstühle und Spiegel im Salon Flair and Elegance", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
  "salon-wartebereich": { src: "/images/salon/salon-wartebereich.webp", width: 1200, height: 1600, alt: "Wartebereich mit Sesseln an der Fensterfront des Salons", credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: "client" },
};

/** Service photographs exposed as SiteImage so existing components can show them. */
const serviceImages = Object.fromEntries(
  serviceMedia.map((m) => [m.id, { src: m.src, width: m.width, height: m.height, alt: m.alt, credit: { photographer: "Hair Salon – Flair and Elegance", url: "" }, placeholder: false, tone: "color", source: m.source } satisfies SiteImage]),
) as Record<ServiceMediaId, SiteImage>;

export const images: Record<ImageKey, SiteImage> = { ...designImages, ...serviceImages };

/** True for real salon photographs (no "Platzhalterbild" tag, may be called salon work). */
export const isClientImage = (image: SiteImage) => image.source === "client";

export const img = (k: ImageKey) => images[k];

/** How a photo is presented: always monochrome, natural colour, or monochrome to colour on entering the viewport. */
export type ToneMode = "mono" | "natural" | "reveal";

/** Class for an image's colour treatment. Genuine black-and-white files always stay monochrome. */
export function toneClass(image: SiteImage, mode: ToneMode = "mono"): string {
  if (mode === "mono" || image.tone !== "color") return "grayscale";
  return mode === "natural" ? "" : "tone-reveal";
}
