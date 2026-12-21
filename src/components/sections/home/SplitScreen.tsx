"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { images } from "@/lib/images";
import { PlaceholderTag } from "@/components/motion/MaskImage";

type Side = "damen" | "herren" | null;

/**
 * Damen | Herren — interactive split screen (Framer Motion layout).
 * Hover (desktop) or tap-focus (touch) expands one world to ~70 %.
 * Damen: italic serif, soft blur, curved light. Herren: uppercase,
 * hard edges, crosshair cursor.
 */
export function SplitScreen() {
  const [active, setActive] = useState<Side>(null);
  const damenRef = useRef<HTMLDivElement>(null);
  const herrenRef = useRef<HTMLDivElement>(null);

  // Touch devices have no hover: the half that crosses the middle of the screen
  // becomes the active world (same expansion, focus and light as on hover).
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target === damenRef.current ? "damen" : "herren");
        }
      },
      { rootMargin: "-46% 0px -46% 0px" },
    );
    if (damenRef.current) io.observe(damenRef.current);
    if (herrenRef.current) io.observe(herrenRef.current);
    return () => io.disconnect();
  }, []);
  const grow = (s: Exclude<Side, null>) => (active === null ? 1 : active === s ? 2.3 : 0.7);

  return (
    <section aria-label="Damen und Herren" className="relative flex h-[160svh] flex-col bg-ink md:h-[100svh] md:flex-row" onPointerLeave={() => setActive(null)}>
      {/* Damen */}
      <motion.div
        className="relative min-h-0 overflow-hidden md:h-full"
        animate={{ flexGrow: grow("damen") }}
        style={{ flexBasis: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        ref={damenRef}
        onPointerEnter={() => setActive("damen")}
        data-cursor="Damen"
        data-cursor-variant="damen"
      >
        <Link href="/damen" className="group absolute inset-0 block" data-active={active === "damen"} onFocus={() => setActive("damen")} aria-label="Zur Damen-Welt">
          <motion.div
            className="absolute inset-0"
            animate={{ scale: active === "damen" ? 1.04 : 1.12, filter: active === "herren" ? "blur(6px) brightness(0.35)" : "blur(0px) brightness(0.75)" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="drift absolute inset-0">
              <Image src={images["styling-locken"].src} alt="" fill sizes="(min-width: 768px) 70vw, 100vw" className="object-cover object-[55%_40%] grayscale" />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
          <div className="absolute inset-x-0 bottom-0 p-[var(--gutter)]">
            <p className="label mb-5 text-silver md:mb-7 xl:mb-9">Weich · fließend · elegant</p>
            <p className="font-display display-xl italic text-white transition-[letter-spacing] duration-1000 group-hover:tracking-[0.02em] group-data-[active=true]:tracking-[0.02em]">Damen</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-light/90 opacity-80 transition-opacity duration-700 md:opacity-0 md:group-hover:opacity-100">
              Schnitt, Farbe, Balayage, Styling und Beauty – Leistungen und Preise entdecken.
            </p>
          </div>
          <PlaceholderTag className="!bottom-auto !top-[calc(var(--header-h)+1rem)]" />
        </Link>
      </motion.div>

      {/* divider */}
      <div aria-hidden className="relative z-10 h-px w-full bg-white/30 md:h-full md:w-px">
        <span className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center !rounded-full border border-white/40 bg-ink font-display text-lg italic text-white">
          &amp;
        </span>
      </div>

      {/* Herren */}
      <motion.div
        className="relative min-h-0 overflow-hidden md:h-full"
        animate={{ flexGrow: grow("herren") }}
        style={{ flexBasis: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        ref={herrenRef}
        onPointerEnter={() => setActive("herren")}
        data-cursor="Herren"
        data-cursor-variant="herren"
      >
        <Link href="/herren" className="group absolute inset-0 block" data-active={active === "herren"} onFocus={() => setActive("herren")} aria-label="Zur Herren-Welt">
          <motion.div
            className="absolute inset-0"
            animate={{ scale: active === "herren" ? 1.02 : 1.1, filter: active === "damen" ? "brightness(0.3) contrast(1.2)" : "brightness(0.7) contrast(1.15)" }}
            transition={{ duration: 0.8, ease: [0.87, 0, 0.13, 1] }}
          >
            <div className="drift absolute inset-0 [animation-direction:reverse]">
              <Image src={images["herren-schere"].src} alt="" fill sizes="(min-width: 768px) 70vw, 100vw" className="object-cover object-[50%_35%] grayscale" />
            </div>
          </motion.div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
          {/* razor scan line */}
          <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-white/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-data-[active=true]:opacity-100" style={{ animation: "razor-scan 3.2s linear infinite" }} />
          <div className="absolute inset-x-0 bottom-0 p-[var(--gutter)] md:text-right">
            <p className="label mb-5 text-silver md:mb-7 xl:mb-9">Präzise · klar · souverän</p>
            <p className="voice-herren display-xl text-white">Herren</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-silver-light/90 opacity-80 transition-opacity duration-300 md:ml-auto md:opacity-0 md:group-hover:opacity-100">
              Klare Schnitte, saubere Konturen – Leistungen und Preise ansehen.
            </p>
          </div>
          <PlaceholderTag className="!bottom-auto !left-auto !right-3 !top-[calc(var(--header-h)+1rem)]" />
        </Link>
      </motion.div>
    </section>
  );
}
