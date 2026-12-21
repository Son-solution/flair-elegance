"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { images, type ImageKey } from "@/lib/images";
import { AmbientLight } from "@/components/motion/Ambient";
import { onIntroDone } from "@/components/motion/Intro";
import { PlaceholderTag } from "@/components/motion/MaskImage";

const words = ["Schnitt", "Farbe", "Balayage", "Styling", "Pflege"];

/**
 * One scene = one shared state for both image layers: the full-bleed
 * background and the picture-in-picture portrait always change together.
 * Damen and Herren alternate, so both worlds get equal screen time.
 */
interface Scene {
  world: "Damen" | "Herren";
  bg: ImageKey;
  /** object-position of the background */
  pos: string;
  /** per-photo tonal balance so all backgrounds sit at the same depth */
  tone: string;
  /** studio shots on pure black are shifted right on wide screens to keep the headline free */
  shift?: boolean;
  frame: ImageKey;
}

const scenes: Scene[] = [
  { world: "Damen", bg: "styling-foehnen", pos: "50% 40%", tone: "brightness-[0.55] contrast-[1.12]", frame: "m-balayage-blond" },
  { world: "Herren", bg: "herren-fade", pos: "62% 35%", tone: "brightness-[0.6] contrast-[1.12]", frame: "m-herren-locken" },
  { world: "Damen", bg: "salon-plaetze", pos: "50% 55%", tone: "brightness-[0.5] contrast-[1.1]", frame: "m-foehnfrisur" },
  { world: "Herren", bg: "herren-werkzeug", pos: "50% 50%", tone: "brightness-[0.75] contrast-[1.12]", frame: "herren-schere" },
];
// unique background photos (a scene reuses a mounted layer → no reload, no blank frame)
const backgrounds = [...new Set(scenes.map((s) => s.bg))];

const SCENE_MS = 7000;
const WORD_MS = 2400;

/**
 * Startseite hero — "Campaign film".
 * Multi-layer parallax (photo / light / type / frame), kinetic headline,
 * handwritten signature, rotating service word, and a synchronised
 * Damen/Herren scene cycle: background and portrait frame cut together
 * through a masked cinematic crossfade with a continuous slow zoom.
 */
export function HomeHero() {
  const root = useRef<HTMLElement>(null);
  const [word, setWord] = useState(0);
  // current + previous scene in one state → both layers always switch in the same render
  const [{ scene, prev }, setCycle] = useState<{ scene: number; prev: number | null }>({ scene: 0, prev: null });
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);

  // reduced motion: start paused (visitor can still press play)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read a media query once on mount
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  // only run the cycle while the hero is visible and the tab is active
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    const onVis = () => setOnScreen(!document.hidden && el.getBoundingClientRect().bottom > 0);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const running = !paused && onScreen;

  useEffect(() => {
    if (!running) return;
    const a = setInterval(() => setWord((w) => (w + 1) % words.length), WORD_MS);
    const b = setInterval(() => setCycle(({ scene: s }) => ({ scene: (s + 1) % scenes.length, prev: s })), SCENE_MS);
    return () => {
      clearInterval(a);
      clearInterval(b);
    };
  }, [running]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const splits = gsap.utils
          .toArray<HTMLElement>(".hh-title")
          .map((el) => SplitText.create(el, { type: "chars", mask: "chars" }));
        const tl = gsap.timeline({ paused: true });
        tl.from(".hh-bg", { scale: 1.3, filter: "blur(18px) brightness(0.2)", duration: 2.6, ease: "expo.out" }, 0)
          .from(splits[0].chars, { yPercent: 110, duration: 1.6, ease: "expo.out", stagger: 0.06 }, 0.2)
          .from(".hh-elegance", { yPercent: -105, skewY: -6, duration: 1.8, ease: "expo.out" }, 0.45)
          .fromTo(".hh-hand", { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.6, ease: "power2.inOut" }, 1.1)
          .from(".hh-meta", { y: 20, opacity: 0, stagger: 0.08, duration: 1, ease: "expo.out" }, 1.2)
          .from(".hh-frame", { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut" }, 0.9)
          .from(".hh-rule", { scaleX: 0, duration: 1.6, ease: "expo.inOut" }, 0.6);
        const stop = onIntroDone(() => tl.play());

        // multi-layer scroll parallax
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hh-bg-wrap", { yPercent: 28, scale: 1.08, ease: "none", scrollTrigger: st });
        gsap.to(".hh-l1", { yPercent: -60, ease: "none", scrollTrigger: st });
        gsap.to(".hh-l2", { yPercent: 40, xPercent: 6, ease: "none", scrollTrigger: st });
        gsap.to(".hh-frame-wrap", { yPercent: -110, rotate: -3, ease: "none", scrollTrigger: st });
        gsap.to(".hh-dim", { opacity: 0.85, ease: "none", scrollTrigger: st });
        return () => {
          stop();
          splits.forEach((s) => s.revert());
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  const current = scenes[scene];
  const prevBg = prev === null ? null : scenes[prev].bg;
  const stateOf = (active: boolean, wasPrev: boolean) => (active ? "active" : wasPrev ? "prev" : "idle");

  return (
    <section
      ref={root}
      className="hh relative h-[100svh] min-h-[600px] overflow-hidden bg-ink"
      aria-label="Willkommen"
      data-paused={!running}
      data-cycled={prev !== null}
    >
      {/* layer 0 — photographs (all mounted up front → preloaded, never a blank frame) */}
      <div className="hh-bg-wrap absolute inset-0">
        <div className="hh-bg absolute inset-0">
          <div className="drift absolute inset-0">
            {backgrounds.map((bg, i) => {
              const s = current.bg === bg ? current : scenes.find((x) => x.bg === bg)!;
              return (
                <div key={bg} className="hh-scene" data-state={stateOf(current.bg === bg, prevBg === bg && current.bg !== bg)}>
                  <div className={`hh-kb absolute inset-0 ${s.shift ? "hh-shift" : ""}`}>
                    <Image
                      src={images[bg].src}
                      alt={current.bg === bg ? images[bg].alt : ""}
                      fill
                      preload={i === 0}
                      loading="eager"
                      fetchPriority={i === 0 ? "high" : "low"}
                      sizes="100vw"
                      className={`object-cover grayscale ${s.tone}`}
                      style={{ objectPosition: s.pos }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      {/* readability: soft vignette + a gentle top/bottom falloff behind the type */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_60%,transparent_0%,rgba(0,0,0,0.55)_70%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.45)_0%,transparent_32%,transparent_62%,rgba(0,0,0,0.55)_100%)]" />
      {/* a soft shadow pool behind "Elegance" keeps the silver type legible on every photo */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_32%_at_68%_68%,rgba(0,0,0,0.42)_0%,transparent_100%)]" />
      <div className="hh-dim pointer-events-none absolute inset-0 bg-black opacity-0" />

      {/* layer 1 — light */}
      <AmbientLight intensity={0.14} />
      <div className="light-sweep pointer-events-none absolute inset-0 [--sweep-delay:2s]" aria-hidden />

      {/* layer 2 — type */}
      <div className="relative z-10 flex h-full flex-col justify-between container-x pb-6 pt-[calc(var(--header-h)+3vh)] md:pb-8">
        <div className="hh-l1">
          <p className="hh-meta label mb-5 text-silver md:mb-6">
            Friseursalon · <span className="nobr">Wiesbaden-Schierstein</span>
          </p>
          <h1 className="font-display display-hero text-white">
            <span className="hh-title block">Flair</span>
            <span className="sr-only"> and Elegance – Hair Salon in Wiesbaden-Schierstein</span>
          </h1>
        </div>

        <div className="hh-l2 self-end text-right">
          <p aria-hidden className="font-display display-hero overflow-hidden pb-[0.06em] pr-[0.04em] italic">
            <span className="hh-elegance block text-silver-shine">Elegance</span>
          </p>
          <p className="hh-hand font-hand -mt-[0.3em] mr-[4vw] text-[clamp(1.6rem,3.2vw,3.2rem)] leading-tight text-silver-light" style={{ transform: "rotate(-4deg)" }}>
            mit Herz und Stil
          </p>
        </div>

        <div className="flex items-end justify-between gap-4 sm:gap-6">
          <div className="hh-meta flex items-center gap-4 sm:gap-5">
            <span aria-hidden className="relative block h-14 w-px overflow-hidden bg-white/20 sm:h-16">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-white" style={{ animation: "scroll-cue 2.4s var(--ease-silk) infinite" }} />
            </span>
            <span className="label hidden text-grey-300 sm:inline">Scrollen</span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-pressed={paused}
              aria-label={paused ? "Wechselnde Bilder abspielen" : "Wechselnde Bilder pausieren"}
              className="label group flex items-center gap-2.5 border border-white/20 px-3 py-2 text-grey-300 transition-colors duration-500 hover:border-white/60 hover:text-white"
            >
              <span aria-hidden className="relative block h-2.5 w-2.5">
                {paused ? (
                  <span className="absolute inset-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current" />
                ) : (
                  <span className="absolute inset-0 flex justify-between">
                    <span className="block h-full w-[3px] bg-current" />
                    <span className="block h-full w-[3px] bg-current" />
                  </span>
                )}
              </span>
              <span className="tabular" aria-hidden>
                {current.world}
              </span>
            </button>
          </div>
          <div className="hh-meta label flex items-baseline gap-3 text-grey-300">
            <span>Für</span>
            <span className="relative inline-block h-[1.35em] w-[8.4em] overflow-hidden text-left text-white">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={words[word]}
                  className="absolute left-0 top-0"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {words[word]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>
        </div>
      </div>

      {/* layer 3 — picture-in-picture frame, cut in sync with the background */}
      <div className="hh-frame-wrap pointer-events-none absolute right-[5vw] top-[calc(var(--header-h)+5vh)] z-[5] hidden w-[min(14vw,24svh)] min-w-[150px] max-w-[230px] md:block [@media(max-height:560px)]:hidden">
        <div className="hh-frame relative aspect-[3/4] overflow-hidden border border-white/15 bg-charcoal-900">
          {scenes.map((s, i) => (
            <div key={s.frame} className="hh-shot" data-state={stateOf(i === scene, i === prev)}>
              <Image src={images[s.frame].src} alt="" fill loading="eager" fetchPriority="low" sizes="240px" className="object-cover grayscale" />
            </div>
          ))}
          {images[current.frame].placeholder && <PlaceholderTag />}
        </div>
        <div className="mt-3 flex justify-between label text-[0.62rem] text-grey-300">
          <span className="tabular">
            {String(scene + 1).padStart(2, "0")} / {String(scenes.length).padStart(2, "0")}
          </span>
          <span className="text-silver-light">{current.world}</span>
        </div>
        <div aria-hidden className="mt-2 h-px w-full overflow-hidden bg-white/15">
          <span key={`${scene}-${running}`} className="hh-progress block h-full origin-left bg-silver" style={{ animationDuration: `${SCENE_MS}ms` }} />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {paused ? "" : `${current.world}: ${images[current.bg].alt}`}
      </p>
      <div className="hh-rule hairline absolute inset-x-[var(--gutter)] bottom-[5.5rem] z-10 origin-left opacity-40 md:bottom-24" />
    </section>
  );
}
