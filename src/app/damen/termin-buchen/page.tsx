import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { BookingPreview } from "@/components/booking/BookingPreview";
import { bookingServices } from "@/lib/views";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Damen – Termin buchen", "Termin für Damen bei Flair and Elegance in Wiesbaden-Schierstein anfragen.", "/damen/termin-buchen");

export default async function Page() {
  return (
    <div data-cursor-variant="damen">
      <WorldHero audience="damen" compact index="05" eyebrow="Damen · Termin buchen" title="Ihr Termin" intro="Wählen Sie Ihre Wunschleistungen – wir freuen uns auf Sie." image={images["salon-raum"]} />
      <SubNav audience="damen" />
      <BookingPreview services={await bookingServices()} initialAudience="damen" />
    </div>
  );
}
