import Link from "next/link";
import { formatPrice, getAllServices } from "@/lib/repository";
import { KineticText, Stagger } from "@/components/motion/Kinetic";

/**
 * Damen / Leistungen — "Welche Behandlung passt zu Ihnen?"
 * A quiet typographic guide: a wish on the left, the matching service from the
 * verified price list on the right (price read from the data, never typed here).
 * Each row opens the booking preview with that service preselected.
 */
const guide: { wish: string; hint: string; serviceId: string }[] = [
  { wish: "Der Ansatz ist nachgewachsen", hint: "Nur der Ansatz wird angeglichen – inklusive Kur.", serviceId: "f-ansatz" },
  { wish: "Ein neuer Farbton", hint: "Gleichmäßige Farbe vom Ansatz bis in die Spitzen – inklusive Kur.", serviceId: "f-komplett" },
  { wish: "Gezielte, klare Akzente", hint: "Strähnen setzen definierte Lichtpunkte – bis zum halben Kopf.", serviceId: "f-straehnen" },
  { wish: "Natürlich verlaufendes Licht", hint: "Frei von Hand aufgetragen, weicher Verlauf – inklusive Kur.", serviceId: "f-balayage" },
  { wish: "Farbe wirkt matt", hint: "Frischt Ton und Glanz auf.", serviceId: "f-glossing" },
  { wish: "Mehr Volumen und Bewegung", hint: "Abgestimmt auf Ihre Haarstruktur.", serviceId: "f-dauerwelle" },
  { wish: "Trockenes oder strapaziertes Haar", hint: "Feuchtigkeit und Geschmeidigkeit – auch als Ergänzung zu jedem Termin.", serviceId: "f-kur" },
  { wish: "Ein besonderer Anlass", hint: "Steckfrisur mit Make-up für Hochzeit, Feier und Abend.", serviceId: "b-steck" },
];

export async function DamenGuide() {
  const all = await getAllServices();
  const rows = guide
    .map((g) => ({ ...g, service: all.find((s) => s.id === g.serviceId) }))
    .filter((r): r is typeof r & { service: NonNullable<typeof r.service> } => !!r.service);

  return (
    <section className="bg-black section-y" aria-labelledby="guide-titel" data-cursor-variant="damen">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label mb-6 text-grey-300">Orientierung</p>
          <KineticText as="h2" mode="blur" className="font-display display-l italic text-white">
            <span id="guide-titel">Welche Behandlung passt zu Ihnen?</span>
          </KineticText>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-grey-300">
            Ein erster Überblick – die endgültige Empfehlung geben wir Ihnen im persönlichen Gespräch, abgestimmt auf Ihr Haar.
          </p>
        </div>
        <Stagger as="ul" className="border-t border-white/15 lg:col-span-7 lg:col-start-6" y={28}>
          {rows.map((r) => (
            <li key={r.serviceId} className="border-b border-white/15">
              <Link
                href={`/damen/termin-buchen?leistung=${r.serviceId}`}
                className="group grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-2 py-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_auto]"
                data-cursor="Termin"
              >
                <span className="font-display text-[clamp(1.2rem,1.8vw,1.6rem)] leading-snug text-silver-light transition-[color,transform] duration-700 ease-[var(--ease-silk)] group-hover:translate-x-2 group-hover:italic group-hover:text-white">
                  {r.wish}
                </span>
                <span className="col-span-2 row-start-2 text-sm leading-relaxed text-grey-300 md:col-span-1 md:col-start-2 md:row-start-1">
                  <span className="block text-white">{r.service.name}</span>
                  {r.hint}
                </span>
                <span className="label tabular whitespace-nowrap text-right text-white md:col-start-3">{formatPrice(r.service)}</span>
              </Link>
            </li>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
