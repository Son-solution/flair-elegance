import { PageHero } from "@/components/sections/PageHero";
import { MosaicGallery } from "@/components/sections/MosaicGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Unsere Arbeiten", "Lookbook von Hair Salon – Flair and Elegance: Damen, Herren und Salon.", "/unsere-arbeiten");

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Unsere Arbeiten"
        title="Lookbook"
        intro={<><strong className="font-medium text-white">Hinweis:</strong> Diese Seite zeigt vorübergehend lizenzierte Platzhalterbilder (Unsplash). Es handelt sich nicht um Arbeiten des Salons – echte Arbeiten folgen.</>}
        image={images["damen-portrait-4"]}
      />
      <MosaicGallery
        tone="neutral"
        filters={["Damen", "Herren", "Salon"]}
        items={[
          { key: "damen-wind", tag: "Damen", span: "md:col-span-2 md:row-span-2" },
          { key: "herren-portrait-2", tag: "Herren" },
          { key: "salon-raum", tag: "Salon" },
          { key: "damen-portrait-3", tag: "Damen", span: "md:row-span-2" },
          { key: "herren-profil", tag: "Herren" },
          { key: "damen-locken", tag: "Damen" },
          { key: "salon-waschplatz", tag: "Salon", span: "md:col-span-2" },
          { key: "herren-portrait-5", tag: "Herren" },
          { key: "damen-portrait-1", tag: "Damen" },
          { key: "salon-foehn", tag: "Salon" },
          { key: "herren-charakter", tag: "Herren" },
          { key: "damen-portrait-6", tag: "Damen" },
        ]}
      />
      <BookingCta />
    </>
  );
}
