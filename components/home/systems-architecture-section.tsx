'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Database, BarChart3, Zap, Settings, Users, Code, Workflow } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

type SystemNode = {
  id: string
  label: string
  icon: React.ElementType
  description: string
  cta: { label: string; href: string }
}

const nodes: SystemNode[] = [
  { id: 'crm', label: 'CRM', icon: Users, description: 'Lead, customer, and pipeline data sync into your central system.', cta: { label: 'Connect Your CRM', href: '/services/api-integration-services' } },
  { id: 'marketing', label: 'Marketing', icon: Workflow, description: 'Campaign data and customer engagement feeds operations.', cta: { label: 'Unify Your Marketing Stack', href: '/services/api-integration-services' } },
  { id: 'payments', label: 'Payments', icon: Database, description: 'Transaction and revenue data flows into accounting.', cta: { label: 'Integrate Your Payments', href: '/services/api-integration-services' } },
  { id: 'accounting', label: 'Accounting', icon: BarChart3, description: 'Financial data becomes visible alongside operations.', cta: { label: 'Automate Your Accounting', href: '/services/erp-implementation-services' } },
  { id: 'ai', label: 'AI Systems', icon: Zap, description: 'AI can automate, summarize, route across the business.', cta: { label: 'Add AI to Your Workflow', href: '/services/ai-automation-services' } },
  { id: 'internal', label: 'Internal Tools', icon: Settings, description: 'Custom workflows and applications integrated.', cta: { label: 'Build Smarter Internal Tools', href: '/services/custom-software-development-services' } },
  { id: 'apis', label: 'APIs/Integrations', icon: Code, description: 'APIs unify disconnected tools into one workflow.', cta: { label: 'Connect Your Systems', href: '/services/api-integration-services' } },
  { id: 'dashboards', label: 'Dashboards', icon: BarChart3, description: 'Reports and dashboards powered by connected data.', cta: { label: 'Build Your Reporting Stack', href: '/services/custom-software-development-services' } },
]

const erpModules = [
  { label: 'Sales', color: 'bg-blue-600/20' },
  { label: 'Operations', color: 'bg-purple-600/20' },
  { label: 'Finance', color: 'bg-green-600/20' },
  { label: 'Reporting', color: 'bg-amber-600/20' },
  { label: 'Automation', color: 'bg-cyan-600/20' },
]

export function SystemsArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState('crm')
  const [showModules, setShowModules] = useState(false)

  const selectedNodeData = nodes.find(n => n.id === selectedNode)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background/50 to-background">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            How Your Systems Work Together
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            We connect your tools, workflows, and data into one centralized system so your business runs with more control, less manual work, and better visibility.
          </p>
        </FadeIn>

        {/* Interactive Architecture */}
        <FadeIn delay={100} className="grid lg:grid-cols-3 gap-12 items-center mb-16">
          {/* Left: Node Grid */}
          <div className="lg:col-span-1">
            <div className="grid grid-cols-2 gap-3">
              {nodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                    selectedNode === node.id
                      ? 'border-primary bg-primary/10 text-foreground'
                      : 'border-border/50 bg-card/40 text-foreground/70 hover:border-primary/50'
                  }`}
                >
                  <node.icon className="w-4 h-4 mb-1" />
                  {node.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center: ERP Central Visualization */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full aspect-square max-w-xs">
              {/* Center ERP circle */}
              <button
                onClick={() => setShowModules(!showModules)}
                className="absolute inset-0 flex items-center justify-center m-auto w-32 h-32 rounded-full bg-gradient-to-br from-primary to-primary/60 text-white font-bold shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105"
              >
                <div className="text-center">
                  <Database className="w-8 h-8 mx-auto mb-2" />
                  <span>ERP System</span>
                </div>
              </button>

              {/* Surrounding nodes animated */}
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                const angle = (i / 8) * Math.PI * 2
                const x = Math.cos(angle) * 90
                const y = Math.sin(angle) * 90
                return (
                  <div
                    key={i}
                    className="absolute inset-0 flex items-center justify-center m-auto w-12 h-12"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <div className={`w-full h-full rounded-lg ${i < nodes.length ? 'bg-border/20' : 'bg-transparent'} border border-border/30`} />
                  </div>
                )
              })}

              {/* Animated pulse lines */}
              <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.2))' }}>
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(59, 130, 246)" />
                    <stop offset="100%" stopColor="rgb(139, 92, 246)" />
                  </linearGradient>
                </defs>
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const angle = (i / 8) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  return (
                    <line
                      key={`line-${i}`}
                      x1="50%"
                      y1="50%"
                      x2={`${50 + (x / 200)}%`}
                      y2={`${50 + (y / 200)}%`}
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  )
                })}
              </svg>
            </div>
          </div>

          {/* Right: Info Panel */}
          <div className="lg:col-span-1">
            {selectedNodeData && (
              <div className="p-6 rounded-lg border border-border/30 bg-card/60 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">{selectedNodeData.label}</h3>
                <p className="text-foreground/70 mb-4">{selectedNodeData.description}</p>
                <ul className="space-y-2 text-sm text-foreground/60 mb-5">
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Real-time data synchronization</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Automated workflow triggers</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">•</span>
                    <span>Unified visibility across teams</span>
                  </li>
                </ul>
                <div className="pt-4 border-t border-border/30">
                  <Link
                    href={selectedNodeData.cta.href}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-primary text-primary-foreground rounded-lg text-sm font-semibold hover:bg-primary/90 transition-colors"
                  >
                    {selectedNodeData.cta.label} <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            )}

            {/* ERP Modules */}
            {showModules && (
              <div className="mt-6 p-6 rounded-lg border border-primary/30 bg-primary/5">
                <p className="text-sm font-medium text-foreground mb-3">ERP Modules</p>
                <div className="grid grid-cols-2 gap-2">
                  {erpModules.map((mod) => (
                    <div key={mod.label} className={`p-2 rounded text-xs font-medium text-center ${mod.color}`}>
                      {mod.label}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={200} className="text-center">
          <Link
            href="/services/custom-software-development-services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            See How We Build Systems <ArrowRight size={18} />
          </Link>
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/60 bg-card/80 backdrop-blur-sm text-sm font-semibold text-foreground hover:bg-card hover:border-primary/40 hover:text-primary transition-all shadow-sm"
        >
          Get Your System Assessment <ArrowRight size={14} />
        </Link>
        <span className="text-xs text-foreground/40 pr-1">Takes 2 minutes. No commitment.</span>
      </div>
    </section>
  )
}
