import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { DamenPriceList } from "@/components/sections/world/PriceLists";
import { BookingCta } from "@/components/sections/BookingCta";
import { priceGroups } from "@/lib/views";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Damen – Preise",
  "Preise Damen in Wiesbaden-Schierstein: Waschen, Schneiden, Föhnen ab 50 €, Ansatzfarbe inkl. Kur ab 41 €, Balayage ab 200 € – alle Preise als Ab-Preise.",
  "/damen/preise",
);

export default async function Page() {
  const groups = await priceGroups("damen");
  return (
    <div data-cursor-variant="damen">
      <WorldHero audience="damen" compact index="02" eyebrow="Damen · Preise" title="Preisliste" intro="Alle Preise sind Ab-Preise. Der Endpreis richtet sich nach Haarlänge und Aufwand." image={images["damen-portrait-6"]} />
      <SubNav audience="damen" />
      <DamenPriceList groups={groups} />
      <BookingCta href="/damen/termin-buchen" title="Termin buchen" eyebrow="Bereit für Veränderung?" tone="damen" />
    </div>
  );
}
