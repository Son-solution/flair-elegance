import { PageHero } from "@/components/sections/PageHero";
import { images } from "@/lib/images";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Impressum", "Impressum von Hair Salon – Flair and Elegance, Wiesbaden-Schierstein.", "/impressum");

const Missing = ({ children }: { children: React.ReactNode }) => (
  <span className="border border-dashed border-white/30 px-2 py-0.5 text-sm text-grey-300">{children}</span>
);

export default function Page() {
  const credits = Object.values(images).reduce<Record<string, string>>((acc, i) => ((acc[i.credit.photographer] ??= i.credit.url), acc), {});
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Impressum" />
      <article className="bg-black section-b">
        <div className="container-x mx-auto max-w-3xl space-y-12 text-silver-light [&_h2]:label [&_h2]:mb-4 [&_h2]:text-grey-300 [&_p]:leading-relaxed">
          <section>
            <h2>Angaben gemäß § 5 DDG</h2>
            <p>
              {site.legalEntity}
              <br />
              {site.name}
              <br />
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
            </p>
          </section>
          <section>
            <h2>Vertreten durch</h2>
            <p>Funda Toksun und Eman Batrus Mekhaeel (Gesellschafterinnen)</p>
          </section>
          <section>
            <h2>Kontakt</h2>
            <p>
              Telefon: {site.phone.display}
              <br />
              E-Mail: {site.email}
            </p>
          </section>
          <section>
            <h2>Umsatzsteuer-ID</h2>
            <p><Missing>Angabe folgt (falls vorhanden)</Missing></p>
          </section>
          <section>
            <h2>Berufsrechtliche Angaben</h2>
            <p>
              Berufsbezeichnung, Eintragung in die Handwerksrolle und zuständige Handwerkskammer: <Missing>Angaben folgen</Missing>
            </p>
          </section>
          <section>
            <h2>Verbraucherstreitbeilegung</h2>
            <p>Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.</p>
          </section>
          <section>
            <h2>Bildnachweis (Platzhalterbilder)</h2>
            <p className="text-sm">
              Fotos von Unsplash unter der Unsplash-Lizenz. Sie zeigen weder Arbeiten noch Mitarbeitende des Salons und werden vor dem Livegang durch eigene Aufnahmen ersetzt:
            </p>
            <ul className="mt-4 grid gap-1 text-sm sm:grid-cols-2">
              {Object.entries(credits).map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-grey-300 hover:text-white">{name}</a>
                </li>
              ))}
            </ul>
          </section>
          <p className="border-t border-white/10 pt-8 text-xs text-grey-400">Entwurf – vor Veröffentlichung rechtlich prüfen lassen.</p>
        </div>
      </article>
    </>
  );
}
