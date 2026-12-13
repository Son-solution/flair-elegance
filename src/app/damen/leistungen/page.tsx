import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { DamenStories } from "@/components/sections/world/Stories";
import { BookingCta } from "@/components/sections/BookingCta";
import { damenStories } from "@/lib/content/worlds";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Damen – Leistungen",
  "Schnitt, Farbe, Balayage, Glossing, Dauerwelle, Styling, Steckfrisur und Beauty für Damen in Wiesbaden-Schierstein.",
  "/damen/leistungen",
);

export default function Page() {
  return (
    <div data-cursor-variant="damen">
      <WorldHero audience="damen" compact index="01" eyebrow="Damen · Leistungen" title="Was wir gestalten" intro="Sechs Kapitel – vom Schnitt bis zum Detail." image={images["damen-portrait-2"]} />
      <SubNav audience="damen" />
      <DamenStories stories={damenStories} />
      <BookingCta href="/damen/termin-buchen" title="Termin buchen" eyebrow="Ihre Wunschleistung" tone="damen" />
    </div>
  );
}
