import Link from "next/link";
import Image from "next/image";
import { hoursSummary, legalNav, mainNav, site } from "@/lib/site";
import { Marquee } from "@/components/motion/Marquee";
import { MagneticButton } from "@/components/motion/Button";
import { LiveClock, OpenStatus } from "./OpenStatus";
import { BackToTop } from "./BackToTop";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink pt-24 text-white">
      <div className="container-x grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label mb-6 text-grey-300">Ihr nächster Termin</p>
          <p className="font-display display-l max-w-[12ch]">
            Ein neuer Anfang – <em className="text-silver-shine">mit Herz und Stil.</em>
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <MagneticButton href="/termin-buchen" variant="solid">
              Termin buchen
            </MagneticButton>
            <MagneticButton href={site.phone.href} external>
              {site.phone.display}
            </MagneticButton>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-10 text-sm min-[400px]:grid-cols-2 sm:grid-cols-[minmax(13.5rem,1.35fr)_1fr_1fr] lg:col-span-7">
          <div className="min-[400px]:col-span-2 sm:col-span-1">
            <p className="label mb-5 text-grey-300">Salon</p>
            <address className="not-italic leading-7 text-silver-light">
              <span className="nobr">{site.address.street}</span>
              <br />
              {site.address.zip} <span className="nobr">{site.address.city}-{site.address.district}</span>
            </address>
            <a href={site.google.mapsUrl} target="_blank" rel="noopener noreferrer" className="hit mt-4 inline-block border-b border-white/30 pb-0.5 text-white transition-colors hover:border-white">
              Route planen
            </a>
          </div>
          <div>
            <p className="label mb-5 text-grey-300">Öffnungszeiten</p>
            <ul className="space-y-2 text-silver-light">
              {hoursSummary.map((h) => (
                <li key={h.days}>
                  <span className="block text-grey-300">{h.days}</span>
                  <span className="tabular">{h.time}</span>
                </li>
              ))}
            </ul>
            <OpenStatus className="mt-5 text-xs text-white" />
          </div>
          <div className="min-[400px]:col-span-2 sm:col-span-1">
            <p className="label mb-5 text-grey-300">Folgen</p>
            <ul className="space-y-2">
              {[
                ["Instagram", site.social.instagram],
                ["Facebook", site.social.facebook],
                ["WhatsApp-Kanal", site.social.whatsapp],
                ["Google Bewertung", site.google.reviewUrl],
              ].map(([label, href]) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-6 items-center gap-2 text-silver-light transition-colors hover:text-white">
                    <span className="h-px w-4 bg-grey-500 transition-all duration-500 group-hover:w-8 group-hover:bg-white" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <nav aria-label="Fußnavigation" className="container-x mt-20 border-t border-white/10 pt-8">
        <ul className="flex flex-wrap gap-x-8 gap-y-3">
          {mainNav.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="label text-grey-300 transition-colors hover:text-white">
                {i.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Marquee speed={60} className="mt-16 select-none" repeat={3} label={site.shortName}>
        <span className="font-display whitespace-nowrap pr-[6vw] text-[clamp(5rem,16vw,17rem)] leading-[1.05] italic text-transparent [-webkit-text-stroke:1px_rgba(200,200,200,0.45)]">
          Flair and Elegance
        </span>
        <Image src="/brand/face-white.svg" alt="" width={60} height={116} unoptimized className="mr-[6vw] h-[clamp(5rem,13vw,13rem)] w-auto opacity-60" />
      </Marquee>

      <div className="container-x flex flex-col gap-4 border-t border-white/10 py-6 text-xs text-grey-300 md:flex-row md:items-center md:justify-between">
        <p>
          © {site.name} · Wiesbaden <LiveClock className="ml-2 text-silver" />
        </p>
        <ul className="flex gap-6">
          {legalNav.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-white">
                {i.label}
              </Link>
            </li>
          ))}
          <li>
            <BackToTop />
          </li>
        </ul>
      </div>
    </footer>
  );
}
