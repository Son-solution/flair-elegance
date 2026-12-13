import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { BookingPreview } from "@/components/booking/BookingPreview";
import { bookingServices } from "@/lib/views";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Herren – Termin buchen", "Termin für Herren bei Flair and Elegance in Wiesbaden-Schierstein anfragen.", "/herren/termin-buchen");

export default async function Page() {
  return (
    <div data-cursor-variant="herren">
      <WorldHero audience="herren" compact index="05" eyebrow="Herren · Termin buchen" title="Termin" intro="In wenigen Schritten zum Wunschtermin." image={images["salon-stuhl"]} />
      <SubNav audience="herren" />
      <BookingPreview services={await bookingServices()} initialAudience="herren" />
    </div>
  );
}
