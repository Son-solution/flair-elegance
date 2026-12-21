import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { MosaicGallery } from "@/components/sections/MosaicGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Herren – Galerie", "Klare Schnitte, saubere Übergänge, klassische Eleganz – die Herren-Galerie Ihres Friseurs in Wiesbaden-Schierstein.", "/herren/galerie");

export default function Page() {
  return (
    <div data-cursor-variant="herren">
      <WorldHero audience="herren" compact index="03" eyebrow="Herren · Galerie" title="Galerie" intro="Vorschau mit lizenzierten Platzhalterbildern – die echten Arbeiten des Salons folgen." image={images["herren-profil"]} />
      <SubNav audience="herren" />
      <MosaicGallery
        items={[
          { key: "m-herren-locken", tag: "Aus dem Salon", span: "md:col-span-2 md:row-span-2" },
          { key: "herren-portrait-4", tag: "Porträt" },
          { key: "herren-portrait-2", tag: "Kurz" },
          { key: "herren-profil-2", tag: "Profil" },
          { key: "herren-portrait-1", tag: "Porträt" },
          { key: "herren-schnitt", tag: "Handwerk", span: "md:row-span-2" },
          { key: "herren-portrait-5", tag: "Klassisch", span: "md:col-span-2" },
          { key: "herren-charakter", tag: "Charakter" },
          { key: "herren-schere", tag: "Schnitt" },
          { key: "herren-auge", tag: "Detail", span: "md:col-span-2" },
          { key: "herren-fade", tag: "Übergang" },
        ]}
      />
      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Ihr nächster Schnitt" tone="herren" />
    </div>
  );
}
