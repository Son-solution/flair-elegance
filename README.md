# Hair Salon – Flair and Elegance · Website

Öffentliche Website des Friseursalons **Hair Salon – Flair and Elegance**, Heinrich-Zille-Straße 25, 65201 Wiesbaden-Schierstein.

Stand: Phase 2.1 (öffentliche Website, Kundenvorschau). Online-Buchung und Dashboard folgen in Phase 3 und 4 und sind hier **nicht** umgesetzt.

## Voraussetzungen

- Node.js **20.9 oder neuer** (getestet mit Node 22)
- npm 10 oder neuer

## Lokal starten

```bash
npm install
npm run dev
```

Dann im Browser <http://localhost:3000> öffnen.

Optional: `.env.example` nach `.env.local` kopieren und `NEXT_PUBLIC_SITE_URL` setzen, sobald die Domain feststeht. Ohne diese Datei läuft das Projekt lokal ganz normal.

## Befehle

| Befehl | Zweck |
|---|---|
| `npm run dev` | Entwicklungsserver (Turbopack) |
| `npm run build` | Produktions-Build |
| `npm run start` | Produktions-Build lokal starten (nach `build`) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript-Prüfung |
| `npm run export` | Statischer Export nach `out/` (optional, für reines Static Hosting) |

## Deployment (Vercel)

Repository auf GitHub anlegen, in Vercel importieren, Framework „Next.js“ wird automatisch erkannt. Keine Umgebungsvariablen nötig; `NEXT_PUBLIC_SITE_URL` setzen, sobald die Domain bekannt ist.

**Vor dem Launch:** in `src/lib/site.ts` `previewMode` auf `false` setzen. Solange es `true` ist, ist die Seite für Suchmaschinen gesperrt (Meta-Tag `noindex, nofollow` auf jeder Seite, HTTP-Header `X-Robots-Tag: noindex, nofollow, noarchive`, keine Sitemap in `robots.txt`). Außerdem wird das Badge „Vorschau · Platzhalterbilder“ angezeigt, und die Terminbuchung ist eine reine Vorschau ohne Datenübertragung.

Ohne `NEXT_PUBLIC_SITE_URL` verwenden Canonical- und OG-Links auf Vercel automatisch die Deployment-URL (`VERCEL_PROJECT_PRODUCTION_URL` bzw. `VERCEL_URL`). Die offizielle Domain erst nach Freigabe verbinden.

## Technik

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4 (Design-Tokens in `src/app/globals.css`)
- GSAP 3 (ScrollTrigger, SplitText), Motion, Lenis (Smooth Scroll)
- Zod (Formular-Validierung der Buchungs-Vorschau)

## Projektstruktur

```
src/
  app/                 Seiten (Startseite, Damen, Herren, Über uns, Team, Arbeiten,
                       Bewertungen, Termin buchen, Kontakt, Impressum, Datenschutz)
  components/
    layout/            Header, Menü, Footer, Öffnungsstatus, Vorschau-Badge
    motion/            Animationen: Intro, Seitenübergang, Kinetic Type, Bild-Reveals,
                       Cursor, Marquee, Smooth Scroll, Ambient-Licht
    sections/          Seitenabschnitte (home, world = Damen/Herren, about, contact)
    booking/           Buchungs-Vorschau (sendet nichts)
  fonts/               Bodoni Moda, Jost, Gochi Hand (woff2, SIL Open Font License)
  lib/
    site.ts            Verifizierte Salondaten, Öffnungszeiten, Navigation, previewMode
    types.ts           Datentypen (vorbereitet für Supabase)
    data/services.ts   Leistungen und Preise (nur verifizierte Angaben)
    repository.ts      Datenzugriff – wird in Phase 3 auf Supabase umgestellt
    images.ts          Bild-Manifest mit Alt-Texten und Bildnachweisen
public/
  brand/               Original-Logo (PNG) und daraus nachgezeichnete SVG-Versionen
  images/              Temporäre Platzhalterbilder (Unsplash)
docs/
  PROJECT_SPEC.md      Projektspezifikation inkl. Buchungssystem und Dashboard (Phase 3/4)
  BILDNACHWEIS.md      Herkunft aller Platzhalterbilder
  research/            Preisliste (Quelle der Preise)
```

## Inhalte pflegen

- **Leistungen und Preise:** `src/lib/data/services.ts`. Kategorien haben eine Zielgruppe (`damen`, `herren`, `beide`), einzelne Leistungen können sie überschreiben. Fehlende Dauern bleiben `null`.
- **Öffnungszeiten, Adresse, Telefon:** `src/lib/site.ts`.
- **Bilder:** Dateien in `public/images/` ersetzen und Einträge in `src/lib/images.ts` anpassen (Alt-Text, Maße). Die Hinweise „Platzhalterbild“ (`<PlaceholderTag />` in HomeHero, Manifesto, WorldHero, MosaicGallery) und das Badge über `previewMode` entfernen, sobald echte Salonfotos eingesetzt sind.

## Offene Punkte vor dem Launch

- Offizielle Logo-Vektordatei (aktuell nachgezeichnet aus dem PNG der bestehenden Website)
- Echte Fotos von Salon, Arbeiten und Team
- Namen des Teams, fehlende Behandlungsdauern
- USt-ID / Handwerksrolle im Impressum, rechtliche Prüfung der Datenschutzerklärung
- Domain

## Lizenzen

- Schriften: Bodoni Moda, Jost, Gochi Hand – SIL Open Font License 1.1
- Platzhalterbilder: Unsplash-Lizenz, siehe `docs/BILDNACHWEIS.md`
- Logo: Eigentum des Salons
