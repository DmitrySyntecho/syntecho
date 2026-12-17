'use client'

/* ── Systems map canvas ───────────────────────────────────────────────────────
   A force-simulated graph of the tools we connect. Nodes spring toward a
   layout anchor, repel each other, hold their edges at rest length, can be
   grabbed and thrown, and lean toward the cursor. The active scenario plays
   as a packet travelling its path node to node; each arrival rings the node
   and leaves the travelled edge lit. An ambient particle field drifts on a
   flow field and is drawn toward the packet. 2D canvas: 11 nodes and a few
   hundred particles are cheaper here than a GL context. */

import * as React from 'react'
import { NET_EDGES, NET_NODES, type NodeKind } from '@/lib/home-v3'
import { env, initInput, pointer, visibleTicker, pick } from '../core/store'

type Vec = { x: number; y: number }
type SimNode = {
  id: string
  label: string
  kind: NodeKind
  hx: number
  hy: number
  ax: number
  ay: number
  x: number
  y: number
  vx: number
  vy: number
  lean: Vec
  heat: number
}

const CYAN = '20,200,204'
const VIOLET = '139,92,246'
const PAPER = '243,241,236'

/* cheap smooth 3D value noise for the flow field */
function hash(x: number, y: number, z: number) {
  let h = x * 374761393 + y * 668265263 + z * 2147483647
  h = (h ^ (h >>> 13)) * 1274126177
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295
}
function noise3(x: number, y: number, z: number) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z)
  const xf = x - xi, yf = y - yi, zf = z - zi
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf)
  const l = (a: number, b: number, t: number) => a + (b - a) * t
  const c = (dx: number, dy: number, dz: number) => hash(xi + dx, yi + dy, zi + dz)
  return l(
    l(l(c(0, 0, 0), c(1, 0, 0), u), l(c(0, 1, 0), c(1, 1, 0), u), v),
    l(l(c(0, 0, 1), c(1, 0, 1), u), l(c(0, 1, 1), c(1, 1, 1), u), v),
    w
  )
}

const keyOf = (a: string, b: string) => (a < b ? `${a}|${b}` : `${b}|${a}`)

export function NetworkCanvas({
  path,
  playKey,
  onStep,
  onInteract,
  className,
}: {
  /** node ids, in order */
  path: readonly string[]
  /** changes whenever a scenario (re)starts */
  playKey: string
  onStep: (index: number) => void
  onInteract: () => void
  className?: string
}) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const pathRef = React.useRef(path)
  const restart = React.useRef(true)
  const stepCb = React.useRef(onStep)
  const interactCb = React.useRef(onInteract)
  stepCb.current = onStep
  interactCb.current = onInteract

  React.useEffect(() => {
    pathRef.current = path
    restart.current = true
  }, [path, playKey])

  React.useEffect(() => {
    initInput()
    const el = wrap.current
    const cv = canvas.current
    if (!el || !cv) return
    const ctx = cv.getContext('2d')
    if (!ctx) return

    let W = 0
    let H = 0
    const dpr = env.dpr
    const nodes: SimNode[] = NET_NODES.map((n) => ({
      ...n,
      hx: n.x,
      hy: n.y,
      ax: 0,
      ay: 0,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      lean: { x: 0, y: 0 },
      heat: 0,
    }))
    const byId = new Map(nodes.map((n) => [n.id, n]))
    const edges = NET_EDGES.map(([a, b]) => ({
      a: byId.get(a)!,
      b: byId.get(b)!,
      key: keyOf(a, b),
      rest: 0,
      glow: 0,
    }))
    const edgeByKey = new Map(edges.map((e) => [e.key, e]))
    const lit = new Map<string, number>() // edge key -> trail intensity

    const layout = () => {
      const r = el.getBoundingClientRect()
      W = r.width
      H = r.height
      cv.width = Math.round(W * dpr)
      cv.height = Math.round(H * dpr)
      cv.style.width = `${W}px`
      cv.style.height = `${H}px`
      const narrow = W < 640
      const padX = narrow ? 36 : 70
      const padY = 46
      const first = nodes[0].x === 0 && nodes[0].y === 0
      for (const n of nodes) {
        // on narrow screens rotate the flow to run top-to-bottom
        const hx = narrow ? n.hy : n.hx
        const hy = narrow ? n.hx : n.hy
        n.ax = padX + hx * (W - padX * 2)
        n.ay = padY + hy * (H - padY * 2)
        if (first) {
          n.x = n.ax + (Math.random() - 0.5) * 60
          n.y = n.ay + (Math.random() - 0.5) * 60
        }
      }
      for (const e of edges) e.rest = Math.hypot(e.a.ax - e.b.ax, e.a.ay - e.b.ay)
      seedParticles()
    }

    /* ambient particles */
    const COUNT = pick(120, 240, 380)
    const px = new Float32Array(COUNT)
    const py = new Float32Array(COUNT)
    const pl = new Float32Array(COUNT) // life
    const seedParticles = () => {
      for (let i = 0; i < COUNT; i++) {
        px[i] = Math.random() * W
        py[i] = Math.random() * H
        pl[i] = Math.random()
      }
    }

    const fam = getComputedStyle(el).getPropertyValue('--hx-mono').trim()
    const font = `500 11px ${fam ? `${fam}, ` : ''}ui-monospace, monospace`

    layout()
    const ro = new ResizeObserver(layout)
    ro.observe(el)

    /* curve for any pair: consistent bend regardless of traversal direction */
    const control = (a: SimNode, b: SimNode, mx: number, my: number): Vec => {
      const [p, q] = a.id < b.id ? [a, b] : [b, a]
      const cx = (p.x + q.x) / 2
      const cy = (p.y + q.y) / 2
      const dx = q.x - p.x
      const dy = q.y - p.y
      const len = Math.hypot(dx, dy) || 1
      let ox = (-dy / len) * len * 0.12
      let oy = (dx / len) * len * 0.12
      // pointer bends nearby edges toward it
      const d = Math.hypot(mx - cx, my - cy)
      if (d < 190) {
        const k = (1 - d / 190) * 0.55
        ox += (mx - cx) * k
        oy += (my - cy) * k
      }
      return { x: cx + ox, y: cy + oy }
    }
    const bez = (a: Vec, c: Vec, b: Vec, t: number): Vec => {
      const u = 1 - t
      return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y }
    }

    /* packet state */
    let seg = 0
    let u = 0
    let hold = 0.4
    let finished = 0
    const ripples: { n: SimNode; t: number }[] = []
    const arrive = (i: number) => {
      const n = byId.get(pathRef.current[i])
      if (n) {
        ripples.push({ n, t: 0 })
        n.heat = 1
      }
      stepCb.current(i)
    }

    /* dragging */
    let drag: SimNode | null = null
    let lastDrag = { x: 0, y: 0 }
    const local = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const hit = (p: Vec) => {
      let best: SimNode | null = null
      let bd = 30
      for (const n of nodes) {
        const d = Math.hypot(n.x - p.x, n.y - p.y)
        if (d < bd) {
          bd = d
          best = n
        }
      }
      return best
    }
    const down = (e: PointerEvent) => {
      const p = local(e)
      const n = hit(p)
      if (!n) return
      drag = n
      lastDrag = p
      cv.setPointerCapture(e.pointerId)
      interactCb.current()
      e.preventDefault()
    }
    const move = (e: PointerEvent) => {
      const p = local(e)
      if (drag) {
        drag.vx = (p.x - lastDrag.x) * 0.9
        drag.vy = (p.y - lastDrag.y) * 0.9
        drag.x = p.x
        drag.y = p.y
        lastDrag = p
      }
      cv.style.cursor = drag || hit(p) ? 'grabbing' : ''
    }
    const up = (e: PointerEvent) => {
      if (drag && cv.hasPointerCapture(e.pointerId)) cv.releasePointerCapture(e.pointerId)
      drag = null // keeps its velocity: thrown, then sprung home
    }
    cv.addEventListener('pointerdown', down)
    cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up)
    cv.addEventListener('pointercancel', up)

    let time = 0
    const frame = (_t: number, dt: number) => {
      time += dt
      const r = cv.getBoundingClientRect()
      const mx = pointer.active ? pointer.x - r.left : -9999
      const my = pointer.active ? pointer.y - r.top : -9999

      /* ── physics ── */
      for (const n of nodes) {
        if (n === drag) continue
        let fx = (n.ax - n.x) * 0.018
        let fy = (n.ay - n.y) * 0.018
        for (const o of nodes) {
          if (o === n) continue
          const dx = n.x - o.x
          const dy = n.y - o.y
          const d = Math.hypot(dx, dy) || 1
          if (d < 110) {
            const f = (110 - d) * 0.012
            fx += (dx / d) * f
            fy += (dy / d) * f
          }
        }
        n.vx = (n.vx + fx) * 0.86
        n.vy = (n.vy + fy) * 0.86
      }
      for (const e of edges) {
        const dx = e.b.x - e.a.x
        const dy = e.b.y - e.a.y
        const d = Math.hypot(dx, dy) || 1
        const f = (d - e.rest) * 0.004
        const fx = (dx / d) * f
        const fy = (dy / d) * f
        if (e.a !== drag) {
          e.a.vx += fx
          e.a.vy += fy
        }
        if (e.b !== drag) {
          e.b.vx -= fx
          e.b.vy -= fy
        }
      }
      for (const n of nodes) {
        if (n !== drag) {
          n.x += n.vx
          n.y += n.vy
        }
        const dx = mx - n.x
        const dy = my - n.y
        const d = Math.hypot(dx, dy)
        const k = d < 200 ? (1 - d / 200) * 0.12 : 0
        n.lean.x += (dx * k - n.lean.x) * 0.15
        n.lean.y += (dy * k - n.lean.y) * 0.15
        n.heat = Math.max(0, n.heat - dt * 0.8)
      }

      /* ── packet ── */
      const p = pathRef.current
      if (restart.current) {
        restart.current = false
        seg = 0
        u = 0
        hold = 0.5
        finished = 0
        lit.clear()
        arrive(0)
      }
      let packet: Vec | null = null
      if (p.length > 1) {
        if (finished > 0) {
          finished -= dt
          if (finished <= 0) restart.current = true
        } else if (hold > 0) {
          hold -= dt
          const n = byId.get(p[seg])!
          packet = { x: n.x, y: n.y }
        } else {
          const a = byId.get(p[seg])!
          const b = byId.get(p[seg + 1])!
          const len = Math.hypot(b.x - a.x, b.y - a.y)
          u += env.reduced ? 1 : (dt * 380) / Math.max(len, 60)
          const k = keyOf(a.id, b.id)
          lit.set(k, Math.max(lit.get(k) ?? 0, Math.min(u, 1)))
          if (u >= 1) {
            u = 0
            seg++
            hold = 0.32
            arrive(seg)
            if (seg >= p.length - 1) finished = 1.6
          }
          const e = Math.min(u, 1)
          const eased = e < 0.5 ? 2 * e * e : 1 - Math.pow(-2 * e + 2, 2) / 2
          packet = bez(a, control(a, b, mx, my), b, eased)
        }
      }

      /* ── draw ── */
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      // ambient field
      if (!env.reduced) {
        ctx.fillStyle = `rgba(${PAPER},0.32)`
        const z = time * 0.12
        for (let i = 0; i < COUNT; i++) {
          const a = noise3(px[i] * 0.004, py[i] * 0.004, z) * Math.PI * 4
          let vx = Math.cos(a) * 0.45
          let vy = Math.sin(a) * 0.45
          if (packet) {
            const dx = packet.x - px[i]
            const dy = packet.y - py[i]
            const d = Math.hypot(dx, dy)
            if (d < 220 && d > 1) {
              const f = (1 - d / 220) * 1.4
              vx += (dx / d) * f + (-dy / d) * f * 0.8 // swirl in
              vy += (dy / d) * f + (dx / d) * f * 0.8
            }
          }
          px[i] += vx
          py[i] += vy
          pl[i] += dt * 0.12
          if (pl[i] > 1 || px[i] < 0 || px[i] > W || py[i] < 0 || py[i] > H) {
            px[i] = Math.random() * W
            py[i] = Math.random() * H
            pl[i] = 0
          }
          const s = 1 + Math.sin(pl[i] * Math.PI) * 0.6
          ctx.globalAlpha = Math.sin(pl[i] * Math.PI)
          ctx.fillRect(px[i], py[i], s, s)
        }
        ctx.globalAlpha = 1
      }

      // edges
      ctx.lineCap = 'round'
      const drawCurve = (a: SimNode, b: SimNode) => {
        const c = control(a, b, mx, my)
        ctx.beginPath()
        ctx.moveTo(a.x + a.lean.x, a.y + a.lean.y)
        ctx.quadraticCurveTo(c.x, c.y, b.x + b.lean.x, b.y + b.lean.y)
      }
      for (const e of edges) {
        const c = control(e.a, e.b, mx, my)
        const d = Math.hypot(mx - c.x, my - c.y)
        e.glow += ((d < 190 ? 1 - d / 190 : 0) - e.glow) * 0.12
        drawCurve(e.a, e.b)
        ctx.setLineDash([])
        ctx.lineWidth = 1
        ctx.strokeStyle = `rgba(${PAPER},${0.12 + e.glow * 0.35})`
        ctx.stroke()
        // flowing data dashes
        ctx.setLineDash([2, 16])
        ctx.lineDashOffset = -time * 34
        ctx.strokeStyle = `rgba(${CYAN},${0.25 + e.glow * 0.5})`
        ctx.lineWidth = 1.4
        ctx.stroke()
      }
      ctx.setLineDash([])
      // lit trail of the active scenario
      for (const [k, v] of lit) {
        const [ia, ib] = k.split('|')
        const a = byId.get(ia)!
        const b = byId.get(ib)!
        drawCurve(a, b)
        ctx.lineWidth = 2.2
        ctx.strokeStyle = `rgba(${CYAN},${0.85 * v})`
        ctx.shadowColor = `rgba(${CYAN},0.8)`
        ctx.shadowBlur = 12
        ctx.stroke()
        ctx.shadowBlur = 0
        if (!edgeByKey.has(k)) {
          // a hop the static graph does not draw (e.g. dashboard → portal)
          ctx.setLineDash([4, 6])
          ctx.stroke()
          ctx.setLineDash([])
        }
      }

      // ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i]
        rp.t += dt
        if (rp.t > 1.2) {
          ripples.splice(i, 1)
          continue
        }
        const k = rp.t / 1.2
        ctx.beginPath()
        ctx.arc(rp.n.x + rp.n.lean.x, rp.n.y + rp.n.lean.y, 14 + k * 46, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${CYAN},${(1 - k) * 0.7})`
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // nodes
      ctx.font = font
      ctx.textAlign = 'center'
      for (const n of nodes) {
        const x = n.x + n.lean.x
        const y = n.y + n.lean.y
        const near = Math.max(0, 1 - Math.hypot(mx - n.x, my - n.y) / 160)
        const hot = Math.max(n.heat, near * 0.6)
        if (n.kind === 'source') {
          ctx.beginPath()
          ctx.arc(x, y, 9 + hot * 2, 0, Math.PI * 2)
          ctx.fillStyle = '#0F0E12'
          ctx.fill()
          ctx.lineWidth = 1.5
          ctx.strokeStyle = `rgba(${PAPER},${0.5 + hot * 0.5})`
          ctx.stroke()
        } else if (n.kind === 'core') {
          const R = 15 + hot * 2
          // chrome: highlight sits on the side facing the cursor (moving light)
          const lx = mx > -999 ? Math.max(-1, Math.min(1, (mx - x) / 300)) : -0.4
          const ly = my > -999 ? Math.max(-1, Math.min(1, (my - y) / 300)) : -0.5
          const g = ctx.createRadialGradient(x + lx * R * 0.5, y + ly * R * 0.5, 1, x, y, R)
          g.addColorStop(0, '#FFFFFF')
          g.addColorStop(0.35, '#C9C7CE')
          g.addColorStop(0.8, '#5B5962')
          g.addColorStop(1, '#2A2830')
          ctx.beginPath()
          ctx.arc(x, y, R, 0, Math.PI * 2)
          ctx.fillStyle = g
          ctx.fill()
          if (hot > 0.05) {
            ctx.beginPath()
            ctx.arc(x, y, R + 4, 0, Math.PI * 2)
            ctx.strokeStyle = `rgba(${CYAN},${hot * 0.8})`
            ctx.lineWidth = 1.2
            ctx.stroke()
          }
        } else if (n.kind === 'ai') {
          const pulse = 1 + Math.sin(time * 3 + n.x) * 0.12
          const R = (11 + hot * 3) * pulse
          const g = ctx.createRadialGradient(x, y, 0, x, y, R * 3)
          g.addColorStop(0, `rgba(${CYAN},0.45)`)
          g.addColorStop(1, `rgba(${CYAN},0)`)
          ctx.fillStyle = g
          ctx.fillRect(x - R * 3, y - R * 3, R * 6, R * 6)
          const s = ctx.createRadialGradient(x - R * 0.3, y - R * 0.35, 1, x, y, R)
          s.addColorStop(0, '#D8FBFB')
          s.addColorStop(0.45, '#2FD3D6')
          s.addColorStop(1, '#0A8F94')
          ctx.beginPath()
          ctx.arc(x, y, R, 0, Math.PI * 2)
          ctx.fillStyle = s
          ctx.fill()
          // agents orbiting
          for (let k = 0; k < 3; k++) {
            const a = time * (1.4 + k * 0.35) + (k * Math.PI * 2) / 3
            const rr = R + 9 + k * 4
            ctx.beginPath()
            ctx.arc(x + Math.cos(a) * rr, y + Math.sin(a) * rr * 0.62, 2, 0, Math.PI * 2)
            ctx.fillStyle = `rgba(${PAPER},0.9)`
            ctx.fill()
          }
        } else {
          const R = 11 + hot * 2
          ctx.beginPath()
          ctx.arc(x, y, R, 0, Math.PI * 2)
          ctx.fillStyle = `rgb(${VIOLET})`
          ctx.fill()
          ctx.beginPath()
          ctx.arc(x, y, R + 5, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${VIOLET},${0.35 + hot * 0.5})`
          ctx.lineWidth = 1
          ctx.stroke()
        }
        ctx.fillStyle = `rgba(${PAPER},${0.55 + hot * 0.45})`
        ctx.fillText(n.label, x, y + (n.kind === 'ai' ? 34 : 32))
      }

      // packet
      if (packet) {
        const g = ctx.createRadialGradient(packet.x, packet.y, 0, packet.x, packet.y, 26)
        g.addColorStop(0, `rgba(${CYAN},0.9)`)
        g.addColorStop(1, `rgba(${CYAN},0)`)
        ctx.fillStyle = g
        ctx.fillRect(packet.x - 26, packet.y - 26, 52, 52)
        ctx.beginPath()
        ctx.arc(packet.x, packet.y, 4.5, 0, Math.PI * 2)
        ctx.fillStyle = '#FFFFFF'
        ctx.fill()
      }
    }

    const stop = visibleTicker(el, frame, '100px')
    return () => {
      stop()
      ro.disconnect()
      cv.removeEventListener('pointerdown', down)
      cv.removeEventListener('pointermove', move)
      cv.removeEventListener('pointerup', up)
      cv.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div ref={wrap} className={className}>
      <canvas
        ref={canvas}
        aria-hidden
        data-cursor="drag"
        data-cursor-label="Drag nodes"
        className="block h-full w-full touch-pan-y"
      />
    </div>
  )
}
