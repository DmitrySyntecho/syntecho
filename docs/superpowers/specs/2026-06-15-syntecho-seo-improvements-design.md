# Syntecho.com — SEO/UX Internal Improvements — Design

Date: 2026-06-15
Status: Approved (pending spec review)

## Context

Syntecho.com is a Next.js 16 (App Router) marketing site deploying to Netlify.
Pages are static folder-based routes. There are two city systems:

- **Primary cities** (full service+city combos exist): `nashville`, `orlando`,
  `tampa`, `raleigh`, `west-palm-beach`. Each has a `/{city}` hub plus
  `/{service}/{city}` combo pages.
- **Location cities** (single page only): `dallas`, `houston`, `chicago`,
  `new-york`, `los-angeles` → only `/locations/{city}`.

This work implements a batch of SEO/UX improvements requested by SEO specialists,
verified against the actual codebase. Decisions taken with the user:

1. Region switcher / breadcrumbs operate on the **5 primary cities only**.
2. Page retirements done via **literal 301 redirects** (folders kept in repo).
3. Delivered as **one plan**, best-practice and exact.

## Decisions on redirect architecture

Two redirect homes with a crisp rule:

- **`netlify.toml`** — all production SEO host redirects with exact status codes.
  - Page retirements → **301**, `force = true` (folders remain, so the redirect
    must override the still-present static page on Netlify's edge).
  - apex → www → **308**, `force = true`.
  - Processed at Netlify's edge before the Next handler — zero runtime cost.
- **`next.config.mjs`** — app-level route canonicalization that must also work in
  `next dev` (location-loop fix, `/services/*` and `/industries/*` canonical
  redirects, trailing-slash service redirects). Left as-is. The duplicate
  `/custom-software-development/{city}` lines (current next.config L130–134) move
  to `netlify.toml` as 301 to avoid a 308/301 split on the same URLs.

Rationale for 301 (not Next's 308): the SEO spec explicitly requested 301, and
`redirects()` in next.config can only emit 307/308. Netlify redirects give a
literal 301 natively.

## Single source of truth for locations

New module `lib/locations.ts`:

```ts
export const CITIES = [
  { slug: 'nashville',       name: 'Nashville',       state: 'Tennessee' },
  { slug: 'orlando',         name: 'Orlando',         state: 'Florida' },
  { slug: 'tampa',           name: 'Tampa',           state: 'Florida' },
  { slug: 'raleigh',         name: 'Raleigh',         state: 'North Carolina' },
  { slug: 'west-palm-beach', name: 'West Palm Beach', state: 'Florida' },
] as const

// Services that have valid /{service}/{city} combos for the 5 cities,
// AFTER retirements (excludes the 8 deleted services, custom-software-development,
// and the about/contact/work/careers/resources sections).
export const REGION_SERVICES: Record<string, string> // slug -> display name

export function findCity(pathname): City | null      // detect current city
export function parsePath(pathname): { service?: string; city?: City | null }
export function cityServiceHref(serviceSlug, citySlug): string
export function isRegionService(serviceSlug): boolean
```

`REGION_SERVICES` (~22): ai-software-development, cloud-migration, data-analytics,
data-analytics-consulting, ecommerce-software-development, edtech-software-development,
enterprise-software-development, erp-software-development, fintech-software-development,
healthcare-software-development, it-consulting, it-outsourcing, it-security-services,
logistics-software-development, mobile-app-development, netsuite-development,
odoo-development, real-estate-software-development, software-consulting,
telemedicine-software-development, travel-software-development, web-development.

This module backs the region switcher, region-aware nav links, and breadcrumbs.

## Work items

### 1. Favicon
The site references `/icon.svg`, `/icon-light-32x32.png`, `/icon-dark-32x32.png`,
`/apple-icon.png` in `app/layout.tsx` (L46–62) but none exist. Generate them from
the geometric mark of `public/images/syntecho-logo.svg` (brand colors
`#D28AFF / #7122A3 / #0CD8D8`):
- `public/icon.svg` — square mark, transparent bg.
- `public/icon-light-32x32.png`, `public/icon-dark-32x32.png` — 32×32.
- `public/apple-icon.png` — 180×180, solid bg for iOS.
- `public/favicon.ico` — multi-size (16/32/48) for legacy.
No layout change needed; paths already declared. Verify rendering after build.

### 2. Region logic
- **Persistence:** `site-header.tsx` (client) reads current city via `findCity`.
  Service links whose slug is in `REGION_SERVICES` render as `/{service}/{city}`
  when a city is active; others stay `/{service}`. City hub already does this
  (`city-hub-page.tsx` L211) — align its service list with `REGION_SERVICES`.
- **Region switcher:** dropdown in the header (desktop + mobile), 5 cities +
  "All locations" (clears city). On change, keep the current page, swap the city:
  - `/{service}/{city}` → `/{service}/{newCity}`
  - `/{city}` hub → `/{newCity}`
  - `/{service}` (no city) → `/{service}/{newCity}` if combo exists, else `/{newCity}`
  - "All locations" → strip city (`/{service}/{city}` → `/{service}`, `/{city}` → `/locations`)

### 3. Breadcrumbs — `Syntecho > City > Service`
New reusable `components/breadcrumbs.tsx` rendering visual trail + JSON-LD
`BreadcrumbList`. Applied as:
- `/{service}/{city}` combo: `Syntecho(/) > City(/{city}) > Service(text)` —
  replaces the current `Home > Service > City` in `city-service-hero.tsx` L49–55.
- `/{city}` hub: `Syntecho(/) > City(text)`.
- `/{service}` page: `Syntecho(/) > Service(text)`.

### 4. Page retirements (netlify.toml, 301, force)
Cities placeholder `:city` is safe — those folders contain only the 5 city subdirs.
- Secondary sections: `/about/:city`→`/about`, and same for `/contact`, `/work`,
  `/careers`, `/resources` (5 rules).
- `/custom-software-development`→`/`; `/custom-software-development/:city`→`/:city`.
- 8 retired services → `/`, and `/{service}/:city`→`/:city` each:
  software-product-development, dedicated-development-team, staff-augmentation,
  nearshore-ai-development, iot-software-development, hr-management-software,
  inventory-management-software, saas-brand-identity.
All `status = 301`, `force = true`. Combo rules placed before section rules.

### 5. Internal link cleanup (no links pointing at redirects)
- `site-header.tsx`: remove `/iot-software-development` (industries) and
  `/custom-software-development` (services) links — both now redirect.
- `city-hub-page.tsx`: remove the `custom-software-development` service card
  (it would self-redirect `/custom-software-development/{city}` → `/{city}`).
- `app/sitemap.ts` (XML): drop retired URLs (8 services + combos, custom-software-
  development + combos, about/contact/work/careers/resources city combos).
- `app/sitemap-page/page.tsx` (HTML): drop the same retired URLs.

### 6. HTML sitemap
Hierarchy already sectioned and logical. After cleanup ~80 links < 150, so
**single page** — the multi-page (>150) requirement is not triggered. Keep
one page; just ensure only indexable, non-redirected URLs are listed.

### 7. apex → www (308)
`netlify.toml`:
```toml
[[redirects]]
  from = "https://syntecho.com/*"
  to = "https://www.syntecho.com/:splat"
  status = 308
  force = true
```

## Verification
- `pnpm build` passes (399→fewer static pages; build green).
- `next dev`: breadcrumbs render `Syntecho > City > Service`; header region
  switcher swaps city keeping page; service links carry city.
- `netlify.toml` redirect syntax validated (optionally `netlify dev`): retired
  URLs 301 to targets; apex 308 to www.
- No internal link points to a retired URL (grep header/footer/hub/sitemaps).

## Out of scope
- Creating new combo pages for dallas/cleveland/etc. (would be new content).
- Converting static folders to dynamic routes.
- Generating sitemaps from the filesystem (kept hardcoded, cleaned).
