import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { HerrenPriceTable } from "@/components/sections/world/PriceLists";
import { BookingCta } from "@/components/sections/BookingCta";
import { priceGroups } from "@/lib/views";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Herren – Preise", "Preisliste Herren: Waschen, Schneiden, Föhnen ab 28 € sowie Farbe, Pflege und Augenbrauen bei Flair and Elegance Wiesbaden.", "/herren/preise");

export default async function Page() {
  const groups = await priceGroups("herren");
  return (
    <div data-cursor-variant="herren">
      <WorldHero audience="herren" compact index="02" eyebrow="Herren · Preise" title="Preise" intro="Alle Preise sind Ab-Preise laut aktueller Preisliste." image={images["herren-portrait-3"]} />
      <SubNav audience="herren" />
      <HerrenPriceTable groups={groups} />
      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Herren · Termin buchen" tone="herren" />
    </div>
  );
}
