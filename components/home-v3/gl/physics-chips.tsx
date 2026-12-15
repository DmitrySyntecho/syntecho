'use client'

/* ── Physics pile ─────────────────────────────────────────────────────────────
   matter-js drives rigid bodies; the bodies are drawn as real DOM elements
   (the symptom pills keep their text), positioned from the simulation every
   frame. Gravity drops them into the box when it scrolls into view; they can
   be grabbed and thrown, the cursor shoves them, fast scrolling shakes the
   pile. `fixed` switches to the ordered state: gravity off, collisions off,
   every body springs into an aligned column — and back. */

import * as React from 'react'
import Matter from 'matter-js'
import { cn } from '@/lib/utils'
import { env, initInput, pointer, scroll, visibleTicker } from '../core/store'

type Extra = { kind: 'sphere' | 'ring' | 'block'; size: number }

const EXTRAS: Extra[] = [
  { kind: 'sphere', size: 46 },
  { kind: 'ring', size: 54 },
  { kind: 'block', size: 40 },
  { kind: 'sphere', size: 30 },
  { kind: 'ring', size: 38 },
  { kind: 'block', size: 52 },
  { kind: 'sphere', size: 58 },
  { kind: 'sphere', size: 24 },
  { kind: 'ring', size: 46 },
  { kind: 'block', size: 32 },
]

export function PhysicsPile({ items, fixed, className }: { items: readonly string[]; fixed: boolean; className?: string }) {
  const box = React.useRef<HTMLDivElement>(null)
  const fixedRef = React.useRef(fixed)
  const [reduced, setReduced] = React.useState(false)
  const [extras, setExtras] = React.useState<Extra[]>(EXTRAS)

  React.useEffect(() => {
    initInput()
    setReduced(env.reduced)
    if (env.touch || window.innerWidth < 768) setExtras(EXTRAS.slice(0, 5))
  }, [])

  React.useEffect(() => {
    fixedRef.current = fixed
  }, [fixed])

  React.useEffect(() => {
    const el = box.current
    if (!el || reduced) return
    const { Engine, Bodies, Body, Composite, Mouse, MouseConstraint, Query } = Matter

    const engine = Engine.create({ enableSleeping: false })
    engine.gravity.y = 1
    const world = engine.world

    let W = el.clientWidth
    let H = el.clientHeight
    const T = 400
    const walls = [
      Bodies.rectangle(W / 2, H + T / 2, W * 3, T, { isStatic: true }),
      Bodies.rectangle(-T / 2, H / 2, T, H * 4, { isStatic: true }),
      Bodies.rectangle(W + T / 2, H / 2, T, H * 4, { isStatic: true }),
    ]
    Composite.add(world, walls)

    const nodes = Array.from(el.querySelectorAll<HTMLElement>('[data-body]'))
    type Item = { el: HTMLElement; body: Matter.Body; w: number; h: number; pill: boolean; mask: number }
    const list: Item[] = nodes.map((n, i) => {
      const w = n.offsetWidth
      const h = n.offsetHeight
      const pill = n.dataset.body === 'pill'
      const x = W * 0.2 + Math.random() * W * 0.6
      const y = -h - i * 90 - Math.random() * 60
      const opts: Matter.IBodyDefinition = {
        restitution: pill ? 0.32 : 0.55,
        friction: 0.25,
        frictionAir: 0.012,
        density: pill ? 0.0016 : 0.0022,
        angle: (Math.random() - 0.5) * 0.9,
      }
      const kind = n.dataset.body
      const body =
        kind === 'sphere' || kind === 'ring'
          ? Bodies.circle(x, y, w / 2, opts)
          : Bodies.rectangle(x, y, w, h, { ...opts, chamfer: { radius: pill ? h / 2 - 0.5 : 8 } })
      return { el: n, body, w, h, pill, mask: body.collisionFilter.mask ?? 0xffffffff }
    })

    /* ── drag & throw ── */
    const mouse = Mouse.create(el)
    const m = mouse as unknown as {
      mousewheel: EventListener
      mousemove: EventListener
      mousedown: EventListener
      mouseup: EventListener
      element: HTMLElement
    }
    // never block page scrolling: drop matter's wheel + touch listeners, and
    // only take over a touch when it starts on a body
    el.removeEventListener('wheel', m.mousewheel)
    el.removeEventListener('mousewheel', m.mousewheel)
    el.removeEventListener('DOMMouseScroll', m.mousewheel)
    el.removeEventListener('touchmove', m.mousemove)
    el.removeEventListener('touchstart', m.mousedown)
    el.removeEventListener('touchend', m.mouseup)
    let touchDrag = false
    const touchStart = (e: TouchEvent) => {
      const r = el.getBoundingClientRect()
      const t = e.touches[0]
      const hit = Query.point(
        list.map((l) => l.body),
        { x: t.clientX - r.left, y: t.clientY - r.top }
      )
      if (!hit.length) return
      touchDrag = true
      m.mousedown(e)
    }
    const touchMove = (e: TouchEvent) => touchDrag && m.mousemove(e)
    const touchEnd = (e: TouchEvent) => {
      if (!touchDrag) return
      touchDrag = false
      m.mouseup(e)
    }
    el.addEventListener('touchstart', touchStart, { passive: false })
    el.addEventListener('touchmove', touchMove, { passive: false })
    el.addEventListener('touchend', touchEnd)
    const mc = MouseConstraint.create(engine, { mouse, constraint: { stiffness: 0.2, damping: 0.1, render: { visible: false } } as Matter.IConstraintDefinition })
    Composite.add(world, mc)

    /* drop in when first seen */
    let dropped = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || dropped) return
        dropped = true
        list.forEach((l, i) =>
          window.setTimeout(() => {
            Composite.add(world, l.body)
            l.el.style.opacity = '1'
          }, i * 110)
        )
        io.disconnect()
      },
      { threshold: 0.25 }
    )
    io.observe(el)

    const resize = () => {
      const nw = el.clientWidth
      const nh = el.clientHeight
      if (nw === W && nh === H) return
      W = nw
      H = nh
      Body.setPosition(walls[0], { x: W / 2, y: H + T / 2 })
      Body.setPosition(walls[2], { x: W + T / 2, y: H / 2 })
      for (const l of list) {
        const p = l.body.position
        Body.setPosition(l.body, { x: Math.min(Math.max(p.x, l.w / 2), W - l.w / 2), y: Math.min(p.y, H - l.h) })
      }
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    /* targets for the ordered state: pills as a centered column, the rest in a row */
    const targets = () => {
      const pills = list.filter((l) => l.pill)
      const rest = list.filter((l) => !l.pill)
      const gap = 12
      const colH = pills.reduce((s, l) => s + l.h + gap, -gap)
      const top = Math.max(24, (H - 90 - colH) / 2)
      const out = new Map<Matter.Body, { x: number; y: number }>()
      let y = top
      for (const l of pills) {
        out.set(l.body, { x: W / 2, y: y + l.h / 2 })
        y += l.h + gap
      }
      const rowW = rest.reduce((s, l) => s + l.w + 14, -14)
      let x = (W - rowW) / 2
      for (const l of rest) {
        out.set(l.body, { x: x + l.w / 2, y: H - 30 - l.h / 2 })
        x += l.w + 14
      }
      return out
    }

    let wasFixed = false
    let shake = 0
    const frame = (_t: number, dt: number) => {
      const isFixed = fixedRef.current
      const r = el.getBoundingClientRect()

      if (isFixed !== wasFixed) {
        wasFixed = isFixed
        engine.gravity.y = isFixed ? 0 : 1
        for (const l of list) {
          l.body.collisionFilter.mask = isFixed ? 0 : l.mask
          if (!isFixed) Body.setVelocity(l.body, { x: (Math.random() - 0.5) * 6, y: -2 - Math.random() * 4 })
        }
      }

      if (isFixed) {
        const tg = targets()
        for (const l of list) {
          const t = tg.get(l.body)
          if (!t || mc.body === l.body) continue
          const p = l.body.position
          const v = l.body.velocity
          Body.setVelocity(l.body, { x: v.x * 0.78 + (t.x - p.x) * 0.06, y: v.y * 0.78 + (t.y - p.y) * 0.06 })
          let a = l.body.angle % (Math.PI * 2)
          if (a > Math.PI) a -= Math.PI * 2
          if (a < -Math.PI) a += Math.PI * 2
          Body.setAngularVelocity(l.body, l.body.angularVelocity * 0.75 - a * 0.08)
        }
      } else {
        // cursor shoves bodies it passes through
        if (pointer.active && pointer.speed > 1) {
          const lx = pointer.x - r.left
          const ly = pointer.y - r.top
          for (const l of list) {
            const p = l.body.position
            const dx = p.x - lx
            const dy = p.y - ly
            const d = Math.hypot(dx, dy)
            const R = Math.max(l.w, l.h) / 2 + 70
            if (d < R && d > 0.1) {
              const f = (1 - d / R) * Math.min(pointer.speed, 30) * 0.00006 * l.body.mass
              Body.applyForce(l.body, p, { x: (dx / d) * f + pointer.vx * f * 0.02, y: (dy / d) * f + pointer.vy * f * 0.02 })
            }
          }
        }
        // a fast scroll shakes the pile
        shake += (Math.abs(scroll.v) - shake) * 0.2
        if (shake > 6) {
          const k = Math.min(shake, 40) * 0.025
          for (const l of list) {
            const v = l.body.velocity
            Body.setVelocity(l.body, { x: v.x + (Math.random() - 0.5) * k, y: v.y - Math.random() * k * 0.8 })
          }
        }
      }

      Engine.update(engine, Math.min(dt * 1000, 1000 / 50))

      for (const l of list) {
        const p = l.body.position
        l.el.style.transform = `translate3d(${p.x - l.w / 2}px,${p.y - l.h / 2}px,0) rotate(${l.body.angle}rad)`
      }
    }
    const stop = visibleTicker(el, frame, '150px')

    return () => {
      stop()
      io.disconnect()
      ro.disconnect()
      el.removeEventListener('touchstart', touchStart)
      el.removeEventListener('touchmove', touchMove)
      el.removeEventListener('touchend', touchEnd)
      Mouse.clearSourceEvents(mouse)
      el.removeEventListener('mousemove', m.mousemove)
      el.removeEventListener('mousedown', m.mousedown)
      el.removeEventListener('mouseup', m.mouseup)
      Composite.clear(world, false)
      Engine.clear(engine)
    }
  }, [reduced, extras.length])

  if (reduced) {
    return (
      <ul className={cn('m-0 flex list-none flex-wrap gap-3 p-0', className)}>
        {items.map((s) => (
          <li key={s} className="rounded-full border border-[var(--hx-line)] bg-[var(--hx-paper)] px-5 py-3 text-[15px]">
            {s}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div
      ref={box}
      data-cursor="drag"
      data-cursor-label="Throw"
      className={cn('relative touch-pan-y select-none overflow-hidden', className)}
    >
      {/* the symptoms are the real content; screen readers get them as a list */}
      <ul className="sr-only">
        {items.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
      {items.map((s) => (
        <div
          key={s}
          data-body="pill"
          aria-hidden
          className="absolute left-0 top-0 max-w-[72vw] rounded-2xl border md:max-w-none md:whitespace-nowrap md:rounded-full border-[var(--hx-line)] bg-[var(--hx-paper)] px-5 py-3 text-[14px] font-medium text-[var(--hx-ink)] opacity-0 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_10px_30px_-12px_rgb(22_21_26/0.35)] will-change-transform md:px-6 md:py-3.5 md:text-[16px]"
        >
          {s}
        </div>
      ))}
      {extras.map((x, i) => (
        <div
          key={i}
          data-body={x.kind}
          aria-hidden
          className={cn(
            'absolute left-0 top-0 opacity-0 will-change-transform',
            x.kind === 'sphere' && 'hv-sphere rounded-full shadow-[0_10px_24px_-10px_rgb(10_143_148/0.6)]',
            x.kind === 'ring' && 'rounded-full border-[7px] border-[#B9B7BF] shadow-[inset_0_2px_3px_rgb(255_255_255/0.9),inset_0_-2px_4px_rgb(0_0_0/0.25),0_8px_18px_-8px_rgb(0_0_0/0.35)] [background:radial-gradient(circle_at_30%_25%,transparent_55%,rgb(0_0_0/0.05))]',
            x.kind === 'block' && 'rounded-[10px] bg-[linear-gradient(145deg,#8B5CF6,#5B21B6)] shadow-[inset_0_1px_1px_rgb(255_255_255/0.45),0_10px_20px_-10px_rgb(91_33_182/0.7)]'
          )}
          style={{ width: x.size, height: x.size }}
        />
      ))}
    </div>
  )
}
