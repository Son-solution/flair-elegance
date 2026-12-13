import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { HerrenFaq } from "@/components/sections/world/Faqs";
import { BookingCta } from "@/components/sections/BookingCta";
import { herrenFaq } from "@/lib/content/worlds";
import { images } from "@/lib/images";
import { jsonLdScript, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Herren – FAQ", "Häufige Fragen zu Herrenhaarschnitt, Preisen und Terminen bei Flair and Elegance.", "/herren/faq");

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: herrenFaq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  return (
    <div data-cursor-variant="herren">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <WorldHero audience="herren" compact index="04" eyebrow="Herren · FAQ" title="FAQ" intro="Kurz. Klar. Beantwortet." image={images["herren-portrait-5"]} />
      <SubNav audience="herren" />
      <HerrenFaq items={herrenFaq} />
      <BookingCta href="/herren/termin-buchen" title="Termin" eyebrow="Noch Fragen? 0611 25402" tone="herren" />
    </div>
  );
}
