import { PageHero } from "@/components/sections/PageHero";
import { MosaicGallery } from "@/components/sections/MosaicGallery";
import { BeforeAfterSection } from "@/components/sections/BeforeAfterSection";
import { getAllServices, getBeforeAfterPairs } from "@/lib/repository";
import { BookingCta } from "@/components/sections/BookingCta";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Unsere Arbeiten", "Lookbook für Damen, Herren und den Salon – Inspiration für Schnitt, Farbe und Styling bei Ihrem Friseur in Wiesbaden-Schierstein.", "/unsere-arbeiten");

export default async function Page() {
  // verified pairs only — unconfirmed pairs appear exclusively in local development
  const review = process.env.NODE_ENV === "development";
  const pairs = await getBeforeAfterPairs({ includeUnconfirmed: review });
  const serviceNames = Object.fromEntries((await getAllServices()).map((s) => [s.id, s.name]));
  return (
    <>
      <PageHero
        eyebrow="Unsere Arbeiten"
        title="Lookbook"
        intro={<>Echte Ergebnisse aus unserem Salon in Schierstein – Schnitt, Farbe, Balayage und Styling. Ideen für Ihren nächsten Look.</>}
        image={images["m-balayage-blond"]}
      />
      <MosaicGallery
        tone="neutral"
        filters={["Damen", "Herren", "Salon"]}
        items={[
          { key: "m-balayage-blond", tag: "Damen", span: "md:col-span-2 md:row-span-2" },
          { key: "m-herren-locken", tag: "Herren" },
          { key: "salon-plaetze", tag: "Salon" },
          { key: "m-straehnen-lob", tag: "Damen", span: "md:row-span-2" },
          { key: "m-kupfer", tag: "Damen" },
          { key: "m-balayage-brunette", tag: "Damen" },
          { key: "salon-empfang", tag: "Salon", span: "md:col-span-2" },
          { key: "m-platinblond", tag: "Damen" },
          { key: "m-foehnfrisur", tag: "Damen" },
          { key: "salon-wartebereich", tag: "Salon" },
          { key: "m-straehnen-asch", tag: "Damen" },
          { key: "m-hellblond", tag: "Damen" },
        ]}
      />
      <BeforeAfterSection pairs={pairs} review={review} serviceNames={serviceNames} />
      <BookingCta />
    </>
  );
}
