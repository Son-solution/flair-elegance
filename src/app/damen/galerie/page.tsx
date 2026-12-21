import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { MaskImage } from "@/components/motion/MaskImage";
import { Parallax } from "@/components/motion/Kinetic";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Damen – Galerie", "Inspiration für Schnitt, Farbe, Balayage und Styling – die Damen-Galerie Ihres Friseurs in Wiesbaden-Schierstein.", "/damen/galerie");

export default function Page() {
  return (
    <div data-cursor-variant="damen">
      <WorldHero audience="damen" compact index="03" eyebrow="Damen · Galerie" title="Licht im Haar" intro="Echte Arbeiten aus dem Salon – Farbe, Balayage und Form." image={images["damen-wind"]} />
      <SubNav audience="damen" />
      <HorizontalGallery
        eyebrow="Kapitel I · Bewegung"
        title={<>Fließende <em>Formen</em></>}
        items={[
          { key: "m-balayage-blond", caption: "Balayage" },
          { key: "m-straehnen-lob", caption: "Strähnen" },
          { key: "m-kupfer", caption: "Kupfer" },
          { key: "m-balayage-brunette", caption: "Verlauf" },
          { key: "m-platinblond", caption: "Platin" },
          { key: "m-foehnfrisur", caption: "Föhnfrisur" },
        ]}
      />
      {/* Kapitel II — floating collage with independent parallax depths */}
      <section className="relative h-[180vh] overflow-hidden bg-black" aria-label="Kapitel II · Porträt">
        <p className="label container-x absolute top-24 text-grey-300">Kapitel II · Porträt</p>
        <Parallax speed={0.8} className="absolute left-[6%] top-[12%] w-[38%] md:w-[26%]"><MaskImage image={images["damen-portrait-4"]} reveal="curve" className="aspect-[3/4]" sizes="26vw" /></Parallax>
        <Parallax speed={-0.4} className="absolute right-[8%] top-[22%] w-[44%] md:w-[30%]"><MaskImage image={images["damen-portrait-6"]} reveal="curve" className="aspect-[4/5]" sizes="30vw" tag={false} /></Parallax>
        <Parallax speed={0.3} className="absolute left-[30%] top-[52%] w-[46%] md:w-[24%]"><MaskImage image={images["pflege-locken-2"]} tone="reveal" reveal="iris" className="aspect-[3/4]" sizes="24vw" tag={false} /></Parallax>
        <Parallax speed={-0.7} className="absolute right-[18%] top-[70%] w-[34%] md:w-[18%]"><MaskImage image={images["damen-detail"]} reveal="curve" className="aspect-square" sizes="18vw" tag={false} /></Parallax>
        <p className="font-hand absolute bottom-[10%] left-[8%] text-4xl text-silver" style={{ transform: "rotate(-4deg)" }}>wahre Schönheit kommt von innen</p>
      </section>
      <BookingCta href="/damen/termin-buchen" title="Ihr Look" eyebrow="Inspiriert?" tone="damen" />
    </div>
  );
}
