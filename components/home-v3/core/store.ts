/* ── Shared input state ───────────────────────────────────────────────────────
   One pointer + one scroll record for every effect on the page, updated by a
   single set of listeners and smoothed on the GSAP ticker. Effects read from
   here instead of each attaching their own mousemove/scroll handlers, so the
   cursor, the fluid, the hero and the type all agree on where the user is and
   how fast they are moving. */

import gsap from 'gsap'

export const pointer = {
  /** raw client position (px) */
  x: -9999,
  y: -9999,
  /** smoothed client position (px) */
  sx: -9999,
  sy: -9999,
  /** normalised -1..1, y up (for GL) */
  nx: 0,
  ny: 0,
  /** velocity, px per frame, smoothed */
  vx: 0,
  vy: 0,
  speed: 0,
  down: false,
  /** true once the pointer has moved at least once (hidden until then) */
  active: false,
}

export const scroll = {
  y: 0,
  /** px per frame, signed, smoothed; decays to 0 when the page rests */
  v: 0,
  /** 0..1 for the whole document */
  progress: 0,
}

export type Tier = 'low' | 'mid' | 'high'

export const env = {
  touch: false,
  reduced: false,
  /** device class: same animations everywhere, cheaper buffers on weaker hardware */
  tier: 'high' as Tier,
  /** device pixel ratio clamped for GL buffers (by tier) */
  dpr: 1,
}

/** Choose a quality value for the current device tier. */
export const pick = <T,>(low: T, mid: T, high: T): T => (env.tier === 'low' ? low : env.tier === 'mid' ? mid : high)

/* Budget phones are mostly limited by GPU fill-rate and memory, not by the
   effects themselves. So the tier scales resolution, particle counts and
   solver iterations; it never removes an animation. */
function detectTier(): Tier {
  const nav = navigator as Navigator & { deviceMemory?: number }
  const mem = nav.deviceMemory ?? 8
  const cores = nav.hardwareConcurrency ?? 8
  const small = Math.min(screen.width, screen.height) < 500
  let gpuWeak = false
  try {
    const gl = document.createElement('canvas').getContext('webgl')
    const ext = gl?.getExtension('WEBGL_debug_renderer_info')
    const name = ext && gl ? String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)) : ''
    gpuWeak = /mali-[gt]\d|adreno \(tm\) [1-5]\d\d|powervr|swiftshader|llvmpipe|intel\(r\) hd graphics [2-5]/i.test(name)
    ;(gl?.getExtension('WEBGL_lose_context') as { loseContext?: () => void } | null)?.loseContext?.()
  } catch {}
  if (mem <= 3 || cores <= 4 || gpuWeak) return 'low'
  if (mem <= 4 || small || env.touch) return 'mid'
  return 'high'
}

let started = false
let lastX = 0
let lastY = 0
let lastScroll = 0

export function initInput() {
  if (started || typeof window === 'undefined') return
  started = true

  env.touch = window.matchMedia('(hover: none), (pointer: coarse)').matches
  env.reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  env.tier = detectTier()
  env.dpr = Math.min(window.devicePixelRatio || 1, pick(1, 1.25, 1.5))

  const move = (e: PointerEvent) => {
    pointer.x = e.clientX
    pointer.y = e.clientY
    if (!pointer.active) {
      pointer.active = true
      pointer.sx = pointer.x
      pointer.sy = pointer.y
      lastX = pointer.x
      lastY = pointer.y
    }
  }
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', (e) => {
    pointer.down = true
    move(e)
  })
  window.addEventListener('pointerup', () => (pointer.down = false))
  document.addEventListener('pointerleave', () => (pointer.active = false))

  lastScroll = window.scrollY
  gsap.ticker.add(() => {
    const k = 0.2
    pointer.sx += (pointer.x - pointer.sx) * k
    pointer.sy += (pointer.y - pointer.sy) * k
    const dx = pointer.x - lastX
    const dy = pointer.y - lastY
    lastX = pointer.x
    lastY = pointer.y
    pointer.vx += (dx - pointer.vx) * 0.25
    pointer.vy += (dy - pointer.vy) * 0.25
    pointer.speed = Math.hypot(pointer.vx, pointer.vy)
    pointer.nx = (pointer.x / window.innerWidth) * 2 - 1
    pointer.ny = -((pointer.y / window.innerHeight) * 2 - 1)

    const y = window.scrollY
    const dv = y - lastScroll
    lastScroll = y
    scroll.y = y
    scroll.v += (dv - scroll.v) * 0.18
    if (Math.abs(scroll.v) < 0.01) scroll.v = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    scroll.progress = max > 0 ? y / max : 0
  })
}

/** Run `fn(time, deltaSeconds)` every frame while `el` is near the viewport.
 *  Returns a disposer. Effects pause themselves when scrolled away. */
export function visibleTicker(
  el: Element | null,
  fn: (t: number, dt: number) => void,
  margin = '200px'
) {
  if (!el) return () => {}
  let visible = false
  const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: margin })
  io.observe(el)
  const tick = (t: number, dt: number) => {
    if (visible) fn(t, Math.min(dt / 1000, 1 / 20))
  }
  gsap.ticker.add(tick)
  return () => {
    io.disconnect()
    gsap.ticker.remove(tick)
  }
}

/** Damped spring used by magnetic elements and the cursor. */
export class Spring {
  x = 0
  v = 0
  target = 0
  constructor(public stiffness = 0.12, public damping = 0.72) {}
  step() {
    this.v = (this.v + (this.target - this.x) * this.stiffness) * this.damping
    this.x += this.v
    return this.x
  }
}
