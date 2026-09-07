/**
 * Build every downloadable brand asset the style guide links to.
 *
 * Everything is derived from what already ships in the repo — the logo SVG, the
 * globals.css tokens, the Geist family loaded by next/font, and the background
 * plates in public/brand/banners/plates. Re-running this after a logo or token
 * change refreshes the whole kit.
 *
 * Outputs (all under public/brand/, plus the app icon conventions):
 *   logo/        SVG + PNG lockups and marks, brand / white / ink
 *   favicon/     icon.svg, favicon.ico, 16/32/48/180/192/512 PNG
 *   banners/     4 finished ad banners (1:1, 4:5, 9:16, 16:9)
 *   social/      one campaign recomposed for 1080², 1080×1350, 1080×1920, 1200×628
 *   syntecho-brand-kit.zip
 *   app/icon.svg, app/apple-icon.png, app/favicon.ico
 *
 * Run: node scripts/generate-brand-assets.mjs
 */

import fs from 'node:fs'
import fsp from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { loadAllFonts } from './brand/typeset.mjs'
import { bannerSvg } from './brand/banner.mjs'
import { createZip } from './brand/zip.mjs'
import {
  fullLogoSvg,
  markSvg,
  iconTileSvg,
  LOGO_ASPECT,
  MARK_BOX,
  LOGO_VIEWBOX,
} from './brand/marks.mjs'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const BRAND = path.join(ROOT, 'public/brand')
const PLATES = path.join(BRAND, 'banners/plates')

const written = []

function out(file, buf) {
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, buf)
  written.push(path.relative(ROOT, file).replace(/\\/g, '/'))
}

const svgBuf = (s) => Buffer.from(s, 'utf8')

/* ══ 1. Logo system ═══════════════════════════════════════════════════════ */

async function buildLogos() {
  const dir = path.join(BRAND, 'logo')

  const variants = [
    { slug: 'syntecho-logo', tone: 'brand', label: 'Primary lockup' },
    { slug: 'syntecho-logo-white', tone: 'white', label: 'White / knockout' },
    { slug: 'syntecho-logo-ink', tone: 'ink', label: 'Ink monochrome' },
  ]
  const markVariants = [
    { slug: 'syntecho-mark', tone: 'brand' },
    { slug: 'syntecho-mark-white', tone: 'white' },
    { slug: 'syntecho-mark-ink', tone: 'ink' },
  ]

  const PNG_WIDTHS = [128, 256, 512, 1024, 2048]

  for (const v of variants) {
    const svg = fullLogoSvg(v.tone)
    out(path.join(dir, `${v.slug}.svg`), svgBuf(svg))
    for (const w of PNG_WIDTHS) {
      const png = await sharp(svgBuf(svg), { density: 900 })
        .resize({ width: w, height: Math.round(w / LOGO_ASPECT), fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toBuffer()
      out(path.join(dir, 'png', `${v.slug}-${w}.png`), png)
    }
  }

  for (const v of markVariants) {
    const svg = markSvg(v.tone, { size: 512, pad: 0.06 })
    out(path.join(dir, `${v.slug}.svg`), svgBuf(svg))
    for (const w of PNG_WIDTHS) {
      const png = await sharp(svgBuf(svg), { density: 900 })
        .resize({ width: w, height: w, fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png({ compressionLevel: 9 })
        .toBuffer()
      out(path.join(dir, 'png', `${v.slug}-${w}.png`), png)
    }
  }

  // Clear-space + minimum-size reference, drawn from the measured mark box.
  out(
    path.join(dir, 'CLEARSPACE.txt'),
    Buffer.from(
      [
        'Syntecho logo — construction notes (generated)',
        '',
        `Lockup artboard      ${LOGO_VIEWBOX.width} × ${LOGO_VIEWBOX.height}`,
        `Mark bounding box    ${MARK_BOX.width.toFixed(2)} × ${MARK_BOX.height.toFixed(2)} at (${MARK_BOX.x.toFixed(2)}, ${MARK_BOX.y.toFixed(2)})`,
        `Lockup aspect ratio  ${LOGO_ASPECT.toFixed(4)} : 1`,
        '',
        'Clear space: keep a margin equal to the height of the mark (x) on all',
        'four sides of the lockup. Nothing — type, image edge, button, another',
        'logo — enters that margin.',
        '',
        'Minimum size:',
        '  Lockup, screen   120 px wide  (the header renders it at 40 px tall)',
        '  Lockup, print     30 mm wide',
        '  Mark only, screen 24 px       (below this use the ink tile version)',
        '',
      ].join('\n'),
      'utf8'
    )
  )
}

/* ══ 2. Favicon set ══════════════════════════════════════════════════════ */

async function buildFavicons() {
  const dir = path.join(BRAND, 'favicon')

  // One tile definition, cut to every size the platforms ask for.
  const tile180 = iconTileSvg({ size: 180 })
  const tile512 = iconTileSvg({ size: 512 })
  // Small sizes get less corner rounding and tighter padding so the mark stays
  // legible at 16 px.
  const tileSmall = iconTileSvg({ size: 64, radiusRatio: 0.16, pad: 0.1 })

  out(path.join(dir, 'icon.svg'), svgBuf(tile180))
  out(path.join(ROOT, 'app/icon.svg'), svgBuf(tile180))
  out(path.join(ROOT, 'public/icon.svg'), svgBuf(tile180))

  const png = async (svg, size) =>
    sharp(svgBuf(svg), { density: 1200 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer()

  const small = {}
  for (const size of [16, 32, 48]) {
    small[size] = await png(tileSmall, size)
    out(path.join(dir, `favicon-${size}.png`), small[size])
  }

  const apple = await png(tile180, 180)
  out(path.join(dir, 'apple-touch-icon-180.png'), apple)
  out(path.join(ROOT, 'app/apple-icon.png'), apple)

  for (const size of [192, 512]) {
    out(path.join(dir, `icon-${size}.png`), await png(tile512, size))
  }

  const ico = buildIco([small[16], small[32], small[48]])
  out(path.join(dir, 'favicon.ico'), ico)
  out(path.join(ROOT, 'app/favicon.ico'), ico)

  // Transparent mark-only PNGs for places that supply their own background.
  for (const size of [192, 512]) {
    out(
      path.join(dir, `mark-transparent-${size}.png`),
      await sharp(svgBuf(markSvg('brand', { size: 512, pad: 0.04 })), { density: 1200 })
        .resize(size, size)
        .png({ compressionLevel: 9 })
        .toBuffer()
    )
  }
}

/**
 * Wrap PNGs in an ICO container. Windows and every browser since IE11 accept
 * PNG-compressed ICO entries, so no BMP re-encoding is needed.
 */
function buildIco(pngs) {
  const count = pngs.length
  const header = Buffer.alloc(6)
  header.writeUInt16LE(0, 0) // reserved
  header.writeUInt16LE(1, 2) // type: icon
  header.writeUInt16LE(count, 4)

  const entries = []
  let offset = 6 + count * 16
  pngs.forEach((png) => {
    // PNG IHDR: width at byte 16, height at byte 20.
    const w = png.readUInt32BE(16)
    const h = png.readUInt32BE(20)
    const e = Buffer.alloc(16)
    e.writeUInt8(w >= 256 ? 0 : w, 0)
    e.writeUInt8(h >= 256 ? 0 : h, 1)
    e.writeUInt8(0, 2) // palette
    e.writeUInt8(0, 3) // reserved
    e.writeUInt16LE(1, 4) // colour planes
    e.writeUInt16LE(32, 6) // bits per pixel
    e.writeUInt32LE(png.length, 8)
    e.writeUInt32LE(offset, 12)
    entries.push(e)
    offset += png.length
  })

  return Buffer.concat([header, ...entries, ...pngs])
}

/* ══ 3. Banner concepts ══════════════════════════════════════════════════ */

/**
 * Four finished banners. Copy is the site's own positioning, condensed to ad
 * length; type sizes are tuned per format so the hierarchy survives the crop.
 */
const BANNERS = [
  {
    id: 'banner-16x9-infrastructure',
    label: 'Leaderboard / YouTube pre-roll',
    ratio: '16:9',
    plate: 'plate-16x9-infrastructure.jpg',
    width: 1920,
    height: 1080,
    anchor: 'left',
    box: { x: 132, w: 700 },
    type: { logo: 46, eyebrow: 19, headline: 74, body: 25, offer: 20, cta: 23 },
    scrim: { kind: 'left', strength: 0.93, floor: 0.1 },
    content: {
      eyebrow: 'Enterprise software',
      headline: 'Systems that hold\nwhen you scale',
      body: 'Custom software, integrations and AI infrastructure — built by senior engineers who stay accountable through delivery.',
      offer: 'Free architecture review — 45 minutes',
      cta: 'Get a Quote',
    },
  },
  {
    id: 'banner-1x1-consulting',
    label: 'Feed square',
    ratio: '1:1',
    plate: 'plate-1x1-portrait.jpg',
    width: 1080,
    height: 1080,
    anchor: 'left',
    box: { x: 78, w: 438 },
    type: { logo: 36, eyebrow: 16, headline: 58, body: 21, offer: 17, cta: 20 },
    scrim: { kind: 'left', strength: 0.94, floor: 0.14 },
    content: {
      eyebrow: 'IT consulting',
      headline: 'Your stack\nshouldn’t need\na babysitter',
      body: 'We audit, integrate and automate the systems you already run.',
      offer: 'Free 45-min technology gap review',
      cta: 'Book a Call',
    },
  },
  {
    id: 'banner-4x5-analytics',
    label: 'Portrait feed post',
    ratio: '4:5',
    plate: 'plate-4x5-product.jpg',
    width: 1080,
    height: 1350,
    anchor: 'bottom',
    padBottom: 92,
    box: { x: 84, w: 912 },
    type: { logo: 38, eyebrow: 17, headline: 66, body: 23, offer: 18, cta: 21 },
    scrim: { kind: 'bottom', strength: 0.9, floor: 0.1 },
    content: {
      eyebrow: 'Data & analytics',
      headline: 'From scattered data\nto decisions',
      body: 'One dashboard for the numbers your team actually acts on — wired to the tools you already pay for.',
      offer: 'First dashboard live in 30 days',
      cta: 'See How It Works',
    },
  },
  {
    id: 'banner-9x16-automation',
    label: 'Story / Reel',
    ratio: '9:16',
    plate: 'plate-9x16-abstract.jpg',
    width: 1080,
    height: 1920,
    anchor: 'bottom',
    padBottom: 230,
    box: { x: 84, w: 912 },
    type: { logo: 40, eyebrow: 18, headline: 74, body: 24, offer: 19, cta: 22 },
    scrim: { kind: 'bottom', strength: 0.88, floor: 0.1 },
    content: {
      eyebrow: 'AI automation',
      headline: 'Automate the work\nnobody wants',
      body: 'AI agents that handle intake, routing and follow-up — inside the tools your team already opens every morning.',
      offer: 'Free automation scan',
      cta: 'Start the Scan',
    },
  },
]

/**
 * The same campaign recomposed — not cropped — for the four sizes the social
 * platforms actually serve. Each entry gets its own plate framing, its own
 * anchor and its own type scale.
 */
const SOCIAL = [
  {
    id: 'social-1080x1080-automation',
    label: 'Instagram / LinkedIn feed square',
    plate: 'plate-1x1-abstract.jpg',
    width: 1080,
    height: 1080,
    anchor: 'bottom',
    padBottom: 76,
    box: { x: 76, w: 700 },
    type: { logo: 34, eyebrow: 16, headline: 54, body: 20, offer: 17, cta: 19 },
    scrim: { kind: 'bottom', strength: 0.9, floor: 0.12 },
    note: 'Headline drops to two lines, body to one sentence. CTA stays a full pill.',
  },
  {
    id: 'social-1080x1350-automation',
    label: 'Instagram portrait (4:5)',
    plate: 'plate-4x5-abstract.jpg',
    width: 1080,
    height: 1350,
    anchor: 'bottom',
    padBottom: 96,
    box: { x: 84, w: 900 },
    type: { logo: 38, eyebrow: 17, headline: 64, body: 23, offer: 18, cta: 21 },
    scrim: { kind: 'bottom', strength: 0.9, floor: 0.1 },
    note: 'The extra height buys back the full body copy and a larger headline.',
  },
  {
    id: 'social-1080x1920-automation',
    label: 'Story / Reel — safe-zone aware',
    plate: 'plate-9x16-abstract.jpg',
    width: 1080,
    height: 1920,
    anchor: 'bottom',
    padBottom: 270,
    box: { x: 84, w: 900 },
    type: { logo: 40, eyebrow: 18, headline: 72, body: 24, offer: 19, cta: 22 },
    scrim: { kind: 'bottom', strength: 0.88, floor: 0.1 },
    note: 'Stack lifted clear of the bottom 250 px so the platform UI never covers the CTA.',
  },
  {
    id: 'social-1200x628-automation',
    label: 'Link preview / LinkedIn single image',
    plate: 'plate-16x9-abstract.jpg',
    width: 1200,
    height: 628,
    anchor: 'left',
    box: { x: 76, w: 520 },
    type: { logo: 30, eyebrow: 14, headline: 46, body: 18, offer: 15, cta: 17 },
    scrim: { kind: 'left', strength: 0.93, floor: 0.1 },
    note: 'Rotated to a left column — a centre-cropped square would lose the CTA entirely.',
  },
]

const AUTOMATION_COPY = {
  short: {
    eyebrow: 'AI automation',
    headline: 'Automate the work\nnobody wants',
    body: 'AI agents for intake, routing and follow-up.',
    offer: 'Free automation scan',
    cta: 'Start the Scan',
  },
  full: {
    eyebrow: 'AI automation',
    headline: 'Automate the work\nnobody wants',
    body: 'AI agents that handle intake, routing and follow-up — inside the tools your team already opens every morning.',
    offer: 'Free automation scan',
    cta: 'Start the Scan',
  },
}

async function composite(spec, fonts, plateFile) {
  const plate = path.join(PLATES, plateFile)
  if (!fs.existsSync(plate)) {
    console.warn(`  ! missing plate ${plateFile} — skipping ${spec.id}`)
    return null
  }

  const base = await sharp(plate)
    .resize(spec.width, spec.height, { fit: 'cover', position: spec.position || 'centre' })
    .toBuffer()

  const overlay = bannerSvg(spec, fonts)

  return sharp(base)
    .composite([{ input: svgBuf(overlay), top: 0, left: 0 }])
    .png({ compressionLevel: 9 })
    .toBuffer()
}

async function buildBanners(fonts) {
  const manifest = []

  for (const spec of BANNERS) {
    const png = await composite(spec, fonts, spec.plate)
    if (!png) continue
    const file = path.join(BRAND, 'banners', `${spec.id}.png`)
    out(file, png)
    manifest.push({
      id: spec.id,
      kind: 'banner',
      label: spec.label,
      ratio: spec.ratio,
      width: spec.width,
      height: spec.height,
      src: `/brand/banners/${spec.id}.png`,
      plate: `/brand/banners/plates/${spec.plate}`,
      content: spec.content,
      bytes: png.length,
    })
  }

  for (const spec of SOCIAL) {
    const content = spec.width === 1080 && spec.height === 1080 ? AUTOMATION_COPY.short
      : spec.height === 628 ? { ...AUTOMATION_COPY.short, body: 'AI agents for intake, routing and follow-up — in the tools you already use.' }
      : AUTOMATION_COPY.full
    const png = await composite({ ...spec, content }, fonts, spec.plate)
    if (!png) continue
    const file = path.join(BRAND, 'social', `${spec.id}.png`)
    out(file, png)
    manifest.push({
      id: spec.id,
      kind: 'social',
      label: spec.label,
      ratio: `${spec.width}×${spec.height}`,
      width: spec.width,
      height: spec.height,
      src: `/brand/social/${spec.id}.png`,
      plate: `/brand/banners/plates/${spec.plate}`,
      content,
      note: spec.note,
      bytes: png.length,
    })
  }

  return manifest
}

/* ══ 4. Background plates ════════════════════════════════════════════════ */

/**
 * The model hands back 5–8 MB PNGs. These are photographic/render plates, so
 * JPEG at q92 is visually identical and roughly a fifth of the weight — which
 * matters when they ship in the repo and in the brand-kit ZIP.
 */
async function normalizePlates() {
  for (const f of fs.readdirSync(PLATES).filter((f) => f.endsWith('.png'))) {
    const src = path.join(PLATES, f)
    const dest = src.replace(/\.png$/, '.jpg')
    const jpg = await sharp(src).jpeg({ quality: 92, chromaSubsampling: '4:4:4', mozjpeg: true }).toBuffer()
    out(dest, jpg)
    fs.unlinkSync(src)
  }
}

/* ══ 4. Web-weight plate previews ═══════════════════════════════════════ */

/**
 * The raw plates are 5–8 MB PNGs. The style guide shows them in the Imagery
 * section, so emit WebP previews for the page and keep the PNGs for download.
 */
async function buildPlatePreviews() {
  const files = fs.readdirSync(PLATES).filter((f) => f.endsWith('.jpg'))
  const previews = []
  for (const f of files) {
    const meta = await sharp(path.join(PLATES, f)).metadata()
    const webp = await sharp(path.join(PLATES, f))
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer()
    const slug = f.replace(/\.jpg$/, '')
    out(path.join(BRAND, 'banners/plates/preview', `${slug}.webp`), webp)
    previews.push({
      slug,
      src: `/brand/banners/plates/${f}`,
      preview: `/brand/banners/plates/preview/${slug}.webp`,
      width: meta.width,
      height: meta.height,
      ratio: reduceRatio(meta.width, meta.height),
    })
  }
  return previews
}

function reduceRatio(w, h) {
  const g = (a, b) => (b ? g(b, a % b) : a)
  // Snap to the nearest clean advertising ratio rather than an exact GCD like
  // 43:24, which tells a designer nothing.
  const targets = [
    [1, 1], [4, 5], [5, 4], [3, 4], [4, 3], [2, 3], [3, 2], [9, 16], [16, 9], [21, 9], [191, 100],
  ]
  const actual = w / h
  let best = targets[0]
  let bestErr = Infinity
  for (const t of targets) {
    const err = Math.abs(t[0] / t[1] - actual)
    if (err < bestErr) {
      bestErr = err
      best = t
    }
  }
  if (bestErr / actual > 0.04) {
    const d = g(w, h)
    return `${w / d}:${h / d}`
  }
  return `${best[0]}:${best[1]}`
}

/* ══ 5. Brand kit ZIP ════════════════════════════════════════════════════ */

function buildZip() {
  const files = []

  /** Add every file under `dir`, rooted at `prefix` inside the archive. */
  const addDir = (dir, prefix) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      const name = `${prefix}/${entry.name}`
      if (entry.isDirectory()) addDir(full, name)
      else files.push({ name, data: fs.readFileSync(full) })
    }
  }

  addDir(path.join(BRAND, 'logo'), 'logo')
  addDir(path.join(BRAND, 'favicon'), 'favicon')
  addDir(path.join(BRAND, 'tokens'), 'tokens')
  addDir(path.join(BRAND, 'banners'), 'banners')
  addDir(path.join(BRAND, 'social'), 'social')
  for (const doc of ['AI-PROMPTS.md', 'README.txt']) {
    const full = path.join(BRAND, doc)
    if (fs.existsSync(full)) files.push({ name: doc, data: fs.readFileSync(full) })
  }

  const zip = createZip(files)
  out(path.join(BRAND, 'syntecho-brand-kit.zip'), zip)
  return { bytes: zip.length, count: files.length }
}

/* ══ 6. Docs ═════════════════════════════════════════════════════════════ */

function buildDocs(manifest) {
  out(
    path.join(BRAND, 'README.txt'),
    Buffer.from(
      [
        'SYNTECHO BRAND KIT',
        '==================',
        '',
        'Generated by scripts/generate-brand-assets.mjs from the live site.',
        'The style guide that documents all of it: https://www.syntecho.com/styleguide',
        '',
        'logo/      SVG + PNG (128–2048) lockups and marks in brand, white and ink.',
        '           CLEARSPACE.txt has the construction and minimum-size rules.',
        'favicon/   icon.svg, favicon.ico (16/32/48), apple-touch 180, PWA 192/512,',
        '           plus transparent mark-only PNGs.',
        'tokens/    design-tokens.css and design-tokens.json — colour, radius,',
        '           gradients, effects and keyframes, generated from app/globals.css.',
        'banners/   Four finished ad banners (16:9, 1:1, 4:5, 9:16).',
        '           banners/plates/ holds the unbranded background visuals.',
        'social/    One campaign recomposed for 1080², 1080×1350, 1080×1920, 1200×628.',
        'AI-PROMPTS.md  Higgsfield prompt templates for generating new brand visuals.',
        '',
        'Typeface: Geist and Geist Mono (SIL Open Font License).',
        'Loaded in the app via next/font/google — not redistributed in this kit.',
        '',
      ].join('\n'),
      'utf8'
    )
  )

  const rows = manifest
    .map((m) => `- ${m.src}  ${m.width}×${m.height}  ${m.label}`)
    .join('\n')
  out(path.join(BRAND, 'banners', 'MANIFEST.txt'), Buffer.from(`Generated banners\n\n${rows}\n`, 'utf8'))

  // The prompt templates live in lib/brand/ai-prompts.json so /styleguide and
  // this markdown export can never drift apart.
  const ai = JSON.parse(fs.readFileSync(path.join(ROOT, 'lib/brand/ai-prompts.json'), 'utf8'))
  const md = [
    '# Syntecho — AI visual guidelines',
    '',
    `Tool: **${ai.meta.tool}** · model \`${ai.meta.model}\` · ${ai.meta.resolution}`,
    '',
    ai.meta.note,
    '',
    '## Palette to name in every prompt',
    '',
    ...Object.entries(ai.palette).map(([k, v]) => `- \`${v}\` — ${k}`),
    '',
    '## Rules',
    '',
    ...ai.rules.map((r) => `- ${r}`),
    '',
    ...ai.templates.flatMap((t) => [
      `## ${t.name}`,
      '',
      `**When:** ${t.use}`,
      '',
      `**Ratios:** ${t.aspectRatios.join(' · ')}`,
      '',
      `**Variables:** ${t.variables.join(' ')}`,
      '',
      '```text',
      t.prompt,
      '```',
      '',
    ]),
  ].join('\n')
  out(path.join(BRAND, 'AI-PROMPTS.md'), Buffer.from(md, 'utf8'))
}

/* ══ run ═════════════════════════════════════════════════════════════════ */

const t0 = Date.now()
console.log('Loading Geist…')
const fonts = await loadAllFonts()

console.log('Logo system…')
await buildLogos()

console.log('Favicons…')
await buildFavicons()

console.log('Plates…')
await normalizePlates()

console.log('Plate previews…')
const plates = await buildPlatePreviews()

console.log('Banners…')
const manifest = await buildBanners(fonts)

console.log('Docs…')
buildDocs(manifest)

console.log('ZIP…')
const { bytes: zipBytes, count: zipCount } = buildZip()

// Manifest the style guide reads so download links can never point at a file
// that was not actually produced.
const assetManifest = {
  meta: {
    generator: 'scripts/generate-brand-assets.mjs',
    note: 'Generated file — do not edit by hand.',
  },
  banners: manifest.filter((m) => m.kind === 'banner'),
  social: manifest.filter((m) => m.kind === 'social'),
  plates,
  kit: { src: '/brand/syntecho-brand-kit.zip', bytes: zipBytes, count: zipCount },
}
const manifestFile = path.join(ROOT, 'lib/brand/asset-manifest.json')
fs.mkdirSync(path.dirname(manifestFile), { recursive: true })
fs.writeFileSync(manifestFile, JSON.stringify(assetManifest, null, 2) + '\n', 'utf8')
written.push('lib/brand/asset-manifest.json')

console.log(`\n${written.length} files in ${((Date.now() - t0) / 1000).toFixed(1)}s`)
console.log(`ZIP: ${zipCount} entries, ${(zipBytes / 1024 / 1024).toFixed(1)} MB`)
