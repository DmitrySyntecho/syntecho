/**
 * Logo variants derived from the one source of truth:
 * public/images/syntecho-logo.svg.
 *
 * Nothing is redrawn. The paths are read straight out of that file; the
 * variants only change fills and framing, so a future logo update flows through
 * every export by re-running the generator.
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const SOURCE = path.join(ROOT, 'public/images/syntecho-logo.svg')

/** Brand ink — the darkest ground, taken from the favicon tile. */
export const INK = '#0D0B1A'

const svg = fs.readFileSync(SOURCE, 'utf8')

const viewBox = (svg.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 162 65'
const [, , VB_W, VB_H] = viewBox.split(/\s+/).map(Number)

/** Every `<path d=… fill=…/>` in source order. First 9 are the mark. */
export const paths = [...svg.matchAll(/<path\s+d="([^"]+)"\s+fill="([^"]+)"\s*\/>/g)].map((m) => ({
  d: m[1],
  fill: m[2].toUpperCase(),
}))

export const MARK_PATH_COUNT = 9
export const markPaths = paths.slice(0, MARK_PATH_COUNT)
export const wordmarkPaths = paths.slice(MARK_PATH_COUNT)

/**
 * Tight bounding box of the mark, measured from its path coordinates.
 * The mark is drawn entirely from straight-line polygons (M/L/Z), so reading
 * the raw coordinate pairs gives an exact box with no curve flattening.
 */
export const MARK_BOX = (() => {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity
  for (const { d } of markPaths) {
    for (const m of d.matchAll(/(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/g)) {
      const x = Number(m[1])
      const y = Number(m[2])
      if (x < minX) minX = x
      if (y < minY) minY = y
      if (x > maxX) maxX = x
      if (y > maxY) maxY = y
    }
  }
  return { x: minX, y: minY, width: maxX - minX, height: maxY - minY }
})()

export const LOGO_VIEWBOX = { width: VB_W, height: VB_H }

/* ── builders ────────────────────────────────────────────────────────────── */

const render = (list, recolor) =>
  list
    .map(({ d, fill }) => `  <path d="${d}" fill="${recolor ? recolor(fill) : fill}"/>`)
    .join('\n')

/** Full lockup: mark + wordmark + tagline. `tone`: 'brand' | 'white' | 'ink'. */
export function fullLogoSvg(tone = 'brand') {
  const recolor = tone === 'white' ? () => '#FFFFFF' : tone === 'ink' ? () => INK : null
  return [
    `<svg width="${VB_W}" height="${VB_H}" viewBox="${viewBox}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    render(paths, recolor),
    '</svg>',
    '',
  ].join('\n')
}

/**
 * The mark alone, optically centred in a square canvas.
 * `pad` is the share of the canvas left as clear space on the tighter axis.
 */
export function markSvg(tone = 'brand', { size = 64, pad = 0.08 } = {}) {
  const recolor = tone === 'white' ? () => '#FFFFFF' : tone === 'ink' ? () => INK : null
  const inner = size * (1 - pad * 2)
  const scale = Math.min(inner / MARK_BOX.width, inner / MARK_BOX.height)
  const tx = (size - MARK_BOX.width * scale) / 2 - MARK_BOX.x * scale
  const ty = (size - MARK_BOX.height * scale) / 2 - MARK_BOX.y * scale
  return [
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    `  <g transform="translate(${round(tx)} ${round(ty)}) scale(${round(scale)})">`,
    render(markPaths, recolor)
      .split('\n')
      .map((l) => '  ' + l)
      .join('\n'),
    '  </g>',
    '</svg>',
    '',
  ].join('\n')
}

/**
 * The app icon / favicon tile: the brand mark on an ink rounded square.
 * This is what app/icon.svg, apple-icon.png and favicon.ico are cut from.
 */
export function iconTileSvg({ size = 180, radiusRatio = 0.2222, pad = 0.16, bg = INK } = {}) {
  const inner = size * (1 - pad * 2)
  const scale = Math.min(inner / MARK_BOX.width, inner / MARK_BOX.height)
  const tx = (size - MARK_BOX.width * scale) / 2 - MARK_BOX.x * scale
  const ty = (size - MARK_BOX.height * scale) / 2 - MARK_BOX.y * scale
  return [
    `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" fill="none" xmlns="http://www.w3.org/2000/svg">`,
    `<rect width="${size}" height="${size}" rx="${round(size * radiusRatio)}" fill="${bg}"/>`,
    `<g transform="translate(${round(tx)} ${round(ty)}) scale(${round(scale)})">`,
    render(markPaths),
    '</g>',
    '</svg>',
    '',
  ].join('\n')
}

/**
 * Inline `<g>` for compositing the lockup into a larger SVG (banners).
 * Scales the full logo to `height` px and anchors its top-left at (x, y).
 */
export function logoGroup({ x = 0, y = 0, height = 40, tone = 'white' } = {}) {
  const scale = height / VB_H
  const recolor = tone === 'white' ? () => '#FFFFFF' : tone === 'ink' ? () => INK : null
  return [
    `<g transform="translate(${round(x)} ${round(y)}) scale(${round(scale, 5)})">`,
    render(paths, recolor),
    '</g>',
  ].join('\n')
}

/** Inline `<g>` for the mark alone, fitted to a `size` px square box. */
export function markGroup({ x = 0, y = 0, size = 40, tone = 'brand' } = {}) {
  const scale = size / Math.max(MARK_BOX.width, MARK_BOX.height)
  const recolor = tone === 'white' ? () => '#FFFFFF' : tone === 'ink' ? () => INK : null
  const tx = x + (size - MARK_BOX.width * scale) / 2 - MARK_BOX.x * scale
  const ty = y + (size - MARK_BOX.height * scale) / 2 - MARK_BOX.y * scale
  return [
    `<g transform="translate(${round(tx)} ${round(ty)}) scale(${round(scale, 5)})">`,
    render(markPaths, recolor),
    '</g>',
  ].join('\n')
}

/** Aspect ratio of the full lockup, for width-driven PNG exports. */
export const LOGO_ASPECT = VB_W / VB_H

function round(n, p = 4) {
  return Number(n.toFixed(p))
}
