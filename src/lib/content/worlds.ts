import type { ImageKey } from "../images";
import type { Audience, FaqItem } from "../types";
import { hoursSummary, site } from "../site";

/** Editorial service essays. Prices are always read from the price data via serviceIds. */
export interface ServiceStory {
  slug: string;
  title: string;
  kicker: string;
  text: string;
  serviceIds: string[];
  image: ImageKey;
}

export const damenStories: ServiceStory[] = [
  {
    slug: "schnitt",
    title: "Schnitt & Föhnen",
    kicker: "Die Basis jeder Frisur",
    text: "Ein guter Schnitt beginnt mit dem Gespräch: Wir schauen auf Ihre Haarstruktur, Ihren Alltag und Ihren Wunsch – und schneiden so, dass die Form auch zu Hause funktioniert. Ob Waschen, Schneiden und Föhnen, lufttrocknen lassen oder ein kompletter Neuschnitt bei langem Haar.",
    serviceIds: ["d-wsf", "d-wst", "d-neu"],
    image: "damen-portrait-1",
  },
  {
    slug: "farbe",
    title: "Farbe",
    kicker: "Ton in Ton bis Neuanfang",
    text: "Vom Ansatz bis zur kompletten Farbe, von feinen Strähnen bis zum halben Kopf. Jede Farbbehandlung schließt bei uns eine pflegende Kur ein – für Glanz und ein geschmeidiges Gefühl.",
    serviceIds: ["f-ansatz", "f-komplett", "f-straehnen"],
    image: "salon-schnitt-2",
  },
  {
    slug: "balayage",
    title: "Balayage & Glossing",
    kicker: "Licht, frei gemalt",
    text: "Balayage setzt Licht dort, wo es natürlich fallen würde – weich verlaufend und individuell. Ein Glossing frischt Ton und Glanz auf und lässt Farbe wieder lebendig wirken.",
    serviceIds: ["f-balayage", "f-glossing"],
    image: "damen-portrait-3",
  },
  {
    slug: "styling",
    title: "Styling & Anlass",
    kicker: "Für den besonderen Moment",
    text: "Föhnfrisur für den Alltag oder Steckfrisur mit Make-up für Hochzeit, Feier und Abend: Wir stimmen Look und Anlass gemeinsam mit Ihnen ab.",
    serviceIds: ["d-wfs", "b-steck"],
    image: "damen-portrait-4",
  },
  {
    slug: "pflege",
    title: "Pflege & Dauerwelle",
    kicker: "Struktur und Substanz",
    text: "Eine Kur schenkt Feuchtigkeit und Geschmeidigkeit. Die Dauerwelle gibt Volumen und Bewegung – abgestimmt auf Ihre Haarstruktur.",
    serviceIds: ["f-kur", "f-dauerwelle"],
    image: "damen-locken",
  },
  {
    slug: "beauty",
    title: "Beauty",
    kicker: "Der Rahmen des Gesichts",
    text: "Augenbrauen formen und färben, Wimpern färben, Augenbrauen und Oberlippe – feine Details, die dem Gesicht Ausdruck verleihen.",
    serviceIds: ["b-brauen", "b-braunfarbe", "b-wimpern", "b-brauen-lippe"],
    image: "damen-detail",
  },
];

export const herrenStories: ServiceStory[] = [
  {
    slug: "schnitt",
    title: "Haarschnitt",
    kicker: "Waschen · Schneiden · Föhnen",
    text: "Klare Linien, saubere Übergänge, eine Form, die zu Ihnen passt. Wir nehmen uns Zeit für die Beratung und schneiden präzise – für einen Look, der morgens ohne Aufwand sitzt.",
    serviceIds: ["h-wsf"],
    image: "herren-portrait-2",
  },
  {
    slug: "farbe",
    title: "Farbe & Glossing",
    kicker: "Dezent oder deutlich",
    text: "Ansatz, Komplettfarbe, Strähnen oder ein Glossing für Ton und Glanz – Farbleistungen laut unserer Preisliste stehen selbstverständlich auch Herren offen.",
    serviceIds: ["f-ansatz", "f-komplett", "f-straehnen", "f-glossing"],
    image: "herren-profil-2",
  },
  {
    slug: "pflege",
    title: "Pflege & Struktur",
    kicker: "Kur · Dauerwelle",
    text: "Eine Kur für gesundes, griffiges Haar oder eine Dauerwelle für mehr Struktur und Volumen.",
    serviceIds: ["f-kur", "f-dauerwelle"],
    image: "herren-portrait-5",
  },
  {
    slug: "details",
    title: "Augenbrauen & Wimpern",
    kicker: "Die Details",
    text: "Augenbrauen formen und färben, Wimpern färben – für einen klaren, gepflegten Ausdruck.",
    serviceIds: ["b-brauen", "b-braunfarbe", "b-wimpern"],
    image: "herren-auge",
  },
  {
    slug: "kinder",
    title: "Kinderhaarschnitt",
    kicker: "Für die Jüngsten",
    text: "Ein entspannter Haarschnitt für Kinder – mit Geduld und einem Lächeln.",
    serviceIds: ["k-schnitt"],
    image: "salon-stuhl",
  },
];

const common = (audience: Audience): FaqItem[] => [
  {
    question: "Wie kann ich einen Termin vereinbaren?",
    answer: `Am schnellsten telefonisch unter ${site.phone.display}. Die Online-Terminbuchung auf dieser Website ist in Vorbereitung und wird in Kürze freigeschaltet.`,
  },
  {
    question: "Wann ist der Salon geöffnet?",
    answer: hoursSummary.map((h) => `${h.days}: ${h.time}`).join(" · ") + ".",
  },
  {
    question: "Wo finde ich den Salon?",
    answer: `In der ${site.address.street}, ${site.address.zip} ${site.address.city}-${site.address.district}.`,
  },
  {
    question: "Warum stehen bei den Preisen „ab“-Beträge?",
    answer:
      "Alle Preise unserer Preisliste sind Ab-Preise. Der Endpreis richtet sich nach Haarlänge, Haardichte und dem tatsächlichen Aufwand. Sprechen Sie uns vor der Behandlung gern an – wir beraten Sie transparent.",
  },
  {
    question: "Kann ich mehrere Leistungen in einem Termin kombinieren?",
    answer:
      audience === "damen"
        ? "Ja, zum Beispiel Farbe mit Schnitt und Föhnen. Nennen Sie uns bei der Terminvereinbarung einfach alle gewünschten Leistungen, damit wir genug Zeit einplanen."
        : "Ja, zum Beispiel Haarschnitt mit Augenbrauen. Nennen Sie uns bei der Terminvereinbarung einfach alle gewünschten Leistungen.",
  },
  {
    question: "Schneidet ihr auch Kinderhaare?",
    answer: "Ja. Der Kinderhaarschnitt ist ab 20 € erhältlich.",
  },
];

export const damenFaq: FaqItem[] = [
  ...common("damen").slice(0, 4),
  {
    question: "Ist bei Farbbehandlungen eine Kur enthalten?",
    answer: "Ja. Ansatzfarbe, Komplettfarbe und Balayage / Glossing enthalten laut Preisliste eine Kur.",
  },
  {
    question: "Bietet ihr Steckfrisuren und Make-up für Anlässe an?",
    answer: "Ja, Steckfrisur / Make-up ist ab 75 € buchbar. Für Hochzeiten und besondere Anlässe empfehlen wir eine frühzeitige Terminabsprache.",
  },
  ...common("damen").slice(4),
];

export const herrenFaq: FaqItem[] = [
  ...common("herren").slice(0, 4),
  {
    question: "Was kostet ein Herrenhaarschnitt?",
    answer: "Waschen, Schneiden und Föhnen für Herren ist ab 28 € erhältlich.",
  },
  {
    question: "Kann ich als Mann auch Farbe oder Augenbrauen buchen?",
    answer: "Ja. Farb-, Pflege- und Beauty-Leistungen aus unserer Preisliste stehen auch Herren offen – die aktuellen Preise finden Sie unter Herren / Preise.",
  },
  ...common("herren").slice(4),
];
