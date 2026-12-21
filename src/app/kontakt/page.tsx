import { PageHero } from "@/components/sections/PageHero";
import { MapConsent } from "@/components/sections/contact/MapConsent";
import { MagneticButton } from "@/components/motion/Button";
import { Stagger } from "@/components/motion/Kinetic";
import { OpenStatus } from "@/components/layout/OpenStatus";
import { hoursSummary, site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";
import { images } from "@/lib/images";

export const metadata = pageMeta(
  "Kontakt & Anfahrt",
  "Friseursalon in Wiesbaden-Schierstein: Heinrich-Zille-Straße 25, Telefon 0611 25402. Geöffnet Di–Fr 9–18 Uhr und Sa 9–14 Uhr – Termin, Route und Anfahrt.",
  "/kontakt",
);

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Kontakt & Anfahrt" title="Besuchen Sie uns" image={images["salon-aussen"]}>
        <OpenStatus className="label text-white" />
      </PageHero>
      <section className="bg-black section-b" aria-label="Kontaktdaten">
        <div className="container-x grid gap-16 lg:grid-cols-12">
          <Stagger className="grid content-start gap-12 lg:col-span-5">
            <div>
              <p className="label mb-4 text-grey-300">Adresse</p>
              <address className="font-display display-m not-italic text-white">
                <span className="nobr">{site.address.street}</span>
                <br />
                {site.address.zip} <span className="nobr">{site.address.city}-{site.address.district}</span>
              </address>
            </div>
            <div>
              <p className="label mb-4 text-grey-300">Telefon</p>
              <a href={site.phone.href} className="font-display display-m text-white hover:italic">{site.phone.display}</a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-grey-300">Am schnellsten vereinbaren Sie Ihren Termin telefonisch während der Öffnungszeiten.</p>
            </div>
            <div>
              <p className="label mb-4 text-grey-300">E-Mail</p>
              <a href={`mailto:${site.email}`} className="text-lg text-white underline-offset-4 hover:underline">{site.email}</a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-grey-300">Für Fragen ohne Eile – wir melden uns so bald wie möglich.</p>
            </div>
            <div>
              <p className="label mb-4 text-grey-300">Öffnungszeiten</p>
              <dl className="max-w-sm">
                {hoursSummary.map((h) => (
                  <div key={h.days} className="flex justify-between gap-6 border-b border-white/10 py-3 text-sm">
                    <dt className="text-grey-300">{h.days}</dt>
                    <dd className="tabular text-white">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-wrap gap-4">
              <MagneticButton href={site.phone.href} external variant="solid">Jetzt anrufen</MagneticButton>
              <MagneticButton href={site.google.mapsUrl} external>Route planen</MagneticButton>
              <MagneticButton href={site.social.instagram} external>Instagram</MagneticButton>
              <MagneticButton href={site.social.facebook} external>Facebook</MagneticButton>
            </div>
          </Stagger>
          <div className="h-[70vh] min-h-[420px] lg:col-span-7">
            <MapConsent />
          </div>
        </div>
      </section>
    </>
  );
}
