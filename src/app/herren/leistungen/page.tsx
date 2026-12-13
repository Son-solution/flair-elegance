import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { HerrenStories } from "@/components/sections/world/Stories";
import { BookingCta } from "@/components/sections/BookingCta";
import { herrenStories } from "@/lib/content/worlds";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Herren – Leistungen", "Herrenhaarschnitt, Farbe, Pflege, Augenbrauen und Kinderhaarschnitt bei Flair and Elegance Wiesbaden-Schierstein.", "/herren/leistungen");

export default function Page() {
  return (
    <div data-cursor-variant="herren">
      <WorldHero audience="herren" compact index="01" eyebrow="Herren · Leistungen" title="Leistungen" intro="Fünf Module. Eine Haltung." image={images["herren-portrait-1"]} />
      <SubNav audience="herren" />
      <HerrenStories stories={herrenStories} />
      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Bereit?" tone="herren" />
    </div>
  );
}
