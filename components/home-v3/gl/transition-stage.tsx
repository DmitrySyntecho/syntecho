'use client'

/* ── TransitionStage ──────────────────────────────────────────────────────────
   One canvas that shows images[index]. When `index` changes it runs one of the
   twelve transitions from gl/transitions.ts (the `effect` prop, or the next in
   the cycle) from whatever is on screen to the new image. At rest the picture
   leans toward the cursor with a faint viscous ripple. */

import * as React from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { cn } from '@/lib/utils'
import { initInput, pointer, env, visibleTicker } from '../core/store'
import { FULLSCREEN_VERT } from '../core/glsl'
import { buildTransitionShader, TRANSITIONS } from './transitions'

type Api = { show: (i: number, effect: number) => void }

export function TransitionStage({
  images,
  index,
  className,
  effect,
  onEffect,
}: {
  images: string[]
  index: number
  className?: string
  /** force a transition (0..11); otherwise each change uses the next one */
  effect?: number
  /** called with the effect index used for each transition */
  onEffect?: (fx: number) => void
}) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const api = React.useRef<Api | null>(null)
  const cycle = React.useRef(-1)
  const first = React.useRef(true)
  const startIndex = React.useRef(index)

  React.useEffect(() => {
    initInput()
    const host = wrap.current
    if (!host) return

    const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false, powerPreference: 'high-performance' })
    renderer.setPixelRatio(env.dpr)
    renderer.setClearColor(0xf3f1ec, 1)
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.Camera()
    const blank = new THREE.DataTexture(new Uint8Array([243, 241, 236, 255]), 1, 1)
    blank.needsUpdate = true

    const uniforms = {
      uA: { value: blank as THREE.Texture },
      uB: { value: blank as THREE.Texture },
      uP: { value: 0 },
      uEffect: { value: 0 },
      uAspect: { value: 1 },
      uAspA: { value: 1 },
      uAspB: { value: 1 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMouseVel: { value: new THREE.Vector2(0, 0) },
      uTime: { value: 0 },
      uIdle: { value: env.reduced ? 0 : 1 },
    }
    const material = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: buildTransitionShader(),
      uniforms,
      depthTest: false,
      depthWrite: false,
    })
    const geometry = new THREE.PlaneGeometry(2, 2)
    scene.add(new THREE.Mesh(geometry, material))

    // preload every texture up front so a hover never waits on the network
    const loader = new THREE.TextureLoader()
    const textures: (THREE.Texture | null)[] = images.map(() => null)
    const aspects = images.map(() => 1)
    let current = startIndex.current
    let dirty = true
    images.forEach((src, i) => {
      loader.load(src, (t) => {
        t.minFilter = THREE.LinearFilter
        t.generateMipmaps = false
        t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
        textures[i] = t
        const img = t.image as HTMLImageElement
        aspects[i] = img.width / img.height
        if (i === current && uniforms.uP.value === 0) {
          uniforms.uA.value = t
          uniforms.uAspA.value = aspects[i]
          dirty = true
        }
      })
    })

    let tween: gsap.core.Tween | null = null
    const show = (i: number, fx: number) => {
      const next = textures[i]
      current = i
      if (!next) return // its onload will paint it
      tween?.kill()
      // whatever is on screen right now becomes the outgoing image
      if (uniforms.uP.value > 0.5) {
        uniforms.uA.value = uniforms.uB.value
        uniforms.uAspA.value = uniforms.uAspB.value
      }
      uniforms.uB.value = next
      uniforms.uAspB.value = aspects[i]
      uniforms.uEffect.value = fx
      if (env.reduced) {
        uniforms.uA.value = next
        uniforms.uAspA.value = aspects[i]
        uniforms.uP.value = 0
        dirty = true
        return
      }
      uniforms.uP.value = 0
      tween = gsap.to(uniforms.uP, {
        value: 1,
        duration: 1.25,
        ease: 'none', // each shader eases internally
        onComplete: () => {
          uniforms.uA.value = next
          uniforms.uAspA.value = aspects[i]
          uniforms.uP.value = 0
          tween = null
        },
      })
    }
    api.current = { show }

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      uniforms.uAspect.value = w / h
      dirty = true
    }
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    resize()

    const target = new THREE.Vector2(0.5, 0.5)
    let lastMx = 0.5
    let lastMy = 0.5
    const stop = visibleTicker(host, (t) => {
      const r = host.getBoundingClientRect()
      if (pointer.active && !env.touch) {
        target.set((pointer.x - r.left) / r.width, 1 - (pointer.y - r.top) / r.height)
        target.x = Math.min(1.2, Math.max(-0.2, target.x))
        target.y = Math.min(1.2, Math.max(-0.2, target.y))
      } else target.set(0.5, 0.5)
      const m = uniforms.uMouse.value
      m.lerp(target, 0.06)
      uniforms.uMouseVel.value.set((m.x - lastMx) * 10, (m.y - lastMy) * 10)
      const moving = Math.abs(m.x - lastMx) + Math.abs(m.y - lastMy) > 0.00005
      lastMx = m.x
      lastMy = m.y
      uniforms.uTime.value = t
      const running = tween !== null
      if (!env.reduced) uniforms.uIdle.value += ((running ? 0.35 : 1) - uniforms.uIdle.value) * 0.08
      // the ripple keeps moving, so render while visible; cheap full-screen quad
      if (running || moving || dirty || !env.reduced) {
        renderer.render(scene, camera)
        dirty = false
      }
    })

    return () => {
      stop()
      ro.disconnect()
      tween?.kill()
      api.current = null
      textures.forEach((t) => t?.dispose())
      blank.dispose()
      geometry.dispose()
      material.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
    // images are a static list per mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.join('|')])

  React.useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    const fx = effect ?? (cycle.current = (cycle.current + 1) % TRANSITIONS.length)
    api.current?.show(index, fx)
    onEffect?.(fx)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index])

  return <div ref={wrap} className={cn('relative overflow-hidden', className)} aria-hidden />
}
