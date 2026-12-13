import { WorldHero } from "@/components/sections/world/WorldHero";
import { SubNav } from "@/components/sections/world/SubNav";
import { DamenFaq } from "@/components/sections/world/Faqs";
import { BookingCta } from "@/components/sections/BookingCta";
import { damenFaq } from "@/lib/content/worlds";
import { images } from "@/lib/images";
import { jsonLdScript, pageMeta } from "@/lib/seo";

export const metadata = pageMeta("Damen – FAQ", "Häufige Fragen zu Terminen, Preisen und Leistungen für Damen bei Flair and Elegance.", "/damen/faq");

export default function Page() {
  const ld = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: damenFaq.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) };
  return (
    <div data-cursor-variant="damen">
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ld)} />
      <WorldHero audience="damen" compact index="04" eyebrow="Damen · FAQ" title="Fragen & Antworten" image={images["damen-portrait-5"]} />
      <SubNav audience="damen" />
      <DamenFaq items={damenFaq} />
      <BookingCta href="/damen/termin-buchen" title="Termin buchen" eyebrow="Noch Fragen? 0611 25402" tone="damen" />
    </div>
  );
}
