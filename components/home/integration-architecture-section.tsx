'use client'

import Link from 'next/link'
import { ArrowRight, Plug, Users, Database, Share2, TrendingUp, Brain, Settings, Grid3X3, BarChart3 } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { useState } from 'react'

const integrationNodes = [
  {
    id: 'crm',
    label: 'CRM',
    icon: Users,
    description: 'Customer data flows into ERP, reporting, and automation systems.',
    dataFlow: 'Real-time customer sync'
  },
  {
    id: 'erp',
    label: 'ERP',
    icon: Database,
    description: 'Operations data centralizes and flows to all connected systems.',
    dataFlow: 'Unified operational data'
  },
  {
    id: 'payments',
    label: 'Payment Systems',
    icon: Share2,
    description: 'Transactions sync with accounting, dashboards, and operations.',
    dataFlow: 'Transaction synchronization'
  },
  {
    id: 'marketing',
    label: 'Marketing Platforms',
    icon: TrendingUp,
    description: 'Campaign data connects to sales and reporting systems.',
    dataFlow: 'Campaign performance data'
  },
  {
    id: 'analytics',
    label: 'Analytics Tools',
    icon: BarChart3,
    description: 'Usage and performance data enriches reporting and AI models.',
    dataFlow: 'Real-time analytics feed'
  },
  {
    id: 'ai',
    label: 'AI Systems',
    icon: Brain,
    description: 'AI uses unified data to automate workflows and generate insights.',
    dataFlow: 'Intelligence and automation'
  },
  {
    id: 'internal',
    label: 'Internal Apps',
    icon: Settings,
    description: 'Custom applications access unified data and trigger workflows.',
    dataFlow: 'Custom data access'
  },
  {
    id: 'thirdparty',
    label: 'Third-Party Tools',
    icon: Grid3X3,
    description: 'External services integrate seamlessly with your core systems.',
    dataFlow: 'External integrations'
  },
]

export function IntegrationArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState('crm')
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [centerHovered, setCenterHovered] = useState(false)

  const selectedNodeData = integrationNodes.find(n => n.id === selectedNode)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background via-background/95 to-background">
      {/* Background gradient effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-full h-full max-w-4xl rounded-full bg-gradient-to-r from-emerald-500/5 via-cyan-500/5 to-blue-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Connecting Your Systems Into One Workflow
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            We integrate your tools so data flows seamlessly across your business without manual work.
          </p>
        </FadeIn>

        {/* Interactive Integration Architecture */}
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

          {/* Center: Integration Layer Central Visualization */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full aspect-square max-w-xs">
              {/* Animated background rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-40 h-40 rounded-full border border-emerald-500/20 animate-pulse" />
                <div className="absolute w-48 h-48 rounded-full border border-emerald-500/10" style={{ animation: 'spin 25s linear infinite reverse' }} />
                <div className="absolute w-56 h-56 rounded-full border border-emerald-500/5" />
              </div>

              {/* Center Integration Layer button */}
              <button
                onClick={() => setSelectedNode('integration')}
                onMouseEnter={() => setCenterHovered(true)}
                onMouseLeave={() => setCenterHovered(false)}
                className={`absolute inset-0 flex items-center justify-center m-auto w-32 h-32 rounded-full transition-all duration-300 ${
                  centerHovered || selectedNode === 'integration'
                    ? 'bg-gradient-to-br from-emerald-500 via-cyan-500 to-blue-500 shadow-2xl shadow-emerald-500/50'
                    : 'bg-gradient-to-br from-emerald-600 to-cyan-600 shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50'
                }`}
              >
                <div className="text-center text-white relative z-10">
                  <Plug className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-sm font-bold">Integration<br/>Layer</span>
                </div>
              </button>

              {/* Connection lines with animated data flow */}
              <svg className="absolute inset-0 w-full h-full" style={{ filter: 'drop-shadow(0 0 12px rgba(16, 185, 129, 0.3))' }}>
                <defs>
                  <linearGradient id="integrationGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(16, 185, 129)" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="rgb(6, 182, 212)" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="rgb(59, 130, 246)" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="dataFlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                {integrationNodes.map((node, i) => {
                  const angle = (i / integrationNodes.length) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  const centerX = 50
                  const centerY = 50
                  const isHovered = hoveredNode === node.id || selectedNode === node.id
                  
                  return (
                    <g key={`group-${i}`}>
                      {/* Main connection line */}
                      <line
                        x1={`${centerX}%`}
                        y1={`${centerY}%`}
                        x2={`${centerX + (x / 200)}%`}
                        y2={`${centerY + (y / 200)}%`}
                        stroke="url(#integrationGradient)"
                        strokeWidth={isHovered ? "3" : "2"}
                        opacity={centerHovered || selectedNode === 'integration' ? "0.8" : isHovered ? "0.9" : "0.5"}
                        filter="url(#dataFlow)"
                        style={{ transition: 'opacity 0.3s, stroke-width 0.3s' }}
                      />
                      
                      {/* Animated data flow dots */}
                      {(centerHovered || selectedNode === 'integration' || isHovered) && (
                        <>
                          <circle
                            cx={`${centerX + (x / 200) * 0.33}%`}
                            cy={`${centerY + (y / 200) * 0.33}%`}
                            r="2.5"
                            fill="rgb(16, 185, 129)"
                            style={{
                              animation: 'dataFlow 2s ease-in-out infinite',
                              opacity: isHovered ? 1 : 0.7
                            }}
                          />
                          <circle
                            cx={`${centerX + (x / 200) * 0.66}%`}
                            cy={`${centerY + (y / 200) * 0.66}%`}
                            r="2.5"
                            fill="rgb(6, 182, 212)"
                            style={{
                              animation: 'dataFlow 2s ease-in-out infinite 0.6s',
                              opacity: isHovered ? 1 : 0.7
                            }}
                          />
                        </>
                      )}
                      
                      {/* Node dot */}
                      <circle
                        cx={`${centerX + (x / 200)}%`}
                        cy={`${centerY + (y / 200)}%`}
                        r="3"
                        fill={isHovered ? "rgb(16, 185, 129)" : "rgb(6, 182, 212)"}
                        opacity={isHovered ? "1" : centerHovered ? "0.6" : "0.5"}
                        style={{
                          transition: 'fill 0.3s, opacity 0.3s',
                          animation: isHovered ? 'pulse 1.5s cubic-bezier(0.4, 0, 0.6, 1) infinite' : 'none'
                        }}
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Surrounding node indicators */}
              {integrationNodes.map((node, i) => {
                const angle = (i / integrationNodes.length) * Math.PI * 2
                const x = Math.cos(angle) * 90
                const y = Math.sin(angle) * 90
                const NodeIcon = node.icon
                const isHovered = hoveredNode === node.id || selectedNode === node.id
                
                return (
                  <div
                    key={`node-${node.id}`}
                    className="absolute inset-0 flex items-center justify-center m-auto w-12 h-12"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <div className={`w-full h-full rounded-lg border transition-all ${
                      isHovered
                        ? 'bg-emerald-500/30 border-emerald-500/60 shadow-lg shadow-emerald-500/30'
                        : centerHovered
                        ? 'bg-emerald-500/15 border-emerald-500/40'
                        : 'bg-border/20 border-border/50'
                    }`}>
                      <NodeIcon className="w-5 h-5 mx-auto mt-1.5 text-foreground/60" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Info Panel */}
          <div className="lg:col-span-1">
            {selectedNode === 'integration' ? (
              <div className="p-6 rounded-lg border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">Integration Layer</h3>
                <p className="text-foreground/70 mb-6">
                  The integration layer connects systems and ensures data moves in real time.
                </p>
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground/80">Key Benefits:</p>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span className="text-sm text-foreground/70">Seamless data synchronization</span>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span className="text-sm text-foreground/70">Real-time workflow automation</span>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span className="text-sm text-foreground/70">Unified data visibility</span>
                  </div>
                </div>
              </div>
            ) : selectedNodeData ? (
              <div className="p-6 rounded-lg border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 to-cyan-500/10 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">{selectedNodeData.label}</h3>
                <p className="text-foreground/70 mb-6">{selectedNodeData.description}</p>
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground/80">Data Flow:</p>
                  <div className="flex items-center gap-2 text-sm text-foreground/70">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    {selectedNodeData.dataFlow}
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-lg border border-border/30 bg-card/40">
                <p className="text-foreground/60 text-sm">
                  Click on the integration layer or any system to see how data flows through your business.
                </p>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Caption */}
        <FadeIn delay={200} className="text-center mb-12">
          <p className="text-lg text-foreground/60 italic">
            Disconnected tools slow you down. Integrated systems move your business forward.
          </p>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={300} className="text-center">
          <Link
            href="/services/api-integration-services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors"
          >
            Explore Integration Services <ArrowRight size={18} />
          </Link>
        </FadeIn>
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
        @keyframes dataFlow {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
  {
    id: 'crm',
    label: 'CRM',
    icon: Users,
    description: 'AI processes leads, scores opportunities, and automates follow-ups.',
    outcomes: [
      'Lead qualification automation',
      'Opportunity scoring',
      'Automated follow-up sequences'
    ]
  },
  {
    id: 'support',
    label: 'Customer Support',
    icon: MessageSquare,
    description: 'AI handles tickets, answers questions, and routes issues automatically.',
    outcomes: [
      'Intelligent ticket routing',
      'Automated responses',
      'Issue prioritization'
    ]
  },
  {
    id: 'sales',
    label: 'Sales Pipeline',
    icon: TrendingUp,
    description: 'AI analyzes deals, predicts closure rates, and optimizes pipeline health.',
    outcomes: [
      'Deal prediction models',
      'Pipeline optimization',
      'Revenue forecasting'
    ]
  },
  {
    id: 'operations',
    label: 'Operations',
    icon: Zap,
    description: 'AI triggers workflows, alerts, and task automation across systems.',
    outcomes: [
      'Automated workflows',
      'Real-time alerts',
      'Task prioritization'
    ]
  },
  {
    id: 'internal',
    label: 'Internal Tools',
    icon: Settings,
    description: 'AI enhances custom applications with intelligent features.',
    outcomes: [
      'Smart recommendations',
      'Automated processes',
      'Insight generation'
    ]
  },
  {
    id: 'knowledge',
    label: 'Knowledge Base',
    icon: BookOpen,
    description: 'AI creates summaries, finds answers, and learns from your data.',
    outcomes: [
      'Document summarization',
      'Q&A automation',
      'Knowledge extraction'
    ]
  },
  {
    id: 'email',
    label: 'Email / Communication',
    icon: Mail,
    description: 'AI categorizes, responds to, and manages communications intelligently.',
    outcomes: [
      'Email categorization',
      'Auto-responses',
      'Sentiment analysis'
    ]
  },
  {
    id: 'apis',
    label: 'APIs',
    icon: BarChart3,
    description: 'AI powers integrations between systems with intelligent data flow.',
    outcomes: [
      'Data enrichment',
      'Intelligent routing',
      'System orchestration'
    ]
  },
]

export function AIAutomationArchitectureSection() {
  const [selectedNode, setSelectedNode] = useState('crm')
  const [aiHovered, setAiHovered] = useState(false)

  const selectedNodeData = aiNodes.find(n => n.id === selectedNode)

  return (
    <section className="relative py-24 bg-gradient-to-b from-background via-background/95 to-background">
      {/* Background glow effect */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute w-96 h-96 rounded-full bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            How AI Automates Your Business
          </h2>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto">
            We use AI to automate workflows, reduce manual work, and improve decision-making across your business.
          </p>
        </FadeIn>

        {/* Interactive AI Architecture */}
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

          {/* Center: AI Engine Central Visualization */}
          <div className="lg:col-span-1 flex justify-center">
            <div className="relative w-full aspect-square max-w-xs">
              {/* Animated background rings */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="absolute w-40 h-40 rounded-full border border-cyan-500/20 animate-pulse" />
                <div className="absolute w-48 h-48 rounded-full border border-cyan-500/10" style={{ animation: 'spin 20s linear infinite' }} />
                <div className="absolute w-56 h-56 rounded-full border border-cyan-500/5" />
              </div>

              {/* Center AI Engine button */}
              <button
                onClick={() => setAiHovered(!aiHovered)}
                onMouseEnter={() => setAiHovered(true)}
                onMouseLeave={() => setAiHovered(false)}
                className={`absolute inset-0 flex items-center justify-center m-auto w-32 h-32 rounded-full transition-all duration-300 ${
                  aiHovered
                    ? 'bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 shadow-2xl shadow-cyan-500/50'
                    : 'bg-gradient-to-br from-cyan-600 to-blue-600 shadow-xl shadow-cyan-500/30 hover:shadow-cyan-500/50'
                }`}
              >
                <div className="text-center text-white relative z-10">
                  <Brain className="w-8 h-8 mx-auto mb-2" />
                  <span className="text-sm font-bold">AI Engine</span>
                </div>
              </button>

              {/* Connection lines with animation */}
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
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const angle = (i / 8) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  const centerX = 50
                  const centerY = 50
                  return (
                    <g key={`group-${i}`}>
                      <line
                        x1={`${centerX}%`}
                        y1={`${centerY}%`}
                        x2={`${centerX + (x / 200)}%`}
                        y2={`${centerY + (y / 200)}%`}
                        stroke="url(#aiGradient)"
                        strokeWidth="2"
                        opacity={aiHovered ? "0.9" : "0.5"}
                        filter="url(#glow)"
                        style={{ transition: 'opacity 0.3s' }}
                      />
                      {/* Pulsing dots on nodes */}
                      <circle
                        cx={`${centerX + (x / 200)}%`}
                        cy={`${centerY + (y / 200)}%`}
                        r="3"
                        fill="rgb(6, 182, 212)"
                        opacity={aiHovered ? "1" : "0.5"}
                        style={{
                          animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
                          transition: 'opacity 0.3s'
                        }}
                      />
                    </g>
                  )
                })}
              </svg>

              {/* Surrounding node indicators */}
              {aiNodes.map((node, i) => {
                const angle = (i / aiNodes.length) * Math.PI * 2
                const x = Math.cos(angle) * 90
                const y = Math.sin(angle) * 90
                const NodeIcon = node.icon
                return (
                  <div
                    key={`node-${node.id}`}
                    className="absolute inset-0 flex items-center justify-center m-auto w-12 h-12"
                    style={{ transform: `translate(${x}px, ${y}px)` }}
                  >
                    <div className={`w-full h-full rounded-lg border transition-all ${
                      selectedNode === node.id
                        ? 'bg-cyan-500/30 border-cyan-500/60 shadow-lg shadow-cyan-500/30'
                        : 'bg-border/20 border-border/50'
                    }`}>
                      <NodeIcon className="w-5 h-5 mx-auto mt-1.5 text-foreground/60" />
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
                <p className="text-foreground/70 mb-6">{selectedNodeData.description}</p>
                <div className="space-y-3">
                  <p className="text-sm font-semibold text-foreground/80">Business Outcomes:</p>
                  {selectedNodeData.outcomes.map((outcome, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 flex-shrink-0" />
                      <span className="text-sm text-foreground/70">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Caption */}
        <FadeIn delay={200} className="text-center mb-12">
          <p className="text-lg text-foreground/60 italic">
            AI doesn't replace your systems — it makes them work smarter.
          </p>
        </FadeIn>

        {/* CTA */}
        <FadeIn delay={300} className="text-center">
          <Link
            href="/services/ai-automation-services"
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-600 text-white rounded-lg font-semibold hover:bg-cyan-700 transition-colors"
          >
            Explore AI Automation <ArrowRight size={18} />
          </Link>
        </FadeIn>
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
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
                  const angle = (i / 8) * Math.PI * 2
                  const x = Math.cos(angle) * 90
                  const y = Math.sin(angle) * 90
                  const centerX = 50
                  const centerY = 50
                  return (
                    <line
                      key={`line-${i}`}
                      x1={`${centerX}%`}
                      y1={`${centerY}%`}
                      x2={`${centerX + (x / window.innerWidth) * 100}%`}
                      y2={`${centerY + (y / window.innerHeight) * 100}%`}
                      stroke="url(#gradient)"
                      strokeWidth="2"
                      opacity="0.6"
                    />
                  )
                })}
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgb(59, 130, 246)" />
                    <stop offset="100%" stopColor="rgb(139, 92, 246)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>

          {/* Right: Info Panel */}
          <div className="lg:col-span-1">
            {selectedNodeData && (
              <div className="p-6 rounded-lg border border-border/30 bg-card/60 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-foreground mb-3">{selectedNodeData.label}</h3>
                <p className="text-foreground/70 mb-4">{selectedNodeData.description}</p>
                <ul className="space-y-2 text-sm text-foreground/60">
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
    </section>
  )
}
