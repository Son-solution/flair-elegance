import { PageHero } from "@/components/sections/PageHero";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Datenschutz", "Datenschutzerklärung von Hair Salon – Flair and Elegance.", "/datenschutz");

const sections: { title: string; body: React.ReactNode }[] = [
  {
    title: "1. Verantwortliche Stelle",
    body: (
      <>
        {site.legalEntity}, {site.address.street}, {site.address.zip} {site.address.city}. Telefon {site.phone.display}, E-Mail {site.email}.
      </>
    ),
  },
  {
    title: "2. Hosting",
    body: "Diese Website wird bei einem externen Dienstleister gehostet (geplant: Vercel). Beim Aufruf werden technisch notwendige Daten (z. B. IP-Adresse, Zeitpunkt, aufgerufene Seite) in Server-Logfiles verarbeitet. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mit dem Anbieter wird ein Vertrag zur Auftragsverarbeitung geschlossen.",
  },
  {
    title: "3. Schriftarten",
    body: "Alle Schriftarten sind lokal eingebunden. Es findet keine Verbindung zu Servern von Google Fonts oder anderen Schriftanbietern statt.",
  },
  {
    title: "4. Cookies und Analyse",
    body: "Diese Website setzt derzeit keine Cookies zu Analyse- oder Marketingzwecken ein. Die Information, ob das Intro bereits gezeigt wurde, wird ausschließlich im Sitzungsspeicher Ihres Browsers abgelegt und beim Schließen des Tabs gelöscht.",
  },
  {
    title: "5. Google Maps",
    body: "Die Karte auf der Seite „Kontakt & Anfahrt“ wird erst nach Ihrem Klick auf „Karte laden“ geladen. Dabei werden Daten an Google übertragen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO).",
  },
  {
    title: "6. Kontaktaufnahme und Terminbuchung",
    body: "Wenn Sie uns telefonisch oder per E-Mail kontaktieren, verarbeiten wir Ihre Angaben zur Bearbeitung der Anfrage (Art. 6 Abs. 1 lit. b DSGVO). Die künftige Online-Terminbuchung wird in diesem Abschnitt vollständig beschrieben, bevor sie freigeschaltet wird.",
  },
  {
    title: "7. Externe Links",
    body: "Links zu Instagram, Facebook, WhatsApp und Google führen zu externen Anbietern. Deren Datenschutzbestimmungen gelten, sobald Sie die verlinkten Seiten aufrufen.",
  },
  {
    title: "8. Ihre Rechte",
    body: "Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch sowie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren (in Hessen: Der Hessische Beauftragte für Datenschutz und Informationsfreiheit).",
  },
];

export default function Page() {
  return (
    <>
      <PageHero eyebrow="Rechtliches" title="Datenschutz" intro="Entwurf für die Vorschau – muss vor Veröffentlichung rechtlich geprüft und vervollständigt werden." />
      <article className="bg-black section-b">
        <div className="container-x mx-auto max-w-3xl space-y-12">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="font-display display-m mb-4 text-white">{s.title}</h2>
              <p className="leading-relaxed text-silver-light">{s.body}</p>
            </section>
          ))}
        </div>
      </article>
    </>
  );
}
