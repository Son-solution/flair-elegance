import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { DamenStories } from "@/components/sections/world/Stories";
import { DamenGuide } from "@/components/sections/world/DamenGuide";
import { BookingCta } from "@/components/sections/BookingCta";
import { damenStories } from "@/lib/content/worlds";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Damen – Schnitt, Farbe & Balayage",
  "Schnitt, Farbe, Strähnen, Balayage, Glossing, Dauerwelle, Steckfrisur und Beauty für Damen in Wiesbaden-Schierstein – mit Wegweiser, welche Behandlung zu Ihnen passt.",
  "/damen/leistungen",
);

export default function Page() {
  return (
    <div data-cursor-variant="damen">
      <WorldHero audience="damen" compact index="01" eyebrow="Damen · Leistungen" title="Was wir gestalten" intro="Sechs Kapitel – vom Schnitt bis zum Detail. Und am Ende ein kleiner Wegweiser, welche Behandlung zu Ihrem Haar passt." image={images["damen-portrait-2"]} />
      <SubNav audience="damen" />
      <DamenStories stories={damenStories} />
      <DamenGuide />
      <BookingCta href="/damen/termin-buchen" title="Termin buchen" eyebrow="Ihre Wunschleistung" tone="damen" />
    </div>
  );
}
