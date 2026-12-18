import type { Metadata } from 'next'
import { Phone, MapPin, Clock } from 'lucide-react'
import Image from 'next/image'
import { FaqList } from '@/components/redesign/kit/faq'
import { Reveal } from '@/components/redesign/motion'
import { ContactForm } from '@/components/contact-form'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Contacts | Syntecho',
    description: 'Get in touch with Syntecho for custom software development, IT consulting, and system integration. Book a free strategy call today.',
    url: '/contact',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Contacts | Syntecho', '/contact'),
  },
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
      {/* First screen: background photo, contact details on the left, the form on the right */}
      <section className="rd rd-dark relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <Image src="/images/scenes/contact.webp" alt="" fill priority sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, rgba(13,11,26,0.9) 0%, rgba(13,11,26,0.66) 45%, rgba(13,11,26,0.25) 100%)' }} />
          <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(180deg, rgba(13,11,26,0), rgba(13,11,26,0.85))' }} />
        </div>

        <div className="rd-container relative grid items-start gap-8 pt-[112px] pb-16 md:pt-[128px] md:pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,600px)] lg:gap-x-16 lg:gap-y-8">
          <div className="flex flex-col gap-6 lg:col-start-1 lg:row-start-1 lg:pt-6">
            <span className="rd-kicker rd-in">
              <span className="rd-shard" aria-hidden="true" />
              Get in Touch
            </span>
            <h1 className="rd-h1 rd-hero-h1 rd-in text-white" style={{ ['--d' as string]: '0.08s' }}>
              Contact Our Software Development Experts
            </h1>
            <p className="rd-lead rd-in max-w-[520px]" style={{ ['--d' as string]: '0.16s', color: 'var(--rd-on-dark-2)' }}>
              {"Tell us about your project and we'll come back with a clear plan — no sales pitch, just a real conversation."}
            </p>

          </div>

          <div className="rd-in lg:col-start-2 lg:row-span-2 lg:row-start-1" style={{ ['--d' as string]: '0.12s' }}>
            <ContactForm variant="full" />
          </div>

          <dl className="rd-in grid self-start lg:col-start-1 lg:row-start-2 gap-px overflow-hidden rounded-[18px] sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3" style={{ ['--d' as string]: '0.24s', background: 'var(--rd-line-dark)' }}>
              <div className="flex flex-col gap-1.5 p-5" style={{ background: 'rgba(20,17,42,0.82)' }}>
                <dt className="flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  <Phone className="h-3.5 w-3.5" style={{ color: 'var(--rd-accent-soft)' }} />
                  Phone
                </dt>
                <dd>
                  <a href={PHONE_TEL} suppressHydrationWarning className="text-[16px] font-medium text-white transition-colors hover:text-[#a78bfa]">
                    <span suppressHydrationWarning>{PHONE_DISPLAY}</span>
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 p-5" style={{ background: 'rgba(20,17,42,0.82)' }}>
                <dt className="flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  <MapPin className="h-3.5 w-3.5" style={{ color: 'var(--rd-accent-soft)' }} />
                  Office
                </dt>
                <dd>
                  <a
                    href="https://maps.google.com/?q=700+S+Rosemary+Ave+Suite+204+West+Palm+Beach+FL+33401"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[15px] leading-snug text-white transition-colors hover:text-[#a78bfa]"
                  >
                    700 S. Rosemary Ave, Suite 204<br />
                    West Palm Beach, FL, US
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1.5 p-5" style={{ background: 'rgba(20,17,42,0.82)' }}>
                <dt className="flex items-center gap-2 font-mono text-[12px]" style={{ color: 'var(--rd-on-dark-3)' }}>
                  <Clock className="h-3.5 w-3.5" style={{ color: 'var(--rd-accent-soft)' }} />
                  Response time
                </dt>
                <dd className="text-[16px] font-medium text-white">Within 24 hours</dd>
              </div>
            </dl>
        </div>
      </section>

      <section className="rd rd-paper py-16 md:py-20">
        <div className="rd-container">
          <Reveal from="up">
            <div className="overflow-hidden rounded-[24px]" style={{ boxShadow: '0 0 0 1px var(--rd-line)' }}>
              <iframe
                title="Syntecho office location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3563.5!2d-80.0534!3d26.7153!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2s700+S+Rosemary+Ave%2C+West+Palm+Beach%2C+FL+33401!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="360"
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
