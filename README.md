# Cosmere Character Forge — Mistborn & Stormlight RPG Character Builder & Live Tabletop Sheet

A full-featured, beginner-friendly character builder and live tabletop play sheet for the **Cosmere RPG**, with complete support for both **The Stormlight Archive (Roshar)** and **Mistborn (Scadrial)**. Built on **Next.js 16**, **React 19**, **TypeScript**, optional **Clerk Auth**, and optional **Neon Postgres (Drizzle ORM)** — ready for 1-click deployment on **Vercel**.

**Zero login required:** Every feature works out of the box with no account and no database configured. Adding Clerk + Neon seamlessly upgrades the app with cross-device cloud sync and short share links.

## Features

- **Zero-Knowledge Guided 9-Step Builder**: Plain-English teaching callouts, an interactive searchable Cosmere Rules Glossary (covering both Scadrial & Roshar), **12 iconic quick-start archetypes** (6 Stormlight + 6 Mistborn), and a **Know Your Character** final playbook explaining every number on your sheet.
- **Complete Stormlight Archive (Roshar) Rules (Levels 1–20)**:
  - **Campaign Eras**: War of Reckoning (Shattered Plains), The True Desolation (Urithiru), and Open Roshar.
  - **Ancestries**: Human and **Singer** (complete 7-talent Ancestry Tree + all **12 official Singer Forms** with live attribute bonuses, non-stacking carapace Deflect, and Stormform lightning attacks).
  - **All 13 Rosharan Cultures**: Alethi, Azish, Herdazian, Listener/Singer, Kharbranthian, Thaylen, Veden, Unkalaki (Horneater), Reshi, Shin, Iriali, Natan, and Wayfarer.
  - **6 Roshar Heroic Paths & 18 Specialties**: Agent, Envoy, Hunter, Leader, Scholar, and Warrior with branching Stormlight talent trees.
  - **All 10 Knights Radiant Orders & Ideals 1–5**: Windrunner, Skybreaker, Dustbringer, Edgedancer, Truthwatcher (including Enlightened Sja-anat support), Lightweaver, Elsecaller, Willshaper, Stoneward, and GM-approved Bondsmith.
  - **All 10 Surges**: Adhesion, Gravitation, Division, Abrasion, Progression, Illumination, Transformation, Transportation, Cohesion, and Tension — mapped to their official Physical, Cognitive, and Spiritual governing attributes with 40 Surge talents.
  - **Stormlight Gear & Starting Kits**: All 6 official starting kits (Academic, Artisan, Courtier, Military, Prisoner with 2/3 First Ideal progress, and Underworld), Marks/Chips currency, Infused Spheres, Living & Deadeye Shardblades/Shardplate, and Fabrials.
- **Complete Mistborn (Scadrial) Rules (Levels 1–20)**:
  - **Campaign Eras**: Era 1 (The Final Empire), Era 2 (Elendel Basin), and Open Scadrial.
  - **Ancestries**: Human, Kandra (with all 5 Blessings & live Natural/Disguise body-switching), and Koloss-Blooded.
  - **6 Heroic Paths & 18 Scadrial Specialties**: Agent, Envoy, Hunter, Leader, Scholar, and Warrior.
  - **5 Metalborn Paths**: Misting, Mistborn, Feruchemist, Ferring, and Twinborn (Compounding & Alloyed Resonance) + official d20 genetic metal discovery tables.
  - **All 17 Scadrian Metals**: Full Allomancy (Nascent vs Full, Vials, Burn/Flare) and Feruchemy (Metalminds Store/Tap) across all 4 Quadrants + Atium.
- **Any-Level Creation + Post-Creation Level-Up**: Build directly at any level from 1 to 20 with official Tier 1–4 advancement budgets, and level up afterward via the guided Level-Up wizard (supporting both Radiant Ideals/Surges and Metalborn progression).
- **Live Tabletop Play Sheet**:
  - Health, Temporary Health, Focus, Investiture, Deflect, Short/Long Rests, Conditions, Injuries, Goals, and Session Notes.
  - Dedicated live powers consoles: **Stormlight Powers Console** (Breathe Stormlight, Regenerate, 1-click Surge rolls, Singer Form switching, Living/Deadeye Shardblade & Shardplate, Fabrial charges) and **Metallic Arts Console** (Allomantic Burning/Flaring, Feruchemical Metalminds, Kandra Disguises).
  - Fast Turn (2▶) / Slow Turn (3▶) & Reaction tracker + quick Combat Actions guide.
  - Built-in **Cosmere Dice & Plot Die Roller** (`d20`, stacking Advantage/Disadvantage, official 6-sided Plot Die with Complication `+2`/`+4`, Blank, and Opportunity `O`, Critical Hit/Graze damage calculation, and Agent `Opportunist` reroll).
- **Responsive Multi-Device Design**:
  - Cleanly adapts across desktop, tablet, mobile portrait (thumb-friendly bottom navigation with `safe-area-inset-bottom`), and native multi-segment displays (`@media (horizontal-viewport-segments: 2)`).
- **Dual Theme**: Switch between **Luthadel Mists** (dark charcoal-slate & brass) and **Archivist's Copper** (warm book parchment light mode).
- **Printable 2-Page PDF Export**: Direct vector `.pdf` download (`jsPDF`) and a print-optimized `@media print` 2-page character sheet (`/character/[id]/print`) for both Stormlight and Mistborn characters.
- **Shareable Read-Only Links**:
  - Instant zero-DB compressed links (`/share#c=...`) work everywhere with no setup.
  - Short persisted links (`/share/[slug]`) activate automatically when `DATABASE_URL` is configured.
  - Friends/GMs can view, roll dice, download PDF, or **Clone to My Roster**.
- **Multi-Setting Cosmere Architecture**: Extensible plugin registry in `src/rules/settings/` ready for future Cosmere worlds.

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
