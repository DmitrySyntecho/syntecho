'use client'

import { useState } from 'react'
import { Send, Mail, Phone, MapPin, Clock, ChevronDown } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { cn } from '@/lib/utils'

const systemOptions = [
  'HubSpot', 'Salesforce', 'Stripe', 'QuickBooks', 'WordPress',
  'Shopify', 'AWS', 'Custom API', 'Other',
]

const faqs = [
  {
    question: 'How quickly can you start?',
    answer: 'Most projects can kick off within 1-2 weeks of signing. We start with a discovery session to align on scope and timeline.',
  },
  {
    question: 'What does a typical project cost?',
    answer: 'Projects range from $15k for focused integrations to $150k+ for full platform builds. We provide a detailed estimate after our initial discovery call.',
  },
  {
    question: 'Do you work with startups?',
    answer: 'Yes. We work with companies of all sizes, from funded startups building their first product to enterprises modernizing legacy systems.',
  },
  {
    question: 'Can you work with our existing development team?',
    answer: 'Absolutely. We can augment your team for specific skills or projects, or work independently and integrate with your existing workflows.',
  },
  {
    question: 'What happens after the project launches?',
    answer: 'We offer ongoing support and maintenance packages. Every project includes 30 days of post-launch support at no extra cost.',
  },
  {
    question: 'How do you handle communication?',
    answer: 'Weekly status updates, shared project board, and direct access to your project manager via Slack or email. No layers of bureaucracy.',
  },
]

export default function ContactPage() {
  const [selectedSystems, setSelectedSystems] = useState<string[]>([])
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleSystem = (system: string) => {
    setSelectedSystems((prev) =>
      prev.includes(system) ? prev.filter((s) => s !== system) : [...prev, system]
    )
  }

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/15 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Book a Call</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Let&apos;s talk about{' '}
              <span className="gradient-text">your systems</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Tell us what you&apos;re working with and we&apos;ll come back with a clear plan.
              No sales pitch -- just a real conversation with an engineer.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-2">
              <FadeIn>
                <form
                  className="space-y-6 rounded-2xl border border-border/50 bg-card p-8"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-foreground">
                        Name <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-foreground">
                        Email <span className="text-destructive">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        placeholder="john@company.com"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-company" className="mb-2 block text-sm font-medium text-foreground">
                        Company
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Acme Inc."
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-website" className="mb-2 block text-sm font-medium text-foreground">
                        Website URL
                      </label>
                      <input
                        id="contact-website"
                        type="url"
                        placeholder="https://acme.com"
                        className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-foreground">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="w-full rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-3 block text-sm font-medium text-foreground">
                      What systems do you currently use?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {systemOptions.map((system) => (
                        <button
                          key={system}
                          type="button"
                          onClick={() => toggleSystem(system)}
                          className={cn(
                            'rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
                            selectedSystems.includes(system)
                              ? 'border-primary bg-primary/20 text-primary'
                              : 'border-border bg-secondary text-secondary-foreground hover:border-primary/50'
                          )}
                        >
                          {system}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-foreground">
                      Describe your project <span className="text-destructive">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      placeholder="Tell us about your current setup, pain points, and what you'd like to achieve..."
                      className="w-full resize-none rounded-xl border border-border bg-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent/80 px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 sm:w-auto"
                  >
                    Request a Project Review <Send className="h-4 w-4" />
                  </button>
                </form>
              </FadeIn>
            </div>

            {/* Contact Info */}
            <div>
              <FadeIn delay={100}>
                <div className="space-y-6">
                  <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                    <h3 className="mb-5 text-lg font-semibold text-foreground">Get in touch</h3>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Email</p>
                          <a href="mailto:contact@syntheco.dev" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                            contact@syntheco.dev
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Phone</p>
                          <a href="tel:+15550000000" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                            +1 (555) 000-0000
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Address</p>
                          <a 
                            href="https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground transition-colors hover:text-primary"
                          >
                            700 S. Rosemary Ave, Suite 204<br/>
                            West Palm Beach, FL, US
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-5 w-5 text-primary" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Response Time</p>
                          <p className="text-sm text-muted-foreground">Within 24 hours</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Calendar Embed Placeholder */}
                  <div className="card-glow rounded-2xl border border-border/50 bg-card p-6">
                    <h3 className="mb-3 text-lg font-semibold text-foreground">Book a call</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      Prefer to schedule a call directly? Use our calendar to find a time that works for you.
                    </p>
                    <div className="mt-4 flex h-32 items-center justify-center rounded-xl border border-dashed border-border/50 bg-secondary/50">
                      <span className="text-xs text-muted-foreground">Calendar embed placeholder</span>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <FadeIn>
            <div className="text-center">
              <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQs</span>
              <h2 className="mt-4 text-3xl font-bold text-foreground md:text-4xl text-balance">
                Common questions
              </h2>
            </div>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="mt-10 space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="card-glow rounded-xl border border-border/50 bg-card"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="flex w-full items-center justify-between px-6 py-4 text-left"
                  >
                    <span className="text-sm font-semibold text-foreground">{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-muted-foreground transition-transform',
                        openFaq === index && 'rotate-180'
                      )}
                    />
                  </button>
                  <div
                    className={cn(
                      'overflow-hidden transition-all duration-300',
                      openFaq === index ? 'max-h-40 pb-4' : 'max-h-0'
                    )}
                  >
                    <p className="px-6 text-sm leading-relaxed text-muted-foreground">{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  )
}
