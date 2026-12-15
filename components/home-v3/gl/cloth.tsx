'use client'

/* ── Cloth banner ─────────────────────────────────────────────────────────────
   Verlet cloth (48×30 particles) pinned along its top edge, under gravity and
   a divergence-free wind (curl of an analytic potential). The cursor is
   projected onto the cloth plane and pushes the fabric away with a soft
   falloff; a press pushes harder. The fabric carries a canvas-drawn banner and
   a sheen/clearcoat material lit by a light that follows the cursor, so the
   folds catch highlights as you move. */

import * as React from 'react'
import * as THREE from 'three'
import { pointer, env, initInput, visibleTicker } from '../core/store'

const NX = 48
const NY = 30
const CW = 8 // cloth width (world units)
const CH = 5

function drawBanner(canvas: HTMLCanvasElement, family: string) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  const w = canvas.width
  const h = canvas.height
  ctx.fillStyle = '#6D28D9'
  ctx.fillRect(0, 0, w, h)
  // subtle weave gradient
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, 'rgba(255,255,255,0.06)')
  g.addColorStop(1, 'rgba(0,0,0,0.18)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)
  // fine cyan grid
  ctx.strokeStyle = 'rgba(20,200,204,0.28)'
  ctx.lineWidth = 2
  const step = 64
  for (let x = step; x < w; x += step) {
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  for (let y = step; y < h; y += step) {
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  // registration marks
  ctx.strokeStyle = 'rgba(255,255,255,0.7)'
  ctx.lineWidth = 3
  ;[
    [96, 96],
    [w - 96, 96],
    [96, h - 96],
    [w - 96, h - 96],
  ].forEach(([x, y]) => {
    ctx.beginPath()
    ctx.moveTo(x - 22, y)
    ctx.lineTo(x + 22, y)
    ctx.moveTo(x, y - 22)
    ctx.lineTo(x, y + 22)
    ctx.stroke()
  })
  ctx.fillStyle = 'rgba(255,255,255,0.75)'
  ctx.font = `500 34px ui-monospace, monospace`
  ctx.textBaseline = 'top'
  ctx.fillText('SYNTECHO — START A PROJECT', 150, 84)
  ctx.textAlign = 'right'
  ctx.fillText('N° 001', w - 150, 84)

  // the headline, fitted to the width
  ctx.textAlign = 'left'
  ctx.textBaseline = 'alphabetic'
  ctx.fillStyle = '#FBFAF8'
  const lines = ["Let's", 'build it.']
  let size = 420
  ctx.font = `600 ${size}px ${family}`
  const widest = Math.max(...lines.map((l) => ctx.measureText(l).width))
  size = Math.floor(size * Math.min(1, (w - 300) / widest))
  ctx.font = `600 ${size}px ${family}`
  const lh = size * 0.88
  const y0 = h - 170 - lh
  lines.forEach((l, i) => ctx.fillText(l, 140, y0 + i * lh))
  // a cyan sphere as the full stop's partner
  const bx = 140 + ctx.measureText(lines[1]).width + size * 0.22
  const by = y0 + lh - size * 0.18
  const r = size * 0.13
  const sg = ctx.createRadialGradient(bx - r * 0.35, by - r * 0.35, r * 0.1, bx, by, r)
  sg.addColorStop(0, '#C4F7F7')
  sg.addColorStop(0.4, '#2FD3D6')
  sg.addColorStop(1, '#0A8F94')
  ctx.fillStyle = sg
  ctx.beginPath()
  ctx.arc(bx, by, r, 0, Math.PI * 2)
  ctx.fill()
}

export function ClothBanner({ className }: { className?: string }) {
  const wrap = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    initInput()
    const host = wrap.current
    if (!host) return

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setPixelRatio(env.dpr)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.domElement.setAttribute('aria-hidden', 'true')
    renderer.domElement.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;display:block'
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 0, 12)

    scene.add(new THREE.AmbientLight(0xffffff, 0.55))
    const key = new THREE.DirectionalLight(0xffffff, 1.4)
    key.position.set(-3, 4, 6)
    scene.add(key)
    const cursorLight = new THREE.PointLight('#9ff6f7', 28, 9, 1.5)
    cursorLight.position.set(0, 0, 2.5)
    scene.add(cursorLight)

    // banner texture
    const canvas = document.createElement('canvas')
    canvas.width = 2048
    canvas.height = 1280
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    const family =
      getComputedStyle(host.closest('.hx') ?? document.documentElement).getPropertyValue('--hx-display').trim() ||
      'ui-sans-serif, system-ui, sans-serif'
    drawBanner(canvas, family)
    tex.needsUpdate = true
    let alive = true
    document.fonts?.ready.then(() => {
      if (!alive) return
      drawBanner(canvas, family)
      tex.needsUpdate = true
    })

    const geo = new THREE.PlaneGeometry(CW, CH, NX - 1, NY - 1)
    const mat = new THREE.MeshPhysicalMaterial({
      map: tex,
      side: THREE.DoubleSide,
      roughness: 0.55,
      metalness: 0,
      sheen: 1,
      sheenColor: new THREE.Color('#14C8CC'),
      sheenRoughness: 0.45,
      clearcoat: 0.35,
      clearcoatRoughness: 0.4,
    })
    const mesh = new THREE.Mesh(geo, mat)
    scene.add(mesh)

    /* ── verlet state ─────────────────────────────────────────────────── */
    const posAttr = geo.attributes.position as THREE.BufferAttribute
    const N = NX * NY
    const cur = new Float32Array(posAttr.array as Float32Array)
    const prev = new Float32Array(cur)
    const rest = new Float32Array(cur) // pin targets for the top row
    const restX = CW / (NX - 1)
    const restY = CH / (NY - 1)
    const restD = Math.hypot(restX, restY)
    type C = [number, number, number]
    const cons: C[] = []
    for (let y = 0; y < NY; y++)
      for (let x = 0; x < NX; x++) {
        const i = y * NX + x
        if (x < NX - 1) cons.push([i, i + 1, restX])
        if (y < NY - 1) cons.push([i, i + NX, restY])
        if (x < NX - 1 && y < NY - 1) {
          cons.push([i, i + NX + 1, restD])
          cons.push([i + 1, i + NX, restD])
        }
      }

    const ray = new THREE.Raycaster()
    const ndc = new THREE.Vector2()
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)
    const hit = new THREE.Vector3()
    let hitOk = false

    function simulate(t: number, dt: number) {
      const g = -6.5 * dt * dt
      const damp = 0.985
      const R = 1.4
      const push = (pointer.down ? 3.2 : 1.1) + Math.min(pointer.speed, 40) * 0.06
      for (let i = 0; i < N; i++) {
        const k = i * 3
        const x = cur[k]
        const y = cur[k + 1]
        const z = cur[k + 2]
        // wind: curl of psi = sin(.6x + t) cos(.5y - .7t)
        const sx = Math.sin(0.6 * x + t)
        const cx = Math.cos(0.6 * x + t)
        const sy = Math.sin(0.5 * y - 0.7 * t)
        const cy = Math.cos(0.5 * y - 0.7 * t)
        const wx = -sx * sy * 0.5 // dpsi/dy
        const wy = -cx * cy * 0.6 // -dpsi/dx
        const wz = 0.9 + 0.7 * sx * cy
        let fx = wx * 0.6
        let fy = wy * 0.6
        let fz = wz * 0.9
        if (hitOk) {
          const dx = x - hit.x
          const dy = y - hit.y
          const d = Math.hypot(dx, dy)
          if (d < R) {
            const f = (1 - d / R) ** 2 * push
            fz -= f * 9
            fx += (dx / (d + 1e-4)) * f * 3
            fy += (dy / (d + 1e-4)) * f * 3
          }
        }
        const nx = x + (x - prev[k]) * damp + fx * dt * dt
        const ny = y + (y - prev[k + 1]) * damp + fy * dt * dt + g
        const nz = z + (z - prev[k + 2]) * damp + fz * dt * dt
        prev[k] = x
        prev[k + 1] = y
        prev[k + 2] = z
        cur[k] = nx
        cur[k + 1] = ny
        cur[k + 2] = nz
      }
      for (let it = 0; it < 5; it++) {
        for (let c = 0; c < cons.length; c++) {
          const [a, b, r] = cons[c]
          const ka = a * 3
          const kb = b * 3
          const dx = cur[kb] - cur[ka]
          const dy = cur[kb + 1] - cur[ka + 1]
          const dz = cur[kb + 2] - cur[ka + 2]
          const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6
          const diff = ((d - r) / d) * 0.5
          cur[ka] += dx * diff
          cur[ka + 1] += dy * diff
          cur[ka + 2] += dz * diff
          cur[kb] -= dx * diff
          cur[kb + 1] -= dy * diff
          cur[kb + 2] -= dz * diff
        }
        // pin the top row
        for (let x = 0; x < NX; x++) {
          const k = x * 3
          cur[k] = rest[k]
          cur[k + 1] = rest[k + 1]
          cur[k + 2] = rest[k + 2]
        }
      }
    }

    function upload() {
      ;(posAttr.array as Float32Array).set(cur)
      posAttr.needsUpdate = true
      geo.computeVertexNormals()
    }

    const resize = () => {
      const w = host.clientWidth
      const h = host.clientHeight
      if (!w || !h) return
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      const t = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
      const d = Math.max((CH * 1.18) / (2 * t), (CW * 1.1) / (2 * t * camera.aspect))
      camera.position.z = d
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(host)

    let acc = 0
    const STEP = 1 / 60
    const frame = (t: number, dt: number) => {
      const r = host.getBoundingClientRect()
      const inside = pointer.active && pointer.x >= r.left && pointer.x <= r.right && pointer.y >= r.top && pointer.y <= r.bottom
      if (inside) {
        ndc.set(((pointer.x - r.left) / r.width) * 2 - 1, -((pointer.y - r.top) / r.height) * 2 + 1)
        ray.setFromCamera(ndc, camera)
        hitOk = !!ray.ray.intersectPlane(plane, hit)
        cursorLight.position.set(hit.x, hit.y, 2.2)
        cursorLight.intensity += (28 - cursorLight.intensity) * 0.1
      } else {
        hitOk = false
        cursorLight.intensity += (6 - cursorLight.intensity) * 0.05
      }
      acc = Math.min(acc + dt, STEP * 4)
      while (acc >= STEP) {
        simulate(t, STEP)
        acc -= STEP
      }
      upload()
      renderer.render(scene, camera)
    }

    let stop = () => {}
    if (env.reduced) {
      for (let i = 0; i < 240; i++) simulate(i * STEP, STEP)
      upload()
      renderer.render(scene, camera)
    } else {
      stop = visibleTicker(host, frame)
    }

    return () => {
      alive = false
      stop()
      ro.disconnect()
      geo.dispose()
      mat.dispose()
      tex.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={wrap} className={className ?? 'relative h-full w-full'} aria-hidden data-cursor="drag" data-cursor-label="Push" />
}
