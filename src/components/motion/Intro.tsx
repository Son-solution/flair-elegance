"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { LOGO_FACE_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/logo-paths";
import { useLenis } from "./SmoothScroll";

const KEY = "fe-intro-seen";
/** Never hold visitors longer than this, whatever is still loading (ms). */
const HARD_LIMIT = 5200;
/** Stop waiting for above-the-fold assets after this point (ms from start). */
const READY_CAP = 2600;

/**
 * Wait only for what the first screen needs: web fonts and the first
 * above-the-fold photograph. Below-the-fold media is not awaited.
 */
function essentialsReady(): Promise<void> {
  const fonts = document.fonts?.ready.then(() => undefined) ?? Promise.resolve();
  const hero = document.querySelector<HTMLImageElement>("main section img");
  const img = hero
    ? hero.complete && hero.naturalWidth > 0
      ? Promise.resolve()
      : new Promise<void>((res) => {
          hero.addEventListener("load", () => res(), { once: true });
          hero.addEventListener("error", () => res(), { once: true });
        })
    : Promise.resolve();
  return Promise.all([fonts, img]).then(() => undefined);
}

/**
 * Cinematic brand opening (GSAP), first entry per browser-tab session only.
 *
 *  0.0s  pure black
 *  0.05  a silver hairline draws the original face illustration
 *  0.45  the wordmark is unveiled left → right
 *  0.8   a metallic light sweeps across the lettering, soft ambient glow
 *  1.2   logo complete → holds with a slow "breath" only while fonts / the
 *        first hero photograph are still loading (no artificial delay)
 *  exit  logo recedes, the curtain parts; the page hero starts its own entrance
 *        while the curtain is still opening, so both read as one movement
 *
 * Reduced motion: a brief static logo, then a plain fade.
 * Safety: hard limit, skip button, Escape, and a CSS failsafe for the boot cover.
 */
export function Intro() {
  const [mode, setMode] = useState<"off" | "full" | "static">("off");
  const root = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const lenis = useLenis();
  // Lenis is created after mount; keep it in a ref so its arrival never restarts the intro
  const lenisRef = useRef(lenis);
  const running = useRef(false);
  useEffect(() => {
    lenisRef.current = lenis;
    if (running.current) lenis?.stop();
  }, [lenis]);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen) {
      document.documentElement.classList.remove("intro-pending");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- session-only decision, client side
    setMode(reduce ? "static" : "full");
  }, []);

  useEffect(() => {
    if (mode === "off" || !root.current) return;
    const html = document.documentElement;
    const el = root.current;
    html.classList.add("intro-running");
    html.classList.remove("intro-pending");
    running.current = true;
    lenisRef.current?.stop();

    // block scrolling/interaction behind the overlay (touch + keyboard as well)
    const block = (e: Event) => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    const keys = (e: KeyboardEvent) => {
      if (e.key === "Escape") return skipRef.current();
      if ([" ", "PageDown", "PageUp", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) e.preventDefault();
    };
    window.addEventListener("wheel", block, { passive: false, capture: true });
    window.addEventListener("touchmove", block, { passive: false, capture: true });
    window.addEventListener("keydown", keys);

    let done = false;
    let announced = false;
    const announce = () => {
      if (announced) return;
      announced = true;
      // the page hero starts its entrance underneath the opening curtain;
      // anything mounting from now on starts immediately (onIntroDone)
      html.classList.remove("intro-running");
      window.dispatchEvent(new Event("fe:intro-done"));
    };
    const finish = () => {
      if (done) return;
      done = true;
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      html.classList.remove("intro-running");
      announce();
      running.current = false;
      lenisRef.current?.start();
      setMode("off");
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    const started = performance.now();
    const ready = Promise.race([essentialsReady(), new Promise<void>((r) => setTimeout(r, READY_CAP))]);
    const hard = window.setTimeout(finish, HARD_LIMIT);

    const ctx = gsap.context(() => {
      const face = el.querySelector<SVGPathElement>(".intro-face")!;
      const clip = el.querySelector<SVGRectElement>(".intro-clip")!;

      const exit = gsap.timeline({ paused: true, onComplete: finish });
      if (mode === "static") {
        exit.to(el, { opacity: 0, duration: 0.45, ease: "power1.out", onStart: announce });
        gsap.fromTo(".intro-logo", { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power1.out" });
        const minShow = new Promise<void>((r) => setTimeout(r, 650));
        Promise.all([ready, minShow]).then(() => {
          if (!done) exit.play();
        });
        skipRef.current = () => exit.progress(1);
        return;
      }

      exit
        .to(".intro-glow", { opacity: 0, scale: 1.15, duration: 0.5, ease: "power2.in" }, 0)
        .to(".intro-logo", { scale: 0.965, opacity: 0, filter: "blur(5px)", duration: 0.48, ease: "power3.in" }, 0)
        .to(".intro-meta, .intro-skip", { opacity: 0, duration: 0.3 }, 0)
        .to(".intro-seam", { scaleX: 1, opacity: 0.9, duration: 0.35, ease: "expo.out" }, 0.12)
        .add(announce, 0.28)
        .to(".intro-top", { yPercent: -100, duration: 0.78, ease: "expo.inOut" }, 0.3)
        .to(".intro-bottom", { yPercent: 100, duration: 0.78, ease: "expo.inOut" }, 0.3)
        .to(".intro-seam", { opacity: 0, duration: 0.3 }, 0.55);

      let breath: gsap.core.Tween | null = null;
      const goExit = () => {
        if (done || exit.isActive() || exit.progress() > 0) return;
        breath?.kill();
        exit.play();
      };
      skipRef.current = () => {
        intro.progress(1);
        exit.progress(1);
      };

      gsap.set(face, { strokeDasharray: 9000, strokeDashoffset: 9000, fillOpacity: 0, strokeOpacity: 1 });
      gsap.set(clip, { attr: { width: 0 } });
      const intro = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: () => {
          // hold the finished logo only while essentials are still loading
          if (performance.now() - started < READY_CAP) {
            breath = gsap.to(".intro-glow", { opacity: 0.55, scale: 1.06, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1 });
          }
          ready.then(goExit);
        },
      });
      intro
        .fromTo(".intro-glow", { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 1.2, ease: "power2.out" }, 0)
        .to(face, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" }, 0.05)
        .to(face, { fillOpacity: 1, strokeOpacity: 0, duration: 0.35, ease: "power2.out" }, 0.75)
        .to(clip, { attr: { width: 1680 }, duration: 0.8 }, 0.42)
        .fromTo(".intro-sheen", { xPercent: -120 }, { xPercent: 300, duration: 0.8, ease: "power2.inOut" }, 0.8)
        .fromTo(".intro-logo", { scale: 0.985 }, { scale: 1, duration: 1.2, ease: "power2.out" }, 0)
        .fromTo(".intro-meta", { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.55);
    }, el);

    return () => {
      window.clearTimeout(hard);
      window.removeEventListener("wheel", block, { capture: true });
      window.removeEventListener("touchmove", block, { capture: true });
      window.removeEventListener("keydown", keys);
      ctx.revert();
      html.classList.remove("intro-running");
      running.current = false;
      lenisRef.current?.start();
    };
  }, [mode]);

  if (mode === "off") return null;

  return (
    <div ref={root} className="fixed inset-0 z-[120] touch-none select-none" role="presentation">
      {/* curtain halves (pure black) */}
      <div className="intro-top absolute inset-x-0 top-0 h-[50.5%] bg-ink" />
      <div className="intro-bottom absolute inset-x-0 bottom-0 h-[50.5%] bg-ink" />
      <span aria-hidden className="intro-seam absolute inset-x-0 top-1/2 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-silver to-transparent opacity-0" />

      {/* soft silver ambient light behind the mark */}
      <div
        aria-hidden
        className="intro-glow pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(120vw,1100px)] -translate-x-1/2 -translate-y-1/2 opacity-0"
        style={{ background: "radial-gradient(closest-side, rgba(230,230,230,0.11), rgba(200,200,200,0.04) 45%, transparent 72%)" }}
      />

      <div className="intro-logo absolute inset-0 flex items-center justify-center px-[max(2rem,8vw)]">
        <svg viewBox={LOGO_VIEWBOX} className="h-auto w-[min(78vw,720px,95vh)] overflow-visible" role="img" aria-label="Hair Salon – Flair and Elegance">
          <defs>
            <clipPath id="intro-text-clip">
              <rect className="intro-clip" x="0" y="0" width={mode === "static" ? 1680 : 0} height="668" />
            </clipPath>
            <linearGradient id="intro-sheen-g" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="intro-text-mask">
              <path d={LOGO_TEXT_PATH} fill="#fff" fillRule="evenodd" />
            </mask>
          </defs>
          <path className="intro-face" d={LOGO_FACE_PATH} fill="#fafafa" fillRule="evenodd" stroke="#e6e6e6" strokeWidth={2} />
          <g clipPath="url(#intro-text-clip)">
            <path d={LOGO_TEXT_PATH} fill="#d9d9d9" fillRule="evenodd" />
          </g>
          {mode === "full" && (
            <g mask="url(#intro-text-mask)">
              <rect className="intro-sheen" x="0" y="0" width="420" height="668" fill="url(#intro-sheen-g)" />
            </g>
          )}
        </svg>
      </div>

      <p className="intro-meta label absolute bottom-[max(2rem,5vh)] left-1/2 -translate-x-1/2 whitespace-nowrap text-grey-300 opacity-0">
        Wiesbaden-Schierstein
      </p>
      <button
        type="button"
        onClick={() => skipRef.current()}
        className="intro-skip hit label absolute right-[var(--gutter)] top-6 text-grey-400 transition-colors hover:text-white"
      >
        Intro überspringen
      </button>
    </div>
  );
}

/** Run `cb` once the intro (if any) has opened. Returns a cleanup. */
export function onIntroDone(cb: () => void) {
  const html = document.documentElement;
  if (!html.classList.contains("intro-pending") && !html.classList.contains("intro-running")) {
    cb();
    return () => {};
  }
  const h = () => cb();
  window.addEventListener("fe:intro-done", h, { once: true });
  return () => window.removeEventListener("fe:intro-done", h);
}

/**
 * Inline, render-blocking snippet: on the first entry of a tab session the page
 * stays black (no flash of content) until the intro mounts. Reduced-motion
 * visitors get the short static version, so they are covered too.
 */
export const introBootScript = `try{if(sessionStorage.getItem("${KEY}")!=="1"){document.documentElement.classList.add("intro-pending")}}catch(e){}`;
