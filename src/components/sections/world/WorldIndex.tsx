"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { images, isClientImage, toneClass, type ImageKey } from "@/lib/images";
import { PlaceholderTag } from "@/components/motion/MaskImage";

export type WorldLink = { href: string; label: string; text: string; image: ImageKey };

/**
 * Sub-page index for a world. Damen: flowing italic list with an image that
 * dissolves between entries. Herren: a hard-cut table where the image is
 * swapped with a horizontal wipe.
 */
export function WorldIndex({ links, audience }: { links: WorldLink[]; audience: "damen" | "herren" }) {
  const [active, setActive] = useState(0);
  const damen = audience === "damen";
  const list = useRef<HTMLUListElement>(null);

  // touch: the entry crossing the middle of the screen is the active one
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || !list.current) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-42% 0px -42% 0px" },
    );
    list.current.querySelectorAll("li").forEach((li) => io.observe(li));
    return () => io.disconnect();
  }, []);

  return (
    <section className={`${damen ? "bg-black" : "bg-charcoal-900"} section-y`} aria-label="Bereiche" data-cursor-variant={audience}>
      <div className="container-x grid items-start gap-14 lg:grid-cols-12">
        <ul ref={list} className="lg:col-span-7">
          {links.map((l, i) => (
            <li key={l.href} data-i={i} className={damen ? "" : "border-b border-white/15 first:border-t"}>
              <Link
                href={l.href}
                onPointerEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`group grid grid-cols-[auto_1fr] items-baseline gap-6 ${damen ? "py-4" : "py-6"}`}
                data-cursor="Öffnen"
              >
                <span className="label tabular text-grey-400">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span
                    className={
                      damen
                        ? `font-display block text-[clamp(2.4rem,6vw,5.5rem)] leading-[1] transition-all duration-700 ease-[var(--ease-silk)] ${active === i ? "translate-x-4 italic text-white" : "text-white/35"}`
                        : `voice-herren block text-[clamp(2rem,5vw,4.4rem)] leading-[1] transition-colors duration-300 ${active === i ? "text-white" : "text-white/35"}`
                    }
                  >
                    {l.label}
                  </span>
                  <span className={`mt-2 block max-w-md text-sm text-grey-300 transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-0 max-lg:opacity-100"}`}>{l.text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="relative hidden lg:col-span-4 lg:col-start-9 lg:block">
          <div className="sticky top-32 aspect-[3/4] overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={damen ? { opacity: 0, scale: 1.12, filter: "blur(14px)" } : { clipPath: "inset(0 0 0 100%)" }}
                animate={damen ? { opacity: 1, scale: 1, filter: "blur(0px)" } : { clipPath: "inset(0 0 0 0%)" }}
                exit={damen ? { opacity: 0 } : { opacity: 0.6 }}
                transition={{ duration: damen ? 1.2 : 0.7, ease: damen ? [0.22, 1, 0.36, 1] : [0.87, 0, 0.13, 1] }}
              >
                <Image src={images[links[active].image].src} alt="" fill sizes="33vw" className={`object-cover ${toneClass(images[links[active].image], "natural")}`} />
              </motion.div>
            </AnimatePresence>
            {!isClientImage(images[links[active].image]) && <PlaceholderTag />}
          </div>
        </div>
      </div>
    </section>
  );
}
