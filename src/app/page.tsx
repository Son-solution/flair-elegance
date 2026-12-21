import type { Metadata } from "next";
import { HomeHero } from "@/components/sections/home/HomeHero";
import { Manifesto } from "@/components/sections/home/Manifesto";
import { SplitScreen } from "@/components/sections/home/SplitScreen";
import { ServiceIndex, type IndexRow } from "@/components/sections/home/ServiceIndex";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { Visit } from "@/components/sections/home/Visit";
import { BookingCta } from "@/components/sections/BookingCta";
import { Marquee } from "@/components/motion/Marquee";
import { KineticText, Stagger } from "@/components/motion/Kinetic";
import { MaskImage } from "@/components/motion/MaskImage";
import { MagneticButton } from "@/components/motion/Button";
import { formatPrice, getServiceGroups } from "@/lib/repository";
import { images } from "@/lib/images";
import type { ImageKey } from "@/lib/images";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const indexMeta: Record<string, { href: string; image: ImageKey; note: string }> = {
  damen: { href: "/damen/preise", image: "m-foehnfrisur", note: "Waschen, Schneiden, Föhnen, Neuschnitt" },
  herren: { href: "/herren/preise", image: "m-herren-locken", note: "Waschen, Schneiden, Föhnen" },
  farbe: { href: "/damen/preise#farbe", image: "m-balayage-blond", note: "Ansatz, Komplettfarbe, Strähnen, Balayage, Glossing" },
  beauty: { href: "/damen/preise#beauty", image: "styling-steckfrisur", note: "Steckfrisur, Make-up, Augenbrauen, Wimpern" },
  kinder: { href: "/damen/preise#kinder", image: "salon-stuhl", note: "Haarschnitt für Kinder" },
};

export default async function Home() {
  const groups = await getServiceGroups();
  const rows: IndexRow[] = groups.map((g) => ({
    name: g.category.name,
    count: g.services.length,
    from: formatPrice(g.services.reduce((a, b) => (a.priceFromCents <= b.priceFromCents ? a : b))),
    ...indexMeta[g.category.slug],
  }));

  return (
    <>
      <HomeHero />

      <section aria-label="Leistungen im Überblick" className="border-y border-white/10 bg-black py-8">
        <Marquee speed={45} label="Schnitt, Farbe, Balayage, Glossing, Styling, Steckfrisur, Pflege">
          {["Schnitt", "Farbe", "Balayage", "Glossing", "Styling", "Steckfrisur", "Pflege"].map((w, i) => (
            <span key={w} className="flex items-center">
              <span className={i % 2 ? "label px-10 text-silver" : "font-display px-10 text-[clamp(2rem,4vw,3.6rem)] italic text-white"}>{w}</span>
              <span className="block h-px w-16 bg-grey-500" />
            </span>
          ))}
        </Marquee>
      </section>

      <Manifesto />

      <SplitScreen />

      <ServiceIndex rows={rows} />

      <HorizontalGallery
        eyebrow="Eindrücke"
        title={
          <>
            Licht, Linie <em>&amp; Bewegung</em>
          </>
        }
        items={[
          { key: "m-balayage-brunette", caption: "Damen" },
          { key: "m-herren-locken", caption: "Herren" },
          { key: "salon-plaetze", caption: "Salon" },
          { key: "farbe-straehnen", caption: "Strähnen" },
          { key: "herren-werkzeug", caption: "Handwerk" },
          { key: "m-kupfer", caption: "Farbe" },
          { key: "pflege-waschen", caption: "Pflege" },
        ]}
      />

      {/* Owners teaser — motion concept: "Two lines meet" */}
      <section className="relative overflow-hidden bg-black section-y" aria-labelledby="inhaberinnen-titel">
        <div className="container-x grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6 md:col-start-1">
            <p className="label mb-8 text-grey-300">Neue Inhaberinnen</p>
            <KineticText as="h2" mode="blur" className="font-display display-xl text-white">
              <span id="inhaberinnen-titel">
                Zwei Frauen. <br />
                <em className="text-silver-shine">Zwei Herzen.</em>
              </span>
            </KineticText>
            <p className="lead mt-10 max-w-lg text-grey-300">
              Ein gemeinsames Ziel: ein Salon, in dem sich jeder willkommen, gesehen und schön fühlt.
            </p>
            {/* why Flair and Elegance — verified strengths only */}
            <Stagger as="ul" className="mt-10 max-w-lg border-t border-white/15" y={20}>
              {[
                ["Ehrliche Beratung", "Vor jedem Schnitt und jeder Farbe nehmen wir uns Zeit für Ihr Haar und Ihren Wunsch."],
                ["Damen, Herren und Kinder", "Ein Salon für die ganze Familie – mitten in Schierstein."],
                ["Transparente Preise", "Alle Leistungen mit klaren Ab-Preisen; Ansatz- und Komplettfarbe inklusive Kur."],
              ].map(([t, d]) => (
                <li key={t} className="grid gap-1 border-b border-white/15 py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
                  <span className="label pt-1 text-white">{t}</span>
                  <span className="text-sm leading-relaxed text-grey-300">{d}</span>
                </li>
              ))}
            </Stagger>
            <div className="mt-12">
              <MagneticButton href="/ueber-uns">Unsere Geschichte</MagneticButton>
            </div>
          </div>
          <div className="relative md:col-span-5 md:col-start-8">
            <MaskImage image={images["inhaberin-2"]} tone="natural" reveal="curve" className="float-slow aspect-[4/5] w-full [--float-r:-0.4deg]" sizes="(min-width: 768px) 40vw, 100vw" />
            <svg aria-hidden viewBox="0 0 200 400" className="pointer-events-none absolute -left-[20%] top-[-10%] h-[120%] w-auto opacity-60">
              <path d="M180 0 C 40 80, 160 160, 60 240 S 120 360, 20 400" fill="none" stroke="#c8c8c8" strokeWidth="0.8">
                <animate attributeName="stroke-dasharray" values="0 900;900 0" dur="6s" repeatCount="indefinite" />
              </path>
            </svg>
          </div>
        </div>
      </section>

      <Visit />

      <BookingCta />
    </>
  );
}
