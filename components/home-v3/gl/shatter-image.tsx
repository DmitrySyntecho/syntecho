'use client'

/* ── ShatterImage ─────────────────────────────────────────────────────────────
   An image cut into ~180 Voronoi glass shards (one BufferGeometry). The vertex
   shader moves every shard on its own: outward, toward the camera, spinning
   about its own axis, with a staggered order so the break reads as glass, not
   a grid. `assemble` (0..1 ref) drives the break/rebuild from outside (scroll);
   near the cursor shards lift and scatter, then settle back on a spring.
   Shards catch light on their edges and split colour slightly while lifted. */

import * as React from 'react'
import * as THREE from 'three'
import { rendererIn, releaseRenderer } from '../core/renderer'
import { cn } from '@/lib/utils'
import { pointer, env, initInput, visibleTicker, Spring, pick } from '../core/store'
import { COVER_UV } from '../core/glsl'

/** Extra canvas around the image so flying shards aren't clipped (each side). */
const PAD = 0.14

type Pt = [number, number]

/** Clip convex polygon by half-plane keeping points closer to `a` than to `b`. */
function clipBisector(poly: Pt[], a: Pt, b: Pt): Pt[] {
  const mx = (a[0] + b[0]) / 2
  const my = (a[1] + b[1]) / 2
  const nx = b[0] - a[0]
  const ny = b[1] - a[1]
  const side = (p: Pt) => (p[0] - mx) * nx + (p[1] - my) * ny // <0 keeps
  const out: Pt[] = []
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i]
    const q = poly[(i + 1) % poly.length]
    const sp = side(p)
    const sq = side(q)
    if (sp <= 0) out.push(p)
    if ((sp < 0 && sq > 0) || (sp > 0 && sq < 0)) {
      const t = sp / (sp - sq)
      out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t])
    }
  }
  return out
}

/** Voronoi cells of a jittered grid inside [-0.5,0.5]^2, fan-triangulated. */
function buildShards(aspect: number, target = 180) {
  const rows = Math.max(4, Math.round(Math.sqrt(target / aspect)))
  const cols = Math.max(4, Math.round(target / rows))
  const sites: Pt[][] = []
  for (let j = 0; j < rows; j++) {
    sites[j] = []
    for (let i = 0; i < cols; i++) {
      sites[j][i] = [
        -0.5 + (i + 0.5 + (Math.random() - 0.5) * 0.85) / cols,
        -0.5 + (j + 0.5 + (Math.random() - 0.5) * 0.85) / rows,
      ]
    }
  }
  const pos: number[] = []
  const uv: number[] = []
  const center: number[] = []
  const seed: number[] = []
  const axis: number[] = []
  const edge: number[] = []
  const rect: Pt[] = [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]

  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const a = sites[j][i]
      let poly = rect
      for (let dj = -2; dj <= 2; dj++) {
        for (let di = -2; di <= 2; di++) {
          if (!di && !dj) continue
          const b = sites[j + dj]?.[i + di]
          if (b) poly = clipBisector(poly, a, b)
        }
      }
      if (poly.length < 3) continue
      let cx = 0, cy = 0
      for (const p of poly) { cx += p[0]; cy += p[1] }
      cx /= poly.length
      cy /= poly.length
      const s = [Math.random(), Math.random(), Math.random()]
      const ax = new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).normalize()
      const push = (p: Pt, e: number) => {
        pos.push(p[0], p[1], 0)
        uv.push(p[0] + 0.5, p[1] + 0.5)
        center.push(cx, cy, 0)
        seed.push(s[0], s[1], s[2])
        axis.push(ax.x, ax.y, ax.z)
        edge.push(e)
      }
      for (let k = 0; k < poly.length; k++) {
        push([cx, cy], 0)
        push(poly[k], 1)
        push(poly[(k + 1) % poly.length], 1)
      }
    }
  }
  const g = new THREE.BufferGeometry()
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setAttribute('aCenter', new THREE.Float32BufferAttribute(center, 3))
  g.setAttribute('aSeed', new THREE.Float32BufferAttribute(seed, 3))
  g.setAttribute('aAxis', new THREE.Float32BufferAttribute(axis, 3))
  g.setAttribute('aEdge', new THREE.Float32BufferAttribute(edge, 1))
  return g
}

const VERT = /* glsl */ `
uniform float uAssemble;   // 1 = whole image
uniform float uHover;      // spring, may overshoot
uniform vec2 uMouse;       // plane units (view height = 1 at z=0)
uniform vec2 uScale;       // plane size in view units
uniform float uTime;
attribute vec3 aCenter;
attribute vec3 aSeed;
attribute vec3 aAxis;
attribute float aEdge;
varying vec2 vUv;
varying float vEdge;
varying float vLift;
varying float vShade;

mat3 rotAxis(vec3 a, float t){
  float s = sin(t), c = cos(t), oc = 1.0 - c;
  return mat3(oc*a.x*a.x + c,     oc*a.x*a.y + a.z*s, oc*a.z*a.x - a.y*s,
              oc*a.x*a.y - a.z*s, oc*a.y*a.y + c,     oc*a.y*a.z + a.x*s,
              oc*a.z*a.x + a.y*s, oc*a.y*a.z - a.x*s, oc*a.z*a.z + c);
}

void main(){
  vUv = uv;
  vEdge = aEdge;
  vec3 c = aCenter * vec3(uScale, 1.0);
  vec3 local = position * vec3(uScale, 1.0) - c;

  // break/rebuild: staggered from the centre outwards
  float order = length(aCenter.xy) * 1.2 + aSeed.x * 0.5;
  float br = clamp((1.0 - uAssemble) * 1.9 - order * 0.6, 0.0, 1.0);
  br = br * br * (3.0 - 2.0 * br);

  // cursor field
  vec2 dm = c.xy - uMouse;
  float h = uHover * smoothstep(0.32, 0.0, length(dm));

  float amt = max(br, h);
  vLift = amt;

  mat3 R = rotAxis(aAxis, amt * (aSeed.y - 0.5) * 5.0 + h * sin(uTime * 2.0 + aSeed.z * 6.28) * 0.15);
  vec3 p = R * local;
  vec3 n = R * vec3(0.0, 0.0, 1.0);
  vShade = dot(n, normalize(vec3(-0.45, 0.55, 1.0)));

  vec2 out2 = normalize(c.xy + (aSeed.xy - 0.5) * 0.25 + 1e-4);
  vec3 off = vec3(out2 * br * (0.25 + aSeed.z * 0.9), br * (0.3 + aSeed.x * 1.4));
  off += vec3(normalize(dm + 1e-4) * h * (0.05 + aSeed.z * 0.07), h * (0.12 + aSeed.y * 0.22));
  // gentle float while scattered
  off.y += br * sin(uTime * 0.8 + aSeed.x * 6.28) * 0.02;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(c + p + off, 1.0);
}
`

const FRAG = /* glsl */ `
uniform sampler2D uTex;
uniform float uPa;
uniform float uIa;
varying vec2 vUv;
varying float vEdge;
varying float vLift;
varying float vShade;
${COVER_UV}
void main(){
  vec2 uv = coverUv(vUv, uPa, uIa);
  float ca = vLift * 0.01;
  vec3 col = vec3(
    texture2D(uTex, uv + vec2(ca, 0.0)).r,
    texture2D(uTex, uv).g,
    texture2D(uTex, uv - vec2(ca, 0.0)).b
  );
  float lift = clamp(vLift * 2.0, 0.0, 1.0);
  col *= mix(1.0, 0.78 + 0.32 * vShade, lift);
  col += pow(max(vShade, 0.0), 24.0) * 0.5 * lift;               // glint
  float e = smoothstep(0.93, 1.0, vEdge) * (0.06 + lift * 0.6);  // glass edges
  col = mix(col, vec3(1.0), e);
  gl_FragColor = vec4(col, 1.0);
}
`

function loadTexture(src: string) {
  return new Promise<THREE.Texture>((res, rej) => new THREE.TextureLoader().load(src, res, undefined, rej))
}

export function ShatterImage({
  src,
  className,
  alt = '',
  assemble,
}: {
  src: string
  className?: string
  alt?: string
  assemble?: React.MutableRefObject<number>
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
      let tex: THREE.Texture
      try {
        tex = await loadTexture(src)
      } catch {
        setFallback(true)
        return
      }
      if (disposed) {
        tex.dispose()
        return
      }
      tex.minFilter = THREE.LinearFilter
      tex.generateMipmaps = false
      const img = tex.image as HTMLImageElement

      let renderer: THREE.WebGLRenderer
      try {
        renderer = rendererIn(cv, { alpha: true, antialias: true })
      } catch {
        tex.dispose()
        setFallback(true)
        return
      }
      renderer.setPixelRatio(env.dpr)
      renderer.setClearColor(0x000000, 0)

      const r0 = el.getBoundingClientRect()
      const geo = buildShards(Math.max(0.3, r0.width / Math.max(1, r0.height)), pick(90, 140, 190))
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        side: THREE.DoubleSide,
        uniforms: {
          uTex: { value: tex },
          uPa: { value: 1 },
          uIa: { value: img.naturalWidth / img.naturalHeight },
          uAssemble: { value: 1 },
          uHover: { value: 0 },
          uMouse: { value: new THREE.Vector2(10, 10) },
          uScale: { value: new THREE.Vector2(1, 1) },
          uTime: { value: 0 },
        },
      })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.frustumCulled = false
      const scene = new THREE.Scene()
      scene.add(mesh)
      const cam = new THREE.PerspectiveCamera(30, 1, 0.01, 50)
      cam.position.z = 0.5 / Math.tan(THREE.MathUtils.degToRad(15))

      const k = 1 / (1 + PAD * 2)
      const resize = () => {
        const r = el.getBoundingClientRect()
        const w = Math.max(1, r.width)
        const h = Math.max(1, r.height)
        renderer.setSize(w * (1 + PAD * 2), h * (1 + PAD * 2), false)
        cam.aspect = w / h
        cam.updateProjectionMatrix()
        mat.uniforms.uScale.value.set((w / h) * k, k)
        mat.uniforms.uPa.value = w / h
      }
      resize()
      const ro = new ResizeObserver(resize)
      ro.observe(el)

      const hover = new Spring(0.08, 0.8)
      const mx = new Spring(0.1, 0.78)
      const my = new Spring(0.1, 0.78)
      let asm = assemble ? assemble.current : 1
      let time = 0
      let first = true
      const stop = visibleTicker(el, (_t, dt) => {
        if (first) {
          first = false
          setReady(true)
        }
        time += dt
        const target = assemble ? Math.min(1, Math.max(0, assemble.current)) : 1
        asm += (target - asm) * 0.08
        const r = cv.getBoundingClientRect()
        const ux = (pointer.x - (r.left + r.width / 2)) / r.height
        const uy = -(pointer.y - (r.top + r.height / 2)) / r.height
        const inside =
          !env.touch &&
          pointer.active &&
          Math.abs(ux) < mat.uniforms.uScale.value.x / 2 + 0.05 &&
          Math.abs(uy) < mat.uniforms.uScale.value.y / 2 + 0.05
        hover.target = inside ? Math.min(1, 0.55 + pointer.speed * 0.03) : 0
        if (inside) {
          mx.target = ux
          my.target = uy
        }
        mat.uniforms.uHover.value = Math.max(0, hover.step())
        mat.uniforms.uMouse.value.set(mx.step(), my.step())
        mat.uniforms.uAssemble.value = asm
        mat.uniforms.uTime.value = time
        renderer.render(scene, cam)
      })

      cleanup = () => {
        stop()
        ro.disconnect()
        geo.dispose()
        mat.dispose()
        tex.dispose()
        releaseRenderer(renderer)
      }
      if (disposed) cleanup()
    })()

    return () => {
      disposed = true
      cleanup()
    }
  }, [src, assemble])

  return (
    <div ref={wrap} className={cn('relative', className)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
        style={{ opacity: ready && !fallback ? 0 : 1 }}
      />
      {!fallback && (
        <canvas
          ref={canvas}
          aria-hidden
          className="pointer-events-none absolute"
          style={{ inset: `-${PAD * 100}%`, width: `${100 + PAD * 200}%`, height: `${100 + PAD * 200}%` }}
        />
      )}
    </div>
  )
}
