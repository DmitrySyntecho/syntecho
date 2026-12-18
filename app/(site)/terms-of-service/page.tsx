import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { PHONE_DISPLAY, PHONE_TEL } from '@/lib/contact'
import { PageHero } from '@/components/redesign/kit/page-hero'
import { Prose } from '@/components/redesign/kit/blocks'

import { ogImage } from '@/lib/og'
export const metadata: Metadata = {
  openGraph: {
    title: 'Terms of Service | Syntecho',
    description: "Read the terms of service and legal agreements for using Syntecho's website and software development services.",
    url: '/terms-of-service',
    siteName: 'Syntecho',
    type: 'website',
    images: ogImage('Terms of Service | Syntecho', '/terms-of-service'),
  },
  title: 'Terms of Service | Syntecho',
  description: "Read the terms of service and legal agreements for using Syntecho's website and software development services.",
  alternates: {
    canonical: '/terms-of-service',
  },
}

export default function TermsOfServicePage() {
  return (
    <main>
      <PageHero
        kicker={
          <Link href="/" className="inline-flex items-center gap-1.5 transition-colors hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to home
          </Link>
        }
        title="Terms of Service"
        description="Last updated: March 2026"
      />
      <Prose
        aside={
          <nav aria-label="On this page" className="sticky top-32 flex flex-col gap-4">
            <span className="rd-kicker">
              <span className="rd-shard" aria-hidden="true" />
              On this page
            </span>
            <ol className="flex flex-col text-[14px] leading-snug" style={{ color: 'var(--rd-text-2)' }}>
              <li>
                <a href="#agreement-to-terms" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  1. Agreement to Terms
                </a>
              </li>
              <li>
                <a href="#use-license" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  2. Use License
                </a>
              </li>
              <li>
                <a href="#disclaimer" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  3. Disclaimer
                </a>
              </li>
              <li>
                <a href="#limitations" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  4. Limitations
                </a>
              </li>
              <li>
                <a href="#accuracy-of-materials" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  5. Accuracy of Materials
                </a>
              </li>
              <li>
                <a href="#links" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  6. Links
                </a>
              </li>
              <li>
                <a href="#modifications" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  7. Modifications
                </a>
              </li>
              <li>
                <a href="#governing-law" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  8. Governing Law
                </a>
              </li>
              <li>
                <a href="#contact-us" className="block py-1.5 transition-colors hover:text-[color:var(--rd-accent)]">
                  9. Contact Us
                </a>
              </li>
            </ol>
          </nav>
        }
      >
        <h2 id="agreement-to-terms" className="mt-0">1. Agreement to Terms</h2>
        <p>
          By accessing and using this website, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
        </p>

        <h2 id="use-license">2. Use License</h2>
        <p>
          Permission is granted to temporarily download one copy of the materials (information or software) on Syntecho&apos;s website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
        </p>
        <ul>
          <li>Modifying or copying the materials</li>
          <li>Using the materials for any commercial purpose or for any public display</li>
          <li>Attempting to decompile or reverse engineer any software contained on Syntecho&apos;s website</li>
          <li>Removing any copyright or other proprietary notations from the materials</li>
          <li>Transferring the materials to another person or &quot;mirroring&quot; the materials on any other server</li>
          <li>Using the materials for any purpose other than personal, non-commercial viewing</li>
        </ul>

        <h2 id="disclaimer">3. Disclaimer</h2>
        <p>
          The materials on Syntecho&apos;s website are provided on an &apos;as is&apos; basis. Syntecho makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
        </p>

        <h2 id="limitations">4. Limitations</h2>
        <p>
          In no event shall Syntecho or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Syntecho&apos;s website, even if Syntecho or an authorized representative has been notified of the possibility of such damage.
        </p>

        <h2 id="accuracy-of-materials">5. Accuracy of Materials</h2>
        <p>
          The materials appearing on Syntecho&apos;s website could include technical, typographical, or photographic errors. Syntecho does not warrant that any of the materials on its website are accurate, complete, or current. Syntecho may make changes to the materials contained on its website at any time without notice.
        </p>

        <h2 id="links">6. Links</h2>
        <p>
          Syntecho has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Syntecho of the site. Use of any such linked website is at the user&apos;s own risk.
        </p>

        <h2 id="modifications">7. Modifications</h2>
        <p>
          Syntecho may revise these terms of service for its website at any time without notice. By using this website, you are agreeing to be bound by the then current version of these terms of service.
        </p>

        <h2 id="governing-law">8. Governing Law</h2>
        <p>
          These terms and conditions are governed by and construed in accordance with the laws of the State of Florida, United States, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
        </p>

        <h2 id="contact-us">9. Contact Us</h2>
        <p>
          If you have any questions about these Terms of Service, please contact us by phone at <a href={PHONE_TEL} suppressHydrationWarning><span suppressHydrationWarning>{PHONE_DISPLAY}</span></a> or by visiting this page on our website: <Link href="/contact">Contact Us</Link>
        </p>
      </Prose>
    </main>
  )
}
