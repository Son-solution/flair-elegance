"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP, DESKTOP, MOTION_OK } from "@/lib/gsap";
import { images, toneClass, type ImageKey } from "@/lib/images";

export type PriceGroupView = {
  slug: string;
  name: string;
  items: { id: string; name: string; price: string; cents: number }[];
};

const groupImage: Record<string, ImageKey> = {
  damen: "m-foehnfrisur",
  herren: "m-herren-locken",
  farbe: "m-balayage-blond",
  beauty: "styling-steckfrisur",
  kinder: "salon-stuhl",
};

/**
 * Damen / Preise — "Combed rows".
 * Rows comb in from alternating sides with a soft blur; a portrait floats
 * beside the pointer and changes per category. Hairline rules draw in.
 */
export function DamenPriceList({ groups }: { groups: PriceGroupView[] }) {
  const root = useRef<HTMLDivElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<string | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".pl-group").forEach((g) => {
          gsap.from(g.querySelectorAll(".pl-row"), {
            x: (i: number) => (i % 2 ? 60 : -60),
            opacity: 0,
            filter: "blur(8px)",
            duration: 1.4,
            ease: "expo.out",
            stagger: 0.07,
            scrollTrigger: { trigger: g, start: "top 80%", once: true },
          });
          gsap.from(g.querySelectorAll(".pl-rule"), {
            scaleX: 0,
            transformOrigin: "left",
            duration: 1.6,
            ease: "expo.inOut",
            stagger: 0.05,
            scrollTrigger: { trigger: g, start: "top 80%", once: true },
          });
        });
      });
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const xTo = gsap.quickTo(float.current, "x", { duration: 1, ease: "power3" });
        const yTo = gsap.quickTo(float.current, "y", { duration: 1, ease: "power3" });
        const move = (e: PointerEvent) => {
          xTo(e.clientX + 40);
          yTo(e.clientY - 160);
        };
        window.addEventListener("pointermove", move);
        return () => window.removeEventListener("pointermove", move);
      });
      // touch: each group opens its photograph beside the heading when it scrolls in
      mm.add(`${MOTION_OK} and (hover: none)`, () => {
        gsap.utils.toArray<HTMLElement>(".pl-group").forEach((g) => {
          ScrollTrigger.create({ trigger: g, start: "top 78%", once: true, onEnter: () => g.classList.add("is-in") });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative bg-black section-y" data-cursor-variant="damen">
      <div className="container-x mx-auto max-w-6xl">
        {groups.map((g) => (
          <section key={g.slug} id={g.slug} className="pl-group mb-24 scroll-mt-28 md:mb-36" onPointerEnter={() => setHover(g.slug)} onPointerLeave={() => setHover(null)}>
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
              <h2 className="font-display display-l italic text-white">{g.name}</h2>
              <div className="flex items-end gap-4">
                <span className="label text-grey-300">{g.items.length} {g.items.length === 1 ? "Leistung" : "Leistungen"}</span>
                {/* touch alternative to the floating preview */}
                <span aria-hidden className="pl-thumb relative block h-[4.5rem] w-14 shrink-0 overflow-hidden lg:hidden">
                  <Image src={images[groupImage[g.slug] ?? "salon-raum"].src} alt="" fill sizes="56px" className={`object-cover ${toneClass(images[groupImage[g.slug] ?? "salon-raum"], "natural")}`} />
                </span>
              </div>
            </div>
            <ul>
              {g.items.map((it) => (
                <li key={it.id} className="pl-row group relative">
                  <div className="flex items-baseline gap-4 py-5 md:py-6">
                    <span className="font-display text-[clamp(1.25rem,2.2vw,2rem)] leading-tight text-silver-light transition-all duration-700 group-hover:translate-x-3 group-hover:italic group-hover:text-white">
                      {it.name}
                    </span>
                    <span aria-hidden className="mb-1.5 min-w-8 flex-1 border-b border-dotted border-white/20" />
                    <span className="tabular whitespace-nowrap text-lg text-white md:text-xl">{it.price}</span>
                  </div>
                  <span className="pl-rule absolute bottom-0 left-0 block h-px w-full bg-white/12" />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className="max-w-xl text-sm leading-relaxed text-grey-300">
          Alle Preise sind Ab-Preise in Euro laut aktueller Preisliste des Salons. Der Endpreis richtet sich nach Haarlänge und Aufwand.
        </p>
      </div>
      <div
        ref={float}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-30 hidden h-[300px] w-[230px] overflow-hidden transition-opacity duration-500 lg:block"
        style={{ opacity: hover ? 1 : 0 }}
      >
        {groups.map((g) => (
          <div key={g.slug} className="absolute inset-0 transition-[clip-path,transform] duration-1000 ease-[var(--ease-silk)]" style={{ clipPath: hover === g.slug ? "ellipse(120% 120% at 50% 100%)" : "ellipse(0% 0% at 50% 100%)" }}>
            <Image src={images[groupImage[g.slug] ?? "salon-raum"].src} alt="" fill sizes="230px" className={`object-cover ${toneClass(images[groupImage[g.slug] ?? "salon-raum"], "natural")}`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Herren / Preise — "Tariff board".
 * Uppercase tabular grid; numerals count up from zero like a split-flap
 * board, rows are cut in by a horizontal razor line.
 */
export function HerrenPriceTable({ groups }: { groups: PriceGroupView[] }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray<HTMLElement>(".pt-group").forEach((g) => {
          const st = { trigger: g, start: "top 80%", once: true };
          gsap.from(g.querySelectorAll(".pt-row"), { clipPath: "inset(0 100% 0 0)", duration: 0.9, ease: "expo.inOut", stagger: 0.06, scrollTrigger: st });
          g.querySelectorAll<HTMLElement>(".pt-num").forEach((n) => {
            const end = Number(n.dataset.value);
            const obj = { v: 0 };
            gsap.to(obj, {
              v: end,
              duration: 1.4,
              ease: "power3.out",
              scrollTrigger: st,
              onUpdate: () => (n.textContent = String(Math.round(obj.v))),
            });
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );
  return (
    <div ref={root} className="bg-charcoal-900 section-y" data-cursor-variant="herren">
      <div className="container-x grid gap-20">
        {groups.map((g, gi) => (
          <section key={g.slug} id={g.slug} className="pt-group grid scroll-mt-28 grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-3">
              <span className="label text-grey-300 tabular">{String(gi + 1).padStart(2, "0")}</span>
              <h2 className="voice-herren mt-3 text-4xl text-white md:text-5xl">{g.name}</h2>
            </div>
            <div className="col-span-12 md:col-span-9">
              <div className="label grid grid-cols-[1fr_auto] border-b border-white/30 pb-3 text-grey-300">
                <span>Leistung</span>
                <span>Preis ab</span>
              </div>
              {g.items.map((it) => (
                <div key={it.id} className="pt-row grid grid-cols-[1fr_auto] items-baseline gap-6 border-b border-white/12 py-5 transition-colors hover:bg-white/[0.03]">
                  <span className="text-sm uppercase tracking-[0.1em] text-silver-light md:text-base">{it.name}</span>
                  <span className="voice-herren tabular text-2xl text-white md:text-3xl">
                    <span className="pt-num" data-value={it.cents / 100}>
                      {it.cents / 100}
                    </span>
                    <span className="ml-1 text-lg text-grey-300">€</span>
                  </span>
                </div>
              ))}
            </div>
          </section>
        ))}
        <p className="max-w-xl text-sm leading-relaxed text-grey-300">
          Alle Preise sind Ab-Preise in Euro laut aktueller Preisliste des Salons. Der Endpreis richtet sich nach Haarlänge und Aufwand.
        </p>
      </div>
    </div>
  );
}
