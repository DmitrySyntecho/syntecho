'use client'

/* ── WorkCarousel ─────────────────────────────────────────────────────────────
   Project screenshots as planes on the outside of a large cylinder, endless in
   both directions. Drag (mouse, pen, touch) or horizontal wheel throws it with
   inertia; when it slows it settles on the nearest project. Speed bends the
   planes like paper and splits their colour channels a touch. The centred
   project is larger and catches a light that follows the cursor across it.

   The section drives it through a handle: go(±1), goTo(i), and for the case
   transition flatten(i) → getRect(i) → setHidden(i) so a DOM copy can take
   over from exactly where the plane sits on screen. */

import * as React from 'react'
import * as THREE from 'three'
import gsap from 'gsap'
import { cn } from '@/lib/utils'
import { initInput, pointer, env, visibleTicker } from '../core/store'

export type WorkCarouselHandle = {
  go: (d: number) => void
  goTo: (i: number) => void
  /** screen rect (viewport px) of plane i as currently drawn */
  getRect: (i: number) => DOMRect | null
  /** hide one plane while its DOM twin is on screen (null = show all) */
  setHidden: (i: number | null) => void
  /** turn plane i square to the camera and flatten its bend; resolves when done */
  flatten: (i: number) => Promise<void>
  unflatten: () => void
}

const W = 2.4
const H = W * (9 / 16)
const S = 2.85 // spacing between plane centres along the arc
const R = 7.5 // cylinder radius
const FOV = 32

const VERT = /* glsl */ `
uniform float uBend;
uniform float uFlat;
uniform float uTime;
varying vec2 vUv;
varying float vShade;
void main(){
  vUv = uv;
  vec3 p = position;
  float x = p.x / ${(W / 2).toFixed(3)};
  float b = uBend * (1.0 - uFlat);
  // paper bend: edges fall back, and lead/trail edges curl opposite ways
  p.z -= x*x*abs(b)*0.55;
  p.z += x*b*0.22;
  p.y += sin(x*3.14159)*b*0.06;
  vShade = 1.0 - abs(x*b)*0.35;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform float uShift;
uniform float uActive;
uniform float uHover;
uniform float uOpacity;
uniform float uLoaded;
uniform vec2 uMouse;
varying vec2 vUv;
varying float vShade;
void main(){
  vec2 uv = vUv;
  vec2 d = vec2(uShift, 0.0);
  vec3 col = vec3(
    texture2D(uTex, uv + d).r,
    texture2D(uTex, uv).g,
    texture2D(uTex, uv - d).b
  );
  col = mix(vec3(0.11, 0.10, 0.13), col, uLoaded);
  // inactive planes sit in the dark, the centred one is lit
  col *= mix(0.42, 1.0, uActive) * vShade;
  // cursor-follow specular: a soft hotspot plus a diagonal sheen band
  vec2 m = uMouse;
  float dm = length((uv - m) * vec2(1.78, 1.0));
  float spot = exp(-dm*dm*5.0) * 0.22;
  float band = smoothstep(0.12, 0.0, abs((uv.x + uv.y*0.6) - (m.x + m.y*0.6))) * 0.09;
  col += (spot + band) * (0.35 + 0.65*uActive) * (0.4 + 0.6*uHover);
  // rounded corners
  vec2 asp = vec2(${(W / H).toFixed(4)}, 1.0);
  float r = 0.035;
  vec2 q = abs(uv - 0.5)*asp - (asp*0.5 - r);
  float sd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float a = 1.0 - smoothstep(-0.003, 0.003, sd);
  // hairline rim
  float rim = smoothstep(0.006, 0.0, abs(sd + 0.004)) * 0.18 * uActive;
  col += rim;
  gl_FragColor = vec4(col, a * uOpacity);
}
`

type Props = {
  images: string[]
  className?: string
  onActive?: (i: number) => void
  onOpen?: (i: number) => void
  label?: string
}

export const WorkCarousel = React.forwardRef<WorkCarouselHandle, Props>(function WorkCarousel(
  { images, className, onActive, onOpen, label = 'Selected work' },
  ref
) {
  const host = React.useRef<HTMLDivElement>(null)
  const handle = React.useRef<WorkCarouselHandle | null>(null)
  const cb = React.useRef({ onActive, onOpen })
  cb.current = { onActive, onOpen }

  React.useImperativeHandle(ref, () => ({
    go: (d) => handle.current?.go(d),
    goTo: (i) => handle.current?.goTo(i),
    getRect: (i) => handle.current?.getRect(i) ?? null,
    setHidden: (i) => handle.current?.setHidden(i),
    flatten: (i) => handle.current?.flatten(i) ?? Promise.resolve(),
    unflatten: () => handle.current?.unflatten(),
  }))

  React.useEffect(() => {
    initInput()
    const el = host.current
    if (!el) return
    const N = images.length
    const L = N * S

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(env.dpr)
    renderer.setClearColor(0x000000, 0)
    const canvas = renderer.domElement
    canvas.setAttribute('aria-hidden', 'true')
    canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    el.appendChild(canvas)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100)
    camera.position.set(0, 0, 6)

    const geometry = new THREE.PlaneGeometry(W, H, 40, 12)
    const loader = new THREE.TextureLoader()
    const meshes: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>[] = []
    const textures: THREE.Texture[] = []
    images.forEach((src) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          uTex: { value: null },
          uBend: { value: 0 },
          uFlat: { value: 0 },
          uTime: { value: 0 },
          uShift: { value: 0 },
          uActive: { value: 0 },
          uHover: { value: 0 },
          uOpacity: { value: 1 },
          uLoaded: { value: 0 },
          uMouse: { value: new THREE.Vector2(0.3, 0.75) },
        },
      })
      const tex = loader.load(src, () => gsap.to(mat.uniforms.uLoaded, { value: 1, duration: 0.8 }))
      tex.minFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      tex.anisotropy = 4
      textures.push(tex)
      mat.uniforms.uTex.value = tex
      const mesh = new THREE.Mesh(geometry, mat)
      scene.add(mesh)
      meshes.push(mesh)
    })

    /* ── motion state ── */
    let offset = 0
    let vel = 0
    let smoothVel = 0
    let lastOffset = 0
    let dragging = false
    let lastX = 0
    let downX = 0
    let downY = 0
    let moved = 0
    let snapTarget: number | null = null
    let active = -1
    let hidden: number | null = null
    const focus = { i: -1, k: 0 }
    let perPx = 0.01
    let hoverIndex = -1

    const mod = (a: number, n: number) => ((a % n) + n) % n
    const wrapX = (i: number) => mod(i * S - offset + L / 2, L) - L / 2

    const resize = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      const aspect = w / h
      camera.aspect = aspect
      // fit ~2.6 spacings across on wide screens, ~1.15 on narrow ones
      const worldW = aspect > 1.3 ? S * 2.5 : S * 1.12
      const worldH = Math.max(worldW / aspect, H * 1.55)
      camera.position.z = worldH / (2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)))
      camera.updateProjectionMatrix()
      perPx = (worldH * aspect) / w
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    /* ── input ── */
    const raycaster = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const hit = (cx: number, cy: number) => {
      const r = el.getBoundingClientRect()
      ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1)
      raycaster.setFromCamera(ndc, camera)
      const hits = raycaster.intersectObjects(meshes, false)
      const h0 = hits.find((h) => (h.object as THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>).material.uniforms.uOpacity.value > 0.3)
      if (!h0) return null
      return { index: meshes.indexOf(h0.object as (typeof meshes)[number]), uv: h0.uv }
    }

    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return
      dragging = true
      snapTarget = null
      vel = 0
      lastX = downX = e.clientX
      downY = e.clientY
      moved = 0
      el.setPointerCapture(e.pointerId)
      el.dataset.dragging = 'true'
    }
    const onMove = (e: PointerEvent) => {
      if (!dragging) return
      const dx = e.clientX - lastX
      lastX = e.clientX
      moved = Math.max(moved, Math.hypot(e.clientX - downX, e.clientY - downY))
      const d = -dx * perPx * 1.15
      offset += d
      vel = vel * 0.5 + d * 0.5
    }
    const onUp = (e: PointerEvent) => {
      if (!dragging) return
      dragging = false
      delete el.dataset.dragging
      try {
        el.releasePointerCapture(e.pointerId)
      } catch {}
      if (moved < 6) {
        vel = 0
        const h0 = hit(e.clientX, e.clientY)
        if (h0) cb.current.onOpen?.(h0.index)
      }
      if (env.reduced) vel = 0
    }
    const onWheel = (e: WheelEvent) => {
      const dx = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.shiftKey ? e.deltaY : 0
      if (!dx) return
      e.preventDefault()
      snapTarget = null
      vel += dx * perPx * 0.06
    }
    el.addEventListener('pointerdown', onDown)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerup', onUp)
    el.addEventListener('pointercancel', onUp)
    el.addEventListener('wheel', onWheel, { passive: false })

    /* ── handle ── */
    const nearestOf = (i: number) => {
      const base = Math.round(offset / S)
      let diff = mod(i - base, N)
      if (diff > N / 2) diff -= N
      return (base + diff) * S
    }
    const v3 = new THREE.Vector3()
    handle.current = {
      go: (d) => {
        vel = 0
        const base = snapTarget !== null ? snapTarget / S : Math.round(offset / S)
        snapTarget = (base + d) * S
        if (env.reduced) offset = snapTarget
      },
      goTo: (i) => {
        vel = 0
        snapTarget = nearestOf(i)
        if (env.reduced) offset = snapTarget
      },
      getRect: (i) => {
        const m = meshes[i]
        if (!m) return null
        place()
        m.updateMatrixWorld(true)
        const r = el.getBoundingClientRect()
        let x0 = Infinity,
          y0 = Infinity,
          x1 = -Infinity,
          y1 = -Infinity
        for (const [cx, cy] of [
          [-W / 2, -H / 2],
          [W / 2, -H / 2],
          [W / 2, H / 2],
          [-W / 2, H / 2],
        ]) {
          v3.set(cx, cy, 0).applyMatrix4(m.matrixWorld).project(camera)
          const sx = r.left + ((v3.x + 1) / 2) * r.width
          const sy = r.top + ((1 - v3.y) / 2) * r.height
          x0 = Math.min(x0, sx)
          y0 = Math.min(y0, sy)
          x1 = Math.max(x1, sx)
          y1 = Math.max(y1, sy)
        }
        return new DOMRect(x0, y0, x1 - x0, y1 - y0)
      },
      setHidden: (i) => {
        hidden = i
      },
      flatten: (i) =>
        new Promise<void>((resolve) => {
          focus.i = i
          snapTarget = nearestOf(i)
          if (env.reduced) {
            offset = snapTarget
            focus.k = 1
            return resolve()
          }
          gsap.to(focus, { k: 1, duration: 0.55, ease: 'expo.inOut', onComplete: () => resolve() })
        }),
      unflatten: () => {
        gsap.to(focus, { k: 0, duration: 0.6, ease: 'expo.out', onComplete: () => (focus.i = -1) })
      },
    }

    /* ── per-frame placement ── */
    const place = () => {
      for (let i = 0; i < N; i++) {
        const m = meshes[i]
        const u = m.material.uniforms
        const x = wrapX(i)
        const theta = x / R
        const f = focus.i === i ? focus.k : 0
        m.position.set(R * Math.sin(theta), 0, R * Math.cos(theta) - R + f * 0.35)
        m.rotation.y = theta * 0.85 * (1 - f)
        const a = Math.max(0, 1 - Math.abs(x) / S)
        const ea = a * a * (3 - 2 * a)
        const sc = 0.9 + 0.2 * ea + f * 0.08
        m.scale.set(sc, sc, 1)
        u.uActive.value = ea
        u.uFlat.value = f
        // fade toward the wrap seam so planes never pop
        const edge = Math.abs(x) / (L / 2)
        const seam = 1 - Math.min(1, Math.max(0, (edge - 0.62) / 0.3))
        u.uOpacity.value += ((hidden === i ? 0 : seam) - u.uOpacity.value) * (hidden === i ? 1 : 0.2)
        m.renderOrder = Math.round(100 - Math.abs(x) * 10)
      }
    }

    const sheenTarget = new THREE.Vector2()
    const stop = visibleTicker(el, (t) => {
      if (!dragging) {
        if (snapTarget !== null) {
          offset += (snapTarget - offset) * 0.085
          if (Math.abs(snapTarget - offset) < 0.0005) {
            offset = snapTarget
            snapTarget = null
          }
        } else if (Math.abs(vel) > 0.0015) {
          offset += vel
          vel *= 0.935
        } else {
          vel = 0
          const tgt = Math.round(offset / S) * S
          offset += (tgt - offset) * 0.075
        }
      }
      const dv = offset - lastOffset
      lastOffset = offset
      smoothVel += (dv - smoothVel) * 0.18
      const bend = env.reduced ? 0 : Math.max(-1, Math.min(1, smoothVel * 7))
      const shift = env.reduced ? 0 : Math.max(-0.012, Math.min(0.012, smoothVel * 0.06))

      const a = mod(Math.round(offset / S), N)
      if (a !== active) {
        active = a
        cb.current.onActive?.(a)
      }

      // hover raycast (fine pointers only)
      hoverIndex = -1
      let uvHit: THREE.Vector2 | undefined
      if (!env.touch && pointer.active) {
        const r = el.getBoundingClientRect()
        if (pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom) {
          const h0 = hit(pointer.x, pointer.y)
          if (h0) {
            hoverIndex = h0.index
            uvHit = h0.uv
          }
        }
      }
      const want = dragging ? 'drag' : hoverIndex >= 0 ? 'view' : 'drag'
      if (el.dataset.cursor !== want) {
        el.dataset.cursor = want
        el.dataset.cursorLabel = want === 'view' ? 'View' : 'Drag'
      }

      place()
      for (let i = 0; i < N; i++) {
        const u = meshes[i].material.uniforms
        u.uBend.value = bend
        u.uShift.value = shift
        u.uTime.value = t
        const isHover = hoverIndex === i
        u.uHover.value += ((isHover ? 1 : 0.35) - u.uHover.value) * 0.1
        if (isHover && uvHit) sheenTarget.copy(uvHit)
        else sheenTarget.set(0.28 + Math.sin(t * 0.4 + i) * 0.08, 0.78)
        ;(u.uMouse.value as THREE.Vector2).lerp(sheenTarget, isHover ? 0.18 : 0.04)
      }
      renderer.render(scene, camera)
    })

    return () => {
      stop()
      ro.disconnect()
      handle.current = null
      el.removeEventListener('pointerdown', onDown)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerup', onUp)
      el.removeEventListener('pointercancel', onUp)
      el.removeEventListener('wheel', onWheel)
      gsap.killTweensOf(focus)
      meshes.forEach((m) => {
        gsap.killTweensOf(m.material.uniforms.uLoaded)
        m.material.dispose()
      })
      textures.forEach((t) => t.dispose())
      geometry.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [images.join('|')])

  return (
    <div
      ref={host}
      className={cn('relative select-none [touch-action:pan-y]', className)}
      data-cursor="drag"
      data-cursor-label="Drag"
      aria-label={label}
    />
  )
})
