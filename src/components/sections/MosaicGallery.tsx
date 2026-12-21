"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images, isClientImage, toneClass, type ImageKey, type ToneMode } from "@/lib/images";
import { PlaceholderTag } from "@/components/motion/MaskImage";

type Item = { key: ImageKey; tag: string; span?: string; tone?: ToneMode };

/**
 * Mosaic gallery with optional filter (Framer layout animations) and a
 * shutter reveal (GSAP). Click opens a full-screen viewer.
 * Herren: hard-edged grid. Arbeiten: filterable Damen/Herren/Salon.
 */
export function MosaicGallery({
  items,
  filters,
  tone = "herren",
}: {
  items: Item[];
  filters?: string[];
  tone?: "herren" | "neutral";
}) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>("Alle");
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const shown = items.filter((i) => filter === "Alle" || i.tag === filter);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".mg-item").forEach((el, i) => {
          gsap.fromTo(
            el.querySelector(".mg-shutter"),
            { scaleY: 1 },
            { scaleY: 0, duration: 1, ease: "expo.inOut", delay: (i % 3) * 0.08, scrollTrigger: { trigger: el, start: "top 90%", once: true } },
          );
        });
      });
      // touch: the tile in the reading zone gets the hover treatment (zoom + category)
      mm.add(`${MOTION_OK} and (hover: none)`, () => {
        gsap.utils.toArray<HTMLElement>(".mg-item").forEach((el) => {
          ScrollTrigger.create({ trigger: el, start: "top 72%", end: "bottom 28%", toggleClass: { targets: el, className: "is-in" } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${tone === "herren" ? "bg-charcoal-900" : "bg-black"} section-y`} data-cursor-variant={tone === "herren" ? "herren" : undefined}>
      <div className="container-x">
        {filters && (
          <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter">
            {["Alle", ...filters].map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`label relative px-5 py-3 transition-colors ${filter === f ? "text-black" : "text-silver hover:text-white"}`}
              >
                {filter === f && <motion.span layoutId="mg-filter" className="absolute inset-0 bg-white" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                <span className="relative">{f}</span>
              </button>
            ))}
          </div>
        )}
        <motion.ul layout className="grid auto-rows-[38vw] grid-cols-2 gap-3 md:auto-rows-[19vw] md:grid-cols-4 md:gap-4">
          <AnimatePresence mode="popLayout">
            {shown.map((it, i) => (
              <motion.li
                layout
                key={it.key}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`mg-item relative overflow-hidden ${it.span ?? ""}`}
              >
                <button type="button" onClick={() => setOpen(items.indexOf(it))} className="group absolute inset-0 block" data-cursor="Ansehen" aria-label={`${images[it.key].alt} vergrößern`}>
                  <Image
                    src={images[it.key].src}
                    alt={images[it.key].alt}
                    fill
                    sizes="(min-width: 768px) 25vw, 50vw"
                    className={`mg-img object-cover ${toneClass(images[it.key], it.tone ?? "reveal")} transition-transform duration-[1.4s] ease-[var(--ease-silk)] group-hover:scale-110`}
                  />
                  <span className="absolute inset-0 bg-black/0 transition-colors duration-700 group-hover:bg-black/30" />
                  <span className="mg-tag label absolute right-3 top-3 text-[0.6rem] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100">{it.tag}</span>
                </button>
                <span className="mg-shutter pointer-events-none absolute inset-0 origin-top bg-black motion-reduce:hidden" style={{ transform: "scaleY(0)" }} />
                {!isClientImage(images[it.key]) && shown.findIndex((x) => !isClientImage(images[x.key])) === i && <PlaceholderTag />}
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        <p className="mt-8 text-xs text-grey-300">Platzhalterbilder (Unsplash-Lizenz) – keine Arbeiten des Salons.</p>
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[96] flex items-center justify-center bg-black/95 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Bildansicht"
            data-lenis-prevent
          >
            <motion.div
              className="relative h-[82vh] w-full max-w-5xl"
              initial={{ clipPath: "inset(10% 10% 10% 10%)", scale: 0.96 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              exit={{ clipPath: "inset(10% 10% 10% 10%)", opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
            >
              <Image src={images[items[open].key].src} alt={images[items[open].key].alt} fill sizes="90vw" className={`object-contain ${toneClass(images[items[open].key], "natural")}`} />
              {!isClientImage(images[items[open].key]) && <PlaceholderTag />}
            </motion.div>
            <button type="button" autoFocus className="label absolute right-6 top-6 text-white" onClick={() => setOpen(null)}>
              Schließen ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
