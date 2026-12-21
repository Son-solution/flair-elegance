import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { site } from "@/lib/site";
import { jsonLdScript, localBusinessJsonLd } from "@/lib/seo";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { PageTransition } from "@/components/motion/PageTransition";
import { Cursor } from "@/components/motion/Cursor";
import { Grain } from "@/components/motion/Ambient";
import { Intro, introBootScript } from "@/components/motion/Intro";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PreviewBadge } from "@/components/layout/PreviewBadge";
import { ToneReveal } from "@/components/motion/ToneReveal";
import { MotionGovernor } from "@/components/motion/MotionGovernor";

const bodoni = localFont({
  src: [
    { path: "../fonts/bodoni-moda-latin-wght-normal.woff2", style: "normal", weight: "400 900" },
    { path: "../fonts/bodoni-moda-latin-wght-italic.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-bodoni",
  display: "swap",
  preload: true,
  // serif fallback with size-adjusted metrics: no reflow when Bodoni swaps in on a cold load
  adjustFontFallback: "Times New Roman",
  fallback: ["Didot", "Georgia", "Times New Roman", "serif"],
});

const jost = localFont({
  src: [
    { path: "../fonts/jost-latin-wght-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../fonts/jost-latin-wght-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-jost",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const gochi = localFont({
  src: "../fonts/gochi-hand-latin-400-normal.woff2",
  variable: "--font-gochi",
  display: "swap",
  // used in the home hero above the fold — preload to avoid a late swap
  preload: true,
  adjustFontFallback: "Arial",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Friseur in Wiesbaden-Schierstein · Damen & Herren · Flair and Elegance",
    template: "%s · Flair and Elegance Wiesbaden",
  },
  description:
    "Ihr Friseursalon in Wiesbaden-Schierstein: Damen- und Herrenfriseur für Schnitt, Farbe, Balayage, Styling und Pflege – mit ehrlicher Beratung. Heinrich-Zille-Straße 25 · 0611 25402.",
  applicationName: site.name,
  formatDetection: { telephone: false },
  icons: { icon: "/favicon.svg" },
  robots: site.previewMode ? { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } } : undefined,
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${bodoni.variable} ${jost.variable} ${gochi.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(localBusinessJsonLd())} />
      </head>
      <body>
        <SmoothScroll>
          <Intro />
          <Header />
          <PageTransition>
            <main id="inhalt">{children}</main>
            <Footer />
          </PageTransition>
          <Cursor />
          <Grain />
          <PreviewBadge />
          <ToneReveal />
          <MotionGovernor />
        </SmoothScroll>
      </body>
    </html>
  );
}
