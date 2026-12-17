'use client'

/* ── LiquidRail ───────────────────────────────────────────────────────────────
   One canvas laid over `container` that redraws every descendant
   `[data-liquid-src]` as a WebGL plane locked to its DOM rect each frame (so
   GSAP transforms, pinning and horizontal scroll just work). Per plane:
   - viscous liquid-glass lens that follows the cursor with inertia
   - water-surface rings emitted along the cursor trail
   - RGB split + geometry bend driven by the rail's own horizontal velocity
     and the page scroll velocity, easing back to flat at rest
   The DOM <img> stays as the fallback and is only hidden once the texture is
   on the GPU. Rounded corners come from the element's (or parent's) radius. */

import * as React from 'react'
import * as THREE from 'three'
import { rendererIn, releaseRenderer } from '../core/renderer'
import { pointer, scroll, env, initInput, visibleTicker } from '../core/store'
import { COVER_UV } from '../core/glsl'

const RIPPLES = 10

const VERT = /* glsl */ `
uniform vec2 uSize;
uniform vec2 uVel;   // px/frame: x = horizontal (rail), y = vertical (page)
varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position * vec3(uSize, 1.0);
  float PI = 3.14159265;
  // drag: the middle trails the edges in the direction of travel
  p.x -= sin(uv.y * PI) * uVel.x * 0.9;
  p.y += sin(uv.x * PI) * uVel.y * 0.9;
  // slight shear so fast moves lean
  p.x -= (uv.y - 0.5) * uVel.y * 0.6;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`

const FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform vec2 uSize;
uniform float uIa;
uniform vec2 uMouse;   // uv, smoothed
uniform float uHover;  // 0..1 smoothed
uniform vec2 uVel;
uniform float uTime;
uniform float uRadius;
uniform float uReady;
uniform vec3 uRipples[${RIPPLES}];   // uv.x, uv.y, birth time
varying vec2 vUv;
${COVER_UV}
float sdRound(vec2 p, vec2 b, float r){ vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
void main(){
  vec2 px = vUv * uSize;

  // water rings
  vec2 disp = vec2(0.0);
  float ringLight = 0.0;
  for (int i = 0; i < ${RIPPLES}; i++){
    vec3 r = uRipples[i];
    float age = uTime - r.z;
    if (age < 0.0 || age > 1.8) continue;
    vec2 d = px - r.xy * uSize;
    float dist = length(d);
    float rad = age * 320.0;
    float w = exp(-pow((dist - rad) / 22.0, 2.0)) * (1.0 - age / 1.8);
    float s = sin((dist - rad) * 0.25);
    disp += normalize(d + 1e-4) * w * s;
    ringLight += w * max(s, 0.0);
  }

  // viscous lens around the cursor
  vec2 dm = px - uMouse * uSize;
  float sigma = 0.3 * min(uSize.x, uSize.y);
  float lens = uHover * exp(-dot(dm, dm) / (2.0 * sigma * sigma));

  vec2 uv = vUv;
  uv -= (dm / uSize) * lens * 0.22;            // magnify under the cursor
  uv += disp * 0.012;
  uv = (uv - 0.5) * (1.0 - uHover * 0.06) + 0.5; // soft zoom on hover
  uv = coverUv(uv, uSize.x / uSize.y, uIa);

  vec2 dir = normalize(uVel + vec2(1e-4, 0.0));
  float ca = clamp(length(uVel) * 0.0011, 0.0, 0.03) + lens * 0.006 + length(disp) * 0.004;
  vec3 col = vec3(
    texture2D(uTex, uv + dir * ca).r,
    texture2D(uTex, uv).g,
    texture2D(uTex, uv - dir * ca).b
  );

  // liquid glass highlight: rim of the lens + ring crests
  float rim = lens * (1.0 - lens) * 4.0;
  col += vec3(0.9, 1.0, 1.0) * (rim * 0.05 + ringLight * 0.08);

  float sd = sdRound(px - uSize * 0.5, uSize * 0.5, uRadius);
  float a = (1.0 - smoothstep(-1.0, 0.5, sd)) * uReady;
  gl_FragColor = vec4(col, a);
}
`

type Item = {
  el: HTMLElement
  img: HTMLImageElement | null
  mesh: THREE.Mesh
  mat: THREE.ShaderMaterial
  tex: THREE.Texture | null
  prevLeft: number
  vx: number
  vy: number
  hover: number
  mouse: THREE.Vector2
  ripples: THREE.Vector3[]
  rip: number
  lastEmit: THREE.Vector2
  ready: number
  radius: number
}

function radiusOf(el: HTMLElement) {
  let r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0
  if (!r && el.parentElement) r = parseFloat(getComputedStyle(el.parentElement).borderTopLeftRadius) || 0
  return r
}

export function LiquidRail({ container }: { container: React.RefObject<HTMLElement | null> }) {
  const canvas = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    initInput()
    const root = container.current
    const cv = canvas.current
    if (!root || !cv || env.reduced) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = rendererIn(cv, { alpha: true, antialias: true })
    } catch {
      return
    }
    renderer.setPixelRatio(env.dpr)
    renderer.setClearColor(0x000000, 0)
    const scene = new THREE.Scene()
    const cam = new THREE.OrthographicCamera(0, 1, 0, -1, -100, 100)
    const geo = new THREE.PlaneGeometry(1, 1, 32, 32)
    const loader = new THREE.TextureLoader()
    const items: Item[] = []
    let disposed = false

    const add = (el: HTMLElement) => {
      const src = el.dataset.liquidSrc
      if (!src) return
      const img = el instanceof HTMLImageElement ? el : el.querySelector('img')
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        depthTest: false,
        uniforms: {
          uTex: { value: null },
          uSize: { value: new THREE.Vector2(1, 1) },
          uIa: { value: 1 },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uHover: { value: 0 },
          uVel: { value: new THREE.Vector2() },
          uTime: { value: 0 },
          uRadius: { value: 0 },
          uReady: { value: 0 },
          uRipples: { value: Array.from({ length: RIPPLES }, () => new THREE.Vector3(0, 0, -10)) },
        },
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.frustumCulled = false
      mesh.visible = false
      scene.add(mesh)
      const it: Item = {
        el,
        img,
        mesh,
        mat,
        tex: null,
        prevLeft: el.getBoundingClientRect().left,
        vx: 0,
        vy: 0,
        hover: 0,
        mouse: new THREE.Vector2(0.5, 0.5),
        ripples: mat.uniforms.uRipples.value as THREE.Vector3[],
        rip: 0,
        lastEmit: new THREE.Vector2(-1e4, -1e4),
        ready: 0,
        radius: radiusOf(el),
      }
      items.push(it)
      loader.load(src, (tex) => {
        if (disposed) {
          tex.dispose()
          return
        }
        tex.minFilter = THREE.LinearFilter
        tex.generateMipmaps = false
        const im = tex.image as HTMLImageElement
        it.tex = tex
        mat.uniforms.uTex.value = tex
        mat.uniforms.uIa.value = im.naturalWidth / im.naturalHeight
        renderer.initTexture(tex)
        it.ready = 0.0001
      })
    }

    const scan = () => {
      root.querySelectorAll<HTMLElement>('[data-liquid-src]').forEach((el) => {
        if (!items.some((i) => i.el === el)) add(el)
      })
    }
    scan()

    let W = 1, H = 1
    const resize = () => {
      const r = root.getBoundingClientRect()
      W = Math.max(1, r.width)
      H = Math.max(1, r.height)
      renderer.setSize(W, H, false)
      cam.left = 0
      cam.right = W
      cam.top = 0
      cam.bottom = -H
      cam.updateProjectionMatrix()
      for (const it of items) it.radius = radiusOf(it.el)
      scan()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(root)

    let time = 0
    const stop = visibleTicker(root, (_t, dt) => {
      time += dt
      const step = Math.min(dt * 60, 2)
      const cr = cv.getBoundingClientRect()
      for (const it of items) {
        const r = it.el.getBoundingClientRect()
        const x = r.left - cr.left
        const y = r.top - cr.top
        const onScreen = x + r.width > -50 && x < W + 50 && y + r.height > -50 && y < H + 50 && r.width > 0
        // velocity from the element's own motion (rail) + page scroll
        const dl = r.left - it.prevLeft
        it.prevLeft = r.left
        it.vx += (dl - it.vx) * 0.12 * step
        it.vy += (-scroll.v - it.vy) * 0.12 * step
        if (Math.abs(it.vx) < 0.01) it.vx = 0
        if (Math.abs(it.vy) < 0.01) it.vy = 0

        if (it.ready > 0 && it.ready < 1) {
          it.ready = Math.min(1, it.ready + dt * 3)
          if (it.ready >= 1 && it.img) it.img.style.opacity = '0'
        }
        it.mesh.visible = onScreen && it.ready > 0
        if (!it.mesh.visible) continue

        const u = it.mat.uniforms
        it.mesh.position.set(x + r.width / 2, -(y + r.height / 2), 0)
        u.uSize.value.set(r.width, r.height)
        const lx = (pointer.x - r.left) / r.width
        const ly = 1 - (pointer.y - r.top) / r.height
        const inside = !env.touch && pointer.active && lx >= 0 && lx <= 1 && ly >= 0 && ly <= 1
        it.hover += ((inside ? 1 : 0) - it.hover) * 0.07 * step
        if (inside) {
          it.mouse.x += (lx - it.mouse.x) * 0.09 * step
          it.mouse.y += (ly - it.mouse.y) * 0.09 * step
          const ex = lx * r.width
          const ey = ly * r.height
          if (Math.hypot(ex - it.lastEmit.x, ey - it.lastEmit.y) > 46) {
            it.lastEmit.set(ex, ey)
            it.ripples[it.rip % RIPPLES].set(lx, ly, time)
            it.rip++
          }
        } else {
          it.lastEmit.set(-1e4, -1e4)
        }
        u.uMouse.value.copy(it.mouse)
        u.uHover.value = it.hover
        u.uVel.value.set(Math.max(-40, Math.min(40, it.vx)), Math.max(-40, Math.min(40, it.vy)))
        u.uTime.value = time
        u.uRadius.value = it.radius
        u.uReady.value = it.ready
      }
      renderer.render(scene, cam)
    })

    return () => {
      disposed = true
      stop()
      ro.disconnect()
      for (const it of items) {
        it.mat.dispose()
        it.tex?.dispose()
        if (it.img) it.img.style.opacity = ''
      }
      geo.dispose()
      releaseRenderer(renderer)
    }
  }, [container])

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 z-[1] h-full w-full" />
}
