# Cosmere Character Forge — Mistborn RPG Character Builder & Live Tabletop Sheet

A full-featured, beginner-friendly character builder and live tabletop play sheet for the **Cosmere RPG — Mistborn setting (Scadrial)**, built on **Next.js 16**, **React 19**, **TypeScript**, optional **Clerk Auth**, and optional **Neon Postgres (Drizzle ORM)** — ready for 1-click deployment on **Vercel**.

**Zero login required:** Every feature works out of the box with no account and no database configured. Adding Clerk + Neon seamlessly upgrades the app with cross-device cloud sync and short share links.

## Features

- **Zero-Knowledge Guided 9-Step Builder**: Plain-English teaching callouts, an interactive searchable Rules & Mistborn Glossary, 6 iconic quick-start archetypes (Era 1 & Era 2), and a **Know Your Character** final playbook explaining every number on your sheet.
- **Complete Cosmere RPG Mistborn Rules (Levels 1–20)**:
  - **Eras**: Era 1 (The Final Empire), Era 2 (Elendel Basin), and Open Scadrial.
  - **Ancestries**: Human, Kandra (with all 5 Blessings & live Natural/Disguise body-switching), and Koloss-Blooded.
  - **6 Heroic Paths & 18 Scadrial Specialties**: Agent, Envoy, Hunter, Leader, Scholar, and Warrior with branching talent trees.
  - **5 Metalborn Paths**: Misting, Mistborn, Feruchemist, Ferring, and Twinborn (including Compounding & Alloyed Resonance), plus official d20 genetic metal discovery tables.
  - **All 17 Scadrian Metals**: Full Allomancy (Nascent vs Full, Vials, Burn/Flare) and Feruchemy (Metalminds Store/Tap) tracking across all 4 Quadrants + Atium.
  - **Any-Level Creation + Post-Creation Level-Up**: Build directly at any level from 1 to 20 with official Tier 1–4 advancement budgets, and level up afterward via the guided Level-Up wizard.
- **Live Tabletop Play Sheet**:
  - Health, Temporary Health, Focus, Investiture, Deflect, Short/Long Rests, Conditions, Injuries, Goals, and Session Notes.
  - Fast Turn (2▶) / Slow Turn (3▶) & Reaction tracker + quick Combat Actions guide.
  - Built-in **Cosmere Dice & Plot Die Roller** (`d20`, stacking Advantage/Disadvantage, official 6-sided Plot Die with Complication `+2`/`+4`, Blank, and Opportunity `O`, Critical Hit/Graze damage calculation, and Agent `Opportunist` reroll).
- **Multi-Device & iPhone Duo Optimized**:
  - Phone Portrait bottom navigation bar (`safe-area-inset-bottom`), Desktop 3-Realm official sheet grid, and **Foldable / iPhone Duo Split-Pane Mode** (`@media (horizontal-viewport-segments: 2)` hinge detection + manual `Duo` header toggle).
- **Dual Theme**: Switch between **Luthadel Mists** (dark charcoal-slate & brass) and **Archivist's Copper** (warm book parchment light mode).
- **Printable 2-Page PDF Export**: Both direct vector `.pdf` download (`jsPDF`) and a print-optimized `@media print` 2-page character sheet (`/character/[id]/print`).
- **Shareable Read-Only Links**:
  - Instant zero-DB compressed links (`/share#c=...`) work everywhere with no setup.
  - Short persisted links (`/share/[slug]`) activate automatically when `DATABASE_URL` is configured.
  - Friends/GMs can view, roll dice, download PDF, or **Clone to My Roster**.
- **Multi-Setting Cosmere Architecture**: Extensible plugin registry in `src/rules/settings/` ready for Stormlight Archive (Roshar) and future Cosmere worlds.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — works immediately in **Guest Mode** with zero environment variables.

## Deploying to Vercel (Optional Clerk + Neon Cloud Sync)

1. Import this repository in Vercel (zero config needed — works immediately in Guest Mode!).
2. *(Optional)* Connect **Clerk** for optional user accounts:
   - Set `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` and `CLERK_SECRET_KEY` in Vercel Environment Variables.
3. *(Optional)* Connect **Neon Postgres** for cross-device cloud roster sync and short `/share/[slug]` links:
   - Set `DATABASE_URL` in Vercel Environment Variables (or connect via Vercel Marketplace → Neon).
   - Push the Drizzle schema once:
     ```bash
     DATABASE_URL="postgres://..." npm run db:push
     ```
