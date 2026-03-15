'use client'

import { useSearchParams } from 'next/navigation'
import { ArrowRight, Calendar, CheckCircle } from 'lucide-react'
import Link from 'next/link'

const formConfigs: { [key: string]: any } = {
  'home-qualification': {
    headline: 'Let\'s Talk Strategy',
    message: 'Your answers help us tailor our approach.',
    bullets: [
      'Your current workflows and biggest bottlenecks',
      'What solutions make sense for your situation',
      'Rough scope, timeline, and investment range',
      'Next steps if we\'re a good fit',
    ],
  },
  'custom-software-qualification': {
    headline: 'Let\'s Design Your Solution',
    message: 'We\'ll walk through your requirements and show how we approach custom software:',
    bullets: [
      'System architecture tailored to your workflows',
      'Integration strategy with your existing tools',
      'Implementation timeline and phases',
      'Investment range and next steps',
    ],
  },
  'odoo-integration-qualification': {
    headline: 'Let\'s Connect Your Systems',
    message: 'On our call, we\'ll design your Odoo integration strategy:',
    bullets: [
      'Data flow between Odoo and your other systems',
      'Integration approach (APIs, middleware, custom)',
      'Implementation phases and timeline',
      'Cost and resource requirements',
    ],
  },
  'ai-automation-qualification': {
    headline: 'Let\'s Automate Your Workflows',
    message: 'We\'ll identify where AI automation saves the most time:',
    bullets: [
      'High-impact processes to automate first',
      'Realistic impact and time savings',
      'Integration with your existing systems',
      'Implementation approach and cost',
    ],
  },
  'api-integration-qualification': {
    headline: 'Let\'s Connect Your Business Systems',
    message: 'We\'ll design API integrations that work for you:',
    bullets: [
      'Clean data flow between your systems',
      'Automated workflows across platforms',
      'Real-time reporting and visibility',
      'Implementation strategy and timeline',
    ],
  },
}

export default function FormThankYou() {
  const searchParams = useSearchParams()
  const formType = searchParams.get('type') || 'home-qualification'
  const email = searchParams.get('email') || ''

  const config = formConfigs[formType] || formConfigs['home-qualification']

  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-background/50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-full bg-primary/10">
              <CheckCircle size={40} className="text-primary" />
            </div>
          </div>

          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            {config.headline}
          </h1>

          <p className="text-lg text-foreground/70 mb-8 text-balance">
            {config.message}
          </p>

          {/* Bullet Points */}
          <div className="bg-card rounded-xl border border-border p-8 mb-8 text-left">
            <div className="space-y-4">
              {config.bullets.map((bullet: string, index: number) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 mt-1">
                    <div className="flex items-center justify-center h-6 w-6 rounded-full bg-primary/20 text-primary text-sm font-semibold">
                      ✓
                    </div>
                  </div>
                  <div className="flex-1 text-foreground">{bullet}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Calendar Embed Section */}
          <div className="mb-8">
            <div className="flex items-center justify-center gap-2 mb-6 text-foreground/70">
              <Calendar size={20} />
              <span className="text-sm font-medium">Schedule a Strategy Call</span>
            </div>

            {/* iClosed Calendar Embed */}
            <div className="bg-card rounded-xl border border-border overflow-hidden">
              <iframe
                src="https://calendar.iclosed.com/syntecho"
                style={{
                  width: '100%',
                  height: '600px',
                  border: 'none',
                  borderRadius: '12px',
                }}
                frameBorder="0"
              />
            </div>
          </div>

          {/* Alternative Contact */}
          <p className="text-sm text-foreground/60 mb-4">
            {email && (
              <>
                We've sent details to <span className="font-medium">{email}</span>. 
              </>
            )}
            Can't find a time? <a href="mailto:hello@syntecho.io" className="text-primary hover:underline">Email us directly</a>.
          </p>

          {/* Back to Site */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-primary hover:text-primary/80 font-medium transition-colors"
          >
            Back to Syntecho <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </main>
  )
}
