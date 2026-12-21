import { PageHero } from "@/components/sections/PageHero";
import { Values } from "@/components/sections/about/Values";
import { BookingCta } from "@/components/sections/BookingCta";
import { KineticText, ScrubWords } from "@/components/motion/Kinetic";
import { MaskImage } from "@/components/motion/MaskImage";
import { MagneticButton } from "@/components/motion/Button";
import { images } from "@/lib/images";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Über uns",
  "Zwei Inhaberinnen, ein gemeinsames Ziel: der Friseursalon in der Heinrich-Zille-Straße 25 in Wiesbaden-Schierstein – mit Leidenschaft, Erfahrung und ehrlicher Beratung.",
  "/ueber-uns",
);

export default function Page() {
  return (
    <>
      <PageHero
        eyebrow="Über uns"
        title="Ein neuer Anfang"
        intro={<>Manchmal beginnt etwas Großes mit einem Wechsel. Der Friseursalon in der Heinrich-Zille-Straße 25 hat neue Inhaberinnen.</>}
        image={images["salon-empfang"]}
      >
        <p className="font-hand text-4xl text-silver" style={{ transform: "rotate(-3deg)" }}>mit Herz und Stil</p>
      </PageHero>

      {/* Two lines meet — motion: two hairlines converge while the text scrubs to light */}
      <section className="relative overflow-hidden bg-black section-y" aria-labelledby="ziel">
        <svg aria-hidden viewBox="0 0 1440 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 top-10 h-[50%] w-full opacity-50">
          <path d="M0 80 C 400 80, 600 200, 720 200" fill="none" stroke="#c8c8c8" strokeWidth="1" className="about-line" />
          <path d="M1440 320 C 1040 320, 840 200, 720 200" fill="none" stroke="#c8c8c8" strokeWidth="1" className="about-line" />
          <circle cx="720" cy="200" r="3" fill="#fafafa" />
        </svg>
        <div className="container-x relative grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="label mb-8 text-grey-300">Die Inhaberinnen</p>
            <KineticText as="h2" mode="blur" className="font-display display-l text-white">
              <span id="ziel">zwei Frauen, zwei Herzen, <em className="text-silver-shine">ein gemeinsames Ziel</em></span>
            </KineticText>
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <ScrubWords className="font-display text-[clamp(1.4rem,2.2vw,2.2rem)] leading-[1.35] text-white">
              Sie möchten einen Ort schaffen, an dem sich jeder willkommen, gesehen und schön fühlt. Mit Leidenschaft, Erfahrung und echter Freude am Friseurhandwerk setzen sie auf ehrliche Beratung und die Überzeugung, dass wahre Schönheit von innen kommt – und von außen unterstrichen werden darf.
            </ScrubWords>
            <p className="mt-12 text-grey-300">Entdecken Sie den neuen Spirit – wir freuen uns auf Sie.</p>
          </div>
        </div>
        {/* the two owners — real photographs, natural colours, no names until confirmed */}
        <div className="container-x relative mt-16 grid gap-8 md:mt-24 md:grid-cols-12">
          <div className="md:col-span-4 md:col-start-2">
            <MaskImage image={images["inhaberin-2"]} tone="natural" reveal="curve" className="float-slow aspect-[3/4] w-full" sizes="(min-width: 768px) 34vw, 100vw" />
          </div>
          <div className="md:col-span-5 md:col-start-7 md:mt-32">
            <MaskImage image={images["inhaberin-1"]} tone="natural" reveal="iris" className="float-slow aspect-[633/542] w-full max-w-[560px] [--float-r:0.4deg] [animation-delay:-5s]" sizes="(min-width: 768px) 36vw, 100vw" />
            <p className="label mt-5 text-grey-300">Im Salon · Heinrich-Zille-Straße 25</p>
          </div>
        </div>
      </section>

      <Values />

      <section className="bg-black section-y" aria-label="Der Salon">
        <div className="container-x grid items-center gap-12 md:grid-cols-12">
          <MaskImage image={images["salon-plaetze"]} tone="natural" reveal="curtain" className="aspect-[16/10] md:col-span-7" sizes="(min-width: 768px) 58vw, 100vw" />
          <div className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
            <p className="label mb-6 text-grey-300">Der Salon</p>
            <p className="font-display display-m text-white"><span className="nobr">Heinrich-Zille-Straße</span> 25, mitten in Schierstein.</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <MagneticButton href="/unsere-arbeiten">Unsere Arbeiten</MagneticButton>
              <MagneticButton href="/kontakt">Anfahrt</MagneticButton>
            </div>
          </div>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
