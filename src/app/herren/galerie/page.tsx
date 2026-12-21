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
      <WorldHero audience="herren" compact index="03" eyebrow="Herren · Galerie" title="Galerie" intro="Vorschau mit lizenzierten Platzhalterbildern – die echten Arbeiten des Salons folgen." image={images["herren-werkzeug"]} />
      <SubNav audience="herren" />
      <MosaicGallery
        items={[
          { key: "m-herren-locken", tag: "Aus dem Salon", span: "md:col-span-2 md:row-span-2" },
          { key: "pflege-waschen", tag: "Pflege" },
          { key: "salon-spiegel", tag: "Salon" },
          { key: "salon-plaetze", tag: "Unser Salon" },
          { key: "salon-stuhl", tag: "Platz" },
          { key: "herren-schnitt", tag: "Handwerk", span: "md:row-span-2" },
          { key: "salon-raum", tag: "Salon", span: "md:col-span-2" },
          { key: "salon-waschplatz", tag: "Waschplatz" },
          { key: "herren-schere", tag: "Schnitt" },
          { key: "salon-plaetze-2", tag: "Unser Salon", span: "md:col-span-2" },
          { key: "herren-fade", tag: "Übergang" },
        ]}
      />
      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Ihr nächster Schnitt" tone="herren" />
    </div>
  );
}
