import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { WorldIndex } from "@/components/sections/world/WorldIndex";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { KineticText, Parallax } from "@/components/motion/Kinetic";
import { MaskImage } from "@/components/motion/MaskImage";
import { Marquee } from "@/components/motion/Marquee";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Damenfriseur in Wiesbaden-Schierstein",
  "Damenfriseur in Wiesbaden-Schierstein: Schnitt, Farbe, Balayage, Glossing, Steckfrisur und Pflege – persönlich beraten, mit transparenten Ab-Preisen.",
  "/damen",
);

export default function DamenPage() {
  return (
    <div data-cursor-variant="damen">
      <WorldHero
        audience="damen"
        eyebrow="Damen · Flair and Elegance"
        title="Weiblich. Fließend. Eigen."
        intro="Schnitt, Farbe und Styling, die sich nach Ihnen richten – mit ehrlicher Beratung und echter Freude am Friseurhandwerk."
        image={images["damen-hero"]}
      />
      <SubNav audience="damen" />

      {/* Statement — motion: words focus-pull, two images drift at different depths */}
      <section className="relative overflow-hidden bg-black section-y">
        <div className="container-x grid items-center gap-16 md:grid-cols-12">
          <div className="md:col-span-6">
            <KineticText as="h2" mode="blur" className="font-display display-l text-white">
              Schönheit kommt von innen – und darf von außen <em className="text-silver-shine">unterstrichen</em> werden.
            </KineticText>
            <p className="mt-10 max-w-md leading-relaxed text-grey-300">
              Jeder Termin beginnt mit einem Gespräch über Ihr Haar, Ihren Alltag und Ihren Wunsch. Erst dann entscheiden wir gemeinsam, ob ein frischer Schnitt, eine neue Farbe oder eine Balayage der richtige nächste Schritt ist.
            </p>
            <p className="font-hand mt-10 text-3xl text-silver" style={{ transform: "rotate(-3deg)" }}>
              mit Herz und Stil
            </p>
          </div>
          <div className="relative h-[70vh] md:col-span-5 md:col-start-8">
            <Parallax speed={-0.3} className="absolute right-0 top-0 w-[72%]">
              <MaskImage image={images["damen-portrait-5"]} reveal="curve" className="float-slow aspect-[3/4]" sizes="30vw" />
            </Parallax>
            <Parallax speed={0.5} className="absolute bottom-0 left-0 w-[52%]">
              <MaskImage image={images["damen-haar"]} reveal="iris" className="float-slow aspect-[3/4] [--float-r:0.6deg] [animation-delay:-4s]" sizes="22vw" tag={false} />
            </Parallax>
          </div>
        </div>
      </section>

      <Marquee speed={55} className="border-y border-white/10 bg-black py-6" label="Schnitt, Farbe, Balayage, Styling, Beauty">
        {["Schnitt", "Farbe", "Balayage", "Styling", "Beauty"].map((w) => (
          <span key={w} className="font-display px-10 text-[clamp(2rem,5vw,4.5rem)] italic text-white/80">
            {w} <span className="text-grey-400">·</span>
          </span>
        ))}
      </Marquee>

      <WorldIndex
        audience="damen"
        links={[
          { href: "/damen/leistungen", label: "Leistungen", text: "Schnitt, Farbe, Balayage, Styling, Pflege und Beauty – und welche Behandlung zu Ihnen passt.", image: "damen-portrait-1" },
          { href: "/damen/preise", label: "Preise", text: "Die aktuelle Preisliste mit allen Ab-Preisen – transparent und übersichtlich.", image: "damen-portrait-2" },
          { href: "/damen/galerie", label: "Galerie", text: "Inspiration in Bewegung, Licht und Farbe.", image: "damen-locken" },
          { href: "/damen/faq", label: "Fragen & Antworten", text: "Was Sie vor Ihrem Termin wissen möchten.", image: "damen-portrait-6" },
          { href: "/damen/termin-buchen", label: "Termin buchen", text: "Ihre Wunschleistung wählen – oder einfach anrufen: 0611 25402.", image: "salon-raum" },
        ]}
      />

      <HorizontalGallery
        eyebrow="Damen · Galerie"
        title={<>In <em>Bewegung</em></>}
        items={[
          { key: "damen-wind", caption: "Wind" },
          { key: "farbe-glanz", caption: "Glanz" },
          { key: "pflege-locken", caption: "Locken" },
          { key: "damen-portrait-4", caption: "Profil" },
          { key: "styling-steckfrisur", caption: "Anlass" },
        ]}
      />

      <BookingCta href="/damen/termin-buchen" title="Ihr Termin" eyebrow="Damen · Termin buchen" tone="damen" />
    </div>
  );
}
