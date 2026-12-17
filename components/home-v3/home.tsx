'use client'

/* ── Homepage v3 — "the machine, alive" ───────────────────────────────────────
   Funnel order kept from v2 (offer → proof → pain → fix → how it connects →
   what we build → shipped work → who for → how → answers → ask), with each
   screen carrying its own interactive idea so no two feel alike:

   hero        chrome core, particles shed under the cursor, opens on scroll
   proof       glass shards assemble as they scroll in, lens cursor
   problem     symptoms as physical bodies you can throw; flip to "fixed"
   solution    particles morph loose parts into one running mechanism
   network     live systems map: scenarios play as packets through nodes
   services    pinned horizontal gallery, liquid-glass cards
   work        3D carousel, inertial drag, WebGL expand into the case
   industries  12 cinematic shader transitions between industry scenes
   process     camera flight through five stations, wireframe → chrome
   faq         reaction-diffusion texture revealed by a cursor light
   closing     cloth banner you can push, form with full microinteractions

   Behind it all: an ink-in-water fluid sim, a context cursor, magnetic
   controls, kinetic variable type and velocity-driven motion. */

import * as React from 'react'
import { ExperienceShell } from './core/experience'
import { HomeHeader } from './core/chrome'
import { LeadModalProvider } from './core/lead-modal'
import { HeroSection } from './sections/hero'
import { ProofSection, SolutionSection, ServicesSection, Marquee } from './sections/story'
import { ProblemSection } from './sections/problem'
import { NetworkSection } from './sections/network'
import { WorkSection } from './sections/work'
import { IndustriesSection } from './sections/industries'
import { ProcessSection } from './sections/process'
import { FaqSection } from './sections/faq'
import { ClosingSection } from './sections/closing'
import { display, mono } from './core/fonts'
import { cn } from '@/lib/utils'

export function HomeV3() {
  const [ready, setReady] = React.useState(false)
  const onReady = React.useCallback(() => setReady(true), [])
  return (
    <div className={cn('hx relative', display.variable, mono.variable)}>
      <LeadModalProvider>
      <ExperienceShell ready={ready} />
      <HomeHeader />
      <main className="relative z-10">
        <HeroSection onReady={onReady} />
        <Marquee
          words={['Custom software', 'AI automation', 'Integrations', 'Dashboards', 'ERP']}
          className="text-[var(--hx-ink)]"
        />
        <ProofSection />
        <ProblemSection />
        <SolutionSection />
        <div id="connect">
          <NetworkSection />
        </div>
        <div id="services">
          <ServicesSection />
        </div>
        <div id="work">
          <WorkSection />
        </div>
        <div id="industries">
          <IndustriesSection />
        </div>
        <div id="process">
          <ProcessSection />
        </div>
        <div id="faq">
          <FaqSection />
        </div>
        <ClosingSection />
      </main>
      </LeadModalProvider>
    </div>
  )
}
