/**
 * Composes finished advertising banners: a Higgsfield background plate, a
 * readability scrim, and a real ad stack on top — logo, eyebrow, headline,
 * description, offer and CTA button.
 *
 * Everything is drawn with the brand's own values: the violet/cyan token
 * colours, Geist outlines, the pill radius the site uses for .btn-primary, and
 * the same "eyebrow → headline → body → microcopy → CTA" hierarchy as a real
 * Syntecho section.
 */

import { textBlock, textPath, measure } from './typeset.mjs'
import { logoGroup } from './marks.mjs'

/** Brand values pulled from the token export, kept in one place. */
export const C = {
  ink: '#0D0B1A',
  violet: '#7C3AED',
  orchid: '#D28AFF',
  cyan: '#0CD8D8',
  white: '#FFFFFF',
}

const r = (n, p = 2) => Number(n.toFixed(p))

/**
 * Build the banner SVG overlay.
 *
 * @param {object} spec
 * @param {number} spec.width
 * @param {number} spec.height
 * @param {'left'|'bottom'|'band'} spec.anchor  where the ad stack sits
 * @param {object} spec.box     {x, y, w} text column in px (y only for 'band')
 * @param {object} spec.type    {eyebrow, headline, body, offer, cta} px sizes
 * @param {object} spec.content the copy
 * @param {object} spec.scrim   {kind, ...} readability treatment
 * @param {object} fonts        loaded Geist weights
 */
export function bannerSvg(spec, fonts) {
  const { width: W, height: H, box, type, content, anchor } = spec
  const sans = { 400: fonts['sans-400'], 500: fonts['sans-500'], 600: fonts['sans-600'], 700: fonts['sans-700'], 800: fonts['sans-800'] }

  const align = box.align || 'left'
  const anchorX = align === 'center' ? box.x + box.w / 2 : box.x

  /* ── measure the stack so it can be anchored from any edge ── */
  const logoH = type.logo
  const gapAfterLogo = type.logo * 0.95

  const eyebrowTracking = type.eyebrow * 0.18
  const eyebrowH = type.eyebrow
  const gapAfterEyebrow = type.headline * 0.34

  const headline = textBlock(sans[700], content.headline, {
    size: type.headline,
    lineHeight: 1.06,
    maxWidth: box.w,
    tracking: type.headline * -0.02,
  })
  const gapAfterHeadline = type.body * 1.1

  const body = textBlock(sans[400], content.body, {
    size: type.body,
    lineHeight: 1.5,
    maxWidth: box.w,
  })
  const gapAfterBody = type.body * 1.5

  const offerH = type.offer * 2.5 // pill height
  const gapAfterOffer = type.body * 1.15

  const ctaH = type.cta * 2.6

  const stackH =
    logoH + gapAfterLogo +
    eyebrowH + gapAfterEyebrow +
    headline.height + gapAfterHeadline +
    body.height + gapAfterBody +
    offerH + gapAfterOffer +
    ctaH

  let top
  if (anchor === 'bottom') top = H - spec.padBottom - stackH
  else if (anchor === 'band') top = box.y
  else top = (H - stackH) / 2

  /* ── scrim ── */
  const scrim = buildScrim(spec, W, H)

  /* ── draw ── */
  const out = []
  out.push(`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`)
  out.push(scrim.defs)
  out.push(scrim.rects)

  let y = top

  // Logo lockup
  out.push(logoGroup({ x: align === 'center' ? anchorX - (logoH * 162) / 65 / 2 : box.x, y, height: logoH, tone: 'white' }))
  y += logoH + gapAfterLogo

  // Eyebrow: a short violet rule, then uppercase tracked-out label
  const eyebrowText = content.eyebrow.toUpperCase()
  const ruleW = type.eyebrow * 1.6
  const eyebrowBaseline = y + type.eyebrow * 0.78
  if (align === 'center') {
    const labelW = measure(sans[500], eyebrowText, type.eyebrow, eyebrowTracking)
    const totalW = ruleW + type.eyebrow * 0.7 + labelW
    const startX = anchorX - totalW / 2
    out.push(rule(startX, y + type.eyebrow * 0.42, ruleW, C.orchid))
    out.push(
      path(
        textPath(sans[500], eyebrowText, {
          x: startX + ruleW + type.eyebrow * 0.7,
          y: eyebrowBaseline,
          size: type.eyebrow,
          tracking: eyebrowTracking,
        }),
        C.orchid
      )
    )
  } else {
    out.push(rule(box.x, y + type.eyebrow * 0.42, ruleW, C.orchid))
    out.push(
      path(
        textPath(sans[500], eyebrowText, {
          x: box.x + ruleW + type.eyebrow * 0.7,
          y: eyebrowBaseline,
          size: type.eyebrow,
          tracking: eyebrowTracking,
        }),
        C.orchid
      )
    )
  }
  y += eyebrowH + gapAfterEyebrow

  // Headline
  const headlineDraw = textBlock(sans[700], content.headline, {
    x: anchorX,
    y: y + type.headline * 0.78,
    size: type.headline,
    lineHeight: 1.06,
    maxWidth: box.w,
    tracking: type.headline * -0.02,
    align,
  })
  out.push(path(headlineDraw.ds, C.white))
  y += headline.height + gapAfterHeadline

  // Description
  const bodyDraw = textBlock(sans[400], content.body, {
    x: anchorX,
    y: y + type.body * 0.78,
    size: type.body,
    lineHeight: 1.5,
    maxWidth: box.w,
    align,
  })
  out.push(path(bodyDraw.ds, C.white, 0.74))
  y += body.height + gapAfterBody

  // Offer pill — cyan dot + label, hairline border (mirrors the site's badges)
  const offerLabel = content.offer
  const offerFont = sans[500]
  const offerTextW = measure(offerFont, offerLabel, type.offer)
  const dotR = type.offer * 0.24
  const padX = type.offer * 0.95
  const offerW = padX + dotR * 2 + type.offer * 0.62 + offerTextW + padX
  const offerX = align === 'center' ? anchorX - offerW / 2 : box.x
  out.push(
    `<rect x="${r(offerX)}" y="${r(y)}" width="${r(offerW)}" height="${r(offerH)}" rx="${r(offerH / 2)}" ` +
      `fill="${C.white}" fill-opacity="0.07" stroke="${C.cyan}" stroke-opacity="0.45" stroke-width="${r(Math.max(1, type.offer * 0.05))}"/>`
  )
  out.push(
    `<circle cx="${r(offerX + padX + dotR)}" cy="${r(y + offerH / 2)}" r="${r(dotR)}" fill="${C.cyan}"/>`
  )
  out.push(
    path(
      textPath(offerFont, offerLabel, {
        x: offerX + padX + dotR * 2 + type.offer * 0.62,
        y: y + offerH / 2 + type.offer * 0.35,
        size: type.offer,
      }),
      C.white,
      0.92
    )
  )
  y += offerH + gapAfterOffer

  // CTA — the violet pill, full-radius, exactly like .btn-primary
  const ctaFont = sans[600]
  const ctaTextW = measure(ctaFont, content.cta, type.cta)
  const arrowW = type.cta * 0.72
  const ctaPadX = type.cta * 1.5
  const ctaW = ctaPadX + ctaTextW + type.cta * 0.66 + arrowW + ctaPadX
  const ctaX = align === 'center' ? anchorX - ctaW / 2 : box.x
  out.push(
    `<rect x="${r(ctaX)}" y="${r(y)}" width="${r(ctaW)}" height="${r(ctaH)}" rx="${r(ctaH / 2)}" fill="${C.violet}"/>`
  )
  out.push(
    path(
      textPath(ctaFont, content.cta, {
        x: ctaX + ctaPadX,
        y: y + ctaH / 2 + type.cta * 0.35,
        size: type.cta,
      }),
      C.white
    )
  )
  out.push(arrow(ctaX + ctaPadX + ctaTextW + type.cta * 0.66, y + ctaH / 2, arrowW, C.white))

  out.push('</svg>')
  return out.join('\n')
}

/* ── pieces ──────────────────────────────────────────────────────────────── */

/**
 * Emit one `<path>` per glyph. `ds` comes from textPath/textBlock; a bare string
 * is accepted too for one-off shapes.
 */
function path(ds, fill, opacity = 1) {
  const list = Array.isArray(ds) ? ds : ds ? [ds] : []
  if (!list.length) return ''
  const attrs = `fill="${fill}"${opacity !== 1 ? ` fill-opacity="${opacity}"` : ''}`
  return `<g ${attrs}>${list.map((d) => `<path d="${d}"/>`).join('')}</g>`
}

function rule(x, y, w, color) {
  const h = Math.max(1.5, w * 0.075)
  return `<rect x="${r(x)}" y="${r(y)}" width="${r(w)}" height="${r(h)}" rx="${r(h / 2)}" fill="${color}"/>`
}

function arrow(x, cy, w, color) {
  const sw = Math.max(1.6, w * 0.14)
  const head = w * 0.34
  return (
    `<g stroke="${color}" stroke-width="${r(sw)}" stroke-linecap="round" stroke-linejoin="round" fill="none">` +
    `<path d="M ${r(x)} ${r(cy)} L ${r(x + w)} ${r(cy)}"/>` +
    `<path d="M ${r(x + w - head)} ${r(cy - head)} L ${r(x + w)} ${r(cy)} L ${r(x + w - head)} ${r(cy + head)}"/>` +
    `</g>`
  )
}

/**
 * Readability treatment. Plates were generated with deliberate negative space,
 * so the scrim only has to deepen it — never blanket the whole image.
 */
function buildScrim(spec, W, H) {
  const s = spec.scrim || { kind: 'left' }
  const defs = []
  const rects = []

  const grad = (id, x1, y1, x2, y2, stops) =>
    `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">` +
    stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('') +
    `</linearGradient>`

  if (s.kind === 'left') {
    defs.push(
      grad('scrimL', '0', '0', '1', '0', [
        ['0%', C.ink, s.strength ?? 0.92],
        ['45%', C.ink, (s.strength ?? 0.92) * 0.72],
        ['80%', C.ink, 0.1],
        ['100%', C.ink, 0],
      ])
    )
    rects.push(`<rect width="${W}" height="${H}" fill="url(#scrimL)"/>`)
  } else if (s.kind === 'bottom') {
    defs.push(
      grad('scrimB', '0', '0', '0', '1', [
        ['0%', C.ink, 0],
        ['32%', C.ink, 0.12],
        ['58%', C.ink, s.strength ?? 0.85],
        ['100%', C.ink, s.strength ?? 0.95],
      ])
    )
    rects.push(`<rect width="${W}" height="${H}" fill="url(#scrimB)"/>`)
  } else if (s.kind === 'band') {
    defs.push(
      grad('scrimBand', '0', '0', '0', '1', [
        ['0%', C.ink, 0],
        ['12%', C.ink, s.strength ?? 0.86],
        ['88%', C.ink, s.strength ?? 0.86],
        ['100%', C.ink, 0],
      ])
    )
    rects.push(
      `<rect x="0" y="${r(s.y)}" width="${W}" height="${r(s.h)}" fill="url(#scrimBand)"/>`
    )
  }

  // A faint global floor keeps white text safe over any stray highlight.
  rects.push(`<rect width="${W}" height="${H}" fill="${C.ink}" fill-opacity="${s.floor ?? 0.12}"/>`)

  // The brand hairline, the one graphic device every page carries.
  defs.push(
    `<linearGradient id="hairline" x1="0" y1="0" x2="1" y2="0">` +
      `<stop offset="0%" stop-color="${C.cyan}"/>` +
      `<stop offset="50%" stop-color="${C.violet}"/>` +
      `<stop offset="100%" stop-color="${C.orchid}"/>` +
      `</linearGradient>`
  )
  rects.push(
    `<rect width="${W}" height="${r(Math.max(3, H * 0.004))}" fill="url(#hairline)"/>`
  )

  return { defs: `<defs>${defs.join('')}</defs>`, rects: rects.join('\n') }
}
