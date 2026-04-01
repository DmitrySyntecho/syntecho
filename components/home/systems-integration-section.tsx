'use client'

import { useEffect, useRef } from 'react'
import { FadeIn } from '@/components/fade-in'
import {
  Database,
  CreditCard,
  BarChart3,
  Zap,
  Plug,
  Workflow,
  Cloud,
  GitBranch,
} from 'lucide-react'

export function SystemsIntegrationSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Set canvas size
    const dpr = window.devicePixelRatio || 1
    canvas.width = canvas.offsetWidth * dpr
    canvas.height = canvas.offsetHeight * dpr
    ctx.scale(dpr, dpr)

    const centerX = canvas.offsetWidth / 2
    const centerY = canvas.offsetHeight / 2
    const radius = 120

    let animationId: number
    let time = 0

    const drawConnections = () => {
      // Clear canvas
      ctx.fillStyle = 'rgba(15, 23, 42, 0)'
      ctx.fillRect(0, 0, canvas.offsetWidth, canvas.offsetHeight)

      time += 0.02

      // Number of connection points (8 systems around center)
      const points = 8
      const offset = Math.sin(time * 0.5) * 0.2

      // Draw animated lines from each point to center
      for (let i = 0; i < points; i++) {
        const angle = (i / points) * Math.PI * 2
        const x = centerX + Math.cos(angle) * radius
        const y = centerY + Math.sin(angle) * radius

        // Gradient line
        const gradient = ctx.createLinearGradient(x, y, centerX, centerY)
        
        // Alternate gradient colors for visual interest
        if (i % 2 === 0) {
          gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)')
          gradient.addColorStop(0.5, 'rgba(59, 130, 246, 0.6)')
          gradient.addColorStop(1, 'rgba(139, 92, 246, 0.8)')
        } else {
          gradient.addColorStop(0, 'rgba(139, 92, 246, 0.3)')
          gradient.addColorStop(0.5, 'rgba(139, 92, 246, 0.6)')
          gradient.addColorStop(1, 'rgba(59, 130, 246, 0.8)')
        }

        ctx.strokeStyle = gradient
        ctx.lineWidth = 2.5
        ctx.lineCap = 'round'
        ctx.lineJoin = 'round'

        // Draw line
        ctx.beginPath()
        ctx.moveTo(x, y)
        ctx.lineTo(centerX, centerY)
        ctx.stroke()

        // Draw animated glowing dots along the line
        const dotCount = 5
        for (let d = 0; d < dotCount; d++) {
          const progress = (d / dotCount + time * 0.3) % 1
          const dotX = x + (centerX - x) * progress
          const dotY = y + (centerY - y) * progress
          
          const dotGradient = ctx.createRadialGradient(dotX, dotY, 0, dotX, dotY, 4)
          dotGradient.addColorStop(0, i % 2 === 0 ? 'rgba(59, 130, 246, 0.8)' : 'rgba(139, 92, 246, 0.8)')
          dotGradient.addColorStop(1, i % 2 === 0 ? 'rgba(59, 130, 246, 0)' : 'rgba(139, 92, 246, 0)')
          
          ctx.fillStyle = dotGradient
          ctx.beginPath()
          ctx.arc(dotX, dotY, 3, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Draw central ERP node with glow
      const glowGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 50)
      glowGradient.addColorStop(0, 'rgba(59, 130, 246, 0.2)')
      glowGradient.addColorStop(1, 'rgba(59, 130, 246, 0)')
      ctx.fillStyle = glowGradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, 50, 0, Math.PI * 2)
      ctx.fill()

      // Draw center circle
      const centerGradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, 35)
      centerGradient.addColorStop(0, 'rgba(139, 92, 246, 1)')
      centerGradient.addColorStop(1, 'rgba(59, 130, 246, 1)')
      ctx.fillStyle = centerGradient
      ctx.beginPath()
      ctx.arc(centerX, centerY, 35, 0, Math.PI * 2)
      ctx.fill()

      animationId = requestAnimationFrame(drawConnections)
    }

    drawConnections()

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [])

  const systems = [
    { icon: Database, label: 'CRM', color: 'from-blue-500 to-blue-600' },
    { icon: Cloud, label: 'Marketing', color: 'from-cyan-500 to-cyan-600' },
    { icon: CreditCard, label: 'Payments', color: 'from-green-500 to-green-600' },
    { icon: BarChart3, label: 'Accounting', color: 'from-orange-500 to-orange-600' },
    { icon: Zap, label: 'AI Systems', color: 'from-yellow-500 to-yellow-600' },
    { icon: Workflow, label: 'Internal Tools', color: 'from-red-500 to-red-600' },
    { icon: Plug, label: 'APIs', color: 'from-pink-500 to-pink-600' },
    { icon: GitBranch, label: 'Integrations', color: 'from-purple-500 to-purple-600' },
  ]

  return (
    <section className="relative py-32 bg-gradient-to-b from-background/50 to-background overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-foreground text-balance mb-4">
              How Your Systems Work Together
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We connect your tools, data, and workflows into one centralized system that runs your business.
            </p>
          </div>
        </FadeIn>

        {/* Canvas with animated connections */}
        <FadeIn delay={100}>
          <div className="relative h-96 mb-12 bg-gradient-to-br from-slate-900/30 to-slate-800/20 rounded-2xl border border-primary/10 overflow-hidden">
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full"
            />

            {/* System icons positioned around the canvas */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              {systems.map((system, index) => {
                const angle = (index / systems.length) * Math.PI * 2
                const x = 50 + Math.cos(angle) * 35
                const y = 50 + Math.sin(angle) * 35
                const Icon = system.icon

                return (
                  <div
                    key={system.label}
                    className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                    }}
                  >
                    <div className={`relative`}>
                      <div className={`absolute inset-0 bg-gradient-to-br ${system.color} rounded-xl blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                      <div className="relative bg-slate-900 border border-primary/20 p-3 rounded-xl backdrop-blur-sm group-hover:border-primary/50 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                    <p className="text-xs font-medium text-foreground/60 mt-2 text-center whitespace-nowrap group-hover:text-foreground transition-colors">
                      {system.label}
                    </p>
                  </div>
                )
              })}

              {/* Center ERP label */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                <div className="font-bold text-sm text-white drop-shadow-lg">ERP System</div>
                <div className="text-xs text-primary/80 drop-shadow-lg">Core Infrastructure</div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Caption and messaging */}
        <FadeIn delay={200}>
          <div className="text-center mb-8">
            <p className="text-lg text-foreground/70 font-medium">
              Disconnected tools create friction.
            </p>
            <p className="text-lg text-primary font-semibold">
              Connected systems create control.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 rounded-lg border border-primary/10 bg-slate-900/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
              <div className="h-10 w-10 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
                <Database className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Unified Data</h3>
              <p className="text-sm text-foreground/60">
                All your business data flows into one central system, eliminating silos and enabling real-time decisions.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-primary/10 bg-slate-900/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
              <div className="h-10 w-10 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
                <Workflow className="w-6 h-6 text-purple-400" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Automated Workflows</h3>
              <p className="text-sm text-foreground/60">
                Eliminate manual handoffs between systems. Workflows automatically execute across your entire tech stack.
              </p>
            </div>

            <div className="p-6 rounded-lg border border-primary/10 bg-slate-900/30 backdrop-blur-sm hover:border-primary/30 transition-colors">
              <div className="h-10 w-10 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
                <Plug className="w-6 h-6 text-green-400" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Full Control</h3>
              <p className="text-sm text-foreground/60">
                You own your system. No vendor lock-in, no expensive licensing fees, complete operational control.
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
