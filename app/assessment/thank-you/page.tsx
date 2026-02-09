import Link from 'next/link'
import { ArrowRight, CheckCircle2, CalendarDays } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Assessment Received | Syntheco',
  description: 'Your systems assessment has been submitted. Book a call or we\'ll be in touch within one business day.',
}

export default function ThankYouPage() {
  return (
    <section className="relative overflow-hidden pt-32 pb-24 lg:pt-44 lg:pb-32">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-pattern absolute inset-0" />
        <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
        <div className="vignette absolute inset-0" />
      </div>

      <div className="relative mx-auto max-w-3xl px-6">
        {/* Confirmation */}
        <FadeIn>
          <div className="text-center">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary/15 ring-1 ring-primary/30">
              <CheckCircle2 className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground md:text-4xl text-balance">
              Your assessment is ready
            </h1>
            <p className="mx-auto mt-4 max-w-lg leading-relaxed text-foreground/60">
              We&apos;ve received your submission and will review it within one business day.
              If you&apos;d like to get started faster, you can book a call below.
            </p>
          </div>
        </FadeIn>

        {/* Calendar embed */}
        <FadeIn delay={150}>
          <div className="mt-12 rounded-2xl border border-border/50 bg-card p-6 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
                <CalendarDays className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Book a call</h2>
                <p className="text-sm text-foreground/50">Optional -- pick a time that works for you.</p>
              </div>
            </div>

            {/* 
              Replace this placeholder with your Calendly or iClosed embed.
              Example for Calendly:
              <iframe 
                src="https://calendly.com/your-link" 
                width="100%" 
                height="660" 
                frameBorder="0"
              />
            */}
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-xl border border-dashed border-border/60 bg-secondary/50 p-8 text-center">
              <CalendarDays className="mb-4 h-12 w-12 text-foreground/20" />
              <p className="text-sm font-medium text-foreground/50">Calendar embed goes here</p>
              <p className="mt-1 text-xs text-foreground/30">
                Add your Calendly or iClosed link in{' '}
                <code className="rounded bg-secondary px-1.5 py-0.5 text-xs font-mono text-foreground/50">
                  app/assessment/thank-you/page.tsx
                </code>
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Alternative actions */}
        <FadeIn delay={250}>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
            >
              Contact Us Directly <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/"
              className="text-sm font-medium text-foreground/60 underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground hover:decoration-foreground/50"
            >
              Back to Home
            </Link>
          </div>
        </FadeIn>

        {/* What happens next */}
        <FadeIn delay={350}>
          <div className="mt-16 rounded-2xl border border-border/50 bg-card p-6 sm:p-8">
            <h3 className="mb-6 text-center text-lg font-semibold text-foreground">What happens next</h3>
            <div className="grid gap-6 sm:grid-cols-3">
              {[
                {
                  step: '1',
                  title: 'We review your info',
                  description: 'Our team analyzes your systems, workflows, and pain points.',
                },
                {
                  step: '2',
                  title: 'You get a report',
                  description: 'We send a clear breakdown of opportunities and recommendations.',
                },
                {
                  step: '3',
                  title: 'We talk next steps',
                  description: 'If it makes sense, we scope a plan with timeline and budget.',
                },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                    {item.step}
                  </div>
                  <h4 className="text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-foreground/50">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
