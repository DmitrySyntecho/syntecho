/* ── Renderer lifecycle ───────────────────────────────────────────────────────
   A WebGL context is tied to its <canvas> for life: once lost (we force-lose
   on unmount to free GPU memory right away), that canvas can never get a
   working context again. React may run an effect twice on the same element
   (StrictMode, re-runs), so a renderer must never draw on a React-owned
   canvas. Instead each renderer creates its own canvas next to a React
   "slot" (same classes, kept invisible so layout and measurements stay
   identical) and removes it on release. */

import * as THREE from 'three'

export function rendererIn(slot: HTMLCanvasElement, params: THREE.WebGLRendererParameters = {}) {
  const renderer = new THREE.WebGLRenderer(params)
  const canvas = renderer.domElement
  canvas.className = slot.className
  canvas.setAttribute('aria-hidden', 'true')
  slot.style.visibility = 'hidden'
  slot.after(canvas)
  return renderer
}

export function releaseRenderer(renderer: THREE.WebGLRenderer) {
  renderer.dispose()
  renderer.forceContextLoss()
  renderer.domElement.remove()
}
