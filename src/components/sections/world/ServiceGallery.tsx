"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import type { ServiceMedia } from "@/lib/types";

/**
 * Per-service portfolio strip ("Aus dem Salon"). Renders only when the service
 * has real photographs in the service-media data — fed by the future dashboard.
 * Thumbnails keep natural colours; a click opens a quiet full-screen viewer.
 */
export function ServiceGallery({ media, title, tone = "damen" }: { media: ServiceMedia[]; title: string; tone?: "damen" | "herren" }) {
  const [open, setOpen] = useState<number | null>(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % media.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + media.length) % media.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, media.length]);
  if (!media.length) return null;

  return (
    <div className="mt-10">
      <p className="label mb-4 text-grey-300">Aus dem Salon · {title}</p>
      <ul className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none]" aria-label={`Arbeiten: ${title}`}>
        {media.map((m, i) => (
          <li key={m.id} className="shrink-0">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`group relative block h-28 w-20 overflow-hidden md:h-32 md:w-24 ${tone === "herren" ? "" : ""}`}
              aria-label={`${m.alt} vergrößern`}
              data-cursor="Ansehen"
            >
              <Image src={m.src} alt="" fill sizes="96px" className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-110 group-active:scale-105" />
              <span className="absolute inset-0 ring-1 ring-inset ring-white/15" />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/92 p-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            role="dialog"
            aria-modal="true"
            aria-label={media[open].alt}
          >
            <motion.div
              key={media[open].id}
              className="relative h-[80svh] w-full max-w-3xl"
              initial={{ clipPath: "inset(8% 8% 8% 8%)", scale: 0.97 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              transition={{ duration: 0.7, ease: [0.87, 0, 0.13, 1] }}
            >
              <Image src={media[open].src} alt={media[open].alt} fill sizes="90vw" className="object-contain" />
            </motion.div>
            <p className="label absolute bottom-6 left-1/2 -translate-x-1/2 text-grey-300 tabular">
              {String(open + 1).padStart(2, "0")} / {String(media.length).padStart(2, "0")}
            </p>
            <button type="button" autoFocus className="label absolute right-6 top-6 text-white" onClick={() => setOpen(null)}>
              Schließen ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
