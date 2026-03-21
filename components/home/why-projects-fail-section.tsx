import { FadeIn } from '@/components/animations/fade-in'
import { X, Check } from 'lucide-react'

export function WhyProjectsFailSection() {
  const mostAgencies = [
    'Build features, not systems',
    "Don't understand operations",
    'Deliver code, not outcomes'
  ]

  const weLeadWith = [
    'Business workflows first',
    'System architecture',
    'Automation and scalability'
  ]

  return (
    <section className="relative py-16 px-4 sm:py-24 bg-gradient-to-b from-background via-primary/5 to-background">
      <div className="mx-auto max-w-6xl">
        <FadeIn>
          <h2 className="text-3xl font-bold text-center text-foreground mb-4 md:text-4xl">
            Why Most Software Projects Fail
          </h2>
          <p className="text-center text-foreground/70 max-w-2xl mx-auto mb-12">
            The difference between software and a system.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Most Agencies */}
          <FadeIn delay={100}>
            <div className="p-8 rounded-lg border-2 border-destructive/30 bg-destructive/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-destructive/20">
                  <X className="w-5 h-5 text-destructive" />
                </div>
                <h3 className="text-xl font-bold text-foreground">Most Agencies</h3>
              </div>
              <ul className="space-y-4">
                {mostAgencies.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <X className="w-4 h-4 text-destructive mt-1 flex-shrink-0" />
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>

          {/* We Focus On */}
          <FadeIn delay={200}>
            <div className="p-8 rounded-lg border-2 border-primary/30 bg-primary/5">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 rounded-lg bg-primary/20">
                  <Check className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">We Focus On</h3>
              </div>
              <ul className="space-y-4">
                {weLeadWith.map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <Check className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                    <span className="text-foreground/70">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={300}>
          <p className="text-center mt-12 text-lg font-semibold text-foreground">
            That's the difference between software and a system.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}
