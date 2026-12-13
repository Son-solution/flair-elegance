# Hair Salon – Flair and Elegance
## Project Specification · Phase 1 (Brand research, creative direction, architecture)

Status: **Draft for owner approval** · Created 2026-12-11
Scope rule: Phase 1 only. No implementation of website, database, dashboard or booking until this document is approved.
Phases: 1 Research & concept → 2 Public website & animation → 3 Database & booking → 4 Dashboards → 5 Security, SEO, testing, deployment.

---

## 1. Research findings

### 1.1 Sources inspected
| Source | What it contained |
|---|---|
| Flyer (photo, uploaded) | Logo (line-art face + "HAIR SALON / FLAIR AND ELEGANCE"), address, phone, hours, owner story copy, gift/QR campaign |
| https://qr-link4all.com/flair-elegance | Link hub: hours, phones, social links, price list PDF, gift campaign, Impressum, Datenschutz, logo file `Logotransparent.png` (hosted on Tilda CDN) |
| Price list PDF (`link4all.s3.eu-north-1.amazonaws.com/Preisliste-Flair.pdf`) | Full price list + a **second logo variant** (FE monogram) + monochrome hair photography |
| https://qr-link4all.com/flair-impressum | Legal operator details |
| Web search | No further official website, team or review content found |

### 1.2 Verified business information
- **Name (flyer/logo):** Hair Salon – Flair and Elegance (link hub uses "Flair & Elegance")
- **Address:** Heinrich-Zille-Straße 25, 65201 Wiesbaden-Schierstein
- **Phone:** 0611 25402 · second number on link hub: 0155 60616899 (purpose unconfirmed — mobile/WhatsApp?)
- **Email (Impressum):** emma.funda@gmx.de
- **Hours:** Di–Fr 09:00–18:00 · Sa 09:00–14:00 · So & Mo geschlossen
- **Legal operator (Impressum):** Funda Toksun und Eman Batrus Mekhaeel GbR, Heinrich-Zille-Straße 25, 65201 Wiesbaden
- **Owners:** two women ("neue Inhaberinnen: zwei Frauen, zwei Herzen, ein gemeinsames Ziel") → matches the two equal owner accounts in the dashboard.
- **Social / external links:**
  - Instagram: https://www.instagram.com/flair_and_elegance
  - Facebook: https://www.facebook.com/share/16ERdzuNUL/
  - WhatsApp channel: https://whatsapp.com/channel/0029Vb4c4ZRJpe8dHYi2UR24
  - Google review link (Place ID `ChIJNfcZIn2VvUcRcQPcBkWacMo`): https://search.google.com/local/writereview?placeid=ChIJNfcZIn2VvUcRcQPcBkWacMo
  - Google Maps: place `0x47bd957d2219f735:0xca709a4506dc0371`
  - Gift campaign: https://app.monstercampaigns.com/c/m61el2e2oq3r147cqdkf/ ("Geschenk auf's Haus sichern")

### 1.3 Existing price list (verbatim from PDF, all prices "ab")
**Damen**
| Leistung | Preis |
|---|---|
| Waschen · Schneiden · Föhnen | ab 50,- € |
| Waschen · Schneiden · Trocken | ab 35,- € |
| Waschen · Föhnen · Styling | ab 33,- € |
| Neuschnitt / Langhaar ab Schulter | ab 60,- € |

**Herren**
| Waschen · Schneiden · Föhnen | ab 28,- € |
|---|---|

**Kinder**
| Haarschnitt | ab 20,- € |
|---|---|

**Farbe**
| Leistung | Preis |
|---|---|
| Ansatzfarbe inkl. Kur | ab 41,- € |
| Komplettfarbe inkl. Kur | ab 55,- € |
| Strähnen / Halber Kopf | ab 50,- € |
| Glossing | ab 20,- € |
| Balayage / Glossing inkl. Kur | ab 200,- € |
| Dauerwelle | ab 48,- € |
| Kur | ab 8,- € |

**Beauty**
| Leistung | Preis |
|---|---|
| Steckfrisur / Make-up | ab 75,- € |
| Augenbrauen formen | ab 8,- € |
| Augenbrauenfarbe | ab 10,- € |
| Wimpern färben | ab 12,- € |
| Augenbrauen & Oberlippe | ab 15,- € |

No service durations exist anywhere yet (required for booking).

### 1.4 Existing copy (flyer, usable with owners' consent)
- „Ein neuer Anfang – mit Herz und Stil"
- „Manchmal beginnt etwas Großes mit einem Wechsel."
- „zwei Frauen, zwei Herzen, ein gemeinsames Ziel"
- „… einen Ort schaffen, an dem sich jeder willkommen, gesehen und schön fühlt."
- „Mit Leidenschaft, Erfahrung und echter Freude am Friseurhandwerk … ehrliche Beratung … wahre Schönheit von innen kommt – und von außen unterstrichen werden darf."
- „Entdecke den neuen Spirit – wir freuen uns auf dein Gesicht!" (flyer uses **du**; decision needed: du vs. Sie — recommendation: **Sie** for the luxury register, du kept only in campaign moments)

### 1.5 Logo assets
Two marks exist:
1. **Primary wordmark lockup (flyer):** single-line face profile with flowing hair strands + "HAIR / SALON" (flared, high-contrast serif caps) + rule + "FLAIR AND ELEGANCE" (wide-tracked sans caps).
2. **FE monogram (price list):** "HAIR SALON" in thin condensed serif, oversized "FE" in hairline didone with mirrored curved strokes, rule, "FLAIR AND ELEGANCE".

The link hub hosts `Logotransparent.png` on `static.tildacdn.net`. This build environment's network blocks that host, so the file could not be downloaded or inspected; the flyer photo is too distorted to trace. **The original vector logo is needed** (see §9). Rules: never redraw, recolour only to white/black/silver, keep proportions, clear-space = height of the "H".

---

## 2. Typography analysis

Identification from a phone photo and a raster PDF cannot be certain; below are best matches. The original designer/print shop should confirm.

| Where | Observed | Closest identification | Use on website |
|---|---|---|---|
| Flyer logo "HAIR SALON" | Flared/glyphic high-contrast serif caps, calligraphic R leg | Trajan/Marcellus family style | **Logo artwork only** (image/SVG) |
| Logo "FLAIR AND ELEGANCE" | Light geometric sans, very wide tracking | Montserrat / Jost-like | Inspiration for spaced uppercase labels |
| Flyer body | Bold humanist sans | Calibri Bold (Microsoft, desktop font) | Not used |
| Flyer orange script | Casual handwriting | Gochi Hand / Patrick Hand-like | **Not used** (clashes with luxury register; orange is excluded) |
| Price list "/PREISLISTE" | Bold neo-grotesque | Roboto/Arial Bold-like | Not used |
| Price list items | Light condensed grotesque | Roboto Condensed / Pragati Narrow-like | Not used |
| FE monogram | Hairline didone, extreme contrast | Didot / Bodoni display style | **Main inspiration for display type** |

### Proposed web typefaces (for approval)
All self-hosted via `next/font/local` (no Google CDN → GDPR-clean).

- **Option A — recommended, free (SIL OFL):**
  Display: **Bodoni Moda** (variable, optical sizes; echoes the FE monogram) · Text/UI: **Jost** (geometric, echoes the tracked "FLAIR AND ELEGANCE") · Optional mono-spaced numerals for prices via Jost tabular figures.
- **Option B — premium, paid licence (~€200–600 web licences):**
  Display: **PP Editorial New** (Pangram Pangram) · Text: **PP Neue Montreal**. Most "Awwwards" feel, distinctive italics.
- **Option C — free, softer:**
  Display: **Cormorant Garamond** · Text: **Inter Tight**.

Type scale (fluid, clamp): Display XXL 12–22vw (hero words), XL 6–9vw, L 3–4.5rem, M 1.75–2.25rem, Body 1–1.125rem, Label 0.72rem uppercase, tracking 0.32em.
Damen leans on serif italics; Herren leans on uppercase sans with tight tracking (see §3.3).

---

## 3. Creative direction

### 3.1 Concept: **"Silber & Schatten"** (Silver & Shadow)
A salon presented like a fashion house's campaign film. Black is the stage, silver is light moving across hair, white is the type. Every page is a "scene"; the visitor moves through a monochrome film rather than a template. The line-art face in the logo becomes the recurring motif: a single silver hairline that draws, flows and connects sections (Damen = flowing curve, Herren = straight cut line).

### 3.2 Colour system (only black, white, charcoal, grey, silver)
| Token | Hex | Use |
|---|---|---|
| `--black` | #0A0A0A | Primary background |
| `--ink` | #000000 | Deep shadows, masks |
| `--charcoal-900` | #141414 | Surfaces |
| `--charcoal-700` | #232323 | Raised surfaces, Herren base |
| `--grey-500` | #6B6B6B | Secondary text (on white only) |
| `--grey-300` | #A3A3A3 | Secondary text on black (AA ≥ 4.5:1 checked at build) |
| `--silver` | #C8C8C8 | Lines, icons, accents |
| `--silver-light` | #E6E6E6 | Highlights |
| `--white` | #FAFAFA | Type on black, Damen light sections |
| Silver gradient | linear 115°: #7A7A7A → #E9E9E9 → #8C8C8C → #F5F5F5 → #6E6E6E | Animated light sweeps on type/lines only |

No gold, beige, warm off-whites or any hue. Photography always desaturated (enforced in CSS with `filter: grayscale(1)` fallback + graded source files).

### 3.3 Damen vs Herren identities
| | **Damen — "Fluid"** | **Herren — "Precision"** |
|---|---|---|
| Mood | Soft light, movement, couture | Architecture, sharp cuts, tailoring |
| Base | Alternates black ↔ white "light pages" | Charcoal and black, steel greys |
| Type | Bodoni italics, oversized, overlapping images | Uppercase Jost, tight, grid-aligned, numbered (01/02/03) |
| Line motif | Silver curve drawing like a hair strand | Straight hairline cuts like a razor line |
| Layout | Asymmetric, floating images, overlaps | Strict 12-col grid, split panels, hard edges |
| Motion | Slow eases, liquid distortion, vertical drift | Snappy expo eases, horizontal wipes, hard cuts |
| Cursor | Soft blurred silver halo | Crosshair with precise ring |

### 3.4 Layout principles
- Editorial grid: 12 columns, deliberate breaks (images bleeding off-grid), 120–240px vertical rhythm on desktop.
- No card grids. Lists are typographic (price rows with hairline rules, hover reveals image).
- Corners: 0px everywhere (max 2px for focus rings / inputs).
- Large negative space; one idea per viewport.
- Monochrome photography with grain; image ratios vary (portrait 4:5, cinematic 21:9, tall 2:3).

---

## 4. Sitemap & page concepts

All public content in German. Slugs in German.

| Route | Page | Composition idea | Signature motion |
|---|---|---|---|
| `/` | Startseite | Intro → full-screen hero film → manifesto (flyer story) → Damen/Herren split → services typographic index → horizontal work gallery → team teaser → reviews CTA → visit/hours → booking CTA | Cinematic logo intro; hero light sweep; split-screen hover expansion |
| `/damen` | Damen | Full-bleed portrait, oversized "Damen" in italic, sub-navigation as editorial index | Liquid image distortion; curve line draws through page |
| `/damen/leistungen` | Damen – Leistungen | Alternating large numbers + service essays (Schnitt, Farbe, Balayage, Pflege, Styling/Steckfrisur) | Image mask reveals that follow a curve |
| `/damen/preise` | Damen – Preise | Typographic price list (Damen + Farbe + Beauty + Kinder) with hairline rules | Rows "comb" in; hover shows floating image |
| `/damen/galerie` | Damen – Galerie | Horizontal scroll film strip, varying ratios | Pinned horizontal scroll, velocity skew |
| `/damen/faq` | Damen – FAQ | Two-column: large question index left, answer panel right | Text scramble-to-clear on open |
| `/damen/termin` | Damen – Termin buchen | Entry to booking with Damen pre-selected | Curtain transition into booking |
| `/herren` | Herren | Split-panel hero, sharp cuts, uppercase "HERREN" | Razor-line wipe transitions |
| `/herren/leistungen` | Herren – Leistungen | Numbered grid-strict list | Blinds/slice reveals |
| `/herren/preise` | Herren – Preise | Table-like price layout, tabular numerals | Counter-tick numerals |
| `/herren/galerie` | Herren – Galerie | Grid mosaic with hover zoom | Stagger shutter reveal |
| `/herren/faq` | Herren – FAQ | Accordion in strict grid | Line-cut open/close |
| `/herren/termin` | Herren – Termin buchen | Entry with Herren pre-selected | Horizontal wipe |
| `/ueber-uns` | Über uns | Story of the new beginning (flyer copy), two owners | Kinetic manifesto (words light up while scrolling) |
| ~~`/team`~~ | ~~Team~~ | **Entfernt in Phase 2.1** (Kundenwunsch). Mitarbeiterdaten (`Employee`, `getEmployees`, `employeeId` in der Buchung) bleiben für die spätere Stylisten-Auswahl in der Buchung erhalten. | – |
| `/unsere-arbeiten` | Unsere Arbeiten | Combined lookbook, filter Damen/Herren | Filter morph (Framer layout) |
| `/bewertungen` | Bewertungen | Google rating link + real reviews (only with permission/API) | Infinite slow quote marquee |
| `/termin-buchen` | Online-Terminbuchung | Booking flow (Phase 2: UI shell + phone/WhatsApp fallback; Phase 3: live) | Step transitions |
| `/kontakt` | Kontakt & Anfahrt | Address, hours (live "Jetzt geöffnet" state), click-to-load map | Animated route line; clock detail |
| `/impressum` | Impressum | Clean legal typography | Minimal |
| `/datenschutz` | Datenschutz | Clean legal typography, TOC | Minimal |

Global: animated header (logo shrinks, menu as full-screen overlay with oversized links and image preview), footer with giant wordmark marquee, live opening-status indicator, sticky "Termin buchen" magnetic button.

**Price placement issue:** the existing list has only one Herren service and Farbe/Beauty/Kinder are unassigned. Proposal: Damen/Preise shows Damen + Farbe + Beauty + Kinder; Herren/Preise shows Herren + Kinder (+ any Farbe services the owners confirm for men). Needs confirmation (§9).

---

## 5. Animation plan

### 5.1 Library responsibilities
| Library | Responsible for | Not used for |
|---|---|---|
| **Lenis** | Single global smooth-scroll instance, driven by GSAP ticker; disabled for reduced motion and inside modals | Any animation logic |
| **GSAP + ScrollTrigger (+ SplitText, all plugins free since 2025)** | Scroll-linked timelines, pinning, horizontal galleries, parallax layers, mask reveals, kinetic type, logo intro, marquees, ambient loops | React state-driven UI |
| **Framer Motion (`motion` package)** | Page transitions (App Router `template.tsx` + `AnimatePresence`), magnetic buttons, custom cursor springs, menu overlay, accordions, filter layout animations, micro-interactions | Scroll timelines |
| CSS / Canvas | Film grain (canvas noise or SVG `feTurbulence` stepped), silver gradients | — |
| Optional WebGL (OGL, ~10 kB) | Hero light/liquid distortion shader with static fallback | Mobile low-power devices |

All GSAP code inside `useGSAP()` / `gsap.context()` scopes → automatic cleanup on route change. ScrollTrigger refresh after fonts/images load. `gsap.matchMedia()` for breakpoints and `prefers-reduced-motion`.

### 5.2 Ambient layer ("alive while idle")
- Animated film grain (6–8% opacity, 12 fps stepped).
- Slow silver light sweeps across headlines and the hairline motif (20–40 s loops).
- Ken Burns drift on all hero images (scale 1.0→1.08, 30 s yoyo).
- Infinite marquees (direction reacts to scroll velocity).
- Hero: slowly breathing light pool following a Lissajous path when the mouse is idle.

### 5.3 Signature moments
1. **Logo intro (first visit per session):** black screen → silver hairline draws the face profile → wordmark unmasks letter by letter → light sweep → logo shrinks into header while hero opens like a shutter. ≤ 2.8 s, skippable, skipped entirely on repeat visits and reduced motion.
2. **Hero:** full-screen monochrome film/photo with multi-layer parallax (background, figure, type in 3 depths), oversized kinetic headline.
3. **Damen/Herren split:** two full-height halves; hover/tap expands one to 70 %, the other compresses; type morphs italic-serif ↔ uppercase-sans; cursor changes per side.
4. **Mask reveals:** clip-path reveals (curves for Damen, slices for Herren).
5. **Horizontal galleries:** pinned scroll with velocity skew and inertia.
6. **Page transitions:** silver hairline sweeps across, screen wipes to black, new page title types in.
7. **Magnetic buttons + custom cursor** (desktop / fine-pointer only; label cursor "Ansehen", "Ziehen", "Buchen").
8. **Footer:** giant "FLAIR AND ELEGANCE" marquee; live clock and open/closed status.

### 5.4 Performance, mobile & accessibility
- Budgets: LCP < 2.0 s on 4G, CLS < 0.05, INP < 200 ms, JS < 180 kB gz on first load.
- Images: AVIF/WebP via `next/image`, blur placeholders; videos muted, `playsinline`, poster frames, < 3 MB.
- Mobile: no custom cursor, reduced parallax depth, native scroll feel retained, tap-to-expand split screen.
- Reduced motion: no intro, no smooth scroll, no parallax, no marquee movement; cross-fades only.
- Pause ambient loops when tab hidden (`visibilitychange`) and offscreen (IntersectionObserver).
- WCAG 2.2 AA: contrast tokens verified, focus visible, keyboard-operable menus/galleries, skip link, semantic headings, `aria-live` for booking.

---

## 6. Technical architecture

### 6.1 Stack
Next.js App Router · TypeScript (strict) · Tailwind CSS (tokens from §3.2) · GSAP · Framer Motion · Lenis · Supabase (Postgres, Auth, Realtime, RLS) · Resend (+ React Email) · Zod · Vercel. Exact versions pinned at Phase 2 start (latest stable at that time).

### 6.2 Project structure (planned)
```
app/
  (public)/            layout with Lenis, cursor, grain, transitions
    page.tsx           Startseite
    damen/{page, leistungen, preise, galerie, faq, termin}
    herren/{page, leistungen, preise, galerie, faq, termin}
    ueber-uns/ unsere-arbeiten/ bewertungen/
    termin-buchen/ kontakt/ impressum/ datenschutz/
  (dashboard)/dashboard/{kalender, buchungen, leistungen, mitarbeiter, arbeitszeiten, einstellungen}
  (employee)/mein-bereich/{termine, arbeitszeiten}
  api/cron/reminders/route.ts
  sitemap.ts robots.ts opengraph-image.tsx
components/{motion, layout, typography, booking, dashboard}
lib/{supabase, booking, validation (zod), email, seo, motion}
content/               static German copy (MDX/TS) for non-DB pages
supabase/migrations/   SQL schema, RLS, functions
docs/PROJECT_SPEC.md   this file
```

### 6.3 Content sources
- Services, prices, durations, employees, hours → Supabase (Phase 3). Phase 2 uses a typed local data file with the exact prices from §1.3, shaped identically to the DB so the switch is trivial.
- Public pages fetch services via server components with cache tags; dashboard saves call `revalidateTag('services')` → changes are live in seconds without redeploy.

---

## 7. Booking system architecture (Phase 3 — plan only)

### 7.1 Data model (Postgres)
- `profiles` (id = auth user, role `owner|employee`, employee_id, active)
- `employees` (name, display_name, photo, bio, active, sort_order)
- `service_categories` (damen, herren, kinder, farbe, beauty; audience)
- `services` (category, name_de, description_de, price_from_cents, duration_min, buffer_after_min, processing_gap_min for colour wait times, active, sort_order)
- `employee_services` (employee_id, service_id)
- `working_hours` (employee_id, weekday, start_time, end_time) + `working_breaks`
- `absences` (employee_id, starts_at, ends_at, type `urlaub|krank|sonstiges`)
- `salon_closures` (date ranges, Hessian public holidays seeded yearly)
- `customers` (name, email, phone, consent flags, created_at)
- `bookings` (customer_id, employee_id, `time_range tstzrange`, status `pending|confirmed|cancelled|completed|no_show`, total_duration, price_from_total, manage_token_hash, reminder_sent_at, source)
- `booking_services` (booking_id, service_id, snapshot of name/price/duration)
- `settings` (confirmation_mode `auto|manual` default `auto`, lead_time_min, max_days_ahead, cancellation_cutoff_h, slot_step_min)
- `audit_log` (who changed what — lightweight)

### 7.2 Overlap protection (database level)
```sql
create extension if not exists btree_gist;
alter table bookings add constraint no_overlap
  exclude using gist (employee_id with =, time_range with &&)
  where (status in ('pending','confirmed'));
```
Bookings are created only through a `security definer` Postgres function `create_booking(...)` called from a Next.js Server Action after Zod validation. The function re-checks working hours, absences, closures and service assignment inside one transaction; the exclusion constraint is the final guarantee against race conditions. "Next available employee" picks the first qualified free employee inside the same transaction.

### 7.3 Availability
- `get_available_slots(service_ids[], employee_id | null, date)` computes slots from working hours − breaks − absences − closures − existing bookings, using summed durations + buffers, step 15 min, Europe/Berlin time zone (stored as timestamptz).
- Realtime: Supabase Realtime channel on `bookings` refreshes the visible slots; the final check always happens at submit.

### 7.4 Flow & notifications
1. Choose Damen/Herren → services (multiple) → employee or "Nächste/r verfügbare/r" → date & slot → contact details + privacy consent → confirm.
2. `auto` mode: status `confirmed`, confirmation email. `manual` mode: status `pending`, "Anfrage erhalten" email; owners confirm/decline in dashboard → email.
3. Emails via Resend + React Email (German), with .ics attachment and a signed manage link (token hashed in DB) for **Stornieren / Verschieben** until the cutoff.
4. Reminder 24 h before: Vercel Cron (hourly) → `/api/cron/reminders` (secret-protected) selects confirmed bookings starting in 23–25 h with `reminder_sent_at is null`, sends, marks sent (idempotent).
5. Owner notification email on new/cancelled bookings.
6. Bot protection: Cloudflare Turnstile or honeypot + rate limiting per IP/email.

---

## 8. Dashboards (Phase 4 — plan only)

**Owners (2 accounts, identical `owner` role):** Kalender (day/week per employee, drag to reschedule) · Buchungen (list, filter, confirm/decline/cancel, manual booking for phone customers) · Leistungen & Preise (add/edit/deactivate, price, duration, buffer, assign employees) · Mitarbeiter (add, invite by email, edit, deactivate, services) · Arbeitszeiten & Urlaub (weekly hours, breaks, absences, salon closures) · Einstellungen (confirmation mode auto/manual, booking rules, salon info, own account/2FA).

**Employees:** Meine Termine (today/week) · Meine Arbeitszeiten (view; absences requested or entered as owners decide).

Mobile-first: bottom tab bar on phones, large touch targets, same monochrome system but calm (no cinematic motion). Out of scope: payroll, accounting, attendance, inventory, marketing tools.

### Security & auth
- Supabase Auth (email + password, optional magic link); owners strongly encouraged to enable TOTP 2FA.
- Employee invites: server-only `auth.admin.inviteUserByEmail` (service-role key never reaches the browser) → invite link → set password → profile linked to employee record.
- Row Level Security on every table: public can read only active services/employees (via views); owners full access; employees read own bookings/hours; all writes to bookings via RPC.
- Roles checked in middleware and again server-side; Zod on every input; CSP and security headers; secrets in Vercel env.

---

## 9. GDPR, legal, SEO

### GDPR
- Hosting in EU: Supabase region Frankfurt (eu-central-1), Vercel functions `fra1`, Resend EU region; DPAs (AVV) signed with Supabase, Vercel, Resend.
- Self-hosted fonts; no third-party embeds before consent (Google Maps and Instagram as click-to-load placeholders).
- No tracking cookies by default → no cookie banner needed; if analytics are wanted, cookieless (e.g. Vercel Web Analytics) and documented in Datenschutz.
- Booking: data minimisation (name, email, phone, optional note), explicit privacy acknowledgement, retention policy (e.g. delete/anonymise customer data 24 months after last visit — owners decide), export/delete on request.
- The current Datenschutz link points to the link-service's generic page. A new, salon-specific privacy policy covering the website and booking is required (generator such as eRecht24 or a lawyer). I will not write legal texts as final legal advice.

### Local SEO
- JSON-LD `HairSalon` (LocalBusiness): name, address, geo, telephone, `openingHoursSpecification`, `priceRange`, `sameAs` (Instagram, Facebook), `hasMap`; `Service`/`OfferCatalog` from DB prices; `BreadcrumbList`; `FAQPage` on FAQ pages.
- No self-served review/rating markup (Google ignores it for LocalBusiness and it risks penalties).
- Titles/meta per page in German, keywords "Friseur Wiesbaden-Schierstein", "Damenfriseur", "Herrenfriseur", "Balayage Wiesbaden"; `sitemap.ts`, `robots.ts`, OG images generated in brand style; consistent NAP with Google Business Profile.

---

## 10. Missing assets & open questions

### Must-have
1. **Original logo files** (SVG/AI/EPS/PDF, or at least a high-res transparent PNG) for both marks. Couldn't download `Logotransparent.png` from the link hub (host blocked in this environment); please send the file or the designer's originals.
2. **Which mark is primary:** line-art face lockup (flyer) or FE monogram (price list)? Proposal: face lockup as primary logo, FE monogram as favicon/monogram/intro mark.
3. **Font approval:** Option A, B or C (§2); and if available, the original font names from the designer.
4. **Photography:** salon interior/exterior, owners, team, real work (Damen & Herren), ideally a short video clip. Until delivered, Phase 2 uses clearly marked licensed monochrome stock placeholders.
5. **Service durations** for every service (and colour processing times).
6. **Herren service list:** only one Herren service exists. Are there more (Maschinenschnitt, Bart, Kinder/Jugend, Farbe for men)? Prices must come from the owners.
7. **Placement of Farbe, Beauty, Kinder** between Damen and Herren (§4 proposal).
8. **Team:** names, roles, photos, and written consent to publish. Can the owners' names (Funda Toksun, Eman Batrus Mekhaeel) appear on Über uns/Team?
9. **Impressum completion:** USt-IdNr. (if any), Handwerksrolle entry and responsible chamber (Handwerkskammer Wiesbaden), Berufsbezeichnung, person responsible for content.
10. **Datenschutz:** new policy (see §9).

### Nice-to-have / decisions
11. Domain name and ownership of Vercel, Supabase, Resend accounts (should be the salon's).
12. Business email on own domain (instead of GMX) for sending booking mails.
13. Second number 0155 60616899: public? WhatsApp contact?
14. Reviews: permission to quote specific Google reviews, or use the Google Places API to show them live.
15. FAQ answers: cancellation policy, payment methods (EC/card/cash), parking, accessibility, children, products used.
16. Booking rules: minimum lead time, max days ahead, cancellation cutoff, buffer between appointments.
17. Gift campaign ("Geschenk auf's Haus"): continue on the website? What is the gift?
18. Address form: "Sie" (recommended) or "du"?

---

## 11. Approval checklist for Phase 2
- [ ] Creative concept "Silber & Schatten" and Damen/Herren identities
- [ ] Colour tokens
- [ ] Font option (A/B/C)
- [ ] Primary logo mark
- [ ] Sitemap & routes
- [ ] Price placement for Farbe/Beauty/Kinder
- [ ] Animation plan
- [ ] Architecture (booking, dashboard, security, GDPR)
- [ ] Repository to use (new private GitHub repo can be created on request)

---

## 12. Phase 2 — implementation notes (public website, December 2026)

**Status:** public website complete, awaiting visual approval. Booking engine and dashboards (sections 7 and 8) remain unchanged and are not implemented.

- **Stack:** Next.js 16.5 (App Router, Turbopack), React 19.3, Tailwind 4.3, TypeScript, GSAP 3.15 (ScrollTrigger, SplitText), Motion 15, Lenis, Zod 4. Static export available via `STATIC_EXPORT=1`.
- **Logo:** original asset downloaded from the existing website (PNG, 1680×668) and traced to SVG (face illustration + typography kept complete, no monogram). Official vector files are still requested from the salon to replace the trace.
- **Typography:** Bodoni Moda + Jost (option A, provisional). Handwriting: Gochi Hand as the closest freely licensable match to the flyer script (the flyer most likely uses Microsoft "Ink Free", which cannot be licensed for the web).
- **Services:** only verified items and prices from the price list. Durations are `null` until confirmed. Categories carry an audience setting (`damen` / `herren` / `beide`), with an optional override per service, so Farbe, Beauty and Kinder can be assigned flexibly from the future dashboard.
- **Data layer:** `src/lib/types.ts` (Supabase-shaped types), `src/lib/data/services.ts` (static seed), `src/lib/repository.ts` (async functions to be swapped for Supabase queries). Employees return an empty list until names are provided.
- **Imagery:** 31 Unsplash-licensed monochrome placeholders, each tagged "Platzhalterbild", plus a global "Vorschau · Platzhalterbilder" badge. Credits listed on the Impressum page. One image showing third-party brand logos was removed.
- **Booking preview:** 5-step interface labelled "Vorschau · Online-Buchung noch nicht aktiv". It sends nothing; example slots are computed only within opening hours.
- **Legal:** Impressum shows verified GbR data; USt-ID and Handwerksrolle marked "Angabe folgt". Datenschutz is a draft for legal review. Google Maps loads only after consent.
- **Preview mode:** `site.previewMode = true` sets noindex and disallows crawling until launch.
- **Checks passed:** TypeScript, ESLint, production build (25 routes), desktop (1440 px) and mobile (390 px) screenshots of all pages without console errors, axe WCAG 2 A/AA checks on 8 key pages (contrast issue on index numbers fixed).
- **Open before launch:** official logo vectors, real photos, team names, missing service durations, USt-ID, legal review, domain, GitHub repository.
