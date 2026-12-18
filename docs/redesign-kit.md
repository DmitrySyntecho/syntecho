# Converting a page to the redesign kit

Reference page already converted: `app/(site)/web-development/page.tsx`. Look at it first.
Reference section components: `components/city/city-hub-*.tsx`.

## Rules (non-negotiable)

1. **Keep every word of copy, every link, every metadata export, JSON-LD and form logic.** Only markup and styling change. Do not delete sections; rebuild them. This includes capitalization (Title Case stays Title Case), commas and button labels: the live text is the SEO baseline. Verify with `scripts/qa/copy-diff.mjs` (live vs local build).
2. **No old styling** in converted markup: no `font-bold`/`font-semibold` on headings, no `uppercase tracking-*`, no `bg-gradient-*`, no `gradient-text*`, no `text-muted-foreground`/`border-border` tokens, no `FadeIn`, no lucide icons in coloured tiles, no emoji, no `animate-pulse`, no glow shadows.
3. Every section is a full-width band with a tone: `white` / `paper` (light) or `dark` (ink). Light bands dominate; at most one dark band between hero and the closing CTA. The hero is always dark (`PageHero`/`HeroWithAnimation`), the page ends with `CtaBand` (dark) when it has a closing call to action.
4. Headings: sentence case is fine to leave as written (do not rewrite copy). The global HeadingGuard keeps h1–h3 within 3 lines; do not add your own font-size hacks.
5. Icons: never lucide in content cards. `FeatureGrid` picks our flat icons automatically from the card title. To force one, pass `icon: '<name>'` (names = files in `public/icons/home/`). Small inline UI glyphs (arrows, check, chevron, phone, map-pin) may stay lucide.
6. Pictures: `public/images/scenes/<name>.webp` (71 scenes; list with `ls public/images/scenes`). Use `Split scene="…"` for a text + picture band. Do not hotlink Unsplash.
7. Do not edit shared files: `app/globals.css`, `components/redesign/**`, `lib/scenes.ts`, `lib/icon-for.ts`, `components/site-header.tsx`, `components/site-footer.tsx`. If you need something the kit lacks, build it locally in the page with the `rd-` classes below and mention it in your report.
8. Server components stay server components. Only add `'use client'` if the file already needs state.

## Imports

```tsx
import { PageHero } from '@/components/redesign/kit/page-hero'            // client; dark hero with scene
import { Section, FeatureGrid, Split, CheckList, Steps, Stats, CtaBand, CtaLink, Prose, IconTile } from '@/components/redesign/kit/blocks'
import { FaqList } from '@/components/redesign/kit/faq'                    // client accordion (+ FAQ JSON-LD)
import { SectionHead } from '@/components/redesign/kit/section-head'
import { Reveal } from '@/components/redesign/motion'                     // client; slide-in on scroll
```

Pages that already use `HeroWithAnimation`, `CityServiceHero`, `ITCompanyHero`, `CityHub*`, `RelatedServices`, `AreasWeServe`, `ServiceFAQ` keep using them — those are already rebuilt.

## Blocks

| Block | Use for |
|---|---|
| `<PageHero title description kicker crumbs bullets cta={{label, href \| onClick}} secondary microcopy scene asideBelow />` | Page hero when the page has hand-written hero markup. Scene defaults from the URL. |
| `<Section tone kicker title lead aside>…</Section>` | Any band with a heading. `kicker` = the small mono label (old "eyebrow"/badge text). |
| `<FeatureGrid items={[{title, description, href?, icon?}]} cols={2\|3\|4} dark? />` | Card grids (services, benefits, features, industries). |
| `<CheckList items={[…]} cols={1\|2} dark? />` | Bullet / "why choose us" lists. |
| `<Split tone kicker title scene flip>children</Split>` | Text block next to a picture. Children = paragraphs or a CheckList. |
| `<Steps items={[{title, description}]} dark? />` | Process steps (numbers are generated). |
| `<Stats items={[{value, label}]} dark? />` | Big number rows. |
| `<CtaBand title text action={<CtaLink href="/contact">…</CtaLink>} secondary={{label, href}} scene? />` | Closing call to action (dark). For a modal CTA pass a client `<button className="rd-btn rd-btn-primary">`. |
| `<FaqList items={[{q, a}]} />` | FAQ accordion. Wrap in a `Section` or the two-column layout from `components/city/city-hub-faq.tsx`. |
| `<Prose aside?>…</Prose>` | Long text: terms, privacy, articles. Plain `h2/h3/p/ul/a` inside get styled. |

## Classes (inside any `.rd` band)

- Layout: `rd-container`, tones `rd-white` `rd-paper` `rd-dark`.
- Type: `rd-h1` `rd-h2` `rd-h3` `rd-lead` `rd-body`; kicker: `<span className="rd-kicker"><span className="rd-shard" aria-hidden="true" />Label</span>`.
- Colours (CSS vars): text `var(--rd-text)` / `--rd-text-2` / `--rd-text-3`; on dark `--rd-on-dark` / `-2` / `-3`; lines `--rd-line` / `--rd-line-dark`; accent `--rd-accent` (#7C3AED), `--rd-accent-soft` on dark; cyan `--rd-signal` only for checks.
- Buttons: `rd-btn rd-btn-primary` (violet), `rd-btn-outline` (light), `rd-btn-ghost` (on dark), `rd-btn-ink`; add `rd-btn-sm` for small.
- Cards: `rd-card rd-card-light` / `rd-card rd-card-dark` (pointer light + hover lift). Radius 16–24px.
- Forms: `<label className="rd-field"><span>Name <em>*</em></span><input …/></label>`.

## Done means

- `npx tsc --noEmit -p .` shows no errors in the files you touched.
- `node scripts/shoot.mjs http://localhost:3211/<path> scripts/.cache/<dir> --scrolls=0,900,1800 --width=1440` and `--width=390` → "no horizontal overflow", "all headings ≤ 3 lines", "no console errors"; look at the PNGs.
- No old patterns left: `grep -nE "font-bold|uppercase tracking|bg-gradient|gradient-text|text-muted-foreground|border-border|FadeIn" <file>` is empty (except inside data strings).
