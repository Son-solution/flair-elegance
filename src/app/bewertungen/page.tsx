import { PageHero } from "@/components/sections/PageHero";
import { BookingCta } from "@/components/sections/BookingCta";
import { Marquee } from "@/components/motion/Marquee";
import { MagneticButton } from "@/components/motion/Button";
import { KineticText } from "@/components/motion/Kinetic";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Bewertungen", "Bewertungen für Hair Salon – Flair and Elegance in Wiesbaden-Schierstein auf Google.", "/bewertungen");

/**
 * No reviews are shown until real ones can be displayed with permission
 * or via the Google Places API (Phase 5). Nothing here is invented.
 */
export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Bewertungen"
        title="Ihre Stimme"
        intro="Ehrliche Rückmeldungen helfen uns, jeden Tag ein bisschen besser zu werden – und anderen, uns zu finden."
      >
        <div className="flex flex-wrap gap-4">
          <MagneticButton href={site.google.reviewUrl} external variant="solid">
            Auf Google bewerten
          </MagneticButton>
          <MagneticButton href={site.google.mapsUrl} external>
            Bewertungen auf Google lesen
          </MagneticButton>
        </div>
      </PageHero>

      <section className="border-y border-white/10 bg-black py-10" aria-hidden>
        <Marquee speed={50}>
          {["Danke", "Merci", "Thank you", "Grazie", "Teşekkürler", "Gracias", "شكرا"].map((w) => (
            <span key={w} className="font-display px-12 text-[clamp(2.5rem,7vw,6rem)] italic text-white/70">
              {w}
            </span>
          ))}
        </Marquee>
        <Marquee speed={38} reverse className="mt-4">
          {["Danke", "Merci", "Thank you", "Grazie", "Teşekkürler", "Gracias", "شكرا"].map((w) => (
            <span key={w} className="label px-12 text-silver">
              {w}
            </span>
          ))}
        </Marquee>
      </section>

      <section className="bg-black section-y" aria-labelledby="bald">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <KineticText as="h2" mode="rise" className="font-display display-l text-white">
              <span id="bald">Echte Stimmen – bald hier.</span>
            </KineticText>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="lead text-grey-300">
              Sobald die technische Anbindung steht, zeigen wir an dieser Stelle verifizierte Google-Bewertungen unserer Kundinnen und Kunden – ungefiltert und direkt von Google.
            </p>
            <p className="mt-6 text-sm text-grey-400">Vorschau: Es werden keine Beispiel- oder Fantasiebewertungen angezeigt.</p>
          </div>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
