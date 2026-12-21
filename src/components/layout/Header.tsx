"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { mainNav, site } from "@/lib/site";
import { images, type ImageKey } from "@/lib/images";
import { useLenis } from "@/components/motion/SmoothScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { OpenStatus } from "./OpenStatus";

const previews: Record<string, ImageKey> = {
  "/": "salon-raum",
  "/damen": "salon-styling",
  "/herren": "herren-fade",
  "/ueber-uns": "salon-licht",
  "/unsere-arbeiten": "m-balayage-blond",
  "/bewertungen": "salon-empfang",
  "/termin-buchen": "salon-stuhl",
  "/kontakt": "salon-waschplatz",
};

export function Header() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [compact, setCompact] = useState(false);
  // past the hero: glass background instead of the transparent blend header
  const [solid, setSolid] = useState(false);
  const [hover, setHover] = useState<string>("/");
  const pathname = usePathname();
  const lenis = useLenis();
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, "change", (y) => {
    const dy = y - lastY.current;
    lastY.current = y;
    setCompact(y > 80);
    // first section of the page = its hero (pages may wrap their sections in a plain div)
    const hero = document.querySelector<HTMLElement>("main section");
    const heroEnd = (hero?.getBoundingClientRect().height ?? window.innerHeight) - 84;
    setSolid(y > Math.max(120, heroEnd));
    if (!open) setHidden(y > 240 && dy > 4 ? true : dy < -4 ? false : hidden);
  });

  // close menu on navigation
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    if (open) setTimeout(() => menuRef.current?.querySelector<HTMLElement>("a")?.focus(), 450);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, lenis]);

  return (
    <>
      <a href="#inhalt" className="label sr-only z-[130] bg-white px-4 py-3 text-black focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Zum Inhalt springen
      </a>
      <motion.header
        className={`fixed inset-x-0 top-0 z-[80] ${solid && !open ? "" : "mix-blend-difference"}`}
        animate={{ y: hidden && !open ? "-100%" : "0%" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* refined dark glass once the hero has scrolled away: keeps logo, status and links legible over any content */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 border-b border-white/[0.07] bg-[rgba(8,8,8,0.74)] backdrop-blur-xl backdrop-saturate-[1.2] transition-opacity duration-700 ease-[var(--ease-silk)] ${solid && !open ? "opacity-100" : "opacity-0"}`}
        />
        <div className="container-x relative flex h-[var(--header-h)] items-center justify-between">
          <Link href="/" aria-label={`${site.name} – Startseite`} className="relative block">
            <motion.span
              className="block origin-left"
              animate={{ scale: compact ? 0.78 : 1 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/brand/logo-white.svg"
                alt={site.name}
                width={168}
                height={67}
                priority
                unoptimized
                className="h-auto w-[132px] md:w-[168px]"
              />
            </motion.span>
          </Link>

          <div className="flex items-center gap-5 sm:gap-6 md:gap-10">
            {/* xl+: at 1024 px the live status text did not fit beside the links and pushed the header (cold-load CLS) */}
            <span className="hidden whitespace-nowrap xl:block">
              <OpenStatus className="label text-white" />
            </span>
            <Link href="/termin-buchen" className="hit label group relative block text-white">
              {/* booking stays reachable on phones too */}
              <span className="sm:hidden">Termin</span>
              <span className="hidden sm:inline">Termin buchen</span>
              <span className="absolute -bottom-1.5 left-0 h-px w-full origin-right scale-x-0 bg-white transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </Link>
            <Magnetic strength={0.4}>
              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="hauptmenue"
                aria-label={open ? "Menü schließen" : "Menü öffnen"}
                className="group flex h-12 items-center gap-4 text-white"
                data-cursor={open ? "Schließen" : "Menü"}
              >
                <span className="label hidden md:inline">{open ? "Schließen" : "Menü"}</span>
                <span className="relative block h-3 w-9">
                  <span
                    className={`absolute left-0 top-0 h-px w-full bg-white transition-transform duration-500 ${open ? "translate-y-[6px] rotate-[20deg]" : "group-hover:scale-x-75 origin-right"}`}
                  />
                  <span
                    className={`absolute bottom-0 left-0 h-px w-full bg-white transition-transform duration-500 ${open ? "-translate-y-[5px] -rotate-[20deg]" : "group-hover:scale-x-50 origin-left"}`}
                  />
                </span>
              </button>
            </Magnetic>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="hauptmenue"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Hauptmenü"
            className="fixed inset-0 z-[70] overflow-y-auto bg-ink"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(100% 0% 0% 0%)" }}
            transition={{ duration: 0.9, ease: [0.87, 0, 0.13, 1] }}
            data-lenis-prevent
          >
            <div className="container-x grid min-h-full grid-cols-1 gap-10 pb-10 pt-[calc(var(--header-h)+3vh)] lg:grid-cols-12">
              <nav aria-label="Hauptnavigation" className="lg:col-span-7">
                <ul className="flex flex-col">
                  {mainNav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ delay: 0.25 + i * 0.045, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                      className="border-b border-white/10"
                      onPointerEnter={() => setHover(item.href)}
                    >
                      <div className="flex flex-wrap items-baseline gap-x-6 py-2 md:py-2.5">
                        <span className="label w-8 text-grey-400 tabular">{String(i + 1).padStart(2, "0")}</span>
                        <Link
                          href={item.href}
                          onFocus={() => setHover(item.href)}
                          className={`group font-display text-[clamp(1.55rem,4.4vw,4rem)] leading-[1.05] transition-[color,letter-spacing] duration-500 hover:italic ${pathname === item.href ? "italic text-white" : "text-silver-light/80 hover:text-white"}`}
                        >
                          {item.label}
                        </Link>
                        {item.children && (
                          <ul className="flex w-full flex-wrap gap-x-5 gap-y-1 pb-1 pl-14">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link href={c.href} className="label text-grey-300 transition-colors hover:text-white">
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="relative hidden lg:col-span-5 lg:block">
                <div className="sticky top-[calc(var(--header-h)+3vh)] aspect-[4/5] w-full overflow-hidden">
                  <AnimatePresence mode="popLayout">
                    <motion.div
                      key={hover}
                      className="absolute inset-0"
                      initial={{ clipPath: "inset(0 0 100% 0)", scale: 1.15 }}
                      animate={{ clipPath: "inset(0 0 0% 0)", scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Image
                        src={images[previews[hover] ?? "salon-raum"].src}
                        alt=""
                        fill
                        sizes="40vw"
                        className="object-cover grayscale"
                      />
                    </motion.div>
                  </AnimatePresence>
                  <span className="label absolute bottom-3 left-3 z-10 bg-black/55 px-2 py-1 !text-[0.55rem] text-silver">Platzhalterbild</span>
                </div>
                <div className="mt-8 grid grid-cols-2 gap-6 text-sm text-grey-300">
                  <p>
                    {site.address.street}
                    <br />
                    {site.address.zip} {site.address.city}-{site.address.district}
                  </p>
                  <p>
                    <a href={site.phone.href} className="text-white hover:underline">
                      {site.phone.display}
                    </a>
                    <br />
                    <OpenStatus />
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
