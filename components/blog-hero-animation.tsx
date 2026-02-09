'use client'

import { useEffect, useRef } from 'react'

/**
 * An animated SVG illustration for the blog/resources hero.
 * Shows interconnected system nodes pulsing with data flow lines --
 * representing business systems, AI, and automation.
 */
export function BlogHeroAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationId: number
    let time = 0

    const dpr = window.devicePixelRatio || 1
    const W = 420
    const H = 380

    canvas.width = W * dpr
    canvas.height = H * dpr
    canvas.style.width = `${W}px`
    canvas.style.height = `${H}px`
    ctx.scale(dpr, dpr)

    // Nodes representing systems
    const nodes = [
      { x: 210, y: 80, r: 28, label: 'AI', color: '#7c3aed' },
      { x: 90, y: 180, r: 22, label: 'CRM', color: '#6d28d9' },
      { x: 330, y: 180, r: 22, label: 'API', color: '#8b5cf6' },
      { x: 130, y: 300, r: 20, label: 'Data', color: '#a78bfa' },
      { x: 290, y: 300, r: 20, label: 'Ops', color: '#a78bfa' },
      { x: 210, y: 190, r: 18, label: '', color: '#c4b5fd' },
    ]

    // Connections between nodes
    const edges: [number, number][] = [
      [0, 1], [0, 2], [0, 5],
      [1, 3], [1, 5],
      [2, 4], [2, 5],
      [3, 5], [4, 5],
      [3, 4],
    ]

    // Floating particles along edges
    interface Particle {
      edge: number
      t: number
      speed: number
      size: number
    }
    const particles: Particle[] = []
    for (let i = 0; i < 24; i++) {
      particles.push({
        edge: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.002 + Math.random() * 0.004,
        size: 1.5 + Math.random() * 2,
      })
    }

    function draw() {
      if (!ctx) return
      time += 0.016
      ctx.clearRect(0, 0, W, H)

      // Draw edges
      for (const [a, b] of edges) {
        const na = nodes[a]
        const nb = nodes[b]
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.12)'
        ctx.lineWidth = 1.5
        ctx.stroke()
      }

      // Draw particles
      for (const p of particles) {
        p.t += p.speed
        if (p.t > 1) {
          p.t = 0
          p.edge = Math.floor(Math.random() * edges.length)
        }
        const [a, b] = edges[p.edge]
        const na = nodes[a]
        const nb = nodes[b]
        const px = na.x + (nb.x - na.x) * p.t
        const py = na.y + (nb.y - na.y) * p.t

        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(139, 92, 246, ${0.4 + 0.3 * Math.sin(time * 3 + p.t * 10)})`
        ctx.fill()
      }

      // Draw nodes
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const pulse = 1 + 0.08 * Math.sin(time * 2 + i * 1.2)
        const r = n.r * pulse

        // Glow
        const glow = ctx.createRadialGradient(n.x, n.y, r * 0.3, n.x, n.y, r * 2.2)
        glow.addColorStop(0, `${n.color}30`)
        glow.addColorStop(1, 'transparent')
        ctx.beginPath()
        ctx.arc(n.x, n.y, r * 2.2, 0, Math.PI * 2)
        ctx.fillStyle = glow
        ctx.fill()

        // Circle fill
        ctx.beginPath()
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2)
        ctx.fillStyle = `${n.color}18`
        ctx.fill()
        ctx.strokeStyle = `${n.color}50`
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Label
        if (n.label) {
          ctx.fillStyle = n.color
          ctx.font = `600 ${n.r > 24 ? 13 : 11}px system-ui, -apple-system, sans-serif`
          ctx.textAlign = 'center'
          ctx.textBaseline = 'middle'
          ctx.fillText(n.label, n.x, n.y)
        }
      }

      // Orbiting ring around center
      const cx = 210
      const cy = 190
      ctx.beginPath()
      ctx.ellipse(cx, cy, 160, 140, 0, 0, Math.PI * 2)
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.06)'
      ctx.lineWidth = 1
      ctx.setLineDash([4, 8])
      ctx.stroke()
      ctx.setLineDash([])

      // Orbiting dot
      const ox = cx + 160 * Math.cos(time * 0.5)
      const oy = cy + 140 * Math.sin(time * 0.5)
      ctx.beginPath()
      ctx.arc(ox, oy, 3, 0, Math.PI * 2)
      ctx.fillStyle = 'rgba(139, 92, 246, 0.6)'
      ctx.fill()

      animationId = requestAnimationFrame(draw)
    }

    draw()

    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <div className="relative flex items-center justify-center">
      <canvas
        ref={canvasRef}
        className="h-auto w-full max-w-[420px]"
        style={{ imageRendering: 'auto' }}
        aria-hidden="true"
      />
    </div>
  )
}
