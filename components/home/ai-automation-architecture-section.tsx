'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Brain, MessageSquare, TrendingUp, Zap, Settings, Users, BookOpen, Mail, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'

type AiNode = {
  id: string
  label: string
  icon: React.ElementType
  description: string
  outcomes: string[]
  cta: { label: string; href: string }
}

const aiNodes: AiNode[] = [
  {
    id: 'crm',
    label: 'CRM',
    icon: Users,
    description: 'AI processes leads, scores opportunities, and automates follow-ups.',
    outcomes: ['Lead qualification automation', 'Opportunity scoring', 'Automated follow-up sequences'],
    cta: { label: 'Automate Your Sales Process', href: '/solutions/sales-automation-solution' },
  },
  {
    id: 'support',
    label: 'Customer Support',
    icon: MessageSquare,
    description: 'AI handles tickets, answers questions, and routes issues automatically.',
    outcomes: ['Intelligent ticket routing', 'Automated responses', 'Issue prioritization'],
    cta: { label: 'Automate Customer Support', href: '/services/ai-automation-services' },
  },
  {
    id: 'sales',
    label: 'Sales Pipeline',
    icon: TrendingUp,
    description: 'AI analyzes deals, predicts closure rates, and optimizes pipeline health.',
    outcomes: ['Deal prediction models', 'Pipeline optimization', 'Revenue forecasting'],
    cta: { label: 'Optimize Your Pipeline', href: '/solutions/sales-automation-solution' },
  },
  {
    id: 'operations',
    label: 'Operations',
    icon: Zap,
    description: 'AI triggers workflows, alerts, and task automation across systems.',
    outcomes: ['Automated workflows', 'Real-time alerts', 'Task prioritization'],
    cta: { label: 'Streamline Your Operations', href: '/services/ai-automation-services' },
  },
  {
    id: 'internal',
    label: 'Internal Tools',
    icon: Settings,
    description: 'AI enhances custom applications with intelligent features.',
    outcomes: ['Smart recommendations', 'Automated processes', 'Insight generation'],
    cta: { label: 'Build Smarter Internal Tools', href: '/services/custom-software-development-services' },
  },
  {
    id: 'knowledge',
    label: 'Knowledge Base',
    icon: BookOpen,
    description: 'AI creates summaries, finds answers, and learns from your data.',
    outcomes: ['Document summarization', 'Q&A automation', 'Knowledge extraction'],
    cta: { label: 'Put Your Data to Work', href: '/services/ai-automation-services' },
  },
  {
    id: 'email',
    label: 'Email / Comms',
    icon: Mail,
    description: 'AI categorizes, responds to, and manages communications intelligently.',
    outcomes: ['Email categorization', 'Auto-responses', 'Sentiment analysis'],
    cta: { label: 'Automate Your Communications', href: '/services/ai-automation-services' },
  },
  {
    id: 'apis',
    label: 'APIs',
    icon: BarChart3,
    description: 'AI powers integrations between systems with intelligent data flow.',
    outcomes: ['Data enrichment', 'Intelligent routing', 'System orchestration'],
    cta: { label: 'Connect Your Systems with AI', href: '/services/api-integration-services' },
  },
]

export function AIAutomationArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState('crm')
  const [aiHovered, setAiHovered] = useState(false)

  const selectedNodeData = aiNodes.find(n => n.id === selectedNode)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background via-background/95 to-background">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            How AI Automates Your Business
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            We use AI to automate workflows, reduce manual work, and improve decision-making across your business.
          </p>
        </FadeIn>

        <FadeIn delay={100} className="grid lg:grid-cols-3 gap-12 items-center mb-16">
          {/* Left: Node Grid */}
          <div className="lg:col-span-1">
            <div className="grid grid-cols-2 gap-3">
              {aiNodes.map((node) => (
                <button
                  key={node.id}
                  onClick={() => setSelectedNode(node.id)}
                  className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                    selectedNode === node.id
                      ? 'border-cyan-500/60 bg-cyan-500/10 text-foreground shadow-lg shadow-cyan-500/20'
                      : 'border-border/50 bg-card/40 text-foreground/70 hover:border-cyan-500/40'
                  }`}
                >
                  <node.icon className="w-4 h-4 mb-1" />
                  {node.label}
                </button>
              ))}
            </div>
          </div>

          {/* Center: AI Engine Visualization */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full aspect-square max-w-xs">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-40 h-40 rounded-full border border-cyan-500/20 animate-pulse" />
                <div className="absolute w-48 h-48 rounded-full border border-cyan-500/10" style={{ animation: 'spin 20s linear infinite' }} />
                <div className="absolute w-56 h-56 rounded-full border border-cyan-500/5" />
              </div>

              <button
                onMouseEnter={() => setAiHovered(true)}
                onMouseLeave={() => setAiHovered(false)}
                className={`absolute inset-0 flex items-center justify-center m-auto w-32 h-32 rounded-full transition-all duration-300 ${
                  aiHovered
                    ? 'bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 shadow-2xl shadow-cyan-500/50'
                    : 'bg-gradient-to-br from-cyan-600 to-blue-600 shadow-xl shadow-cyan-500/30'
                }`}
              >
                <div className="text-center text-white">
                  <Brain className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-sm font-bold">AI Engine</span>
                </div>
              </button>

              <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 0 12px rgba(6, 182, 212, 0.3))' }}>
                <defs>
                  <linearGradient id="aiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(6, 182, 212)" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="rgb(168, 85, 247)" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                {aiNodes.map((node, i) => {
                  const angle = (i / aiNodes.length) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  const isActive = selectedNode === node.id
                  return (
                    <g key={`g-${i}`}>
                      <line
                        x1="50%" y1="50%"
                        x2={`${50 + (x / 200)}%`}
                        y2={`${50 + (y / 200)}%`}
                        stroke="url(#aiGradient)"
                        strokeWidth={isActive ? '3' : '2'}
                        opacity={isActive || aiHovered ? '0.85' : '0.4'}
                        filter="url(#glow)"
                        style={{ transition: 'opacity 0.3s, stroke-width 0.3s' }}
                      />
                      <circle
                        cx={`${50 + (x / 200)}%`}
                        cy={`${50 + (y / 200)}%`}
                        r="3"
                        fill="rgb(6, 182, 212)"
                        opacity={isActive ? '1' : '0.5'}
                        style={{ transition: 'opacity 0.3s' }}
                      />
                    </g>
                  )
                })}
              </svg>

              {aiNodes.map((node, i) => {
                const angle = (i / aiNodes.length) * Math.PI * 2
                const x = Math.cos(angle) * 90
                const y = Math.sin(angle) * 90
                const NodeIcon = node.icon
                return (
                  <div
                    key={`dot-${node.id}`}
                    className="absolute inset-0 flex items-center justify-center m-auto w-12 h-12"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <div className={`w-full h-full rounded-lg border flex items-center justify-center transition-all ${
                      selectedNode === node.id
                        ? 'bg-cyan-500/30 border-cyan-500/60 shadow-lg shadow-cyan-500/30'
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
              <div className="p-6 rounded-lg border border-cyan-500/30 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">{selectedNodeData.label}</h3>
                <p className="text-foreground/70 mb-5">{selectedNodeData.description}</p>
                <div className="mb-5">
                  <p className="text-xs font-semibold text-foreground/50 uppercase tracking-wider mb-2">Business Outcomes</p>
                  <div className="space-y-2">
                    {selectedNodeData.outcomes.map((outcome, i) => (
                      <div key={i} className="flex gap-3">
                        <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />
                        <span className="text-sm text-foreground/70">{outcome}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="pt-4 border-t border-cyan-500/20">
                  <Link
                    href={selectedNodeData.cta.href}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-cyan-600 text-white rounded-lg text-sm font-semibold hover:bg-cyan-700 transition-colors"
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
            AI doesn't replace your systems — it makes them work smarter.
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border/60 bg-card/80 backdrop-blur-sm text-sm font-semibold text-foreground hover:bg-card hover:border-cyan-500/40 hover:text-cyan-600 transition-all shadow-sm"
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
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  )
}
