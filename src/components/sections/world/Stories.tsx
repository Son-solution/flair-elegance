import Link from "next/link";
import { images } from "@/lib/images";
import { formatPrice, getAllServices } from "@/lib/repository";
import type { ServiceStory } from "@/lib/content/worlds";
import { MaskImage } from "@/components/motion/MaskImage";
import { KineticText, Parallax, Stagger } from "@/components/motion/Kinetic";

async function priceLines(ids: string[]) {
  const all = await getAllServices();
  return ids
    .map((id) => all.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => !!s)
    .map((s) => ({ name: s.name, price: formatPrice(s) }));
}

/**
 * Long German compounds get soft-hyphen break points so big uppercase
 * headlines wrap as "KINDER-/HAARSCHNITT" instead of running out of their column.
 */
const breakPoints: Record<string, string> = {
  Kinderhaarschnitt: "Kinder­haar­schnitt",
  Augenbrauen: "Augen­brauen",
};
const hyphenate = (t: string) => t.replace(/[A-Za-zÄÖÜäöüß]+/g, (w) => breakPoints[w] ?? w);

/**
 * Damen / Leistungen — "Editorial essays".
 * Asymmetric spreads that alternate side, size and vertical offset; images
 * open with a curved mask, type focus-pulls, numbers drift in parallax.
 */
export async function DamenStories({ stories }: { stories: ServiceStory[] }) {
  const lines = await Promise.all(stories.map((s) => priceLines(s.serviceIds)));
  return (
    <div className="bg-black section-y" data-cursor-variant="damen">
      {stories.map((story, i) => {
        const flip = i % 2 === 1;
        return (
          <article key={story.slug} id={story.slug} className="container-x relative mb-32 grid scroll-mt-24 items-center gap-10 md:mb-56 md:grid-cols-12 md:gap-6">
            <Parallax speed={0.5} className={`pointer-events-none absolute top-0 z-0 hidden md:block ${flip ? "left-[6%]" : "right-[6%]"}`}>
              <span aria-hidden className="font-display text-[22vw] italic leading-none text-white/[0.035]">
                {String(i + 1).padStart(2, "0")}
              </span>
            </Parallax>
            <div className={`relative z-10 ${flip ? "md:order-2 md:col-span-5 md:col-start-8" : "md:col-span-6"} ${i % 3 === 2 ? "md:mt-24" : ""}`}>
              <MaskImage
                image={images[story.image]}
                reveal="curve"
                className={i % 3 === 1 ? "aspect-[4/5]" : "aspect-[3/4]"}
                sizes="(min-width: 900px) 45vw, 100vw"
              />
            </div>
            <div className={`relative z-10 ${flip ? "md:order-1 md:col-span-5 md:col-start-2" : "md:col-span-5 md:col-start-8"}`}>
              <p className="label mb-6 text-grey-300">{story.kicker}</p>
              <KineticText as="h2" mode="blur" className="font-display display-l italic text-white">
                {hyphenate(story.title)}
              </KineticText>
              <p className="lead mt-8 text-grey-300">{story.text}</p>
              <Stagger as="ul" className="mt-10 border-t border-white/10" y={16}>
                {lines[i].map((l) => (
                  <li key={l.name} className="flex items-baseline justify-between gap-6 border-b border-white/10 py-4 text-sm">
                    <span className="text-silver-light">{l.name}</span>
                    <span className="tabular whitespace-nowrap text-white">{l.price}</span>
                  </li>
                ))}
              </Stagger>
              <Link href="/damen/termin-buchen" className="hit label mt-8 inline-flex items-center gap-3 text-white">
                <span className="h-px w-10 bg-white" /> Termin anfragen
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Herren / Leistungen — "Spec sheet".
 * Strict 12-column grid, numbered modules, blade-slice image reveals,
 * razor-cut headlines. Every module has identical rhythm, like tailoring.
 */
export async function HerrenStories({ stories }: { stories: ServiceStory[] }) {
  const lines = await Promise.all(stories.map((s) => priceLines(s.serviceIds)));
  return (
    <div className="bg-charcoal-900 section-y" data-cursor-variant="herren">
      <div className="container-x">
        {stories.map((story, i) => (
          <article key={story.slug} id={story.slug} className="grid scroll-mt-24 grid-cols-12 gap-x-6 gap-y-8 border-t border-white/15 py-14 md:py-20">
            <div className="col-span-12 flex items-start justify-between md:col-span-2 md:flex-col">
              <span className="voice-herren text-5xl text-white tabular md:text-7xl">{String(i + 1).padStart(2, "0")}</span>
              <span className="label text-grey-300">{story.kicker}</span>
            </div>
            <div className="col-span-12 md:col-span-4">
              <MaskImage image={images[story.image]} reveal="slices" className="aspect-[4/5]" sizes="(min-width: 900px) 30vw, 100vw" parallax={8} />
            </div>
            <div className="col-span-12 flex flex-col md:col-span-5 md:col-start-8">
              <KineticText as="h2" mode="razor" className="voice-herren display-l text-white">
                {hyphenate(story.title)}
              </KineticText>
              <p className="mt-8 leading-relaxed text-grey-300">{story.text}</p>
              <dl className="mt-auto pt-10">
                {lines[i].map((l) => (
                  <div key={l.name} className="grid grid-cols-[1fr_auto] gap-6 border-b border-white/15 py-3 text-sm">
                    <dt className="uppercase tracking-[0.08em] text-silver-light">{l.name}</dt>
                    <dd className="tabular text-white">{l.price}</dd>
                  </div>
                ))}
              </dl>
              <Link href="/herren/termin-buchen" className="label mt-8 inline-flex w-fit items-center gap-3 border border-white/30 px-5 py-3 text-white transition-colors hover:bg-white hover:text-black">
                Termin anfragen →
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
