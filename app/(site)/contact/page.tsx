import type { Metadata } from 'next'
import { Phone, MapPin, Clock } from 'lucide-react'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'
import { ContactForm } from '@/components/contact-form'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'

export const metadata: Metadata = {
  alternates: {
    canonical: '/contact',
  },
  title: 'Contacts | Syntecho',
  description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today.',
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
      <PageHero
        kicker="Get in Touch"
        title="Contact Our Software Development Experts"
        description="Tell us about your project and we'll come back with a clear plan — no sales pitch, just a real conversation."
        scene="contact"
      />

      <section className="rd rd-paper py-20 md:py-24">
        <div className="rd-container grid gap-10 lg:grid-cols-3 lg:gap-12">
          <Reveal from="left" className="lg:col-span-2">
            <ContactForm variant="full" />
          </Reveal>

          <Reveal from="right" className="flex flex-col gap-4">
            <div className="rounded-[24px] bg-white p-6 md:p-7" style={{ boxShadow: '0 0 0 1px var(--rd-line)' }}>
              <h2 className="rd-h3 mb-6">Contact details</h2>
              <dl className="flex flex-col">
                <div className="flex items-start gap-4 border-b pb-5" style={{ borderColor: 'var(--rd-line)' }}>
                  <Phone className="mt-1 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
                      Phone
                    </dt>
                    <dd>
                      <a
                        href={PHONE_TEL}
                        suppressHydrationWarning
                        className="text-[15px] transition-colors hover:text-[color:var(--rd-accent)]"
                        style={{ color: 'var(--rd-text)' }}
                      >
                        <span suppressHydrationWarning>{PHONE_DISPLAY}</span>
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-b py-5" style={{ borderColor: 'var(--rd-line)' }}>
                  <MapPin className="mt-1 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
                      Office
                    </dt>
                    <dd>
                      <a
                        href="https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL+33401"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[15px] leading-snug transition-colors hover:text-[color:var(--rd-accent)]"
                        style={{ color: 'var(--rd-text)' }}
                      >
                        700 S. Rosemary Ave, Suite 204<br />
                        West Palm Beach, FL, US
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <Clock className="mt-1 h-4 w-4 flex-none" style={{ color: 'var(--rd-accent)' }} />
                  <div className="flex flex-col gap-1">
                    <dt className="font-mono text-[12px]" style={{ color: 'var(--rd-text-3)' }}>
                      Response time
                    </dt>
                    <dd className="text-[15px]" style={{ color: 'var(--rd-text)' }}>
                      Within 24 hours
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="overflow-hidden rounded-[24px]" style={{ boxShadow: '0 0 0 1px var(--rd-line)' }}>
              <iframe
                title="Syntecho office location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.5!2d-80.0534!3d26.7153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s700+S+Rosemary+Ave%2C+West+Palm+Beach%2C+FL+33401!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="220"
                style={{ border: 0, display: 'block' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="rd rd-white py-24 md:py-28">
        <div className="rd-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal from="left" className="flex flex-col gap-5 lg:sticky lg:top-32 lg:self-start">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              FAQs
            </span>
            <h2 className="rd-h2">Common questions</h2>
          </Reveal>
          <FaqList schema={false} items={faqs.map((f) => ({ q: f.question, a: f.answer }))} />
        </div>
      </section>
    </>
  )
}
