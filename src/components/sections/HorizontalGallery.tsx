"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";
import { PlaceholderTag } from "@/components/motion/MaskImage";

type Item = { key: ImageKey; caption?: string };

/**
 * Pinned horizontal film strip (GSAP). Scroll drives the strip sideways;
 * velocity skews the frames, each frame counter-parallaxes its image.
 * Falls back to a native horizontal scroller (snap) on reduced motion / small screens.
 */
export function HorizontalGallery({
  items,
  title,
  eyebrow,
  tone = "damen",
}: {
  items: Item[];
  title: React.ReactNode;
  eyebrow: string;
  tone?: "damen" | "herren" | "neutral";
}) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const skewTo = gsap.quickTo(".hg-frame", "skewX", { duration: 0.6, ease: "power3" });
        const tween = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => skewTo(gsap.utils.clamp(-8, 8, self.getVelocity() / -400) * (tone === "herren" ? 0.3 : 1)),
          },
        });
        gsap.utils.toArray<HTMLElement>(".hg-img").forEach((img) => {
          gsap.fromTo(
            img,
            { xPercent: -12 },
            {
              xPercent: 12,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
            },
          );
        });
        gsap.fromTo(".hg-progress", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: () => `+=${distance()}`, scrub: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const heights = ["h-[62vh]", "h-[48vh]", "h-[70vh]", "h-[54vh]", "h-[66vh]", "h-[44vh]"];

  return (
    <section ref={root} className="relative overflow-hidden bg-black md:h-screen" aria-label={eyebrow}>
      <div
        ref={track}
        className="flex h-full snap-x snap-mandatory items-center gap-[4vw] overflow-x-auto px-[var(--gutter)] py-24 md:snap-none md:overflow-visible md:py-0 [scrollbar-width:none]"
        tabIndex={0}
        aria-label={`${eyebrow} – horizontal scrollen`}
      >
        <div className="flex w-[80vw] shrink-0 snap-start flex-col justify-center md:w-[36vw]">
          <p className="label mb-6 text-grey-300">{eyebrow}</p>
          <h2 className={tone === "herren" ? "voice-herren display-l text-white" : "font-display display-l text-white"}>{title}</h2>
          <p className="mt-8 max-w-sm text-sm leading-relaxed text-grey-300">
            Vorschau mit lizenzierten Platzhalterbildern – keine Arbeiten des Salons. Echte Arbeiten folgen.
          </p>
        </div>
        {items.map((it, i) => (
          <figure key={it.key} className={`hg-frame relative shrink-0 snap-center ${heights[i % heights.length]} ${i % 2 ? "self-end md:mb-[8vh]" : "self-start md:mt-[10vh]"}`}>
            <div className="relative h-full overflow-hidden" style={{ aspectRatio: `${images[it.key].width} / ${images[it.key].height}` }}>
              <div className="hg-img absolute inset-[-10%]">
                <Image src={images[it.key].src} alt={images[it.key].alt} fill sizes="(min-width: 900px) 40vw, 80vw" className="object-cover grayscale" />
              </div>
              <PlaceholderTag />
            </div>
            <figcaption className="label mt-3 flex justify-between gap-6 text-[0.6rem] text-grey-300">
              <span className="tabular">{String(i + 1).padStart(2, "0")}</span>
              <span>{it.caption}</span>
            </figcaption>
          </figure>
        ))}
        <div className="w-[10vw] shrink-0" aria-hidden />
      </div>
      <div className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-white/15 md:block">
        <div className="hg-progress h-full origin-left bg-white" />
      </div>
    </section>
  );
}
