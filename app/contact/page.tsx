import type { Metadata } from 'next'
import { Phone, MapPin, Clock, ChevronDown } from 'lucide-react'
import { FadeIn } from '@/components/fade-in'
import { ContactForm } from '@/components/contact-form'

export const metadata: Metadata = {
  alternates: {
    canonical: '/contact',
  },
  title: 'Contact Us | Get a Free Consultation | Syntecho',
  description: 'Contact Syntecho to discuss your software development project. Call us, visit our West Palm Beach office, or send a message. We respond within 24 hours.',
}

const faqs = [
  {
    question: 'How quickly can you start?',
    answer: 'Most projects kick off within 1–2 weeks of signing. We start with a discovery session to align on scope and timeline.',
  },
  {
    question: 'What does a typical project cost?',
    answer: 'Projects range from $15k for focused integrations to $150k+ for full platform builds. We provide a detailed estimate after our initial discovery call.',
  },
  {
    question: 'Do you work with startups?',
    answer: 'Yes. We work with companies of all sizes — from funded startups building their first product to enterprises modernizing legacy systems.',
  },
  {
    question: 'What happens after the project launches?',
    answer: 'We offer ongoing support and maintenance packages. Every project includes 30 days of post-launch support at no extra cost.',
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-pattern absolute inset-0" />
          <div className="absolute top-20 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-primary/10 blur-[160px]" />
          <div className="vignette absolute inset-0" />
        </div>
        <div className="relative mx-auto max-w-7xl px-6 text-center">
          <FadeIn>
            <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Get in Touch</span>
            <h1 className="mt-4 text-4xl font-bold leading-[1.1] tracking-tight text-foreground md:text-5xl lg:text-6xl text-balance">
              Let&apos;s build something{' '}
              <span className="gradient-text">together</span>
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Tell us about your project and we&apos;ll come back with a clear plan — no sales pitch, just a real conversation.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section className="relative pb-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <FadeIn>
                <ContactForm variant="full" />
              </FadeIn>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <FadeIn delay={100}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h2 className="mb-5 text-lg font-semibold text-slate-900">Contact details</h2>
                  <div className="space-y-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                        <Phone className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">Phone</p>
                <a
                  href="tel:8888078315"
                  className="flex items-center gap-3 text-sm text-slate-600 hover:text-violet-600 transition-colors"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                    <Phone className="h-4 w-4" />
                  </div>
                  (888) 807-8315
                </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                        <MapPin className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">Office</p>
                        <a
                          href="https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL+33401"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-slate-600 transition-colors hover:text-violet-600"
                        >
                          700 S. Rosemary Ave, Suite 204<br />
                          West Palm Beach, FL, US
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
                        <Clock className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-700">Response time</p>
                        <p className="text-sm text-slate-600">Within 24 hours</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Map embed */}
              <FadeIn delay={150}>
                <div className="overflow-hidden rounded-2xl border border-slate-200">
                  <iframe
                    title="Syntecho office location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.5!2d-80.0534!3d26.7153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s700+S+Rosemary+Ave%2C+West+Palm+Beach%2C+FL+33401!5e0!3m2!1sen!2sus!4v1"
                    width="100%"
                    height="220"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQAccordion faqs={faqs} />
    </>
  )
}

function FAQAccordion({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center mb-10">
          <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary">FAQs</span>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">Common questions</h2>
        </div>
        <FAQList faqs={faqs} />
      </div>
    </section>
  )
}

// Server-compatible FAQ — no useState needed
function FAQList({ faqs }: { faqs: Array<{ question: string; answer: string }> }) {
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => (
        <details key={i} className="group rounded-xl border border-slate-200 bg-white">
          <summary className="flex cursor-pointer list-none items-center justify-between px-6 py-4">
            <span className="text-sm font-semibold text-slate-900">{faq.question}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180" />
          </summary>
          <p className="px-6 pb-4 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
        </details>
      ))}
    </div>
  )
}
