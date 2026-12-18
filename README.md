# Akabenzi BBQ Webapp

Next.js 16 restaurant website for **Akabenzi BBQ** — a 24-hour restaurant, bar, and club on Ngong–Kiserian Road, Stage 46 — built on top of the SaaS-Boilerplate starter (Clerk, Drizzle/PGLite, next-intl, Tailwind CSS 4, Shadcn UI).

## What's inside

- **Homepage** (`/`, `/en`, `/fr`): ported from `akabenzi-kitchen.zip`, rendered by `src/features/akabenzi/AkabenziBBQ.tsx` with its stylesheet in `src/features/akabenzi/restaurant.css`.
  - Full-bleed hero video (`public/assets/akabenzi-bbq.mp4`) with poster/fallback image, "Open 24 hours" messaging, and restaurant/bar/club positioning
  - Service strip: happy-hour food, fireplace, great cocktails
  - Menu tabs (Pork / Goat / Chicken / Beef) that swap the featured copy, image, and item list without reload
  - Restaurant / Bar / Club venue cards
  - Family section: garden and kids' play area
  - Visit section: Ngong–Kiserian Road, Stage 46, open 24 hours, Google Maps directions, and an "Ask about a table" button that reveals a table-enquiry form with confirmation message + toast
  - Mobile navigation, skip link, reduced-motion support
- **Branding**: title/description/theme color, app name (`Akabenzi BBQ`), favicon (`public/assets/brand-mark.png`) in `src/utils/AppConfig.ts`, `src/app/[locale]/layout.tsx`, and `src/locales/en.json`.
- **Media** (`public/assets/`): `akabenzi-bbq.mp4`, `akabenzi-bbq-platter.jpg`, `akabenzi-bbq-interior.jpg`, `brand-mark.png`. The source archive's missing `manus-storage/.../image-*.webp` references are mapped to the supplied platter photo.
- **Inherited boilerplate routes**: `/sign-in`, `/sign-up`, `/dashboard`, `/onboarding/organization-selection`, plus Drizzle schema (`src/models/Schema.ts`, `migrations/`) and next-intl setup (`en`/`fr`). These still use the starter's sample configuration and need real Clerk keys / a database to work.

## Getting started

Requirements: Node.js 24+.

```bash
npm install
npm run dev:next   # homepage on http://localhost:3000 (no DB needed for /)
# or
npm run dev        # full boilerplate dev: PGLite DB server + migrations + Next.js + Spotlight
```

Production:

```bash
npm run build:next
npm run start
```

Checks:

```bash
npm run check:types
npm run lint
```

## Notes

- `.env` / `.env.production` come from the boilerplate. `CLERK_SECRET_KEY=your_clerk_secret_key` and the sample `pk_test_...` publishable key are placeholders; replace them with a real Clerk instance before using auth/dashboard features.
- The static site is informational only: it does not process payments, guarantee real-time reservations, or claim live menu availability.
- Custom restaurant class names are exempted from the Tailwind class linter for `src/features/akabenzi/**/*.tsx` in `eslint.config.mjs`.
- Source archives remain in `../_extracted/` (`akabenzi-kitchen-v2` from `akabenzi-kitchen.zip`, plus the older `akabenzi-kitchen` and `saas/SaaS-Boilerplate-main`).
