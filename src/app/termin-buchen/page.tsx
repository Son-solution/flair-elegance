import { PageHero } from "@/components/sections/PageHero";
import { BookingPreview } from "@/components/booking/BookingPreview";
import { bookingServices } from "@/lib/views";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Online-Terminbuchung", "Termin bei Hair Salon – Flair and Elegance in Wiesbaden-Schierstein buchen.", "/termin-buchen");

export default async function Page() {
  return (
    <>
      <PageHero
        eyebrow="Online-Terminbuchung"
        title="Termin buchen"
        intro={<>Damen oder Herren, eine oder mehrere Leistungen – in fünf Schritten. Bis die Online-Buchung freigeschaltet ist, erreichen Sie uns telefonisch unter <a href={site.phone.href} className="text-white underline underline-offset-4">{site.phone.display}</a>.</>}
      />
      <BookingPreview services={await bookingServices()} />
    </>
  );
}
