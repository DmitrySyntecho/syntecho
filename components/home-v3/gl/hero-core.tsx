'use client'

/* ── The core ─────────────────────────────────────────────────────────────────
   The hero art object: a chrome body cut into four bands (one per practice),
   breathing with simplex noise. The cursor dents it like soft metal and the
   surface under the cursor sheds particles. A light follows the cursor and a
   scan line sweeps the chrome. On scroll the body morphs, then the four bands
   separate and turn, exposing a fractal nucleus — the machine's internal
   structure — and finally it all disperses into the page.

   `progress.current` (0..1) is the hero's scroll progress, written by the
   section. `anchors` receives the projected screen positions of the four
   bands so DOM labels can ride them. */

import * as React from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { pointer, env, initInput, visibleTicker } from '../core/store'
import { SIMPLEX3, CURL3 } from '../core/glsl'
import { fluid } from './fluid'

const R = 1.25
const BANDS = 4

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

/* Shared displacement used by the chrome (vertex) and the surface particles,
   so particles leave exactly from where the metal dents. */
const DISPLACE = /* glsl */ `
uniform float uTime; uniform vec3 uHit; uniform float uHitAmt; uniform float uMorph; uniform float uNoise;
vec3 shape(vec3 p){
  vec3 n=normalize(p);
  vec3 a=abs(n);
  vec3 cube=n/pow(pow(a.x,6.)+pow(a.y,6.)+pow(a.z,6.),1./6.)*0.86;
  vec3 base=mix(n,cube,uMorph)*${R.toFixed(2)};
  float nz=snoise(n*1.35+vec3(0.,uTime*.22,uTime*.13))*.09+snoise(n*3.1-uTime*.3)*.025;
  float d=distance(n,normalize(uHit));
  float dent=exp(-d*d/.09)*uHitAmt;
  float ripple=sin(d*22.-uTime*7.)*exp(-d*3.5)*.018*uHitAmt;
  return base+n*(nz*uNoise-dent*.32+ripple);
}
`

function makeChrome(envMap: THREE.Texture, uniforms: Record<string, THREE.IUniform>) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#dfe1e6'),
    metalness: 1,
    roughness: 0.16,
    clearcoat: 0.7,
    clearcoatRoughness: 0.12,
    envMap,
    envMapIntensity: 1.25,
    side: THREE.DoubleSide,
  })
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${SIMPLEX3}\n${DISPLACE}\nvarying vec3 vWPos;`)
      .replace(
        '#include <beginnormal_vertex>',
        `vec3 p0=shape(position);
         vec3 nn=normalize(position);
         vec3 tt=normalize(cross(nn,abs(nn.y)<.99?vec3(0.,1.,0.):vec3(1.,0.,0.)));
         vec3 bb=cross(nn,tt);
         float e=.01;
         vec3 p1=shape(normalize(nn+tt*e));
         vec3 p2=shape(normalize(nn+bb*e));
         vec3 objectNormal=normalize(cross(p1-p0,p2-p0));
         if(dot(objectNormal,nn)<0.) objectNormal=-objectNormal;
         #ifdef USE_TANGENT
         vec3 objectTangent=vec3(tangent.xyz);
         #endif`
      )
      .replace('#include <begin_vertex>', `vec3 transformed=p0;`)
      .replace('#include <worldpos_vertex>', `#include <worldpos_vertex>\nvWPos=(modelMatrix*vec4(transformed,1.)).xyz;`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\nuniform float uScan; uniform vec3 uScanColor; varying vec3 vWPos;`)
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
         float sl=abs(vWPos.y-uScan);
         totalEmissiveRadiance+=uScanColor*(smoothstep(.035,0.,sl)*1.6+smoothstep(.35,0.,sl)*.12);`
      )
  }
  return mat
}

export type Anchor = { x: number; y: number; z: number }

export function HeroCore({
  progress,
  anchors,
  className,
  onReady,
}: {
  progress: React.MutableRefObject<number>
  anchors?: React.MutableRefObject<Anchor[]>
  className?: string
  onReady?: () => void
}) {
  const wrap = React.useRef<HTMLDivElement>(null)
  const readyRef = React.useRef(onReady)
  readyRef.current = onReady

  React.useEffect(() => {
    initInput()
    const host = wrap.current
    if (!host) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch {
      readyRef.current?.()
      return
    }
    renderer.setPixelRatio(env.dpr)
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 8)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const envMap = pmrem.fromScene(room, 0.04).texture
    room.dispose()

    const uniforms = {
      uTime: { value: 0 },
      uHit: { value: new THREE.Vector3(0, 0, 1) },
      uHitAmt: { value: 0 },
      uMorph: { value: 0 },
      uNoise: { value: 1 },
      uScan: { value: 0 },
      uScanColor: { value: new THREE.Color('#14C8CC') },
    }

    const machine = new THREE.Group()
    scene.add(machine)

    /* chrome bands */
    const chrome = makeChrome(envMap, uniforms)
    const bands: THREE.Mesh[] = []
    for (let i = 0; i < BANDS; i++) {
      const t0 = (i / BANDS) * Math.PI
      const g = new THREE.SphereGeometry(R, env.touch ? 96 : 160, env.touch ? 24 : 40, 0, Math.PI * 2, t0 + 0.012, Math.PI / BANDS - 0.024)
      const mesh = new THREE.Mesh(g, chrome)
      machine.add(mesh)
      bands.push(mesh)
    }

    /* fractal nucleus: icosahedron → icosahedra at its vertices → smaller again */
    const nucleus = new THREE.Group()
    machine.add(nucleus)
    const glowMat = new THREE.MeshPhysicalMaterial({ color: '#14C8CC', emissive: '#0a9fa3', emissiveIntensity: 0.9, roughness: 0.05, metalness: 0.1, clearcoat: 1, envMap, envMapIntensity: 1.4 })
    const glow = new THREE.Mesh(new THREE.IcosahedronGeometry(0.34, 6), glowMat)
    nucleus.add(glow)
    const wireMat = new THREE.LineBasicMaterial({ color: '#8B5CF6', transparent: true, opacity: 0 })
    const ico = new THREE.IcosahedronGeometry(0.62, 0)
    const icoEdges = new THREE.EdgesGeometry(ico)
    nucleus.add(new THREE.LineSegments(icoEdges, wireMat))
    const verts: THREE.Vector3[] = []
    const pos = ico.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < pos.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(pos, i)
      if (!verts.some((u) => u.distanceTo(v) < 1e-3)) verts.push(v)
    }
    const small = new THREE.IcosahedronGeometry(0.15, 0)
    const smallEdges = new THREE.EdgesGeometry(small)
    const childMat = new THREE.MeshPhysicalMaterial({ color: '#cfd2d8', metalness: 1, roughness: 0.2, envMap })
    const kids = new THREE.InstancedMesh(small, childMat, verts.length * (verts.length + 1))
    const dummy = new THREE.Object3D()
    let k = 0
    verts.forEach((v) => {
      dummy.position.copy(v)
      dummy.scale.setScalar(1)
      dummy.rotation.set(0, 0, 0)
      dummy.updateMatrix()
      kids.setMatrixAt(k++, dummy.matrix)
      verts.forEach((w) => {
        if (w.distanceTo(v) < 1e-3) return
        dummy.position.copy(v).addScaledVector(w, 0.3)
        dummy.scale.setScalar(0.26)
        dummy.updateMatrix()
        kids.setMatrixAt(k++, dummy.matrix)
      })
    })
    kids.count = k
    nucleus.add(kids)
    const kidLines = new THREE.Group()
    verts.forEach((v) => {
      const l = new THREE.LineSegments(smallEdges, wireMat)
      l.position.copy(v)
      l.scale.setScalar(1.6)
      kidLines.add(l)
    })
    nucleus.add(kidLines)
    nucleus.scale.setScalar(0.001)

    /* particles — surface shed + orbit dust */
    const SURF = env.touch ? 4000 : 9000
    const ORB = env.touch ? 2500 : 6000
    const N = SURF + ORB
    const aPos = new Float32Array(N * 3)
    const aData = new Float32Array(N * 4) // kind, seed, radius, speed
    for (let i = 0; i < N; i++) {
      const u = Math.random() * 2 - 1
      const th = Math.random() * Math.PI * 2
      const s = Math.sqrt(1 - u * u)
      if (i < SURF) {
        aPos.set([s * Math.cos(th), u, s * Math.sin(th)], i * 3)
        aData.set([0, Math.random(), R, 0], i * 4)
      } else {
        const r = 1.7 + Math.pow(Math.random(), 1.6) * 1.9
        const ring = Math.random() < 0.55
        const y = ring ? (Math.random() - 0.5) * 0.08 : (Math.random() - 0.5) * 1.6
        aPos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3)
        aData.set([1, Math.random(), r, (0.08 + Math.random() * 0.12) / Math.sqrt(r)], i * 4)
      }
    }
    const pGeo = new THREE.BufferGeometry()
    pGeo.setAttribute('position', new THREE.BufferAttribute(aPos, 3))
    pGeo.setAttribute('aData', new THREE.BufferAttribute(aData, 4))
    const pUniforms = {
      ...uniforms,
      uPx: { value: env.dpr },
      uMouse: { value: new THREE.Vector2(9, 9) },
      uSpread: { value: 0 },
      uFade: { value: 1 },
      uMorphOpen: { value: 0 },
    }
    const pMat = new THREE.ShaderMaterial({
      uniforms: pUniforms,
      transparent: true,
      depthWrite: false,
      vertexShader: /* glsl */ `
        ${SIMPLEX3}
        ${CURL3}
        ${DISPLACE}
        attribute vec4 aData;
        uniform float uPx; uniform vec2 uMouse; uniform float uSpread; uniform float uMorphOpen;
        varying float vA; varying float vKind; varying float vSeed;
        void main(){
          float kind=aData.x, seed=aData.y, spd=aData.w;
          vec3 p; float a=1.;
          if(kind<.5){
            vec3 n=normalize(position);
            vec3 sp=shape(n);
            float d=distance(n,normalize(uHit));
            float prox=exp(-d*d/.12)*uHitAmt;
            float lift=prox*(.35+seed*1.4)+uSpread*(.6+seed*2.8);
            vec3 drift=curlNoise(n*1.3+uTime*.15+seed)*lift*.55;
            p=sp*1.01+n*lift+drift;
            a=smoothstep(.02,.25,prox+uSpread);
          }else{
            float ang=uTime*spd*(1.+uMorphOpen*2.)+seed*6.283;
            float c=cos(ang),s=sin(ang);
            p=vec3(position.x*c-position.z*s,position.y,position.x*s+position.z*c);
            p*=1.+uSpread*1.6+uMorphOpen*.25;
            p+=curlNoise(p*.45+uTime*.05)*.12;
            a=.55+.45*seed;
          }
          vec4 mv=modelViewMatrix*vec4(p,1.);
          vec4 clip=projectionMatrix*mv;
          vec2 ndc=clip.xy/clip.w;
          vec2 dm=ndc-uMouse;
          float f=exp(-dot(dm,dm)/.02);
          clip.xy+=normalize(dm+1e-4)*f*.09*clip.w;
          gl_Position=clip;
          gl_PointSize=(kind<.5?2.4:1.7+seed*1.6)*uPx*(6./-mv.z);
          vA=a; vKind=kind; vSeed=seed;
        }`,
      fragmentShader: /* glsl */ `
        uniform float uFade;
        varying float vA; varying float vKind; varying float vSeed;
        void main(){
          vec2 c=gl_PointCoord-.5; float d=length(c);
          if(d>.5) discard;
          float m=smoothstep(.5,.1,d);
          vec3 cyan=vec3(.078,.784,.8), violet=vec3(.427,.157,.851), ink=vec3(.09,.08,.1);
          vec3 col=vKind<.5?mix(cyan,violet,vSeed):mix(ink,violet,step(.82,vSeed));
          gl_FragColor=vec4(col,m*vA*uFade*(vKind<.5?1.:.7));
        }`,
    })
    const points = new THREE.Points(pGeo, pMat)
    points.frustumCulled = false
    machine.add(points)

    /* lights: env does the chrome; a cursor light and a violet rim shape it */
    const cursorLight = new THREE.PointLight('#7fe9ec', 14, 9, 1.6)
    cursorLight.position.set(1.5, 1, 3)
    scene.add(cursorLight)
    const rim = new THREE.DirectionalLight('#8B5CF6', 2.2)
    rim.position.set(-3, 2, -2)
    scene.add(rim)
    scene.add(new THREE.AmbientLight('#ffffff', 0.25))

    /* hit-testing the cursor against an invisible sphere */
    const ray = new THREE.Raycaster()
    const hitSphere = new THREE.Sphere(new THREE.Vector3(), R * 1.05)
    const ndc = new THREE.Vector2()
    const hitWorld = new THREE.Vector3()
    const inv = new THREE.Matrix4()
    let hitAmt = 0
    const lastHit = new THREE.Vector3(0, 0, 1)

    let w = 1
    let h = 1
    let rect = host.getBoundingClientRect()
    const resize = () => {
      rect = host.getBoundingClientRect()
      w = Math.max(1, rect.width)
      h = Math.max(1, rect.height)
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.position.z = w / h < 1 ? 11 : 8
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)
    const onScroll = () => (rect = host.getBoundingClientRect())
    window.addEventListener('scroll', onScroll, { passive: true })

    const tmp = new THREE.Vector3()
    let rotY = 0
    let rotX = 0
    let readyFired = false
    let lastSplat = 0
    let open = 0
    let p = 0

    const stop = visibleTicker(host, (t, dt) => {
      p += (progress.current - p) * 0.12
      const morph = smooth(0.02, 0.3, p) * 0.75 * (1 - smooth(0.4, 0.6, p) * 0.7)
      open += (smooth(0.28, 0.62, p) - open) * 0.15
      const disperse = smooth(0.78, 1, p)

      uniforms.uTime.value = t
      uniforms.uMorph.value = morph
      uniforms.uNoise.value = 1 + open * 0.6
      uniforms.uScan.value = Math.sin(t * 0.7) * R * 1.15
      pUniforms.uSpread.value = disperse * 1.2
      pUniforms.uMorphOpen.value = open
      pUniforms.uFade.value = 1 - smooth(0.92, 1, p) * 0.9

      const mx = ((pointer.x - rect.left) / w) * 2 - 1
      const my = -((pointer.y - rect.top) / h) * 2 + 1
      ndc.set(mx, my)
      pUniforms.uMouse.value.set(pointer.active ? mx : 9, pointer.active ? my : 9)
      ray.setFromCamera(ndc, camera)
      machine.updateMatrixWorld()
      hitSphere.center.setFromMatrixPosition(machine.matrixWorld)
      hitSphere.radius = R * 1.05 * machine.scale.x
      const hit = pointer.active && !env.touch && open < 0.5 ? ray.ray.intersectSphere(hitSphere, hitWorld) : null
      if (hit) {
        inv.copy(machine.matrixWorld).invert()
        tmp.copy(hitWorld).applyMatrix4(inv).normalize()
        lastHit.lerp(tmp, 0.25).normalize()
        hitAmt += (1 - hitAmt) * 0.08
        if (pointer.speed > 6 && t - lastSplat > 0.05) {
          lastSplat = t
          fluid.splat(pointer.x, pointer.y, pointer.vx, pointer.vy, [0.05, 0.3, 0.32])
        }
      } else hitAmt += (0 - hitAmt) * 0.05
      uniforms.uHit.value.copy(lastHit)
      uniforms.uHitAmt.value = hitAmt

      cursorLight.position.set(mx * 3.2, my * 2.2, 2.6)
      cursorLight.intensity = 10 + hitAmt * 18

      rotY += dt * (0.12 + open * 0.15)
      rotX += ((pointer.active ? -my * 0.25 : 0) - rotX) * 0.05
      machine.rotation.set(rotX + open * 0.35, rotY + p * Math.PI * 1.2 + (pointer.active ? mx * 0.25 : 0), open * -0.18)

      for (let i = 0; i < BANDS; i++) {
        const b = bands[i]
        const c = i - (BANDS - 1) / 2
        b.position.y = -c * open * 0.62
        b.rotation.y = (i % 2 ? 1 : -1) * open * (0.6 + i * 0.25) + Math.sin(t * 0.6 + i) * open * 0.08
        b.scale.setScalar(1 + open * (0.08 - Math.abs(c) * 0.04))
        b.visible = disperse < 0.98
      }
      nucleus.scale.setScalar(0.001 + open * 1.05)
      nucleus.rotation.set(t * 0.3, t * 0.45, 0)
      kidLines.rotation.y = -t * 0.6
      wireMat.opacity = open

      const wide = w > 900
      // open: step back toward centre-left so the four labels fit on the right
      machine.position.set(wide ? 1.45 - open * 1.75 : 0, disperse * 1.6 + (wide ? 0 : 1.9), 0)
      machine.scale.setScalar(1 - open * 0.28 - disperse * 0.2)

      renderer.render(scene, camera)

      if (anchors) {
        anchors.current = bands.map((b) => {
          b.updateMatrixWorld()
          tmp.setFromMatrixPosition(b.matrixWorld)
          tmp.x += R * (1.15 + open * 0.15) * machine.scale.x
          tmp.project(camera)
          return { x: (tmp.x * 0.5 + 0.5) * w, y: (-tmp.y * 0.5 + 0.5) * h, z: open }
        })
      }

      if (!readyFired) {
        readyFired = true
        readyRef.current?.()
      }
    }, '400px')

    return () => {
      stop()
      ro.disconnect()
      window.removeEventListener('scroll', onScroll)
      bands.forEach((b) => b.geometry.dispose())
      chrome.dispose()
      glow.geometry.dispose()
      glowMat.dispose()
      ico.dispose()
      icoEdges.dispose()
      small.dispose()
      smallEdges.dispose()
      childMat.dispose()
      wireMat.dispose()
      kids.dispose()
      pGeo.dispose()
      pMat.dispose()
      envMap.dispose()
      pmrem.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [anchors, progress])

  return <div ref={wrap} className={className} aria-hidden />
}
