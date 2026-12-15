'use client'

/* ── Process flight ───────────────────────────────────────────────────────────
   A camera flies a CatmullRom spline past five stations, one per process step.
   Each station is drawn twice — as cyan wireframe and as chrome — and a
   clipping plane sweeps up through it as the camera arrives, so the step
   "builds" from blueprint to finished object under a scanning ring of light.
   A point light rides with the camera (cyan ↔ violet) for local lighting. */

import * as React from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { pointer, env, initInput, visibleTicker } from '../core/store'

const STATION_COUNT = 5

type Station = {
  group: THREE.Group
  /** 0 = blueprint, 1 = finished */
  setBuild: (k: number, t: number) => void
  dispose: () => void
}

const CYAN = new THREE.Color('#14C8CC')
const VIOLET = new THREE.Color('#8B5CF6')

/** `path` holds the camera's path parameter 0..1 (already eased by the section). */
export function ProcessFlight({ path }: { path: React.MutableRefObject<number> }) {
  const wrap = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    initInput()
    const host = wrap.current
    if (!host) return

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(env.dpr)
    renderer.localClippingEnabled = true
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const bg = new THREE.Color('#0F0E12')
    scene.background = bg
    scene.fog = new THREE.Fog(bg, 7, 30)

    const pmrem = new THREE.PMREMGenerator(renderer)
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120)
    scene.add(new THREE.AmbientLight(0xffffff, 0.15))
    const light = new THREE.PointLight(CYAN, 60, 22, 1.6)
    scene.add(light)
    const rim = new THREE.DirectionalLight(0xffffff, 0.6)
    rim.position.set(-3, 5, 4)
    scene.add(rim)

    /* ── path ─────────────────────────────────────────────────────────── */
    const stationPos = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(7, 1.2, -16),
      new THREE.Vector3(-6, -0.8, -32),
      new THREE.Vector3(6, 1.4, -48),
      new THREE.Vector3(0, 0, -64),
    ]
    const camPts = stationPos.map((p, i) => p.clone().add(new THREE.Vector3(i % 2 ? -2.2 : 2.2, 0.9, 7.5)))
    // lead-in / lead-out so the curve has tangents at the ends
    const camCurve = new THREE.CatmullRomCurve3(camPts, false, 'centripetal')
    const lookCurve = new THREE.CatmullRomCurve3(stationPos, false, 'centripetal')

    /* ── shared materials ─────────────────────────────────────────────── */
    const disposables: { dispose: () => void }[] = [envTex, pmrem]
    const wireMat = () => {
      const m = new THREE.MeshBasicMaterial({ color: CYAN, wireframe: true, transparent: true, opacity: 0.55, fog: true })
      disposables.push(m)
      return m
    }
    const chromeMat = (tint = '#ffffff', rough = 0.2) => {
      const m = new THREE.MeshPhysicalMaterial({
        color: tint,
        metalness: 1,
        roughness: rough,
        clearcoat: 0.6,
        clearcoatRoughness: 0.15,
        envMapIntensity: 1.25,
      })
      disposables.push(m)
      return m
    }

    /** Two copies of an object (wire above the cut, chrome below) + the scan ring. */
    function dual(
      group: THREE.Group,
      make: (mat: THREE.Material) => THREE.Object3D,
      height: number,
      tint?: string
    ) {
      const wm = wireMat()
      const cm = chromeMat(tint)
      const keepBelow = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0)
      const keepAbove = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0)
      cm.clippingPlanes = [keepBelow]
      wm.clippingPlanes = [keepAbove]
      const solid = make(cm)
      const wire = make(wm)
      group.add(solid, wire)

      const ringGeo = new THREE.RingGeometry(0.9, 1, 96)
      const ringMat = new THREE.MeshBasicMaterial({
        color: CYAN,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
      disposables.push(ringGeo, ringMat)
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.x = -Math.PI / 2
      group.add(ring)

      const radius = height * 0.75
      return {
        solid,
        wire,
        set(k: number) {
          const y0 = group.position.y - height / 2 - 0.1
          const cut = y0 + (height + 0.2) * k
          keepBelow.constant = cut
          keepAbove.constant = -cut
          ring.position.y = cut - group.position.y
          ring.scale.setScalar(radius * (0.85 + 0.25 * Math.sin(k * Math.PI)))
          ringMat.opacity = Math.sin(Math.min(Math.max(k, 0), 1) * Math.PI) * 0.6
          wm.opacity = 0.55 * (1 - k * 0.6)
        },
      }
    }

    const stations: Station[] = []

    // 1 · Discovery — icosphere, scanned
    {
      const g = new THREE.Group()
      const geo = new THREE.IcosahedronGeometry(2, 3)
      disposables.push(geo)
      const d = dual(g, (m) => new THREE.Mesh(geo, m), 4)
      // orbiting survey points
      const dotsGeo = new THREE.BufferGeometry()
      const n = 220
      const arr = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        const v = new THREE.Vector3().randomDirection().multiplyScalar(2.6 + Math.random() * 0.8)
        arr.set([v.x, v.y, v.z], i * 3)
      }
      dotsGeo.setAttribute('position', new THREE.BufferAttribute(arr, 3))
      const dotsMat = new THREE.PointsMaterial({ color: CYAN, size: 0.05, transparent: true, opacity: 0.8 })
      disposables.push(dotsGeo, dotsMat)
      const dots = new THREE.Points(dotsGeo, dotsMat)
      g.add(dots)
      stations.push({
        group: g,
        setBuild(k, t) {
          d.set(k)
          d.solid.rotation.y = d.wire.rotation.y = t * 0.15
          dots.rotation.y = -t * 0.08
          dots.rotation.x = t * 0.05
        },
        dispose() {},
      })
    }

    // 2 · Architecture — recursive box lattice (Menger level 2, instanced)
    {
      const g = new THREE.Group()
      const cells: THREE.Vector3[] = []
      const sub = (c: THREE.Vector3, s: number, lvl: number) => {
        if (lvl === 0) return cells.push(c)
        const ns = s / 3
        for (let x = -1; x <= 1; x++)
          for (let y = -1; y <= 1; y++)
            for (let z = -1; z <= 1; z++) {
              if ((x === 0 ? 1 : 0) + (y === 0 ? 1 : 0) + (z === 0 ? 1 : 0) >= 2) continue
              sub(new THREE.Vector3(c.x + x * ns, c.y + y * ns, c.z + z * ns), ns, lvl - 1)
            }
      }
      const size = 3.4
      sub(new THREE.Vector3(), size, 2)
      const box = new THREE.BoxGeometry(1, 1, 1)
      disposables.push(box)
      const cell = size / 9
      const mtx = new THREE.Matrix4()
      const make = (m: THREE.Material) => {
        const im = new THREE.InstancedMesh(box, m, cells.length)
        cells.forEach((p, i) => im.setMatrixAt(i, mtx.compose(p, new THREE.Quaternion(), new THREE.Vector3(cell * 0.92, cell * 0.92, cell * 0.92))))
        return im
      }
      const d = dual(g, make, size * 1.75, '#d9d4ff')
      stations.push({
        group: g,
        setBuild(k, t) {
          d.set(k)
          d.solid.rotation.y = d.wire.rotation.y = 0.6 + t * 0.12
          d.solid.rotation.x = d.wire.rotation.x = 0.5
        },
        dispose() {},
      })
    }

    // 3 · Build — modules assembling into one block
    {
      const g = new THREE.Group()
      const N = 4
      const unit = 0.72
      const box = new THREE.BoxGeometry(unit * 0.94, unit * 0.94, unit * 0.94)
      disposables.push(box)
      const homes: THREE.Vector3[] = []
      const flung: THREE.Vector3[] = []
      const spins: THREE.Euler[] = []
      for (let x = 0; x < N; x++)
        for (let y = 0; y < N; y++)
          for (let z = 0; z < N; z++) {
            const h = new THREE.Vector3((x - 1.5) * unit, (y - 1.5) * unit, (z - 1.5) * unit)
            homes.push(h)
            flung.push(h.clone().multiplyScalar(2.6).add(new THREE.Vector3().randomDirection().multiplyScalar(1.8)))
            spins.push(new THREE.Euler(Math.random() * 6, Math.random() * 6, Math.random() * 6))
          }
      const buildMat = chromeMat('#efe9ff', 0.25)
      buildMat.transparent = true
      const solid = new THREE.InstancedMesh(box, buildMat, homes.length)
      const wire = new THREE.InstancedMesh(box, wireMat(), homes.length)
      g.add(solid, wire)
      const m = new THREE.Matrix4()
      const q = new THREE.Quaternion()
      const p = new THREE.Vector3()
      const s = new THREE.Vector3(1, 1, 1)
      const e = new THREE.Euler()
      stations.push({
        group: g,
        setBuild(k, t) {
          const kk = Math.min(Math.max(k, 0), 1)
          for (let i = 0; i < homes.length; i++) {
            // each module arrives at its own moment
            const local = Math.min(Math.max(kk * 1.6 - (i / homes.length) * 0.6, 0), 1)
            const ease = 1 - Math.pow(1 - local, 3)
            p.lerpVectors(flung[i], homes[i], ease)
            p.y += Math.sin(t * 0.8 + i) * 0.06 * (1 - ease)
            e.set(spins[i].x * (1 - ease), spins[i].y * (1 - ease) + t * 0.05 * (1 - ease), spins[i].z * (1 - ease))
            q.setFromEuler(e)
            m.compose(p, q, s)
            solid.setMatrixAt(i, m)
            wire.setMatrixAt(i, m)
          }
          solid.instanceMatrix.needsUpdate = true
          wire.instanceMatrix.needsUpdate = true
          ;(wire.material as THREE.MeshBasicMaterial).opacity = 0.5 * (1 - kk)
          ;(solid.material as THREE.MeshPhysicalMaterial).opacity = Math.min(kk * 1.4, 1)
          solid.visible = kk > 0.01
          g.rotation.y = 0.5 + t * 0.1
          g.rotation.x = 0.35
        },
        dispose() {},
      })
    }

    // 4 · Test — torus knot under a scanning beam
    {
      const g = new THREE.Group()
      const geo = new THREE.TorusKnotGeometry(1.3, 0.4, 240, 32)
      disposables.push(geo)
      const d = dual(g, (m) => new THREE.Mesh(geo, m), 3.6, '#e7fbfb')
      const beamGeo = new THREE.PlaneGeometry(0.06, 6)
      const beamMat = new THREE.MeshBasicMaterial({ color: CYAN, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false })
      const haloGeo = new THREE.PlaneGeometry(1.2, 6)
      const haloMat = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uColor: { value: CYAN } },
        vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
        fragmentShader:
          'uniform vec3 uColor;varying vec2 vUv;void main(){float x=1.0-abs(vUv.x-0.5)*2.0;float y=sin(vUv.y*3.14159);gl_FragColor=vec4(uColor,pow(x,3.0)*y*0.35);}',
      })
      disposables.push(beamGeo, beamMat, haloGeo, haloMat)
      const beam = new THREE.Group()
      beam.add(new THREE.Mesh(beamGeo, beamMat), new THREE.Mesh(haloGeo, haloMat))
      g.add(beam)
      stations.push({
        group: g,
        setBuild(k, t) {
          d.set(k)
          d.solid.rotation.y = d.wire.rotation.y = t * 0.2
          d.solid.rotation.z = d.wire.rotation.z = t * 0.07
          beam.position.x = Math.sin(t * 1.4) * 2.4
          beam.position.z = 0.5
        },
        dispose() {},
      })
    }

    // 5 · Support — chrome core with orbiting satellite rings
    {
      const g = new THREE.Group()
      const core = new THREE.SphereGeometry(1.15, 64, 48)
      disposables.push(core)
      const d = dual(g, (m) => new THREE.Mesh(core, m), 2.6)
      const rings: THREE.Group[] = []
      const ringGeo = new THREE.TorusGeometry(2.1, 0.025, 12, 160)
      const satGeo = new THREE.SphereGeometry(0.13, 24, 16)
      const satMat = new THREE.MeshPhysicalMaterial({ color: '#14C8CC', metalness: 0.2, roughness: 0.05, transmission: 0.6, thickness: 0.4, emissive: '#0a6f72', emissiveIntensity: 0.4 })
      const ringMat = chromeMat('#ffffff', 0.15)
      disposables.push(ringGeo, satGeo, satMat)
      for (let i = 0; i < 3; i++) {
        const r = new THREE.Group()
        const torus = new THREE.Mesh(ringGeo, ringMat)
        torus.scale.setScalar(1 + i * 0.22)
        const sat = new THREE.Mesh(satGeo, satMat)
        sat.position.x = 2.1 * (1 + i * 0.22)
        r.add(torus, sat)
        r.rotation.set(1.2 + i * 0.5, i * 0.9, i * 0.4)
        g.add(r)
        rings.push(r)
      }
      stations.push({
        group: g,
        setBuild(k, t) {
          d.set(k)
          rings.forEach((r, i) => {
            r.rotation.z = t * (0.25 + i * 0.12) * (i % 2 ? -1 : 1)
            r.scale.setScalar(0.4 + 0.6 * Math.min(Math.max(k * 1.3, 0), 1))
          })
        },
        dispose() {},
      })
    }

    stations.forEach((s, i) => {
      s.group.position.copy(stationPos[i])
      scene.add(s.group)
    })

    /* ── dust along the path for a sense of speed ──────────────────────── */
    const dustN = 1800
    const dustArr = new Float32Array(dustN * 3)
    for (let i = 0; i < dustN; i++) {
      const p = camCurve.getPoint(Math.random())
      dustArr.set([p.x + (Math.random() - 0.5) * 26, p.y + (Math.random() - 0.5) * 14, p.z + (Math.random() - 0.5) * 20], i * 3)
    }
    const dustGeo = new THREE.BufferGeometry()
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustArr, 3))
    const dustMat = new THREE.PointsMaterial({ color: '#9d97b0', size: 0.035, transparent: true, opacity: 0.55, depthWrite: false })
    disposables.push(dustGeo, dustMat)
    scene.add(new THREE.Points(dustGeo, dustMat))

    /* ── loop ─────────────────────────────────────────────────────────── */
    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let u = 0
    let introT = -1
    let px = 0
    let py = 0
    const look = new THREE.Vector3()
    const tmp = new THREE.Vector3()
    const lightColor = new THREE.Color()

    const frame = (time: number) => {
      const target = path.current
      u += (target - u) * (env.reduced ? 1 : 0.09)
      px += (pointer.nx - px) * 0.05
      py += (pointer.ny - py) * 0.05

      camCurve.getPoint(u, camera.position)
      camera.position.x += px * 0.7
      camera.position.y += py * 0.45
      lookCurve.getPoint(Math.min(u + 0.015, 1), look)
      camera.lookAt(look)
      // bank into the curve's sideways motion + a little from the pointer
      camCurve.getTangent(Math.min(u, 0.999), tmp)
      camera.rotateZ(-tmp.x * 0.12 - px * 0.04)

      light.position.copy(camera.position).add(new THREE.Vector3(1.5, 1.2, -2))
      const seg = u * (STATION_COUNT - 1)
      lightColor.copy(CYAN).lerp(VIOLET, 0.5 + 0.5 * Math.sin(seg * Math.PI))
      light.color.copy(lightColor)

      // the first station builds on its own once the section is on screen
      if (introT < 0 && time > 0) introT = time
      const intro = env.reduced ? 1 : introT < 0 ? 0 : Math.min((time - introT) / 2.4, 1)
      stations.forEach((s, i) => {
        // builds while the camera approaches: from 0.6 segment before to 0.25 after
        let k = Math.min(Math.max((seg - i + 0.6) / 0.85, 0), 1)
        if (i === 0) k = Math.min(k, intro) + Math.max(0, seg - 0.05) // scrolling also completes it
        s.setBuild(Math.min(k, 1), time)
      })
      renderer.render(scene, camera)
    }
    frame(0)
    const stop = visibleTicker(host, (t) => frame(t))

    return () => {
      stop()
      ro.disconnect()
      stations.forEach((s) => s.dispose())
      disposables.forEach((d) => d.dispose())
      scene.traverse((o) => {
        const m = o as THREE.Mesh
        if (m.isMesh && (m as THREE.InstancedMesh).isInstancedMesh) (m as THREE.InstancedMesh).dispose()
      })
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [path])

  return <div ref={wrap} className="absolute inset-0" aria-hidden />
}
