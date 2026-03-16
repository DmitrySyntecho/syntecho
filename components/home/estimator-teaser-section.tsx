'use client'

import { FadeIn } from '@/components/ui/fade-in'
import { EstimatorTeaser } from '@/components/estimator/estimator-teaser'

export function EstimatorTeaserSection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <EstimatorTeaser 
              headline="How Much Will Your Project Cost?"
              description="Get an instant estimate for your custom software project. Answer a few questions about scope, timeline, and requirements - takes under 2 minutes."
              ctaText="Get Free Estimate"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
