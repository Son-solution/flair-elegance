"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";

const values: { word: string; line: string; image: ImageKey }[] = [
  { word: "Willkommen", line: "Ein Ort, an dem sich jeder willkommen fühlt.", image: "salon-licht" },
  { word: "Gesehen", line: "Ehrliche Beratung, die zuhört, bevor sie schneidet.", image: "salon-styling" },
  { word: "Schön", line: "Schönheit von innen – unterstrichen von außen.", image: "damen-portrait-2" },
];

/**
 * Über uns — "Three words". A pinned stage where each value replaces the
 * previous one: the word rises through a mask while the image behind it
 * cross-dissolves with a slow zoom. Progress is shown as three hairlines.
 */
export function Values() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const words = gsap.utils.toArray<HTMLElement>(".vl-word");
        const imgs = gsap.utils.toArray<HTMLElement>(".vl-img");
        const lines = gsap.utils.toArray<HTMLElement>(".vl-line");
        const bars = gsap.utils.toArray<HTMLElement>(".vl-bar");
        gsap.set(words.slice(1), { yPercent: 160 });
        gsap.set(lines.slice(1), { opacity: 0, y: 20 });
        gsap.set(imgs.slice(1), { opacity: 0, scale: 1.15 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: `+=${values.length * 90}%`, pin: true, scrub: 1 },
        });
        values.forEach((_, i) => {
          tl.fromTo(bars[i], { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 1 }, i);
          if (i === 0) return;
          tl.to(words[i - 1], { yPercent: -160, duration: 0.5, ease: "power3.in" }, i - 0.25)
            .to(lines[i - 1], { opacity: 0, y: -20, duration: 0.3 }, i - 0.25)
            .to(words[i], { yPercent: 0, duration: 0.6, ease: "power3.out" }, i)
            .to(lines[i], { opacity: 1, y: 0, duration: 0.4 }, i + 0.1)
            .to(imgs[i - 1], { opacity: 0, duration: 0.6 }, i - 0.2)
            .to(imgs[i], { opacity: 1, scale: 1, duration: 0.8 }, i - 0.2);
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative h-screen overflow-hidden bg-ink motion-reduce:h-auto" aria-label="Unsere Werte">
      {values.map((v) => (
        <div key={v.word} className="vl-img absolute inset-0 motion-reduce:hidden">
          <div className="drift absolute inset-0">
            <Image src={images[v.image].src} alt="" fill sizes="100vw" className="object-cover grayscale brightness-[0.35]" />
          </div>
        </div>
      ))}
      <div className="container-x relative z-10 flex h-full flex-col justify-center motion-reduce:py-24">
        <p className="label mb-8 text-silver">Wofür wir stehen</p>
        <div className="relative h-[1.15em] overflow-hidden font-display text-[clamp(3rem,min(11vw,24svh),12rem)] leading-[0.95] italic text-white motion-reduce:h-auto motion-reduce:overflow-visible">
          {values.map((v, i) => (
            <span key={v.word} className={`vl-word block ${i ? "absolute inset-x-0 top-0" : ""} motion-reduce:static`}>
              {v.word}
            </span>
          ))}
        </div>
        <div className="relative mt-8 h-24 sm:mt-10 sm:h-16">
          {values.map((v, i) => (
            <p key={v.line} className={`vl-line lead max-w-xl text-silver-light ${i ? "absolute inset-x-0 top-0" : ""} motion-reduce:static`}>
              {v.line}
            </p>
          ))}
        </div>
        <div className="mt-16 flex max-w-md gap-3 motion-reduce:hidden" aria-hidden>
          {values.map((v) => (
            <span key={v.word} className="relative h-px flex-1 bg-white/20">
              <span className="vl-bar absolute inset-0 origin-left bg-white" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
