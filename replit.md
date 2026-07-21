# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### `artifacts/kangal-website` — Sicimogullari Kangal (FCI)

Premium German-language **multi-page** site for VDH/FCI Kangal-breeder Ergün Yildirim
(Waghäusel-Kirrlach). Stack: React + Vite + Tailwind v4 + wouter + lucide-react + shadcn UI.

Architecture:

- `src/App.tsx` — wouter `Switch` with one `Route` per page; everything wrapped in `SiteLayout`.
- `src/components/site-layout.tsx` — shared Header (wouter `Link` nav, active-link highlight,
  mobile hamburger), Footer (with legal Links), WhatsApp floating button, scroll-to-top on
  route change.
- `src/lib/contact.ts` — phone/WhatsApp/email constants and derived flags.
- `src/lib/assets.ts` — central re-export of all `@assets/...` images.
- `src/hooks/use-scroll-animation.ts` — IntersectionObserver hook for `.animate-on-scroll`.
- `src/pages/` — one file per route: `home`, `ueber-mich`, `rasse`, `meine-hunde`, `wurfplanung`,
  `kangal-test`, `auszeichnungen`, `kundenbereich`, `kontakt`, `impressum`, `datenschutz`,
  `not-found`.
- Routes: `/`, `/ueber-mich`, `/rasse`, `/meine-hunde`, `/wurfplanung`, `/kangal-test`,
  `/auszeichnungen`, `/kundenbereich`, `/kontakt`, `/impressum`, `/datenschutz`.
- Header nav exposes the 7 main pages; `/auszeichnungen` is reachable via a teaser button on
  the home page.
- Page sections start with `pt-32 md:pt-40` to clear the fixed `h-20` header.

Key conventions:

- Design system: dark/gold (`--gold #c9a96e`, `--bg-deep #0a0a0a`), Cinzel display font + Inter body.
- All German content. Honesty rules:
  - Real phone is `+49 176 30335002`; WhatsApp uses the same number (`4917630335002`).
    The contact module still gates `tel:` / WhatsApp UI on the `*_AVAILABLE` flags so it stays
    safe if the values are ever cleared.
  - **Hero ist kontaktdatenfrei:** Im Hero erscheinen weder E-Mail noch Telefonnummer
    noch SprechzeitenBox. Stattdessen: Titel → Subtitle → VDH/FCI-Logo → 30er-Zitate-Rotator
    (`src/components/zitat-rotator.tsx`, Quelle `src/lib/zitate.ts`, alle 8 s, 600 ms Fade,
    respektiert `prefers-reduced-motion`) → CTA „Zur Wurfplanung" → sekundärer
    Pill-Button „Bist du bereit für einen Kangal? → Zum Test" (`.btn-kangal-test`).
    Rechts: Ergün-Stempel mit „★ 20+ JAHRE ★" und Subtitle
    „Seit über zwei Jahrzehnten vertrauen Familien auf meine Erfahrung." Kontaktdaten
    leben ausschließlich in `Kontakt`-Sektion + Footer.
  - **Kontakt-Hierarchie (überall):** E-Mail wird IMMER vor der Telefonnummer angezeigt;
    Telefonnummern tragen stets den Hinweis „nur zu den Sprechzeiten" (`PHONE_HINT_SHORT`).
    Telefonische Sprechzeiten (`OFFICE_HOURS` in `src/lib/contact.ts`): Mo–Fr 18–20 Uhr,
    Sa 10–14 Uhr, So keine Beratung. Der wiederverwendbare Block dafür ist
    `src/components/sprechzeiten-box.tsx` (Varianten `hero` / `kontakt`) und wird in
    Hero, Wurfplanung, Kontakt-Seite eingebunden; Header/Footer/Impressum/Kangal-Test
    bilden dieselbe Reihenfolge inline ab. Der WhatsApp-FAB-Tooltip lautet
    „Erst E-Mail, dann Anruf zu den Sprechzeiten".
  - Kundenbereich is a client-side demo only (sessionStorage flag, hardcoded `kunde / kangal2026`).
    Clearly labeled as demo on-screen and in the Datenschutzerklärung.
  - Kontakt form is functional and submits via `useSendContactMessage` (orval-generated mutation
    against `POST /api/contact`). Server route `artifacts/api-server/src/routes/contact.ts` uses
    Resend (`RESEND_API_KEY` secret) to email the breeder + send a confirmation to the customer,
    with a hidden honeypot field for spam protection. Default sender is
    `Sicimogullari Kangal <onboarding@resend.dev>`; once the breeder verifies
    `sicimogullari-kangal.de` in Resend, override via env vars `CONTACT_FROM_EMAIL` and
    `CONTACT_TO_EMAIL`. Datenschutz §3 discloses Resend Inc. as Auftragsverarbeiter.
  - Address shown publicly is only `68753 Waghäusel-Kirrlach`; full street provided on request.
  - **Original-Urkunden auf `/auszeichnungen` (41 Stück, chronologisch Hund für Hund):** Alle
    JPEGs liegen in `attached_assets/zertifikate/` und werden via `src/lib/assets.ts`
    re-exportiert. Quelle: hochauflösende PDF-Scans aus 2014–2023, extrahiert mit
    `pdftoppm -r 150` und resized auf 1400px breit (Originale ohne Maskierung — User-Wunsch).
    Struktur in `src/pages/auszeichnungen.tsx`: Hero (Stats 41/8/2014–2026/F.C.I. 2016) → Vitrine
    (Pokale + Trophäen) → Show-Ring-Fotos → Champion-Linien-Übersichtsleiste mit Pill-Anchor-Links
    (#dog-pusat etc.) → 9 Kapitel mit römischen Ziffern:
    - **Kapitel I — Züchter-Status**: VDH 2026 (highlight «Aktuell»), VDH 2019 (Kontinuitäts-Beleg),
      F.C.I. Zwingerschutz 1102/2016 (Original, ohne Maske).
    - **Kapitel II — PUSAT** (Rüde, VDH 12/101R00193, 2014–2015): 7 Karten inkl. C.A.C.I.B.
      Leipzig 2014 + 2× German Winner (2014, 2015) + Dortmund/Ludwigshafen Tagestitel.
    - **Kapitel III — BALKIZ** (Hündin, 2014–2016): 4 Karten — Ortenau-Jugend-Sieger, Kassel,
      Alpensieger, Europasieger-Ausstellung Dortmund 2016.
    - **Kapitel IV — AZAT** (Rüde, 2014): 2 Karten — Kassel V1 + Alpensieger.
    - **Kapitel V — SIVAS** (Rüde, VDH 14/101R00220, 2015–2016): 9 Karten — Bundessieger 2016,
      VDH-Sieger Leipzig, VDH-Jugendsieger, RLP-Jugendsieger, Herbst-Jugend/Sieger Dortmund,
      Europasieger 2016, Ludwigshafen, German Winner Show 2015.
    - **Kapitel VI — ZEYNA** (Hündin, VDH 17/101R00232, 2017–2018): 3 Karten — Welt-Sieger 2018,
      VDH-Frühjahrssieger 2018, World Dog Show Leipzig 2017 (VDH-Junior-Cert).
    - **Kapitel VII — LUNA von Sicimoğullari Kangal** (Hündin, VDH 21/101R00264, 2021–2023):
      5 Karten — German Winner + BOB Neuss 2022, Alpensieger 2023, Europasieger 2022,
      Frühjahrssieger 2022, Sieger Baden-Württemberg 2021.
    - **Kapitel VIII — ASYA** (Hündin, 2023): 1 Karte — Junior World Winner Geneva 2023.
    - **Kapitel IX — NEFES** (Hündin, VDH 24/101R00281, 2024–2026, aktuelle Champion): Hero-Studio-
      Portrait (Europasieger-Banner) + Siegerehrung-Foto + 7 Karten inkl. Europasieger-Rosette 2025,
      Deutscher Champion (VDH), Bundessieger 2025 (Crufts Qualification), German Winner 2024,
      Alpensieger 2024, BW-Sieger 2024, Karlsruhe Multi-Titel.
    Komponenten: `DogChapter` Type, `DogChapterSection` (Header + `DogIntroBar` mit
    VDH-Nr./Geschlecht/Periode/Top-Titel-Counter), `CertCard` (4:3-Aspect, Hover-ZoomIn-Icon,
    Badge-Pill in Gold, Metadaten-`<dl>`, optional Stern-Badge ⭐ "Titel" für `highlight: true`
    Sieger-Karten — derzeit 22 von 41). Lightbox: ESC schliesst, `body.overflow=hidden`,
    Click-outside und X-Button. Branding-Banner «Gesundheit von Anfang an» am Schluss vor den
    Mitgliedschafts-Flip-Cards. Deutsche Anführungszeichen in JS-Strings als `«…»` geschrieben
    (Parser-Sicherheit). Anchor-Scroll via `id="dog-{slug}"` + `scroll-mt-24`.
  - Impressum: Zuchtinformationen nennen nur Verbandszugehörigkeit (VDH/FCI) + den
    F.C.I.-Zwingerschutz Nr. 1102/2016 — keine personenbezogene Züchter-Nummer auf der Seite.
  - Hauptnavigation (`navItems` in `src/components/site-layout.tsx`): Über mich · Der Kangal ·
    Meine Hunde · Wurfplanung · Kangal-Test · **Auszeichnungen** · Kundenbereich · Kontakt.
- Assets imported via `@assets/...` alias (Vite), re-exported from `src/lib/assets.ts`.
  Real VDH+FCI logos (`@assets/IMG_6307_*`) are shown inside a white card.
- Every interactive element carries a `data-testid` for the e2e tests.
