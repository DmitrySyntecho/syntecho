'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Plug, Users, Database, Share2, TrendingUp, Brain, Settings, Grid3X3, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

type IntegrationNode = {
  id: string
  label: string
  icon: React.ElementType
  description: string
  dataFlow: string
  cta: { label: string; href: string }
}

const integrationNodes: IntegrationNode[] = [
  {
    id: 'crm',
    label: 'CRM',
    icon: Users,
    description: 'Customer data flows into ERP, reporting, and automation systems in real time.',
    dataFlow: 'Real-time customer sync',
    cta: { label: 'Connect Your CRM', href: '/services/api-integration-services' },
  },
  {
    id: 'erp',
    label: 'ERP',
    icon: Database,
    description: 'Operations data centralizes and flows to all connected systems automatically.',
    dataFlow: 'Unified operational data',
    cta: { label: 'Build Your ERP System', href: '/services/erp-implementation-services' },
  },
  {
    id: 'payments',
    label: 'Payment Systems',
    icon: Share2,
    description: 'Transactions sync with accounting, dashboards, and operations without manual entry.',
    dataFlow: 'Transaction synchronization',
    cta: { label: 'Integrate Your Payments', href: '/services/api-integration-services' },
  },
  {
    id: 'marketing',
    label: 'Marketing Platforms',
    icon: TrendingUp,
    description: 'Campaign data connects to sales and reporting so you see ROI in real time.',
    dataFlow: 'Campaign performance data',
    cta: { label: 'Unify Your Marketing Data', href: '/services/api-integration-services' },
  },
  {
    id: 'analytics',
    label: 'Analytics Tools',
    icon: BarChart3,
    description: 'Usage and performance data enriches reporting and feeds AI models.',
    dataFlow: 'Real-time analytics feed',
    cta: { label: 'Build Your Reporting Stack', href: '/services/custom-software-development-services' },
  },
  {
    id: 'ai',
    label: 'AI Systems',
    icon: Brain,
    description: 'AI uses unified data to automate workflows, classify, and generate insights.',
    dataFlow: 'Intelligence and automation',
    cta: { label: 'Add AI to Your Systems', href: '/services/ai-automation-services' },
  },
  {
    id: 'internal',
    label: 'Internal Apps',
    icon: Settings,
    description: 'Custom applications access unified data and trigger workflows across systems.',
    dataFlow: 'Custom data access',
    cta: { label: 'Build Smarter Internal Tools', href: '/services/custom-software-development-services' },
  },
  {
    id: 'thirdparty',
    label: 'Third-Party Tools',
    icon: Grid3X3,
    description: 'External services connect seamlessly with your core systems via API.',
    dataFlow: 'External integrations',
    cta: { label: 'Connect Your Tools', href: '/services/api-integration-services' },
  },
]

export function IntegrationArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState('crm')
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [centerHovered, setCenterHovered] = useState(false)

  const selectedNodeData = integrationNodes.find(n => n.id === selectedNode)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background via-background/95 to-background">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-full h-full max-w-4xl rounded-full bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-blue-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Connecting Your Systems Into One Workflow
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            We integrate your tools so data flows seamlessly across your business without manual work.
          </p>
        </FadeIn>

        <FadeIn delay={100} className="grid lg:grid-cols-3 gap-12 items-center mb-16">
          {/* Left: Node Grid */}
          <div className="lg:col-span-1">
            <div className="grid grid-cols-2 gap-3">
              {integrationNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                    selectedNode === node.id
                      ? 'border-emerald-500/60 bg-emerald-500/10 text-foreground shadow-lg shadow-emerald-500/20'
                      : hoveredNode === node.id
                      ? 'border-emerald-500/40 bg-emerald-500/5 text-foreground'
                      : 'border-border/50 bg-card/40 text-foreground/70 hover:border-emerald-500/40'
                  }`}
                >
                  <node.icon className="w-4 h-4 mb-1" />
                  {node.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center: Integration Layer Visualization */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full aspect-square max-w-xs">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-40 h-40 rounded-full border border-emerald-500/20 animate-pulse" />
                <div className="absolute w-48 h-48 rounded-full border border-emerald-500/10" style={{ animation: 'spin 25s linear infinite reverse' }} />
                <div className="absolute w-56 h-56 rounded-full border border-emerald-500/5" />
              </div>

              <button
                onMouseEnter={() => setCenterHovered(true)}
                onMouseLeave={() => setCenterHovered(false)}
                className={`absolute inset-0 flex items-center justify-center m-auto w-32 h-32 rounded-full transition-all duration-300 ${
                  centerHovered
                    ? 'bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 shadow-2xl shadow-emerald-500/50'
                    : 'bg-gradient-to-br from-emerald-600 to-cyan-600 shadow-xl shadow-emerald-500/30'
                }`}
              >
                <div className="text-center text-white">
                  <Plug className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-sm font-bold leading-tight">Integration<br/>Layer</span>
                </div>
              </button>

              <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 0 12px rgba(16, 185, 129, 0.3))' }}>
                <defs>
                  <linearGradient id="integrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="rgb(6, 182, 212)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                {integrationNodes.map((node, i) => {
                  const angle = (i / integrationNodes.length) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  const isActive = hoveredNode === node.id || selectedNode === node.id
                  return (
                    <g key={`g-${i}`}>
                      <line
                        x1="50%" y1="50%"
                        x2={`${50 + (x / 200)}%`}
                        y2={`${50 + (y / 200)}%`}
                        stroke="url(#integrationGradient)"
                        strokeWidth={isActive ? '3' : '2'}
                        opacity={isActive || centerHovered ? '0.85' : '0.4'}
                        style={{ transition: 'opacity 0.3s, stroke-width 0.3s' }}
                      />
                      <circle
                        cx={`${50 + (x / 200)}%`}
                        cy={`${50 + (y / 200)}%`}
                        r="3"
                        fill={isActive ? 'rgb(16, 185, 129)' : 'rgb(6, 182, 212)'}
                        opacity={isActive ? '1' : '0.5'}
                        style={{ transition: 'fill 0.3s, opacity 0.3s' }}
                      />
                    </g>
                  )
                })}
              </svg>

              {integrationNodes.map((node, i) => {
                const angle = (i / integrationNodes.length) * Math.PI * 2
                const x = Math.cos(angle) * 90
                const y = Math.sin(angle) * 90
                const NodeIcon = node.icon
                const isActive = hoveredNode === node.id || selectedNode === node.id
                return (
                  <div
                    key={`dot-${node.id}`}
                    className="absolute inset-0 flex items-center justify-center m-auto w-12 h-12"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <div className={`w-full h-full rounded-lg border flex items-center justify-center transition-all ${
                      isActive
                        ? 'bg-emerald-500/30 border-emerald-500/60 shadow-lg shadow-emerald-500/30'
                        : centerHovered
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : 'bg-border/20 border-border/50'
                    }`}>
                      <NodeIcon className="w-5 h-5 text-foreground/60" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Info Panel */}
          <div className="lg:col-span-1">
            {selectedNodeData && (
              <div className="p-6 rounded-lg border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">{selectedNodeData.label}</h3>
                <p className="text-foreground/70 mb-5">{selectedNodeData.description}</p>
                <div className="mb-5">
                  <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">Data Flow</p>
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 flex-shrink-0" />
                    {selectedNodeData.dataFlow}
                  </div>
                </div>
                <div className="pt-4 border-t border-emerald-500/20">
                  <Link
                    href={selectedNodeData.cta.href}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-emerald-600 text-white rounded-lg text-sm font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    {selectedNodeData.cta.label} <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={200} className="text-center">
          <p className="text-lg text-foreground/60 italic">
            Disconnected tools slow you down. Integrated systems move your business forward.
          </p>
        </FadeIn>
      </div>

      {/* Bottom CTA Banner */}
      <div className="mt-16 mx-6">
        <div className="relative mx-auto max-w-4xl rounded-2xl overflow-hidden">
          <div className="bg-foreground px-8 py-12 text-center">
            <h3 className="text-2xl md:text-3xl font-bold text-background mb-3 text-balance">
              See What Your System Could Look Like
            </h3>
            <p className="text-background/70 max-w-xl mx-auto mb-8">
              Answer a few quick questions and we'll identify where automation and custom systems can improve your operations.
            </p>
            <Link
              href="/tools/ai-readiness-assessment"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-background text-foreground font-semibold hover:bg-background/90 transition-all shadow-lg hover:shadow-xl"
            >
              Start Free Assessment <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </div>

      {/* Persistent assessment CTA — bottom-right corner */}
      <div className="hidden lg:flex absolute bottom-8 right-8 flex-col items-end gap-1 z-10">
        <Link
          href="/tools/ai-readiness-assessment"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/60 bg-card/80 backdrop-blur-sm text-sm font-semibold text-foreground hover:bg-card hover:border-emerald-500/40 hover:text-emerald-600 transition-all shadow-sm"
        >
          Get Your System Assessment <ArrowRight size={14} />
        </Link>
        <span className="text-xs text-foreground/40 pr-1">Takes 2 minutes. No commitment.</span>
      </div>

      <style jsx>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </section>
  )
}
