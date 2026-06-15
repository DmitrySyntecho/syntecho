# Syntecho SEO/UX Improvements — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to
> implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax.
> Note: this repo has no unit-test runner (scripts: dev/build/start/lint only).
> Verification is via `pnpm build`, `grep`, and route checks in `next dev`/curl.

**Goal:** Ship favicon, region persistence + switcher, `Syntecho > City > Service`
breadcrumbs, page-retirement 301s, internal-link cleanup, and apex→www 308 for
Syntecho.com on Netlify.

**Architecture:** A single `lib/locations.ts` is the source of truth for the 5
primary cities and the ~22 services that have combo pages. The header (client)
uses it for region-aware links and a region switcher; breadcrumbs use it for the
city/service trail. Page retirements + domain canonicalization are Netlify edge
redirects (`netlify.toml`); app route canonicalization stays in `next.config.mjs`.

**Tech Stack:** Next.js 16 (App Router), React 19, Tailwind v4, pnpm, Netlify
(@netlify/plugin-nextjs), Sanity. Branch: `seo-improvements`.

---

### Task 1: Locations data module

**Files:**
- Create: `lib/locations.ts`

- [ ] **Step 1: Create the module**

```ts
export interface City { slug: string; name: string; state: string }

export const CITIES: City[] = [
  { slug: 'nashville',       name: 'Nashville',       state: 'Tennessee' },
  { slug: 'orlando',         name: 'Orlando',         state: 'Florida' },
  { slug: 'tampa',           name: 'Tampa',           state: 'Florida' },
  { slug: 'raleigh',         name: 'Raleigh',         state: 'North Carolina' },
  { slug: 'west-palm-beach', name: 'West Palm Beach', state: 'Florida' },
]

// slug -> display name. Only services with valid /{service}/{city} combos
// for all 5 cities AFTER retirements.
export const REGION_SERVICES: Record<string, string> = {
  'web-development': 'Web Development',
  'mobile-app-development': 'Mobile App Development',
  'ai-software-development': 'AI Software Development',
  'erp-software-development': 'ERP Software Development',
  'it-consulting': 'IT Consulting',
  'it-outsourcing': 'IT Outsourcing',
  'it-security-services': 'IT Security Services',
  'cloud-migration': 'Cloud Migration',
  'data-analytics': 'Data Analytics',
  'data-analytics-consulting': 'Data Analytics Consulting',
  'software-consulting': 'Software Consulting',
  'enterprise-software-development': 'Enterprise Software Development',
  'healthcare-software-development': 'Healthcare Software Development',
  'fintech-software-development': 'Fintech Software Development',
  'logistics-software-development': 'Logistics Software Development',
  'ecommerce-software-development': 'Ecommerce Software Development',
  'real-estate-software-development': 'Real Estate Software Development',
  'edtech-software-development': 'EdTech Software Development',
  'telemedicine-software-development': 'Telemedicine Software Development',
  'travel-software-development': 'Travel Software Development',
  'netsuite-development': 'NetSuite Development',
  'odoo-development': 'Odoo Development',
}

export function findCity(pathname: string): City | null {
  const segs = pathname.split('/').filter(Boolean)
  for (const seg of segs) {
    const c = CITIES.find((x) => x.slug === seg)
    if (c) return c
  }
  return null
}

export function isRegionService(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(REGION_SERVICES, slug)
}

// First path segment if it is a known region service, else null.
export function findService(pathname: string): string | null {
  const first = pathname.split('/').filter(Boolean)[0]
  return first && isRegionService(first) ? first : null
}

export function cityServiceHref(serviceSlug: string, citySlug: string): string {
  return `/${serviceSlug}/${citySlug}`
}

// Rewrite a service link to carry the active city when a combo exists.
export function regionAwareHref(href: string, city: City | null): string {
  if (!city) return href
  const slug = href.replace(/^\//, '').replace(/\/$/, '')
  return isRegionService(slug) ? cityServiceHref(slug, city.slug) : href
}

// Where the region switcher should go when the user picks `city`,
// preserving the current page. `city = null` means "All locations".
export function switchCityHref(pathname: string, city: City | null): string {
  const service = findService(pathname)
  if (!city) {
    if (service) return `/${service}`
    return '/locations'
  }
  if (service) return cityServiceHref(service, city.slug)
  return `/${city.slug}`
}
```

- [ ] **Step 2: Typecheck**

Run: `pnpm exec tsc --noEmit lib/locations.ts 2>&1 | head` (or rely on `pnpm build`).
Expected: no type errors from this file.

- [ ] **Step 3: Commit**

```bash
git add lib/locations.ts && git commit -m "Add locations data module (cities, region services, helpers)"
```

---

### Task 2: Favicon assets

**Files:**
- Create: `public/icon.svg`, `public/icon-light-32x32.png`,
  `public/icon-dark-32x32.png`, `public/apple-icon.png`, `public/favicon.ico`

- [ ] **Step 1: Build a square SVG mark**
Extract the geometric mark paths (x≈4–46, y≈16–52) from
`public/images/syntecho-logo.svg` into a square `viewBox="0 0 64 64"` SVG,
translating so the mark is centered. Save as `public/icon.svg`.

- [ ] **Step 2: Rasterize PNGs + ICO**
Prefer a tool already resolvable via pnpm/npx. Try in order:
`pnpm dlx sharp-cli`, ImageMagick `magick`/`convert`, or `rsvg-convert`.
- `icon-light-32x32.png`, `icon-dark-32x32.png`: 32×32 from `icon.svg`
  (dark variant on a transparent/dark-friendly bg; light on transparent).
- `apple-icon.png`: 180×180, brand-dark solid background.
- `favicon.ico`: bundle 16/32/48.
If no rasterizer is available, install one via `pnpm dlx`. Verify each file is
non-empty and has correct dimensions (`file public/apple-icon.png`).

- [ ] **Step 3: Verify wiring**
`app/layout.tsx` L46–62 already references these exact paths — confirm names match.
Run `pnpm build` and confirm no missing-asset warnings.

- [ ] **Step 4: Commit**

```bash
git add public/icon.svg public/icon-*.png public/apple-icon.png public/favicon.ico
git commit -m "Add favicon/icon assets referenced by layout metadata"
```

---

### Task 3: Breadcrumbs component (`Syntecho > City > Service`)

**Files:**
- Create: `components/breadcrumbs.tsx`
- Modify: `components/city/city-service-hero.tsx` (L46–56)
- Modify: `components/city/city-hub-page.tsx` (add trail near hero top)

- [ ] **Step 1: Create the component** (visual + JSON-LD BreadcrumbList)

```tsx
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface Crumb { label: string; href?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: `https://www.syntecho.com${it.href}` } : {}),
    })),
  }
  return (
    <>
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
        {items.map((it, i) => (
          <span key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3 w-3" />}
            {it.href ? (
              <Link href={it.href} className="hover:text-primary transition-colors">{it.label}</Link>
            ) : (
              <span className="text-foreground/60" aria-current="page">{it.label}</span>
            )}
          </span>
        ))}
      </nav>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  )
}
```

- [ ] **Step 2: Use it in `city-service-hero.tsx`**
Replace the inline `<nav>` (L49–55) with:

```tsx
<Breadcrumbs
  items={[
    { label: 'Syntecho', href: '/' },
    { label: city, href: `/${citySlug}` },
    { label: service },
  ]}
/>
```
Add `import { Breadcrumbs } from '@/components/breadcrumbs'`. Remove the now-unused
`ChevronRight` import if nothing else uses it (grep first).

- [ ] **Step 3: Add trail to `city-hub-page.tsx`**
Near the top of the hero, render `Syntecho > City`:

```tsx
<Breadcrumbs items={[{ label: 'Syntecho', href: '/' }, { label: city }]} />
```

- [ ] **Step 4: Verify**
Run `pnpm build`; then in `next dev` open `/web-development/nashville` and
`/nashville`, confirm trail reads `Syntecho > Nashville > Web Development` and
`Syntecho > Nashville`, city link points to `/nashville`.

- [ ] **Step 5: Commit**

```bash
git add components/breadcrumbs.tsx components/city/city-service-hero.tsx components/city/city-hub-page.tsx
git commit -m "Add Syntecho > City > Service breadcrumbs with JSON-LD"
```

---

### Task 4: Region switcher + region-aware header links

**Files:**
- Create: `components/region-switcher.tsx`
- Modify: `components/site-header.tsx`

- [ ] **Step 1: Create the switcher** (client; uses existing dropdown primitives)

```tsx
'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MapPin, ChevronDown } from 'lucide-react'
import { CITIES, findCity, switchCityHref } from '@/lib/locations'

export function RegionSwitcher() {
  const pathname = usePathname() || '/'
  const active = findCity(pathname)
  return (
    <div className="relative group">
      <button className="inline-flex items-center gap-1.5 text-sm text-foreground/80 hover:text-primary">
        <MapPin className="h-4 w-4" />
        {active ? active.name : 'All locations'}
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      <div className="absolute right-0 mt-2 hidden min-w-48 rounded-xl border border-border/50 bg-card/95 p-1.5 backdrop-blur-sm group-hover:block">
        {CITIES.map((c) => (
          <Link key={c.slug} href={switchCityHref(pathname, c)}
            className="block rounded-lg px-3 py-2 text-sm hover:bg-primary/10">
            {c.name}, {c.state}
          </Link>
        ))}
        <Link href={switchCityHref(pathname, null)}
          className="mt-1 block rounded-lg border-t border-border/40 px-3 py-2 text-sm text-muted-foreground hover:bg-primary/10">
          All locations
        </Link>
      </div>
    </div>
  )
}
```
(Match the existing header's dropdown interaction pattern — if it uses click state
instead of `group-hover`, mirror that. Read `site-header.tsx` first.)

- [ ] **Step 2: Make service nav links region-aware**
In `site-header.tsx`, import `usePathname`, `findCity`, `regionAwareHref`. Compute
`const city = findCity(usePathname() || '/')`. Wrap each service `href` used in
the Services mega-menu with `regionAwareHref(href, city)`. Do NOT wrap Solutions/
Industries/Company/Resources links (no combos).

- [ ] **Step 3: Mount the switcher** in the header's right-hand area (desktop) and
in the mobile menu. Place it near the theme toggle / CTA.

- [ ] **Step 4: Verify**
`pnpm build`; in `next dev`: on `/nashville`, the Services menu "Web Development"
link → `/web-development/nashville`; "IT Services" (no combo) stays `/it-services`.
On `/web-development/tampa`, switcher → Orlando yields `/web-development/orlando`;
"All locations" yields `/web-development`.

- [ ] **Step 5: Commit**

```bash
git add components/region-switcher.tsx components/site-header.tsx
git commit -m "Add region switcher and region-aware service links in header"
```

---

### Task 5: Align city-hub service list + remove self-redirect card

**Files:**
- Modify: `components/city/city-hub-page.tsx` (service array L16–96)

- [ ] **Step 1: Remove the `custom-software-development` entry**
It links to `/custom-software-development/{city}` which will 301 → `/{city}`
(self). Delete that service object from the array.

- [ ] **Step 2: Ensure remaining slugs are in `REGION_SERVICES`**
Cross-check each `slug` in the hub array against `REGION_SERVICES`. Any slug not
present (e.g. none expected after removing custom-software-development) → remove or
correct. All remaining (web-development, ai-software-development, mobile-app-
development, it-consulting, software-consulting, erp-software-development,
odoo-development, healthcare-software-development, fintech-software-development,
it-outsourcing, cloud-migration) are valid.

- [ ] **Step 3: Verify + commit**

```bash
pnpm build
git add components/city/city-hub-page.tsx
git commit -m "Drop custom-software-development card from city hub (self-redirect)"
```

---

### Task 6: Netlify retirement 301s + apex→www 308

**Files:**
- Modify: `netlify.toml`

- [ ] **Step 1: Append redirect rules** (combo rules BEFORE section rules;
`force = true` everywhere because the page folders still exist)

```toml
# ---- apex -> www (permanent, method-preserving) ----
[[redirects]]
  from = "https://syntecho.com/*"
  to = "https://www.syntecho.com/:splat"
  status = 308
  force = true

# ---- retired service combos: /{service}/:city -> /:city ----
# (placeholder :city is safe: these folders contain only the 5 city subdirs)
[[redirects]]
  from = "/custom-software-development/:city"
  to = "/:city"
  status = 301
  force = true
# repeat the same block for each retired service that has city combos:
#   software-product-development, dedicated-development-team, staff-augmentation,
#   nearshore-ai-development, iot-software-development, hr-management-software,
#   inventory-management-software, saas-brand-identity

# ---- retired service roots -> / ----
[[redirects]]
  from = "/custom-software-development"
  to = "/"
  status = 301
  force = true
# repeat for the 8 retired service roots above

# ---- secondary sections + city -> section root ----
[[redirects]]
  from = "/about/:city"
  to = "/about"
  status = 301
  force = true
# repeat for /contact, /work, /careers, /resources
```
Write out every concrete block (no `# repeat` left in the file). 8 retired
services × 2 (root + combo) + custom-software-development × 2 + 5 sections = 23
redirect blocks + the www block.

- [ ] **Step 2: Remove now-duplicated rules from `next.config.mjs`**
Delete the 5 lines `/custom-software-development/{west-palm-beach,orlando,tampa,
raleigh,nashville}` (current L130–134) — these move to netlify.toml as 301.
Keep all other next.config redirects.

- [ ] **Step 3: Validate**
If `netlify` CLI is available: `pnpm dlx netlify-cli redirects` lint, or run
`pnpm dlx netlify-cli dev` and curl `/staff-augmentation/orlando` (expect 301 →
`/orlando`), `/about/tampa` (→ `/about`), `/custom-software-development` (→ `/`).
Otherwise verify TOML parses (`pnpm dlx @iarna/toml ...` or visual) and that
`pnpm build` still succeeds (next.config edits valid).

- [ ] **Step 4: Commit**

```bash
git add netlify.toml next.config.mjs
git commit -m "Add page-retirement 301s and apex->www 308 (Netlify edge redirects)"
```

---

### Task 7: Remove internal links to retired URLs

**Files:**
- Modify: `components/site-header.tsx`
- Modify: `app/sitemap.ts`
- Modify: `app/sitemap-page/page.tsx`

- [ ] **Step 1: Header** — remove `/iot-software-development` (Industries menu) and
`/custom-software-development` (Services menu) entries from their arrays.

- [ ] **Step 2: XML sitemap (`app/sitemap.ts`)** — delete entries for:
`/custom-software-development` and its 5 city combos; each of the 8 retired
services and their city combos; `/about|/contact|/work|/careers|/resources` city
combos. Grep to confirm none remain: `grep -nE "custom-software-development|staff-augmentation|software-product-development|dedicated-development-team|nearshore-ai-development|iot-software-development|hr-management-software|inventory-management-software|saas-brand-identity" app/sitemap.ts`.

- [ ] **Step 3: HTML sitemap (`app/sitemap-page/page.tsx`)** — remove the same
retired URLs from the section link arrays. Keep hierarchy/sections intact.

- [ ] **Step 4: Verify no internal link points to a retired URL**

```bash
grep -rnE "/(custom-software-development|software-product-development|dedicated-development-team|staff-augmentation|nearshore-ai-development|iot-software-development|hr-management-software|inventory-management-software|saas-brand-identity)\b" app components | grep -vE "redirects|locations.ts|\.md"
```
Expected: only the page folders' own files (which stay), not nav/sitemap/hub links.

- [ ] **Step 5: Commit**

```bash
git add components/site-header.tsx app/sitemap.ts app/sitemap-page/page.tsx
git commit -m "Remove internal links to retired URLs (header, sitemaps)"
```

---

### Task 8: Full build + route verification

- [ ] **Step 1: Production build**
Run: `NEXT_PUBLIC_SANITY_PROJECT_ID="zn1s47rz" pnpm build`
Expected: "Compiled successfully", static generation completes, no errors.

- [ ] **Step 2: Dev route checks** (`next dev`, port auto)
- `/web-development/nashville` → 200, breadcrumb `Syntecho > Nashville > Web Development`.
- `/nashville` → 200, breadcrumb `Syntecho > Nashville`, switcher present.
- Region switch Tampa→Orlando keeps service; "All locations" strips city.
- `/locations/dallas` → 200 (loop already fixed).

- [ ] **Step 3: Final commit / status**

```bash
git status && git log --oneline -10
```
