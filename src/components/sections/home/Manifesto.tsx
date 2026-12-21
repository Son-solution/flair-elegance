"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images } from "@/lib/images";
import { ScrubWords } from "@/components/motion/Kinetic";
import { PlaceholderTag } from "@/components/motion/MaskImage";

/**
 * Manifesto — the owners' own words from the flyer.
 * Motion concept: "Light reading". Words light up as you scroll while a
 * stack of three photographs fans out and rotates around a pinned column.
 */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 900px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mf-card");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
        });
        tl.fromTo(cards[0], { rotate: -2, xPercent: 0 }, { rotate: -10, xPercent: -18, yPercent: 6 }, 0)
          .fromTo(cards[1], { rotate: 3, yPercent: 0 }, { rotate: 7, xPercent: 14, yPercent: -8 }, 0)
          .fromTo(cards[2], { rotate: 0, scale: 0.9 }, { rotate: -1, scale: 1.04, yPercent: 10 }, 0);
      });
      // phones / tablets: no sticky column — the stack fans out while it crosses the screen
      mm.add(`${MOTION_OK} and (max-width: 899px)`, () => {
        const cards = gsap.utils.toArray<HTMLElement>(".mf-card");
        const stack = cards[0].parentElement;
        const tl = gsap.timeline({ scrollTrigger: { trigger: stack, start: "top 90%", end: "bottom 15%", scrub: 0.8 } });
        tl.fromTo(cards[0], { rotate: -2, xPercent: 0 }, { rotate: -7, xPercent: -10, yPercent: 3, ease: "none" }, 0)
          .fromTo(cards[1], { rotate: 3, xPercent: 0 }, { rotate: 6, xPercent: 9, yPercent: -4, ease: "none" }, 0)
          .fromTo(cards[2], { scale: 0.92 }, { scale: 1.02, yPercent: 4, ease: "none" }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative bg-black section-y md:pt-0" aria-labelledby="manifest-titel">
      <div className="container-x grid gap-16 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-5 md:h-[200vh]">
          <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center">
            <div className="relative mx-auto aspect-[3/4] w-[70%] md:w-[78%]">
              {(["salon-schnitt", "damen-portrait-2", "salon-foehn"] as const).map((k, i) => (
                <div
                  key={k}
                  className="mf-card absolute inset-0 overflow-hidden border border-white/10 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.9)]"
                  style={{ zIndex: i, transform: `rotate(${[-2, 3, 0][i]}deg)` }}
                >
                  <Image src={images[k].src} alt={images[k].alt} fill sizes="(min-width: 900px) 35vw, 70vw" className="object-cover grayscale" />
                  {i === 2 && <PlaceholderTag />}
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center md:col-span-7 md:h-[200vh] md:py-[30vh]">
          <p className="label mb-10 text-grey-300">Manifest</p>
          <h2 id="manifest-titel" className="font-display display-l mb-12 max-w-[16ch] text-white">
            Manchmal beginnt etwas Großes mit einem <em className="text-silver-shine">Wechsel.</em>
          </h2>
          <ScrubWords className="font-display text-[clamp(1.5rem,2.6vw,2.6rem)] leading-[1.25] text-white">
            Der Friseursalon in der Heinrich-Zille-Straße 25 hat neue Inhaberinnen. Sie möchten einen Ort schaffen, an dem sich jeder willkommen, gesehen und schön fühlt – mit Leidenschaft, Erfahrung und echter Freude am Friseurhandwerk, mit ehrlicher Beratung und der Überzeugung, dass wahre Schönheit von innen kommt und von außen unterstrichen werden darf.
          </ScrubWords>
          <p className="font-hand mt-14 text-[clamp(1.6rem,2.6vw,2.4rem)] text-silver" style={{ transform: "rotate(-2deg)" }}>
            zwei Frauen, zwei Herzen, ein gemeinsames Ziel
          </p>
        </div>
      </div>
    </section>
  );
}
