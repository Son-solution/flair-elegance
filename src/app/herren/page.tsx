import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { WorldIndex } from "@/components/sections/world/WorldIndex";
import { MosaicGallery } from "@/components/sections/MosaicGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { KineticText } from "@/components/motion/Kinetic";
import { MaskImage } from "@/components/motion/MaskImage";
import { Marquee } from "@/components/motion/Marquee";
import { HerrenPriceTeaser } from "@/components/sections/world/HerrenPriceTeaser";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Herrenfriseur in Wiesbaden-Schierstein",
  "Herrenfriseur in Wiesbaden-Schierstein: präzise Haarschnitte mit persönlicher Beratung – Waschen, Schneiden, Föhnen ab 28 €, dazu Farbe, Pflege und Augenbrauen.",
  "/herren",
);

export default function HerrenPage() {
  return (
    <div data-cursor-variant="herren">
      <WorldHero
        audience="herren"
        eyebrow="Herren · Flair and Elegance"
        title="Präzise. Klar. Souverän."
        intro="Klare Linien, saubere Übergänge und eine Form, die zu Ihnen passt."
        image={images["herren-hero"]}
      />
      <SubNav audience="herren" />

      {/* Statement in a strict grid — motion: razor-cut lines, blade image reveal */}
      <section className="bg-charcoal-900 section-y">
        <div className="container-x grid grid-cols-12 gap-6">
          <p className="label col-span-12 text-grey-300 md:col-span-2">Haltung</p>
          <div className="col-span-12 md:col-span-6">
            <KineticText as="h2" mode="razor" className="voice-herren display-l text-white">
              Ein guter Schnitt sagt alles – ohne ein Wort.
            </KineticText>
            <p className="mt-10 max-w-lg leading-relaxed text-grey-300">
              Persönliche Beratung, präzises Handwerk und eine Form, die zu Ihnen passt – klassisch elegant oder modern gestylt. Im Salon in der Heinrich-Zille-Straße 25, mitten in Schierstein.
            </p>
          </div>
          <div className="col-span-12 md:col-span-3 md:col-start-10">
            <MaskImage image={images["herren-schnitt"]} tone="reveal" reveal="slices" className="float-slow aspect-[3/4] [animation-duration:14s]" sizes="25vw" />
          </div>
        </div>
      </section>

      <HerrenPriceTeaser />

      <Marquee speed={35} className="border-y border-white/15 bg-black py-5" label="Schnitt, Kontur, Farbe, Pflege">
        {["Schnitt", "Kontur", "Farbe", "Pflege", "Präzision"].map((w) => (
          <span key={w} className="voice-herren flex items-center px-8 text-[clamp(1.8rem,4vw,3.6rem)] text-white">
            {w}
            <span className="ml-16 block h-3 w-3 border border-white/50" />
          </span>
        ))}
      </Marquee>

      <WorldIndex
        audience="herren"
        links={[
          { href: "/herren/leistungen", label: "Leistungen", text: "Haarschnitt, Farbe, Pflege und Details – kompakt erklärt.", image: "herren-portrait-2" },
          { href: "/herren/preise", label: "Preise", text: "Die aktuelle Preisliste im Überblick.", image: "herren-portrait-3" },
          { href: "/herren/galerie", label: "Galerie", text: "Linien, Licht und Charakter.", image: "herren-profil" },
          { href: "/herren/faq", label: "FAQ", text: "Kurz und klar beantwortet.", image: "herren-portrait-1" },
          { href: "/herren/termin-buchen", label: "Termin buchen", text: "Wunschleistung wählen – oder einfach anrufen: 0611 25402.", image: "salon-stuhl" },
        ]}
      />

      <MosaicGallery
        items={[
          { key: "herren-portrait-4", tag: "Herren", span: "md:col-span-2 md:row-span-2" },
          { key: "herren-fade", tag: "Herren" },
          { key: "herren-charakter", tag: "Herren" },
          { key: "herren-auge", tag: "Detail", span: "md:col-span-2" },
        ]}
      />

      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Herren · Termin buchen" tone="herren" />
    </div>
  );
}
