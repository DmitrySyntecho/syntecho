'use client'

/* ── ParticleImage ────────────────────────────────────────────────────────────
   An image rebuilt from ~50k GPU particles (GPGPU position/velocity textures).
   - Sampling is weighted by how far each pixel sits from the backdrop colour
     (estimated from the image border) plus saturation, so the object forms and
     the studio wall stays sparse.
   - Each particle has mass, springs to its home pixel, is repelled by the
     cursor and stirred by curl noise in proportion to how disturbed it is.
   - `morph` (0..1 ref) moves homes + colours to a second image: one picture
     turns into another through the particles.
   - First time it scrolls into view the cloud assembles into the image. */

import * as React from 'react'
import * as THREE from 'three'
import { rendererIn, releaseRenderer } from '../core/renderer'
import { GPUComputationRenderer, type Variable } from 'three/examples/jsm/misc/GPUComputationRenderer.js'
import { cn } from '@/lib/utils'
import { pointer, env, initInput, visibleTicker, pick } from '../core/store'
import { SIMPLEX3, CURL3 } from '../core/glsl'

type Sampled = { homes: Float32Array; colors: Float32Array; aspect: number; coverage: number }

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((res, rej) => {
    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.decoding = 'async'
    img.onload = () => res(img)
    img.onerror = rej
    img.src = src
  })
}

/** Weighted sample of N points from an image. homes are 0..1 uv (y up). */
function sampleImage(img: HTMLImageElement, n: number): Sampled {
  const aspect = img.naturalWidth / img.naturalHeight
  const W = 320
  const H = Math.max(1, Math.round(W / aspect))
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(img, 0, 0, W, H)
  const d = ctx.getImageData(0, 0, W, H).data

  // backdrop colour = average of the border
  let br = 0, bg = 0, bb = 0, bn = 0
  const edge = (x: number, y: number) => {
    const i = (y * W + x) * 4
    br += d[i]; bg += d[i + 1]; bb += d[i + 2]; bn++
  }
  for (let x = 0; x < W; x++) { edge(x, 0); edge(x, H - 1) }
  for (let y = 0; y < H; y++) { edge(0, y); edge(W - 1, y) }
  br /= bn * 255; bg /= bn * 255; bb /= bn * 255

  const weights = new Float32Array(W * H)
  let total = 0
  let strong = 0
  for (let i = 0; i < W * H; i++) {
    const r = d[i * 4] / 255, g = d[i * 4 + 1] / 255, b = d[i * 4 + 2] / 255
    const dist = Math.hypot(r - br, g - bg, b - bb)
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b)
    const sat = mx > 0 ? (mx - mn) / mx : 0
    const s = Math.min(1, Math.max(0, (dist - 0.06) / 0.28)) + sat * 0.6
    const w = 0.015 + Math.pow(Math.min(s, 1.4), 1.5)
    weights[i] = w
    total += w
    if (s > 0.3) strong++
  }
  // CDF
  const cdf = new Float32Array(W * H)
  let acc = 0
  for (let i = 0; i < W * H; i++) { acc += weights[i]; cdf[i] = acc / total }

  const homes = new Float32Array(n * 2)
  const colors = new Float32Array(n * 3)
  for (let k = 0; k < n; k++) {
    const r = Math.random()
    let lo = 0, hi = cdf.length - 1
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cdf[mid] < r) lo = mid + 1; else hi = mid }
    const x = lo % W, y = (lo / W) | 0
    homes[k * 2] = (x + Math.random()) / W
    homes[k * 2 + 1] = 1 - (y + Math.random()) / H
    colors[k * 3] = d[lo * 4] / 255
    colors[k * 3 + 1] = d[lo * 4 + 1] / 255
    colors[k * 3 + 2] = d[lo * 4 + 2] / 255
  }
  return { homes, colors, aspect, coverage: Math.max(0.15, strong / (W * H)) }
}

/** Re-express uv of an image with aspect a2 inside a box of aspect a1 (contain). */
function fitInto(homes: Float32Array, a2: number, a1: number) {
  const out = new Float32Array(homes.length)
  const sx = a2 > a1 ? 1 : a2 / a1
  const sy = a2 > a1 ? a1 / a2 : 1
  for (let i = 0; i < homes.length; i += 2) {
    out[i] = (homes[i] - 0.5) * sx + 0.5
    out[i + 1] = (homes[i + 1] - 0.5) * sy + 0.5
  }
  return out
}

const VELOCITY = /* glsl */ `
uniform sampler2D tHome1;
uniform sampler2D tHome2;
uniform float uMorph;
uniform float uTime;
uniform float uStep;
uniform float uIntro;
uniform vec4 uFit;      // center x,y (px), width, height (px)
uniform vec2 uMouse;    // px, canvas space (origin centre, y up)
uniform vec2 uMouseVel; // px/frame
uniform float uRadius;
uniform float uMouseOn;
${SIMPLEX3}
${CURL3}
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 p = texture2D(texturePosition, uv);
  vec4 v = texture2D(textureVelocity, uv);
  vec2 hn = mix(texture2D(tHome1, uv).xy, texture2D(tHome2, uv).xy, uMorph);
  vec3 home = vec3(uFit.xy + (hn - 0.5) * uFit.zw, 0.0);
  float mass = p.w;

  vec3 toHome = home - p.xyz;
  vec3 f = toHome * 0.018 * uIntro;

  // cursor field: radial push + a share of the cursor's own motion
  vec2 d = p.xy - uMouse;
  float dist = length(d);
  float fall = uMouseOn * smoothstep(uRadius, 0.0, dist);
  fall *= fall;
  f.xy += normalize(d + 1e-4) * fall * 5.5;
  f.xy += uMouseVel * fall * 0.12;
  f.z += fall * 7.0 * (fract(mass * 37.1) - 0.3);

  // turbulence where the field is disturbed (and mid-morph)
  float disturbed = clamp(length(toHome) / uRadius, 0.0, 1.2);
  float morphing = 4.0 * uMorph * (1.0 - uMorph);
  vec3 curl = curlNoise(p.xyz * 0.0045 + vec3(0.0, 0.0, uTime * 0.12));
  f += curl * (disturbed * 0.9 + fall * 1.6 + morphing * 1.4 + (1.0 - uIntro) * 1.2);

  v.xyz += f / mass * uStep;
  v.xyz *= pow(0.885, uStep);
  gl_FragColor = v;
}
`

const POSITION = /* glsl */ `
uniform float uStep;
void main(){
  vec2 uv = gl_FragCoord.xy / resolution.xy;
  vec4 p = texture2D(texturePosition, uv);
  vec4 v = texture2D(textureVelocity, uv);
  p.xyz += v.xyz * uStep;
  gl_FragColor = p;
}
`

const POINTS_VERT = /* glsl */ `
uniform sampler2D tPos;
uniform sampler2D tVel;
uniform float uSize;
uniform float uMorph;
attribute vec2 reference;
attribute vec3 c1;
attribute vec3 c2;
attribute float rnd;
varying vec3 vCol;
void main(){
  vec3 p = texture2D(tPos, reference).xyz;
  float sp = length(texture2D(tVel, reference).xyz);
  vCol = mix(c1, c2, uMorph);
  float s = uSize * (0.7 + rnd * 0.6) * (1.0 - clamp(sp * 0.03, 0.0, 0.45)) * (1.0 + clamp(p.z * 0.004, -0.4, 0.8));
  gl_PointSize = max(s, 1.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.xy, 0.0, 1.0);
}
`

const POINTS_FRAG = /* glsl */ `
varying vec3 vCol;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.32, d);
  if (a < 0.02) discard;
  gl_FragColor = vec4(vCol, a);
}
`

export function ParticleImage({
  src,
  toSrc,
  className,
  alt = '',
  morph,
}: {
  src: string
  toSrc?: string
  className?: string
  alt?: string
  morph?: React.MutableRefObject<number>
}) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const canvas = React.useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = React.useState(false)
  const [fallback, setFallback] = React.useState(false)

  React.useEffect(() => {
    initInput()
    if (env.reduced) {
      setFallback(true)
      return
    }
    const el = wrap.current
    const cv = canvas.current
    if (!el || !cv) return
    let disposed = false
    let cleanup = () => {}

    ;(async () => {
      let imgA: HTMLImageElement, imgB: HTMLImageElement | null = null
      try {
        imgA = await loadImage(src)
        if (toSrc) imgB = await loadImage(toSrc)
      } catch {
        setFallback(true)
        return
      }
      if (disposed) return

      const SIZE = pick(128, 176, 224)
      const N = SIZE * SIZE
      const A = sampleImage(imgA, N)
      const B = imgB ? sampleImage(imgB, N) : null
      const homes2 = B ? fitInto(B.homes, B.aspect, A.aspect) : A.homes

      let renderer: THREE.WebGLRenderer
      try {
        renderer = rendererIn(cv, { alpha: true, antialias: false, powerPreference: 'high-performance' })
      } catch {
        setFallback(true)
        return
      }
      renderer.setPixelRatio(env.dpr)
      renderer.setClearColor(0x000000, 0)

      const gpu = new GPUComputationRenderer(SIZE, SIZE, renderer)
      const pos0 = gpu.createTexture()
      const vel0 = gpu.createTexture()
      const pa = pos0.image.data as Float32Array
      for (let i = 0; i < N; i++) {
        pa[i * 4] = (Math.random() - 0.5) * 1800
        pa[i * 4 + 1] = (Math.random() - 0.5) * 1100
        pa[i * 4 + 2] = (Math.random() - 0.5) * 600
        pa[i * 4 + 3] = 0.6 + Math.random() * 0.8 // mass
      }
      const homeTex = (h: Float32Array) => {
        const data = new Float32Array(N * 4)
        for (let i = 0; i < N; i++) {
          data[i * 4] = h[i * 2]
          data[i * 4 + 1] = h[i * 2 + 1]
          data[i * 4 + 3] = 1
        }
        const t = new THREE.DataTexture(data, SIZE, SIZE, THREE.RGBAFormat, THREE.FloatType)
        t.needsUpdate = true
        return t
      }
      const tHome1 = homeTex(A.homes)
      const tHome2 = homeTex(homes2)

      const velVar: Variable = gpu.addVariable('textureVelocity', VELOCITY, vel0)
      const posVar: Variable = gpu.addVariable('texturePosition', POSITION, pos0)
      gpu.setVariableDependencies(velVar, [posVar, velVar])
      gpu.setVariableDependencies(posVar, [posVar, velVar])
      const vu = velVar.material.uniforms
      vu.tHome1 = { value: tHome1 }
      vu.tHome2 = { value: tHome2 }
      vu.uMorph = { value: 0 }
      vu.uTime = { value: 0 }
      vu.uStep = { value: 1 }
      vu.uIntro = { value: 0 }
      vu.uFit = { value: new THREE.Vector4() }
      vu.uMouse = { value: new THREE.Vector2(-1e5, -1e5) }
      vu.uMouseVel = { value: new THREE.Vector2() }
      vu.uRadius = { value: 150 }
      vu.uMouseOn = { value: 0 }
      posVar.material.uniforms.uStep = { value: 1 }
      const err = gpu.init()
      if (err) {
        console.warn('[ParticleImage]', err)
        renderer.dispose()
        setFallback(true)
        return
      }

      // points
      const geo = new THREE.BufferGeometry()
      const ref = new Float32Array(N * 2)
      const rnd = new Float32Array(N)
      for (let i = 0; i < N; i++) {
        ref[i * 2] = ((i % SIZE) + 0.5) / SIZE
        ref[i * 2 + 1] = (Math.floor(i / SIZE) + 0.5) / SIZE
        rnd[i] = Math.random()
      }
      geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3))
      geo.setAttribute('reference', new THREE.BufferAttribute(ref, 2))
      geo.setAttribute('c1', new THREE.BufferAttribute(A.colors, 3))
      geo.setAttribute('c2', new THREE.BufferAttribute(B ? B.colors : A.colors, 3))
      geo.setAttribute('rnd', new THREE.BufferAttribute(rnd, 1))
      const mat = new THREE.ShaderMaterial({
        vertexShader: POINTS_VERT,
        fragmentShader: POINTS_FRAG,
        transparent: true,
        depthWrite: false,
        uniforms: {
          tPos: { value: null },
          tVel: { value: null },
          uSize: { value: 2 },
          uMorph: { value: 0 },
        },
      })
      const pts = new THREE.Points(geo, mat)
      pts.frustumCulled = false
      const scene = new THREE.Scene()
      scene.add(pts)
      const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, -1000, 1000)

      let W = 1, H = 1
      const resize = () => {
        const r = el.getBoundingClientRect()
        W = Math.max(1, r.width)
        H = Math.max(1, r.height)
        renderer.setSize(W, H, false)
        cam.left = -W / 2
        cam.right = W / 2
        cam.top = H / 2
        cam.bottom = -H / 2
        cam.updateProjectionMatrix()
        // contain the first image, with a little air
        const boxA = W / H
        const fw = (A.aspect > boxA ? W : H * A.aspect) * 0.94
        const fh = fw / A.aspect
        vu.uFit.value.set(0, 0, fw, fh)
        vu.uRadius.value = Math.max(90, fw * 0.18)
        mat.uniforms.uSize.value = Math.max(1.6, Math.sqrt((fw * fh * A.coverage) / N) * 1.9) * env.dpr
      }
      resize()
      const ro = new ResizeObserver(resize)
      ro.observe(el)

      let m = 0
      let on = 0
      let intro = 0
      let started = false
      let time = 0
      const stop = visibleTicker(
        el,
        (_t, dt) => {
          if (!started) {
            started = true
            setReady(true)
          }
          const step = Math.min(dt * 60, 2)
          time += dt
          intro = Math.min(1, intro + dt * 0.45)
          const introEased = intro * intro * (3 - 2 * intro)
          const target = morph ? Math.min(1, Math.max(0, morph.current)) : 0
          m += (target - m) * Math.min(1, 0.06 * step)

          const r = cv.getBoundingClientRect()
          const mx = pointer.x - r.left - r.width / 2
          const my = -(pointer.y - r.top - r.height / 2)
          const inside =
            !env.touch && pointer.active && Math.abs(mx) < r.width / 2 + 40 && Math.abs(my) < r.height / 2 + 40
          on += ((inside ? 1 : 0) - on) * 0.08

          vu.uMorph.value = m
          vu.uTime.value = time
          vu.uStep.value = step
          vu.uIntro.value = 0.08 + introEased * 0.92
          vu.uMouse.value.set(mx, my)
          vu.uMouseVel.value.set(pointer.vx, -pointer.vy)
          vu.uMouseOn.value = on
          posVar.material.uniforms.uStep.value = step
          gpu.compute()
          mat.uniforms.tPos.value = gpu.getCurrentRenderTarget(posVar).texture
          mat.uniforms.tVel.value = gpu.getCurrentRenderTarget(velVar).texture
          mat.uniforms.uMorph.value = m
          renderer.render(scene, cam)
        },
        '0px'
      )

      cleanup = () => {
        stop()
        ro.disconnect()
        geo.dispose()
        mat.dispose()
        tHome1.dispose()
        tHome2.dispose()
        pos0.dispose()
        vel0.dispose()
        gpu.dispose()
        releaseRenderer(renderer)
      }
      if (disposed) cleanup()
    })()

    return () => {
      disposed = true
      cleanup()
    }
  }, [src, toSrc, morph])

  return (
    <div ref={wrap} className={cn('relative', className)}>
      {/* Fallback and pre-load image; hidden once the particles take over. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-contain transition-opacity duration-700"
        style={{ opacity: ready && !fallback ? 0 : 1, padding: '3%' }}
      />
      {!fallback && <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />}
    </div>
  )
}
