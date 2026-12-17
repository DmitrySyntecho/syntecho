'use client'

/* ── Ink in water ─────────────────────────────────────────────────────────────
   A GPU stable-fluids solver (semi-Lagrangian advection, vorticity
   confinement, Jacobi pressure projection) running behind the whole page.
   The cursor drags pigment through it, clicks drop a burst, and scrolling
   pushes a band of flow, so the paper itself reacts to the reader.
   Pigment is drawn as ink: colour with alpha = density, so it sits on the
   paper like watercolour rather than glowing like neon. */

import * as React from 'react'
import * as THREE from 'three'
import { rendererIn, releaseRenderer } from '../core/renderer'
import gsap from 'gsap'
import { pointer, scroll, env, initInput, pick } from '../core/store'

const VERT = /* glsl */ `
varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;
uniform vec2 texel;
void main(){
  vUv=uv; vL=uv-vec2(texel.x,0.); vR=uv+vec2(texel.x,0.); vT=uv+vec2(0.,texel.y); vB=uv-vec2(0.,texel.y);
  gl_Position=vec4(position.xy,0.,1.);
}`

const HEAD = /* glsl */ `varying vec2 vUv; varying vec2 vL; varying vec2 vR; varying vec2 vT; varying vec2 vB;`

const SPLAT = HEAD + /* glsl */ `
uniform sampler2D uTarget; uniform float aspect; uniform vec3 color; uniform vec2 point; uniform float radius;
void main(){
  vec2 p=vUv-point; p.x*=aspect;
  vec3 s=exp(-dot(p,p)/radius)*color;
  gl_FragColor=vec4(texture2D(uTarget,vUv).xyz+s,1.);
}`

/* a horizontal band of force — scrolling shoves the fluid */
const BAND = HEAD + /* glsl */ `
uniform sampler2D uTarget; uniform float force; uniform float time;
void main(){
  vec2 v=texture2D(uTarget,vUv).xy;
  float w=0.5+0.5*sin(vUv.x*12.0+time*1.3)*sin(vUv.x*5.3-time*.7);
  v.y+=force*w;
  gl_FragColor=vec4(v,0.,1.);
}`

const ADVECT = HEAD + /* glsl */ `
uniform sampler2D uVelocity; uniform sampler2D uSource; uniform vec2 simTexel; uniform float dt; uniform float dissipation;
void main(){
  vec2 coord=vUv-dt*texture2D(uVelocity,vUv).xy*simTexel;
  gl_FragColor=texture2D(uSource,coord)/(1.0+dissipation*dt);
}`

const DIVERGENCE = HEAD + /* glsl */ `
uniform sampler2D uVelocity;
void main(){
  float L=texture2D(uVelocity,vL).x, R=texture2D(uVelocity,vR).x, T=texture2D(uVelocity,vT).y, B=texture2D(uVelocity,vB).y;
  vec2 C=texture2D(uVelocity,vUv).xy;
  if(vL.x<0.){L=-C.x;} if(vR.x>1.){R=-C.x;} if(vT.y>1.){T=-C.y;} if(vB.y<0.){B=-C.y;}
  gl_FragColor=vec4(0.5*(R-L+T-B),0.,0.,1.);
}`

const CURL = HEAD + /* glsl */ `
uniform sampler2D uVelocity;
void main(){
  float L=texture2D(uVelocity,vL).y, R=texture2D(uVelocity,vR).y, T=texture2D(uVelocity,vT).x, B=texture2D(uVelocity,vB).x;
  gl_FragColor=vec4(0.5*(R-L-T+B),0.,0.,1.);
}`

const VORTICITY = HEAD + /* glsl */ `
uniform sampler2D uVelocity; uniform sampler2D uCurl; uniform float curl; uniform float dt;
void main(){
  float L=texture2D(uCurl,vL).x, R=texture2D(uCurl,vR).x, T=texture2D(uCurl,vT).x, B=texture2D(uCurl,vB).x, C=texture2D(uCurl,vUv).x;
  vec2 f=0.5*vec2(abs(T)-abs(B),abs(R)-abs(L));
  f/=length(f)+0.0001; f*=curl*C; f.y*=-1.;
  vec2 v=texture2D(uVelocity,vUv).xy+f*dt;
  gl_FragColor=vec4(clamp(v,-1000.,1000.),0.,1.);
}`

const PRESSURE = HEAD + /* glsl */ `
uniform sampler2D uPressure; uniform sampler2D uDivergence;
void main(){
  float L=texture2D(uPressure,vL).x, R=texture2D(uPressure,vR).x, T=texture2D(uPressure,vT).x, B=texture2D(uPressure,vB).x;
  float d=texture2D(uDivergence,vUv).x;
  gl_FragColor=vec4((L+R+B+T-d)*0.25,0.,0.,1.);
}`

const GRADIENT = HEAD + /* glsl */ `
uniform sampler2D uPressure; uniform sampler2D uVelocity;
void main(){
  float L=texture2D(uPressure,vL).x, R=texture2D(uPressure,vR).x, T=texture2D(uPressure,vT).x, B=texture2D(uPressure,vB).x;
  vec2 v=texture2D(uVelocity,vUv).xy-vec2(R-L,T-B);
  gl_FragColor=vec4(v,0.,1.);
}`

const CLEAR = HEAD + /* glsl */ `
uniform sampler2D uTexture; uniform float value;
void main(){ gl_FragColor=value*texture2D(uTexture,vUv); }`

/* Ink display: pigment colour, alpha from density, a darker rim where
   pigment pools (watercolour edges) and a little paper grain. */
const DISPLAY = HEAD + /* glsl */ `
uniform sampler2D uDye; uniform float time; uniform float strength;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){
  vec3 c=texture2D(uDye,vUv).rgb;
  float d=max(c.r,max(c.g,c.b));
  vec3 cl=texture2D(uDye,vL).rgb, cr=texture2D(uDye,vR).rgb, ct=texture2D(uDye,vT).rgb, cb=texture2D(uDye,vB).rgb;
  float edge=length(vec2(length(cr)-length(cl),length(ct)-length(cb)));
  float a=clamp(d*0.9+edge*1.6,0.,1.)*strength;
  vec3 col=c/max(d,0.001);
  col=mix(col,col*0.55,clamp(edge*3.,0.,1.));
  a*=0.92+0.08*h(vUv*vec2(1731.,977.)+time);
  gl_FragColor=vec4(col*a,a);
}`

type RT = THREE.WebGLRenderTarget
type Double = { read: RT; write: RT; swap: () => void }

/** Lets other effects (hero break-up etc.) stir the ink. Client px coords. */
export const fluid = {
  splat: (_x: number, _y: number, _dx: number, _dy: number, _color?: [number, number, number]) => {},
}

const PIGMENTS: [number, number, number][] = [
  [0.43, 0.16, 0.85], // violet
  [0.08, 0.78, 0.8], // cyan
  [0.55, 0.36, 0.96], // light violet
]

export function FluidBackground({ className }: { className?: string }) {
  const ref = React.useRef<HTMLCanvasElement>(null)

  React.useEffect(() => {
    initInput()
    const canvas = ref.current
    if (!canvas || env.reduced) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = rendererIn(canvas, { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' })
    } catch {
      return
    }
    renderer.setPixelRatio(1)
    renderer.autoClear = false
    renderer.setClearColor(0x000000, 0)

    // same look on every device; weaker GPUs get coarser grids and fewer solver passes
    const SIM = pick(64, 96, 128)
    const DYE = pick(256, 448, 640)
    const ITERS = pick(8, 14, 20)
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)
    const scene = new THREE.Scene()
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2))
    quad.frustumCulled = false
    scene.add(quad)

    const mat = (frag: string, uniforms: Record<string, THREE.IUniform>) =>
      new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: frag,
        uniforms: { texel: { value: new THREE.Vector2() }, ...uniforms },
        depthTest: false,
        depthWrite: false,
      })

    const m = {
      splat: mat(SPLAT, { uTarget: { value: null }, aspect: { value: 1 }, color: { value: new THREE.Vector3() }, point: { value: new THREE.Vector2() }, radius: { value: 0.002 } }),
      band: mat(BAND, { uTarget: { value: null }, force: { value: 0 }, time: { value: 0 } }),
      advect: mat(ADVECT, { uVelocity: { value: null }, uSource: { value: null }, simTexel: { value: new THREE.Vector2() }, dt: { value: 0.016 }, dissipation: { value: 0 } }),
      div: mat(DIVERGENCE, { uVelocity: { value: null } }),
      curl: mat(CURL, { uVelocity: { value: null } }),
      vort: mat(VORTICITY, { uVelocity: { value: null }, uCurl: { value: null }, curl: { value: 22 }, dt: { value: 0.016 } }),
      pressure: mat(PRESSURE, { uPressure: { value: null }, uDivergence: { value: null } }),
      grad: mat(GRADIENT, { uPressure: { value: null }, uVelocity: { value: null } }),
      clear: mat(CLEAR, { uTexture: { value: null }, value: { value: 0.8 } }),
      display: mat(DISPLAY, { uDye: { value: null }, time: { value: 0 }, strength: { value: 0.8 } }),
    }
    m.display.transparent = true
    m.display.blending = THREE.NoBlending

    const rt = (w: number, h: number): RT =>
      new THREE.WebGLRenderTarget(w, h, {
        type: THREE.HalfFloatType,
        format: THREE.RGBAFormat,
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        wrapS: THREE.ClampToEdgeWrapping,
        wrapT: THREE.ClampToEdgeWrapping,
        depthBuffer: false,
      })
    const double = (w: number, h: number): Double => {
      const d: Double = {
        read: rt(w, h),
        write: rt(w, h),
        swap() {
          const t = d.read
          d.read = d.write
          d.write = t
        },
      }
      return d
    }

    let simW = SIM, simH = SIM, dyeW = DYE, dyeH = DYE
    let vel!: Double, dye!: Double, pres!: Double, divRT!: RT, curlRT!: RT
    const all: RT[] = []
    const alloc = () => {
      all.forEach((r) => r.dispose())
      all.length = 0
      const a = window.innerWidth / window.innerHeight
      simW = a > 1 ? Math.round(SIM * a) : SIM
      simH = a > 1 ? SIM : Math.round(SIM / a)
      dyeW = a > 1 ? Math.round(DYE * a) : DYE
      dyeH = a > 1 ? DYE : Math.round(DYE / a)
      vel = double(simW, simH)
      dye = double(dyeW, dyeH)
      pres = double(simW, simH)
      divRT = rt(simW, simH)
      curlRT = rt(simW, simH)
      all.push(vel.read, vel.write, dye.read, dye.write, pres.read, pres.write, divRT, curlRT)
      seeded = false
    }

    let seeded = false
    let lastW = 0
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false)
      // mobile URL bar resizes height constantly — only realloc on width change
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth
        alloc()
      }
    }
    resize()
    window.addEventListener('resize', resize)

    const pass = (material: THREE.ShaderMaterial, target: RT | null, w: number, h: number) => {
      material.uniforms.texel.value.set(1 / w, 1 / h)
      quad.material = material
      renderer.setRenderTarget(target)
      renderer.render(scene, cam)
    }

    const aspect = () => window.innerWidth / window.innerHeight
    const splat = (x: number, y: number, dx: number, dy: number, color: [number, number, number], r = 0.0018) => {
      const u = m.splat.uniforms
      u.aspect.value = aspect()
      u.point.value.set(x, y)
      u.radius.value = r
      u.uTarget.value = vel.read.texture
      u.color.value.set(dx, dy, 0)
      pass(m.splat, vel.write, simW, simH)
      vel.swap()
      u.uTarget.value = dye.read.texture
      u.color.value.set(color[0], color[1], color[2])
      pass(m.splat, dye.write, dyeW, dyeH)
      dye.swap()
    }
    fluid.splat = (x, y, dx, dy, color) =>
      splat(x / window.innerWidth, 1 - y / window.innerHeight, dx * 6, -dy * 6, color ?? PIGMENTS[0], 0.003)

    // opening bloom so the paper is never empty
    const seed = () => {
      seeded = true
      for (let i = 0; i < 7; i++) {
        const c = PIGMENTS[i % 3].map((v) => v * 0.3) as [number, number, number]
        splat(0.5 + Math.random() * 0.45, 0.15 + Math.random() * 0.7, (Math.random() - 0.5) * 700, (Math.random() - 0.5) * 700, c, 0.005)
      }
    }

    let hue = 0
    let lastSplat = 0
    const onDown = (e: PointerEvent) => {
      if (env.touch) return
      const c = PIGMENTS[(Math.random() * 3) | 0].map((v) => v * 0.7) as [number, number, number]
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2
        splat(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight, Math.cos(a) * 900, Math.sin(a) * 900, c, 0.0009)
      }
    }
    window.addEventListener('pointerdown', onDown)

    let hidden = false
    const onVis = () => (hidden = document.visibilityState !== 'visible')
    document.addEventListener('visibilitychange', onVis)

    const tick = (t: number, dtMs: number) => {
      if (hidden) return
      const dt = Math.min(dtMs / 1000, 1 / 30)
      if (!seeded) seed()

      if (!env.touch && pointer.active && pointer.speed > 0.4) {
        hue += dt * 0.15
        const i = Math.floor(hue) % 3
        const k = hue % 1
        const a = PIGMENTS[i]
        const b = PIGMENTS[(i + 1) % 3]
        const amt = Math.min(pointer.speed / 40, 1) * 0.2
        const col: [number, number, number] = [
          (a[0] + (b[0] - a[0]) * k) * amt,
          (a[1] + (b[1] - a[1]) * k) * amt,
          (a[2] + (b[2] - a[2]) * k) * amt,
        ]
        splat(pointer.x / window.innerWidth, 1 - pointer.y / window.innerHeight, pointer.vx * 9, -pointer.vy * 9, col, 0.0011)
      }
      if (env.touch && pointer.down && t - lastSplat > 0.03) {
        splat(pointer.x / window.innerWidth, 1 - pointer.y / window.innerHeight, pointer.vx * 9, -pointer.vy * 9, [0.12, 0.06, 0.24], 0.0015)
        lastSplat = t
      }

      if (Math.abs(scroll.v) > 0.3) {
        m.band.uniforms.uTarget.value = vel.read.texture
        m.band.uniforms.force.value = Math.max(-80, Math.min(80, scroll.v)) * 4.5
        m.band.uniforms.time.value = t
        pass(m.band, vel.write, simW, simH)
        vel.swap()
      }

      m.curl.uniforms.uVelocity.value = vel.read.texture
      pass(m.curl, curlRT, simW, simH)

      m.vort.uniforms.uVelocity.value = vel.read.texture
      m.vort.uniforms.uCurl.value = curlRT.texture
      m.vort.uniforms.dt.value = dt
      pass(m.vort, vel.write, simW, simH)
      vel.swap()

      m.div.uniforms.uVelocity.value = vel.read.texture
      pass(m.div, divRT, simW, simH)

      m.clear.uniforms.uTexture.value = pres.read.texture
      pass(m.clear, pres.write, simW, simH)
      pres.swap()

      m.pressure.uniforms.uDivergence.value = divRT.texture
      for (let i = 0; i < ITERS; i++) {
        m.pressure.uniforms.uPressure.value = pres.read.texture
        pass(m.pressure, pres.write, simW, simH)
        pres.swap()
      }

      m.grad.uniforms.uPressure.value = pres.read.texture
      m.grad.uniforms.uVelocity.value = vel.read.texture
      pass(m.grad, vel.write, simW, simH)
      vel.swap()

      m.advect.uniforms.dt.value = dt
      m.advect.uniforms.simTexel.value.set(1 / simW, 1 / simH)
      m.advect.uniforms.uVelocity.value = vel.read.texture
      m.advect.uniforms.uSource.value = vel.read.texture
      m.advect.uniforms.dissipation.value = 0.25
      pass(m.advect, vel.write, simW, simH)
      vel.swap()

      m.advect.uniforms.uVelocity.value = vel.read.texture
      m.advect.uniforms.uSource.value = dye.read.texture
      m.advect.uniforms.dissipation.value = 0.6
      pass(m.advect, dye.write, dyeW, dyeH)
      dye.swap()

      m.display.uniforms.uDye.value = dye.read.texture
      m.display.uniforms.time.value = t
      renderer.setRenderTarget(null)
      renderer.clear()
      pass(m.display, null, dyeW, dyeH)
    }

    gsap.ticker.add(tick)

    return () => {
      gsap.ticker.remove(tick)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('visibilitychange', onVis)
      fluid.splat = () => {}
      all.forEach((r) => r.dispose())
      Object.values(m).forEach((x) => x.dispose())
      quad.geometry.dispose()
      releaseRenderer(renderer)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className ?? 'pointer-events-none fixed inset-0 z-0 h-full w-full'} />
}
