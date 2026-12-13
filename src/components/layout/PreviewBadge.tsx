"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";

/**
 * Visible disclosure while stock imagery and preview features are used.
 * It never sits on top of content the visitor is reading:
 * - home hero: waits until the visitor scrolls (the hero controls live bottom-left,
 *   the hero frame carries its own "Platzhalterbild" tag)
 * - phones: only at the top of a page and again at the footer, hidden while reading
 */
export function PreviewBadge() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  const home = usePathname() === "/";

  useEffect(() => {
    // phones in portrait or landscape
    const small = window.matchMedia("(max-width: 767px), (max-height: 500px) and (pointer: coarse)");
    const update = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      const atBottom = y + vh >= document.documentElement.scrollHeight - 160;
      if (small.matches) setShow(atBottom || (!home && y < vh * 0.3));
      else setShow(home ? y > vh * 0.5 : true);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    small.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      small.removeEventListener("change", update);
    };
  }, [home]);

  if (!site.previewMode) return null;
  const hidden = !show && !open;
  return (
    <div
      className={`fixed bottom-4 left-4 z-[85] max-w-[min(22rem,calc(100vw-2rem))] text-[0.7rem] transition-[opacity,transform] duration-500 ${hidden ? "pointer-events-none translate-y-3 opacity-0" : "opacity-100"}`}
      aria-hidden={hidden || undefined}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        tabIndex={hidden ? -1 : undefined}
        className="label min-h-6 border border-white/15 bg-black/70 px-3 py-2 !text-[0.58rem] text-silver backdrop-blur-md transition-colors hover:text-white"
      >
        Vorschau · Platzhalterbilder
      </button>
      {open && (
        <p className="mt-2 border border-white/15 bg-black/85 p-4 leading-relaxed text-grey-300 backdrop-blur-md">
          Diese Website ist eine Entwicklungsvorschau. Alle Fotos sind lizenzierte Platzhalterbilder (Unsplash) und
          zeigen weder Arbeiten noch Mitarbeitende des Salons. Die Online-Terminbuchung ist noch nicht aktiv.
        </p>
      )}
    </div>
  );
}
