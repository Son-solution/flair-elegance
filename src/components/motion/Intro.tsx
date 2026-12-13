"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { LOGO_FACE_PATH, LOGO_TEXT_PATH, LOGO_VIEWBOX } from "@/lib/logo-paths";
import { useLenis } from "./SmoothScroll";

const KEY = "fe-intro-seen";

/**
 * Cinematic logo introduction (GSAP), once per session.
 * 1. a silver hairline draws the original face illustration
 * 2. the wordmark is unveiled left → right behind a moving light
 * 3. the curtain splits and lifts into the page
 */
export function Intro() {
  const [show, setShow] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const lenis = useLenis();

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    if (!seen && !reduce) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- session-only decision, client side
      setShow(true);
    } else {
      html.classList.remove("intro-pending");
    }
  }, []);

  useEffect(() => {
    if (!show || !root.current) return;
    lenis?.stop();
    const html = document.documentElement;
    html.classList.add("intro-running");
    html.classList.remove("intro-pending");
    const el = root.current;
    const face = el.querySelector<SVGPathElement>(".intro-face")!;
    const text = el.querySelector<SVGRectElement>(".intro-clip")!;
    const len = 9000;
    const ctx = gsap.context(() => {
      const t = gsap.timeline({
        defaults: { ease: "expo.inOut" },
        onComplete: () => finish(),
      });
      gsap.set(face, { strokeDasharray: len, strokeDashoffset: len, fillOpacity: 0 });
      gsap.set(text, { attr: { width: 0 } });
      t.to(".intro-count", { opacity: 1, duration: 0.4 })
        .to(face, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" }, 0.1)
        .to(face, { fillOpacity: 1, strokeOpacity: 0, duration: 0.6, ease: "power2.out" }, 1.2)
        .to(text, { attr: { width: 1680 }, duration: 1.1 }, 1.0)
        .fromTo(".intro-sheen", { xPercent: -120 }, { xPercent: 260, duration: 1.3, ease: "power2.inOut" }, 1.0)
        .to(".intro-count", { opacity: 0, duration: 0.3 }, 1.9)
        .to(".intro-logo", { scale: 0.92, opacity: 0, filter: "blur(6px)", duration: 0.7, ease: "power3.in" }, 2.35)
        .to(".intro-top", { yPercent: -100, duration: 1.0 }, 2.5)
        .to(".intro-bottom", { yPercent: 100, duration: 1.0 }, 2.5);
      tl.current = t;
    }, el);

    function finish() {
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {}
      lenis?.start();
      document.documentElement.classList.remove("intro-running");
      setShow(false);
      window.dispatchEvent(new Event("fe:intro-done"));
    }
    const skip = (e: KeyboardEvent) => {
      if (e.key === "Escape") tl.current?.progress(1);
    };
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener("keydown", skip);
      ctx.revert();
      lenis?.start();
    };
  }, [show, lenis]);

  if (!show) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[120]" role="presentation">
      <div className="intro-top absolute inset-x-0 top-0 h-1/2 bg-ink" />
      <div className="intro-bottom absolute inset-x-0 bottom-0 h-1/2 bg-ink" />
      <div className="intro-logo absolute inset-0 flex items-center justify-center px-8">
        <svg viewBox={LOGO_VIEWBOX} className="w-[min(78vw,720px)] overflow-visible" aria-label="Hair Salon – Flair and Elegance">
          <defs>
            <clipPath id="intro-text-clip">
              <rect className="intro-clip" x="0" y="0" width="0" height="668" />
            </clipPath>
            <linearGradient id="intro-sheen-g" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
            <mask id="intro-text-mask">
              <path d={LOGO_TEXT_PATH} fill="#fff" fillRule="evenodd" />
            </mask>
          </defs>
          <path
            className="intro-face"
            d={LOGO_FACE_PATH}
            fill="#fafafa"
            fillRule="evenodd"
            stroke="#e6e6e6"
            strokeWidth={2}
          />
          <g clipPath="url(#intro-text-clip)">
            <path d={LOGO_TEXT_PATH} fill="#d9d9d9" fillRule="evenodd" />
          </g>
          <g mask="url(#intro-text-mask)">
            <rect className="intro-sheen" x="0" y="0" width="520" height="668" fill="url(#intro-sheen-g)" />
          </g>
        </svg>
      </div>
      <p className="intro-count label absolute bottom-8 left-1/2 -translate-x-1/2 text-grey-300 opacity-0">
        Wiesbaden-Schierstein
      </p>
      <button
        type="button"
        onClick={() => tl.current?.progress(1)}
        className="label absolute right-6 top-6 text-grey-300 transition-colors hover:text-white"
      >
        Intro überspringen
      </button>
    </div>
  );
}

/** Run `cb` once the intro (if any) has finished. Returns a cleanup. */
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

/** Inline, render-blocking snippet: hides the page until the intro mounts (no flash). */
export const introBootScript = `try{if(sessionStorage.getItem("${KEY}")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro-pending")}}catch(e){}`;
