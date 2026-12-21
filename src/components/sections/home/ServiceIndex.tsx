"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, DESKTOP, MOTION_OK } from "@/lib/gsap";
import { images, toneClass, type ImageKey } from "@/lib/images";

export type IndexRow = {
  name: string;
  href: string;
  count: number;
  from: string;
  image: ImageKey;
  note: string;
};

/**
 * Typographic service index. Motion concept: "Floating proof".
 * A photograph follows the pointer with inertia and swaps with a vertical
 * wipe per row; rows slide their name on hover. No cards.
 */
export function ServiceIndex({ rows }: { rows: IndexRow[] }) {
  const root = useRef<HTMLElement>(null);
  const float = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  // Touch devices: the row crossing the middle of the screen becomes active —
  // same name movement as on hover, plus a quiet photograph behind the row.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const rowsEl = root.current?.querySelectorAll<HTMLElement>(".si-row");
    if (!rowsEl?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-44% 0px -44% 0px" },
    );
    rowsEl.forEach((r) => io.observe(r));
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        gsap.set(float.current, { xPercent: -50, yPercent: -50 });
        const xTo = gsap.quickTo(float.current, "x", { duration: 0.9, ease: "power3" });
        const yTo = gsap.quickTo(float.current, "y", { duration: 0.9, ease: "power3" });
        const rTo = gsap.quickTo(float.current, "rotate", { duration: 1.2, ease: "power3" });
        let lastX = 0;
        const move = (e: PointerEvent) => {
          const r = root.current!.getBoundingClientRect();
          xTo(e.clientX - r.left);
          yTo(e.clientY - r.top);
          rTo(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.6));
          lastX = e.clientX;
        };
        root.current!.addEventListener("pointermove", move);
        return () => root.current?.removeEventListener("pointermove", move);
      });
      mm.add(MOTION_OK, () => {
        gsap.from(".si-row", {
          yPercent: 60,
          opacity: 0,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.08,
          scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-black section-y" aria-labelledby="leistungen-titel" onPointerLeave={() => setActive(null)}>
      <div className="container-x mb-16 flex flex-wrap items-end justify-between gap-6">
        <h2 id="leistungen-titel" className="font-display display-l max-w-[14ch] text-white">
          Was wir für Sie <em>gestalten</em>
        </h2>
        <p className="max-w-xs text-sm leading-relaxed text-grey-300">
          Vom Schnitt über Farbe und Balayage bis zum besonderen Anlass. Alle Preise sind Ab-Preise laut aktueller Preisliste – der Endpreis richtet sich nach Haarlänge und Aufwand.
        </p>
      </div>

      <ul className="relative z-10 border-t border-white/15">
        {rows.map((row, i) => (
          <li key={row.name} className="si-row border-b border-white/15" data-i={i}>
            <Link
              href={row.href}
              data-active={active === i}
              className="group relative isolate container-x grid grid-cols-12 items-baseline gap-4 overflow-hidden py-7 md:py-9"
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              data-cursor="Preise"
            >
              {/* touch: photograph wipes in behind the active row */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 transition-[clip-path,opacity] duration-1000 ease-[var(--ease-silk)] lg:hidden"
                style={{ clipPath: active === i ? "inset(0 0 0 0)" : "inset(0 0 0 100%)", opacity: active === i ? 1 : 0 }}
              >
                <Image src={images[row.image].src} alt="" fill sizes="100vw" className={`object-cover object-[50%_30%] opacity-[0.55] ${toneClass(images[row.image], "natural")}`} />
                <span className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/5" />
              </span>
              <span className="label col-span-2 text-grey-400 tabular md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display col-span-10 text-[clamp(2.4rem,6.5vw,6.5rem)] leading-none text-silver-light/80 transition-all duration-700 ease-[var(--ease-silk)] group-hover:translate-x-6 group-hover:italic group-hover:text-white group-data-[active=true]:translate-x-3 group-data-[active=true]:italic group-data-[active=true]:text-white md:col-span-6">
                {row.name}
              </span>
              <span className="col-span-6 col-start-3 text-sm text-grey-300 md:col-span-3 md:col-start-auto">{row.note}</span>
              <span className="label col-span-4 text-right text-white tabular md:col-span-2">
                {row.count} {row.count === 1 ? "Leistung" : "Leistungen"} · {row.from}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {/* floating image */}
      <div
        ref={float}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-0 hidden h-[340px] w-[260px] overflow-hidden transition-[opacity,scale] duration-500 lg:block"
        style={{ opacity: active === null ? 0 : 1, scale: active === null ? 0.6 : 1 }}
      >
        {rows.map((row, i) => (
          <div
            key={row.name}
            className="absolute inset-0 transition-[clip-path] duration-700 ease-[var(--ease-razor)]"
            style={{ clipPath: active === i ? "inset(0 0 0 0)" : "inset(100% 0 0 0)" }}
          >
            <Image src={images[row.image].src} alt="" fill sizes="260px" className={`object-cover ${toneClass(images[row.image], "natural")}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
