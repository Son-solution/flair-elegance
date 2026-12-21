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
    text: "Ein guter Schnitt beginnt mit dem Gespräch: Wir schauen auf Ihre Haarstruktur, Ihren Alltag und Ihren Wunsch – und schneiden so, dass die Form auch zu Hause funktioniert. Ob Waschen, Schneiden und Föhnen, ein Schnitt zum natürlichen Trocknen oder ein Neuschnitt bei langem Haar ab Schulter.",
    serviceIds: ["d-wsf", "d-wst", "d-neu"],
    image: "salon-schnitt",
  },
  {
    slug: "farbe",
    title: "Farbe",
    kicker: "Ton in Ton bis Neuanfang",
    text: "Ansatzfarbe, wenn nur der nachgewachsene Ansatz aufgefrischt werden soll. Komplettfarbe für einen neuen Ton vom Ansatz bis in die Spitzen. Strähnen für gezielte Akzente – bis zum halben Kopf. Ansatz- und Komplettfarbe enthalten eine pflegende Kur.",
    serviceIds: ["f-ansatz", "f-komplett", "f-straehnen"],
    image: "farbe-straehnen",
  },
  {
    slug: "balayage",
    title: "Balayage & Glossing",
    kicker: "Licht, frei gemalt",
    text: "Bei der Balayage wird die Farbe frei von Hand aufgetragen: Licht entsteht dort, wo es natürlich fallen würde – mit weichem Verlauf statt klarer Kante. Ein Glossing frischt Ton und Glanz auf und lässt die Farbe wieder lebendig wirken. Balayage / Glossing enthält eine Kur.",
    serviceIds: ["f-balayage", "f-glossing"],
    image: "farbe-balayage",
  },
  {
    slug: "styling",
    title: "Styling & Anlass",
    kicker: "Für den besonderen Moment",
    text: "Waschen, Föhnen und Styling für den Alltag – oder eine Steckfrisur mit Make-up für Hochzeit, Feier und Abend. Den Look stimmen wir gemeinsam mit Ihnen auf Anlass und Haarlänge ab.",
    serviceIds: ["d-wfs", "b-steck"],
    image: "styling-steckfrisur",
  },
  {
    slug: "pflege",
    title: "Pflege & Dauerwelle",
    kicker: "Struktur und Substanz",
    text: "Eine Kur versorgt das Haar mit Feuchtigkeit und macht es geschmeidig – für sich oder als Ergänzung zu Schnitt und Farbe. Die Dauerwelle schenkt Volumen und Bewegung und wird auf Ihre Haarstruktur abgestimmt.",
    serviceIds: ["f-kur", "f-dauerwelle"],
    image: "pflege-waschen",
  },
  {
    slug: "beauty",
    title: "Beauty",
    kicker: "Der Rahmen des Gesichts",
    text: "Augenbrauen formen und färben, Wimpern färben, Augenbrauen und Oberlippe: feine Details, die das Gesicht rahmen und ihm Ausdruck verleihen.",
    serviceIds: ["b-brauen", "b-braunfarbe", "b-wimpern", "b-brauen-lippe"],
    image: "styling-steckfrisur",
  },
];

export const herrenStories: ServiceStory[] = [
  {
    slug: "schnitt",
    title: "Haarschnitt",
    kicker: "Waschen · Schneiden · Föhnen",
    text: "Klare Linien, saubere Übergänge und eine Form, die zu Ihrem Gesicht und Ihrem Alltag passt. Zum Haarschnitt gehören Waschen, Schneiden und Föhnen – und die Zeit, vorher genau zu besprechen, was Sie sich wünschen.",
    serviceIds: ["h-wsf"],
    image: "herren-schnitt",
  },
  {
    slug: "farbe",
    title: "Farbe & Glossing",
    kicker: "Dezent oder deutlich",
    text: "Ansatz, Komplettfarbe, Strähnen oder ein Glossing für Ton und Glanz: Die Farbleistungen unserer Preisliste stehen Herren genauso offen – dezent oder deutlich, ganz wie Sie es möchten.",
    serviceIds: ["f-ansatz", "f-komplett", "f-straehnen", "f-glossing"],
    image: "herren-schere",
  },
  {
    slug: "pflege",
    title: "Pflege & Struktur",
    kicker: "Kur · Dauerwelle",
    text: "Eine Kur für geschmeidiges, gepflegtes Haar – oder eine Dauerwelle für mehr Struktur und Volumen.",
    serviceIds: ["f-kur", "f-dauerwelle"],
    image: "pflege-waschen",
  },
  {
    slug: "details",
    title: "Augenbrauen & Wimpern",
    kicker: "Die Details",
    text: "Augenbrauen formen und färben, Wimpern färben – für einen klaren, gepflegten Ausdruck.",
    serviceIds: ["b-brauen", "b-braunfarbe", "b-wimpern"],
    image: "herren-werkzeug",
  },
  {
    slug: "kinder",
    title: "Kinderhaarschnitt",
    kicker: "Für die Jüngsten",
    text: "Ein entspannter Haarschnitt für Kinder – mit Ruhe, Geduld und einem Lächeln.",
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
  {
    question: "Wie lange dauert ein Termin?",
    answer:
      "Das hängt von der Leistung, Ihrer Haarlänge und Haarstruktur ab. Nennen Sie uns bei der Terminvereinbarung einfach Ihre Wünsche – dann planen wir die passende Zeit für Sie ein.",
  },
  {
    question: "Habt ihr auch samstags geöffnet?",
    answer: "Ja, samstags von 9:00 bis 14:00 Uhr. Sonntags und montags ist der Salon geschlossen.",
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
  {
    question: "Was ist der Unterschied zwischen Strähnen und Balayage?",
    answer:
      "Strähnen setzen gleichmäßige, klar definierte Akzente. Bei der Balayage wird die Farbe frei von Hand aufgetragen und läuft weich in die Längen aus – das wirkt besonders natürlich. Welche Technik zu Ihrem Haar passt, besprechen wir gern vor der Behandlung.",
  },
  {
    question: "Was bewirkt ein Glossing?",
    answer: "Ein Glossing frischt Farbton und Glanz auf – schön, wenn eine Farbe mit der Zeit etwas matt wirkt. Es ist ab 20 € erhältlich.",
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
    question: "Was gehört zum Herrenhaarschnitt?",
    answer: "Waschen, Schneiden und Föhnen. Vorher besprechen wir gemeinsam Form, Länge und Übergänge – damit der Schnitt zu Ihnen und Ihrem Alltag passt.",
  },
  {
    question: "Kann ich als Mann auch Farbe oder Augenbrauen buchen?",
    answer: "Ja. Farb-, Pflege- und Beauty-Leistungen aus unserer Preisliste stehen auch Herren offen – die aktuellen Preise finden Sie unter Herren / Preise.",
  },
  ...common("herren").slice(4),
];
